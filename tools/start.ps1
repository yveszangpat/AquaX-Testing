# AquaX start for Windows: install what is missing (Java 17, Node, Python, Playwright + Chromium for the web tests,
# Maestro, Android SDK, emulator, one AVD) and open the Android emulator. Safe to run again: every step skips what is already there. Run it with start.cmd in the repo root.
#
#   start.cmd            Android emulator (the iOS Simulator only runs on a Mac)
#
# Options (environment variables): DEVICE=<AVD name> picks the emulator; ENV_FILE=<path> the accounts file;
# API_LEVEL (default 34); AQX_CMDLINE_TOOLS_URL when Google moves the command-line tools download.
# When the env file has AQX_ANDROID_APK, the APK is installed on the emulator too.
#
#   start.cmd apk <file.apk|zip>   PC tester, after the accounts: check the APK from Dev, copy it to
#                                  builds\android\AquaX.apk and write AQX_ANDROID_APK into the env file. Then start.cmd.
# Asks a person only for what needs one: the Windows admin prompt (UAC) for winget.
param([string]$Target = "android", [string]$File = "")
$ErrorActionPreference = "Continue"
$ProgressPreference = "SilentlyContinue"   # Invoke-WebRequest is very slow with the progress bar
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

$Root     = Split-Path -Parent $PSScriptRoot
$EnvFile  = if ($env:ENV_FILE) { $env:ENV_FILE } else { Join-Path $Root "aquax-accounts.local.env" }
$Sdk      = if ($env:ANDROID_HOME) { $env:ANDROID_HOME } elseif ($env:ANDROID_SDK_ROOT) { $env:ANDROID_SDK_ROOT } else { Join-Path $env:LOCALAPPDATA "Android\Sdk" }
$ApiLevel = if ($env:API_LEVEL) { $env:API_LEVEL } else { "34" }
$AvdName  = "AquaX_Pixel_7_API_$ApiLevel"
$Abi      = if ($env:PROCESSOR_ARCHITECTURE -eq "ARM64") { "arm64-v8a" } else { "x86_64" }
$Image    = "system-images;android-$ApiLevel;google_apis;$Abi"
$ToolsUrl = if ($env:AQX_CMDLINE_TOOLS_URL) { $env:AQX_CMDLINE_TOOLS_URL } else { "https://dl.google.com/android/repository/commandlinetools-win-13114758_latest.zip" }
$MaestroUrl = "https://github.com/mobile-dev-inc/maestro/releases/latest/download/maestro.zip"

function Info($m) { Write-Host ""; Write-Host "==> $m" -ForegroundColor Cyan }
function Ok($m)   { Write-Host "[OK]   $m" -ForegroundColor Green }
function Note($m) { Write-Host "[INFO] $m" }
function Die($m)  { Write-Host ""; Write-Host "[ERROR] $m" -ForegroundColor Red; exit 1 }

function Update-SessionPath {
  $env:Path = [Environment]::GetEnvironmentVariable("Path", "Machine") + ";" + [Environment]::GetEnvironmentVariable("Path", "User")
}
function Add-UserPath($dir) {
  $user = [Environment]::GetEnvironmentVariable("Path", "User"); if (-not $user) { $user = "" }
  if (-not (($user -split ";") -contains $dir)) {
    [Environment]::SetEnvironmentVariable("Path", ($user.TrimEnd(";") + ";" + $dir).TrimStart(";"), "User")
  }
  if (-not (($env:Path -split ";") -contains $dir)) { $env:Path += ";$dir" }
}
function Get-EnvValue($key) {
  if (-not (Test-Path $EnvFile)) { return "" }
  $line = Select-String -Path $EnvFile -Pattern "^\s*$key=(.*)$" | Select-Object -Last 1
  if (-not $line) { return "" }
  $v = $line.Matches[0].Groups[1].Value.Trim().Trim('"').Trim("'")
  if ($v.StartsWith("~")) { $v = $HOME + $v.Substring(1) }
  return $v
}
function Get-JavaMajor {
  if (-not (Get-Command java -ErrorAction SilentlyContinue)) { return 0 }
  $v = (cmd /c "java -version 2>&1" | Select-Object -First 1) -as [string]
  if ($v -match '"1\.(\d+)') { return [int]$Matches[1] }
  if ($v -match '"(\d+)') { return [int]$Matches[1] }
  return 0
}
function Save-Download($url, $file) {
  Note "downloading $url"
  try { Invoke-WebRequest -Uri $url -OutFile $file -UseBasicParsing } catch { Die "Download failed: $url ($($_.Exception.Message))" }
}

