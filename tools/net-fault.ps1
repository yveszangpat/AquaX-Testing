<#
Windows version of tools/net-fault.sh. Makes chosen AquaX API calls fail or slow down, for the
"API error / slow / timeout / no network" cases, on the Android emulator or in a browser on Windows.
It starts mitmproxy (same addon as the Mac: tools/mitm/fault_rules.py). Only the API host (AQX_API_BASE)
is intercepted; every other site passes through untouched.

  .\tools\net-fault.cmd on  "GET /api/notifications/settings=500"          start (Android emulator, default)
  .\tools\net-fault.cmd on  -Target web "/api/alerts=503"                   start for browsers (Windows proxy)
  .\tools\net-fault.cmd on  -Target both "/api/ponds=timeout"               both
  .\tools\net-fault.cmd rule "/api/alerts=delay:8" "/api/ponds=timeout"     change the rules while running
  .\tools\net-fault.cmd rule                                                no rules: everything passes
  .\tools\net-fault.cmd hits | status | off
  .\tools\net-fault.cmd ca                                                  one-time: trust the mitmproxy CA

Use double quotes around rules (they work in both cmd.exe and PowerShell).
Rule: [METHOD ]PATH_REGEX=ACTION. ACTION: an HTTP status (500, 503, 401, 403, 404, 429) - delay:SECONDS (slow,
then the real answer) - timeout[:SECONDS] (no answer, then the connection is cut; default 60 s) - drop (cut at once).

Targets:
  android  Sets the emulator's global proxy to 10.0.2.2:PORT (the host's 127.0.0.1) with adb. The app must trust
           the mitmproxy CA: run `ca` once (see the notes it prints; Android only trusts a user CA in debug builds
           whose network_security_config allows it, or a system CA on a rootable emulator image).
  web      Sets the Windows user proxy (Edge / Chrome use it). For Playwright, launch with
           proxy: { server: 'http://127.0.0.1:8899' } instead; for web cases page.route() can also fake the error.

Safety: ALWAYS run `off` when the case is done. The proxy also turns itself off after NET_FAULT_MAX_MIN minutes
(default 30). Dev / UAT only: the API host must not be production. Needs mitmproxy (winget install mitmproxy,
or pip install mitmproxy) and, for android, adb (Android SDK platform-tools).
#>
[CmdletBinding()]
param(
  [Parameter(Position = 0)][string]$Command = '',
  [ValidateSet('android', 'web', 'both')][string]$Target = 'android',
  [Parameter(Position = 1, ValueFromRemainingArguments = $true)][string[]]$Rules = @()
)
$ErrorActionPreference = 'Stop'

$Here = Split-Path -Parent $MyInvocation.MyCommand.Path
$Root = Split-Path -Parent $Here
$EnvFile = if ($env:ENV_FILE) { $env:ENV_FILE } else { Join-Path $Root 'aquax-accounts.local.env' }
$State = if ($env:NET_FAULT_STATE) { $env:NET_FAULT_STATE } else { Join-Path $HOME '.aquax-net-fault' }
$Port = if ($env:NET_FAULT_PORT) { [int]$env:NET_FAULT_PORT } else { 8899 }
$MaxMin = if ($env:NET_FAULT_MAX_MIN) { [int]$env:NET_FAULT_MAX_MIN } else { 30 }
New-Item -ItemType Directory -Force -Path $State | Out-Null
$RulesFile = Join-Path $State 'rules.json'
$LogFile = Join-Path $State 'hits.log'
$PidFile = Join-Path $State 'mitmdump.pid'
$TargetFile = Join-Path $State 'target'
$WebPrevFile = Join-Path $State 'web-proxy-prev.json'
$WdFile = Join-Path $State 'watchdog.pid'
$InetKey = 'HKCU:\Software\Microsoft\Windows\CurrentVersion\Internet Settings'

