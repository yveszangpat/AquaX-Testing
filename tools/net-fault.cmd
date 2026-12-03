@echo off
rem Windows wrapper: runs tools\net-fault.ps1 without changing the PowerShell execution policy.
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0net-fault.ps1" %*