# ---------- start.cmd apk <file>: put the APK from Dev in place (no install, no download) ----------
function Set-EnvValue($key, $value) {
  # LF line endings and no BOM: Git Bash scripts source this file.
  $text = [IO.File]::ReadAllText($EnvFile) -replace "`r`n", "`n"
  $lines = [Collections.Generic.List[string]]($text -split "`n")
  $done = $false
  for ($i = 0; $i -lt $lines.Count; $i++) {
    if ($lines[$i] -match "^\s*(#\s*)?$key\s*=") { if (-not $done) { $lines[$i] = "$key=$value"; $done = $true } }
  }
  if (-not $done) { if ($lines.Count -gt 0 -and $lines[$lines.Count - 1] -eq "") { $lines.Insert($lines.Count - 1, "$key=$value") } else { $lines.Add("$key=$value") } }
  [IO.File]::WriteAllText($EnvFile, ($lines -join "`n"), (New-Object Text.UTF8Encoding $false))
}

if ($Target -eq "apk") {
  Add-Type -AssemblyName System.IO.Compression.FileSystem
  if (-not (Test-Path $EnvFile)) { Die "No env file yet. In Git Bash: ./tools/make-env.sh, then ./tools/make-env.sh accounts. Then start.cmd apk <file>." }
  if (-not $File) { Die "Usage: start.cmd apk <path to the .apk (or a .zip with one) from Dev>" }
  if ($File.StartsWith("~")) { $File = $HOME + $File.Substring(1) }
  if (-not (Test-Path $File -PathType Leaf)) { Die "File not found: $File" }
  if ($File -like "*.aab") { Die "This is an .aab (Play Store bundle): it does not install on an emulator. Ask Dev for an .apk." }
  if ($File -like "*.ipa" -or $File -like "*.app") { Die "This is an iOS build: a PC runs the Android emulator only. Ask Dev for the .apk." }
  $src = (Resolve-Path $File).Path
  $tmp = $null
  if ($src -like "*.zip") {
    $tmp = Join-Path $env:TEMP ("aquax-apk-" + [guid]::NewGuid())
    Expand-Archive -Path $src -DestinationPath $tmp -Force
    $found = Get-ChildItem $tmp -Recurse -Filter "*.apk" | Select-Object -First 1
    if (-not $found) { Remove-Item $tmp -Recurse -Force; Die "No .apk inside $src" }
    $src = $found.FullName; Ok "unpacked $($found.Name)"
  }
  if ($src -notlike "*.apk") { Die "Not an .apk: $src" }
  try {
    $zip = [IO.Compression.ZipFile]::OpenRead($src)
    $manifest = $zip.Entries | Where-Object { $_.FullName -eq "AndroidManifest.xml" } | Select-Object -First 1
    $zip.Dispose()
  } catch { Die "The .apk is damaged (not a valid zip): download it again." }
  if (-not $manifest) { Die "No AndroidManifest.xml in the file: it is not an Android app. Ask Dev for the .apk." }
  $dir = Join-Path $Root "builds\android"; New-Item -ItemType Directory -Force -Path $dir | Out-Null
  $dest = Join-Path $dir "AquaX.apk"
  if ((Test-Path $dest) -and ((Resolve-Path $dest).Path -ne $src)) { Move-Item $dest "$dest.prev" -Force; Ok "old APK kept as AquaX.apk.prev" }
  if ((Resolve-Path $src).Path -ne $dest) { Copy-Item $src $dest -Force }
  if ($tmp) { Remove-Item $tmp -Recurse -Force }
  Ok ("APK: $dest ({0:N1} MB)" -f ((Get-Item $dest).Length / 1MB))
  Set-EnvValue "AQX_ANDROID_APK" ($dest -replace "\\", "/")
  Ok "AQX_ANDROID_APK written to the env file"
  Write-Host ""
  Write-Host "Next: start.cmd (opens the emulator and installs the APK)"
  exit 0
}

Write-Host "AquaX start - Windows ($env:PROCESSOR_ARCHITECTURE)"
if ($Target -eq "ios") { Die "The iOS Simulator only runs on a Mac. On Windows the app is tested on the Android emulator: run start.cmd without 'ios'." }

