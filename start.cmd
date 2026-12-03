@echo off
rem AquaX first run on Windows: installs Java 17, Node, Python, Playwright (web tests), Maestro, the Android SDK /
rem emulator if missing and opens the emulator.
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0tools\start.ps1" %*
if "%AQX_NO_PAUSE%"=="" pause