function Die([string]$m) { Write-Host "[ERROR] $m" -ForegroundColor Red; exit 1 }
function Info([string]$m) { Write-Host "[net-fault] $m" }
function Write-Utf8([string]$path, [string]$text) {  # no BOM: the Python addon reads it with json.load
  [IO.File]::WriteAllText($path, $text, (New-Object Text.UTF8Encoding($false)))
}

function Get-ApiHost {
  $base = $env:AQX_API_BASE
  if (-not $base -and (Test-Path $EnvFile)) {
    $line = Select-String -Path $EnvFile -Pattern '^\s*AQX_API_BASE=' | Select-Object -Last 1
    if ($line) { $base = ($line.Line -split '=', 2)[1].Trim().Trim('"', "'") }
  }
  if (-not $base) { Die "AQX_API_BASE is empty (env file $EnvFile)." }
  $h = $base -replace '^[a-zA-Z]+://', ''
  return ($h -split '[/:]')[0]
}

function Get-Adb {
  $c = Get-Command adb -ErrorAction SilentlyContinue
  if ($c) { return $c.Source }
  foreach ($sdk in @($env:ANDROID_HOME, $env:ANDROID_SDK_ROOT, (Join-Path $env:LOCALAPPDATA 'Android\Sdk'))) {
    if ($sdk) { $p = Join-Path $sdk 'platform-tools\adb.exe'; if (Test-Path $p) { return $p } }
  }
  Die 'adb not found (install Android SDK platform-tools or set ANDROID_HOME).'
}

function Test-Running {
  if (-not (Test-Path $PidFile)) { return $false }
  return [bool](Get-Process -Id ([int](Get-Content $PidFile)) -ErrorAction SilentlyContinue)
}

function Test-Port {
  $c = New-Object Net.Sockets.TcpClient
  try { $c.Connect('127.0.0.1', $Port); return $true } catch { return $false } finally { $c.Close() }
}

function Write-Rules([string[]]$items) {
  $out = @()
  foreach ($a in $items) {
    $m = [regex]::Match($a, '^(?:([A-Z]+) )?(.+)=(\d{3}|delay:[\d.]+|timeout(?::[\d.]+)?|drop)$')
    if (-not $m.Success) { Die "Bad rule: '$a'  (want [METHOD ]PATH_REGEX=500|delay:8|timeout|drop)" }
    try { [void][regex]::new($m.Groups[2].Value) } catch { Die "Bad path regex in rule: '$a'" }
    $method = if ($m.Groups[1].Success) { $m.Groups[1].Value } else { '*' }
    $out += [ordered]@{ method = $method; path = $m.Groups[2].Value; action = $m.Groups[3].Value }
  }
  Write-Utf8 $RulesFile (ConvertTo-Json -InputObject @($out) -Depth 3)
  foreach ($r in $out) { Info "rule: $($r.method) $($r.path) -> $($r.action)" }
}

Add-Type -Namespace NetFault -Name WinInet -MemberDefinition @'
[DllImport("wininet.dll", SetLastError = true)]
public static extern bool InternetSetOption(System.IntPtr h, int option, System.IntPtr buf, int len);
'@
function Update-WinInet {  # tell running browsers the proxy setting changed
  [void][NetFault.WinInet]::InternetSetOption([IntPtr]::Zero, 39, [IntPtr]::Zero, 0)  # SETTINGS_CHANGED
  [void][NetFault.WinInet]::InternetSetOption([IntPtr]::Zero, 37, [IntPtr]::Zero, 0)  # REFRESH
}

function Assert-WebFree {
  $cur = Get-ItemProperty -Path $InetKey
  if ($cur.ProxyEnable -eq 1) { Die "A Windows proxy is already on ($($cur.ProxyServer)); not touching it." }
}

function Assert-Emulator {
  $adb = Get-Adb
  $dev = & $adb devices | Select-String '^emulator-\d+\s+device' | Select-Object -First 1
  if (-not $dev) { Die 'No running Android emulator (start it first: PLATFORM=android ./maestro/step.sh prepare).' }
}