# ---------- 1. Java 17 (Maestro and the Android tools need it) ----------
if ((Get-JavaMajor) -lt 17) {
  Info "Java 17"
  if (-not (Get-Command winget -ErrorAction SilentlyContinue)) {
    Die "winget is missing. Install 'App Installer' from the Microsoft Store (or Java 17 from https://adoptium.net), then run start.cmd again."
  }
  winget install --id Microsoft.OpenJDK.17 -e --accept-source-agreements --accept-package-agreements
  Update-SessionPath
  if ((Get-JavaMajor) -lt 17) {
    $jdk = Get-ChildItem "$env:ProgramFiles\Microsoft" -Directory -Filter "jdk-17*" -ErrorAction SilentlyContinue | Select-Object -First 1
    if ($jdk) { $env:JAVA_HOME = $jdk.FullName; $env:Path = "$($jdk.FullName)\bin;$env:Path" }
  }
  if ((Get-JavaMajor) -lt 17) { Die "Java 17 was installed but is not on PATH yet: close this window and run start.cmd again." }
}
Ok "java $(Get-JavaMajor)"

# ---------- 1b. Web + API tests: Node 18+, Python 3, Playwright packages and Chromium ----------
function Get-NodeMajor {
  if (-not (Get-Command node -ErrorAction SilentlyContinue)) { return 0 }
  $v = "$(node -v 2>$null)"; if ($v -match '^v(\d+)') { return [int]$Matches[1] }; return 0
}
function Test-Python {
  foreach ($c in @("python3", "python", "py")) {
    $cmd = Get-Command $c -ErrorAction SilentlyContinue
    # the Microsoft Store alias in WindowsApps only opens the Store: not a real Python
    if ($cmd -and $cmd.Source -notlike "*\WindowsApps\*") { return $true }
  }
  return $false
}
if ((Get-NodeMajor) -lt 18 -or -not (Test-Python)) {
  if (-not (Get-Command winget -ErrorAction SilentlyContinue)) {
    Die "winget is missing. Install 'App Installer' from the Microsoft Store (or Node 18+ from https://nodejs.org and Python 3 from https://python.org), then run start.cmd again."
  }
  if ((Get-NodeMajor) -lt 18) {
    Info "Node.js LTS (web tests)"
    winget install --id OpenJS.NodeJS.LTS -e --accept-source-agreements --accept-package-agreements
  }
  if (-not (Test-Python)) {
    Info "Python 3 (report and env tools)"
    winget install --id Python.Python.3.12 -e --accept-source-agreements --accept-package-agreements
  }
  Update-SessionPath
  if ((Get-NodeMajor) -lt 18) { Die "Node 18+ was installed but is not on PATH yet: close this window and run start.cmd again." }
}
Ok "node $(node -v)"
if (Test-Python) { Ok "python" } else { Note "Python 3 is not on PATH yet: close this window and run start.cmd again." }
$pw = Join-Path $Root "playwright"
if (-not (Test-Path (Join-Path $pw "node_modules\@playwright\test"))) {
  Info "Playwright packages and Chromium (web + API tests)"
  Push-Location $pw
  npm ci
  $rc = $LASTEXITCODE
  if ($rc -eq 0) { npx playwright install chromium; $rc = $LASTEXITCODE }
  Pop-Location
  if ($rc -ne 0) { Die "npm ci / playwright install failed (see the lines above). Check the internet connection, then run start.cmd again." }
} else {
  Push-Location $pw; npx playwright install chromium | Out-Null; Pop-Location
}
Ok "playwright packages + Chromium"

# ffmpeg: tools/shrink-media.sh makes screenshots and videos small before git (pngquant is optional on Windows)
if (-not (Get-Command ffmpeg -ErrorAction SilentlyContinue)) {
  if (Get-Command winget -ErrorAction SilentlyContinue) {
    Info "ffmpeg (shrinks test videos and screenshots)"
    winget install --id Gyan.FFmpeg -e --accept-source-agreements --accept-package-agreements
    Update-SessionPath
  }
}
if (Get-Command ffmpeg -ErrorAction SilentlyContinue) { Ok "ffmpeg" } else { Note "ffmpeg not on PATH yet: close this window and run start.cmd again (needed by tools/shrink-media.sh)." }

# ---------- 2. Maestro ----------
if (-not (Get-Command maestro -ErrorAction SilentlyContinue)) {
  $bat = Get-ChildItem "$HOME\.maestro" -Recurse -Filter "maestro.bat" -ErrorAction SilentlyContinue | Select-Object -First 1
  if (-not $bat) {
    Info "Maestro"
    $zip = Join-Path $env:TEMP "maestro.zip"
    Save-Download $MaestroUrl $zip
    Expand-Archive -Path $zip -DestinationPath "$HOME\.maestro" -Force
    Remove-Item $zip -Force
    $bat = Get-ChildItem "$HOME\.maestro" -Recurse -Filter "maestro.bat" -ErrorAction SilentlyContinue | Select-Object -First 1
    if (-not $bat) { Die "maestro.bat not found after unpacking $MaestroUrl" }
  }
  Add-UserPath $bat.DirectoryName
}
Ok "maestro"

# ---------- 3. Android SDK, emulator and system image ----------
$SdkManager = Join-Path $Sdk "cmdline-tools\latest\bin\sdkmanager.bat"
$AvdManager = Join-Path $Sdk "cmdline-tools\latest\bin\avdmanager.bat"
$Adb        = Join-Path $Sdk "platform-tools\adb.exe"
$Emulator   = Join-Path $Sdk "emulator\emulator.exe"
$ImageDir   = Join-Path $Sdk "system-images\android-$ApiLevel\google_apis\$Abi"

if (-not (Test-Path $SdkManager) -or -not (Test-Path $Adb) -or -not (Test-Path $Emulator) -or -not (Test-Path $ImageDir)) {
  New-Item -ItemType Directory -Force -Path $Sdk | Out-Null
  $drive = Get-PSDrive -Name (Split-Path $Sdk -Qualifier).TrimEnd(":") -ErrorAction SilentlyContinue
  if ($drive -and ($drive.Free / 1GB) -lt 6) { Die ("Only {0:N0} GB free on {1}: the Android SDK, emulator and AVD need about 6 GB." -f ($drive.Free / 1GB), $drive.Name) }
}
if (-not (Test-Path $SdkManager)) {
  Info "Android SDK command-line tools"
  $zip = Join-Path $env:TEMP "aquax-cmdline-tools.zip"
  $tmp = Join-Path $env:TEMP "aquax-cmdline-tools"
  Save-Download $ToolsUrl $zip
  if (Test-Path $tmp) { Remove-Item $tmp -Recurse -Force }
  Expand-Archive -Path $zip -DestinationPath $tmp -Force
  New-Item -ItemType Directory -Force -Path (Join-Path $Sdk "cmdline-tools") | Out-Null
  $latest = Join-Path $Sdk "cmdline-tools\latest"
  if (Test-Path $latest) { Remove-Item $latest -Recurse -Force }
  Move-Item (Join-Path $tmp "cmdline-tools") $latest
  Remove-Item $zip, $tmp -Recurse -Force
  if (-not (Test-Path $SdkManager)) { Die "sdkmanager.bat not found after unpacking $ToolsUrl (set AQX_CMDLINE_TOOLS_URL to the current link from developer.android.com/studio)." }
}
Ok "sdkmanager"
$env:ANDROID_HOME = $Sdk; $env:ANDROID_SDK_ROOT = $Sdk
[Environment]::SetEnvironmentVariable("ANDROID_HOME", $Sdk, "User")

if (-not (Test-Path $Adb) -or -not (Test-Path $Emulator) -or -not (Test-Path $ImageDir)) {
  Info "Licenses, platform-tools, emulator and the system image $Image (download about 2 GB)"
  ("y`n" * 30) | & $SdkManager "--sdk_root=$Sdk" --licenses | Out-Null
  & $SdkManager "--sdk_root=$Sdk" --install "platform-tools" "emulator" "platforms;android-$ApiLevel" $Image
  if (-not (Test-Path $Adb) -or -not (Test-Path $Emulator)) { Die "adb / emulator missing after sdkmanager (see the lines above)." }
}
Add-UserPath (Join-Path $Sdk "platform-tools")
Add-UserPath (Join-Path $Sdk "emulator")
Ok "adb and emulator in $Sdk"