function Set-WebProxy {
  $cur = Get-ItemProperty -Path $InetKey
  Write-Utf8 $WebPrevFile (ConvertTo-Json @{ ProxyServer = $cur.ProxyServer; ProxyOverride = $cur.ProxyOverride })
  Set-ItemProperty -Path $InetKey -Name ProxyServer -Value "127.0.0.1:$Port"
  Set-ItemProperty -Path $InetKey -Name ProxyOverride -Value '<local>'
  Set-ItemProperty -Path $InetKey -Name ProxyEnable -Value 1 -Type DWord
  Update-WinInet
  Info "Windows proxy on (127.0.0.1:$Port)"
}

function Clear-WebProxy {
  if (-not (Test-Path $WebPrevFile)) { return }
  $prev = Get-Content $WebPrevFile -Raw | ConvertFrom-Json
  Set-ItemProperty -Path $InetKey -Name ProxyEnable -Value 0 -Type DWord
  foreach ($n in 'ProxyServer', 'ProxyOverride') {
    if ($prev.$n) { Set-ItemProperty -Path $InetKey -Name $n -Value $prev.$n }
    else { Remove-ItemProperty -Path $InetKey -Name $n -ErrorAction SilentlyContinue }
  }
  Update-WinInet
  Remove-Item $WebPrevFile -Force
  Info 'Windows proxy off'
}

function Set-AndroidProxy {
  $adb = Get-Adb
  & $adb shell settings put global http_proxy "10.0.2.2:$Port" | Out-Null
  Info "emulator proxy on (10.0.2.2:$Port)"
}

function Clear-AndroidProxy {
  $adb = Get-Adb
  & $adb shell settings put global http_proxy ':0' | Out-Null
  & $adb shell settings delete global http_proxy | Out-Null
  Info 'emulator proxy off'
}

switch ($Command) {
  'on' {
    $mitm = Get-Command mitmdump -ErrorAction SilentlyContinue
    if (-not $mitm) { Die 'mitmproxy missing: winget install mitmproxy   (or: pip install mitmproxy)' }
    if (Test-Running) { Die 'Already on. Use: .\tools\net-fault.cmd rule ... or off' }
    $apiHost = Get-ApiHost
    if ($apiHost -notmatch 'dev|uat|staging|test') { Die "API host '$apiHost' does not look like Dev / UAT. Refusing." }
    if ($Target -in 'android', 'both') { Assert-Emulator }   # check before mitmdump starts: Die exits the script
    if ($Target -in 'web', 'both') { Assert-WebFree }
    Write-Rules $Rules
    Write-Utf8 $LogFile ''
    $env:NET_FAULT_RULES = $RulesFile
    $env:NET_FAULT_LOG = $LogFile
    $allow = '^' + [regex]::Escape($apiHost) + '(:443)?$'
    $p = Start-Process -FilePath $mitm.Source -WindowStyle Hidden -PassThru `
      -RedirectStandardOutput (Join-Path $State 'mitmdump.log') -RedirectStandardError (Join-Path $State 'mitmdump.err.log') `
      -ArgumentList @('--listen-host', '127.0.0.1', '-p', "$Port", '-q', '--set', "`"allow_hosts=$allow`"",
        '-s', "`"$(Join-Path $Here 'mitm\fault_rules.py')`"")
    Set-Content -Path $PidFile -Value $p.Id
    for ($i = 0; $i -lt 40 -and -not (Test-Port); $i++) { Start-Sleep -Milliseconds 250 }
    if (-not (Test-Port)) {
      Stop-Process -Id $p.Id -Force -ErrorAction SilentlyContinue; Remove-Item $PidFile -Force
      Die "mitmdump did not start: $State\mitmdump.err.log"
    }
    Set-Content -Path $TargetFile -Value $Target
    try {
      if ($Target -in 'android', 'both') { Set-AndroidProxy }
      if ($Target -in 'web', 'both') { Set-WebProxy }
    } catch { & $PSCommandPath off; throw }
    $self = $PSCommandPath
    $wd = Start-Process -FilePath 'powershell.exe' -WindowStyle Hidden -PassThru -ArgumentList @(
      '-NoProfile', '-ExecutionPolicy', 'Bypass', '-Command', "Start-Sleep -Seconds $($MaxMin * 60); & '$self' off")
    Set-Content -Path $WdFile -Value $wd.Id
    Info "on: intercepting $apiHost only, target $Target, proxy 127.0.0.1:$Port; auto-off in $MaxMin min"
    Info 'Reopen the app screen (or relaunch the app / reload the page) so new calls go through the proxy.'
  }
  'rule' {
    if (-not (Test-Running)) { Die 'Not on. Start with: .\tools\net-fault.cmd on RULE...' }
    Write-Rules $Rules
    if ($Rules.Count -eq 0) { Info 'no rules: every call passes through' }
  }
  'hits' {
    if ((Test-Path $LogFile) -and (Get-Item $LogFile).Length -gt 0) { Get-Content $LogFile } else { Info 'no hits yet' }
  }
  'status' {
    if (Test-Running) {
      $t = if (Test-Path $TargetFile) { Get-Content $TargetFile } else { '?' }
      Info "on (pid $(Get-Content $PidFile)), target $t"; Get-Content $RulesFile
    } else { Info 'off' }
  }
  'off' {
    $t = if (Test-Path $TargetFile) { (Get-Content $TargetFile).Trim() } else { '' }
    if ($t -in 'android', 'both') { try { Clear-AndroidProxy } catch { Info "emulator proxy not cleared: $_" } }
    Clear-WebProxy
    Remove-Item $TargetFile -Force -ErrorAction SilentlyContinue
    if (Test-Running) { Stop-Process -Id ([int](Get-Content $PidFile)) -Force -ErrorAction SilentlyContinue; Info 'mitmdump stopped' }
    Remove-Item $PidFile -Force -ErrorAction SilentlyContinue
    if (Test-Path $WdFile) {
      $w = [int](Get-Content $WdFile)
      if ($w -ne $PID) { Stop-Process -Id $w -Force -ErrorAction SilentlyContinue }
      Remove-Item $WdFile -Force -ErrorAction SilentlyContinue
    }
  }
  'ca' {
    $pem = Join-Path $HOME '.mitmproxy\mitmproxy-ca-cert.pem'
    $cer = Join-Path $HOME '.mitmproxy\mitmproxy-ca-cert.cer'
    if (-not (Test-Path $pem)) {
      $mitm = Get-Command mitmdump -ErrorAction SilentlyContinue
      if (-not $mitm) { Die 'mitmproxy missing: winget install mitmproxy' }
      Info 'creating the mitmproxy CA (first run)'
      $p = Start-Process -FilePath $mitm.Source -WindowStyle Hidden -PassThru -ArgumentList @('-p', "$Port", '-q')
      for ($i = 0; $i -lt 40 -and -not (Test-Path $pem); $i++) { Start-Sleep -Milliseconds 250 }
      Stop-Process -Id $p.Id -Force -ErrorAction SilentlyContinue
      if (-not (Test-Path $pem)) { Die "CA was not created in $HOME\.mitmproxy" }
    }
    if ($Target -in 'web', 'both') {
      Info 'Windows (browsers): adding the CA to the current user Root store; Windows asks you to confirm.'
      certutil.exe -user -addstore Root $cer | Out-Null
    }
    if ($Target -in 'android', 'both') {
      $adb = Get-Adb
      & $adb push $cer /sdcard/Download/mitmproxy-ca-cert.cer | Out-Null
      Info 'Android: CA copied to the emulator (Download/mitmproxy-ca-cert.cer).'
      Info '  Install it: Settings > Security > Encryption & credentials > Install a certificate > CA certificate.'
      Info '  The AquaX app trusts it only if its build allows user CAs (network_security_config, debug build).'
      Info '  If the app shows a TLS / network error with the proxy on and no rule, ask Dev for such a build.'
    }
  }
  default {
    $lines = Get-Content $PSCommandPath
    $end = [array]::IndexOf($lines, '#>')
    $lines[1..($end - 1)] | ForEach-Object { Write-Host $_ }
    exit 1
  }
}