# ---------- 4. One AVD (only when there is none) ----------
$avds = @(& $Emulator -list-avds 2>$null | Where-Object { $_ -and $_ -notmatch "^(INFO|WARNING|ERROR)" })
if ($avds.Count -eq 0) {
  Info "Android Virtual Device $AvdName"
  "no" | & $AvdManager create avd --name $AvdName --package $Image --device "pixel_7"
  $cfg = Join-Path $HOME ".android\avd\$AvdName.avd\config.ini"
  if (Test-Path $cfg) {
    $lines = Get-Content $cfg | Where-Object { $_ -notmatch "^(disk\.dataPartition\.size|hw\.ramSize|hw\.keyboard)=" }
    $lines + @("disk.dataPartition.size=4G", "hw.ramSize=2048", "hw.keyboard=yes") | Set-Content $cfg -Encoding ASCII
  }
  $avds = @(& $Emulator -list-avds 2>$null | Where-Object { $_ -and $_ -notmatch "^(INFO|WARNING|ERROR)" })
  if ($avds.Count -eq 0) { Die "The AVD was not created (see the lines above)." }
}
Ok ("AVDs: " + ($avds -join ", "))

# ---------- 5. Open the emulator: a running one, else DEVICE / AQX_ANDROID_AVD / the first AVD ----------
function Get-RunningEmulator {
  (& $Adb devices 2>$null | Select-String -Pattern "^(emulator-\d+)\s+device$" | Select-Object -First 1 |
    ForEach-Object { $_.Matches[0].Groups[1].Value })
}
& $Adb start-server 2>$null | Out-Null
$serial = Get-RunningEmulator
if (-not $serial) {
  $avd = if ($env:DEVICE) { $env:DEVICE } elseif (Get-EnvValue "AQX_ANDROID_AVD") { Get-EnvValue "AQX_ANDROID_AVD" } else { $avds[0] }
  if (-not ($avds -contains $avd)) { Die "AVD '$avd' not found. AVDs: $($avds -join ', ')" }
  Info "Booting Android emulator $avd"
  Start-Process -FilePath $Emulator -ArgumentList @("-avd", $avd, "-no-snapshot-save", "-no-boot-anim")
  for ($i = 0; $i -lt 120 -and -not $serial; $i++) { Start-Sleep -Seconds 2; $serial = Get-RunningEmulator }
  if (-not $serial) { Die "Emulator $avd did not start. Turn on virtualization (Windows Hypervisor Platform) or open it once from Android Studio to see the error." }
}
for ($i = 0; $i -lt 150; $i++) {
  if ("$(& $Adb -s $serial shell getprop sys.boot_completed 2>$null)".Trim() -eq "1") { break }
  Start-Sleep -Seconds 2
}
if ("$(& $Adb -s $serial shell getprop sys.boot_completed 2>$null)".Trim() -ne "1") { Die "Emulator $serial did not finish booting." }
Ok "Android emulator ready: $serial"

# ---------- 6. The APK from the env file ----------
$apk = Get-EnvValue "AQX_ANDROID_APK"
if (-not (Test-Path $EnvFile)) {
  Note "No env file yet. In Git Bash: ./tools/make-env.sh, then ./tools/make-env.sh accounts. Then start.cmd apk <file from Dev>, then start.cmd again."
} elseif (-not $apk) {
  Note "AQX_ANDROID_APK is empty: ask Dev for the .apk, run start.cmd apk <file>, then start.cmd again."
} elseif ($apk -like "*.aab") {
  Die "AQX_ANDROID_APK is an .aab (Play Store bundle): it does not install on an emulator. Ask Dev for an .apk."
} elseif (-not (Test-Path $apk)) {
  Die "AQX_ANDROID_APK points to a file that does not exist: $apk"
} else {
  if ($apk -like "*.zip") {
    $dir = Join-Path $Root "builds\android"
    Expand-Archive -Path $apk -DestinationPath $dir -Force
    $apk = (Get-ChildItem $dir -Recurse -Filter "*.apk" | Select-Object -First 1).FullName
    if (-not $apk) { Die "No .apk inside the .zip in AQX_ANDROID_APK." }
  }
  Info "Installing $(Split-Path $apk -Leaf)"
  & $Adb -s $serial install -r -g $apk
  if ($LASTEXITCODE -ne 0) { Die "adb install failed (see above). INSTALL_FAILED_UPDATE_INCOMPATIBLE: adb uninstall <package>, then run start.cmd again." }
  Ok "APK installed"
}

Write-Host ""
Write-Host "Next (in Git Bash): ./tools/agent-login.sh app O1 android   - open a new terminal first so the new PATH is used."
