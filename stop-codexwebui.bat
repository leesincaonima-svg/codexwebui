@echo off
setlocal
cd /d "%~dp0"

echo [codexwebui] Stopping from %CD%

powershell -NoProfile -ExecutionPolicy Bypass -Command ^
  "$ErrorActionPreference='Stop';" ^
  "$root=(Resolve-Path '.').Path;" ^
  "$pidFile=Join-Path $root '.codexwebui.pid';" ^
  "$stopped=$false;" ^
  "if (Test-Path $pidFile) {" ^
  "  $savedPid=((Get-Content -LiteralPath $pidFile -ErrorAction SilentlyContinue | Select-Object -First 1) -as [string]);" ^
  "  $savedPid=$savedPid.Trim();" ^
  "  if ($savedPid -match '^\d+$') {" ^
  "    $proc=Get-Process -Id ([int]$savedPid) -ErrorAction SilentlyContinue;" ^
  "    if ($proc) {" ^
  "      taskkill /PID $savedPid /T /F | Out-Null;" ^
  "      Write-Output ('[codexwebui] Stopped PID=' + $savedPid);" ^
  "      $stopped=$true;" ^
  "    }" ^
  "  }" ^
  "  Remove-Item -LiteralPath $pidFile -Force -ErrorAction SilentlyContinue;" ^
  "}" ^
  "if (-not $stopped) {" ^
  "  $conn=Get-NetTCPConnection -LocalPort 5900 -State Listen -ErrorAction SilentlyContinue | Select-Object -First 1;" ^
  "  if ($conn) {" ^
  "    $procInfo=Get-CimInstance Win32_Process -Filter ('ProcessId = ' + $conn.OwningProcess) -ErrorAction SilentlyContinue;" ^
  "    if ($procInfo -and $procInfo.Name -ieq 'node.exe' -and $procInfo.CommandLine -match 'dist-cli[\\\\/]index\\.js') {" ^
  "      taskkill /PID $conn.OwningProcess /T /F | Out-Null;" ^
  "      Write-Output ('[codexwebui] Stopped PID=' + $conn.OwningProcess + ' by port fallback.');" ^
  "      $stopped=$true;" ^
  "    }" ^
  "  }" ^
  "}" ^
  "if (-not $stopped) {" ^
  "  Write-Output '[codexwebui] No running codexwebui process found.';" ^
  "}"

if errorlevel 1 (
  echo [codexwebui] Stop failed.
  exit /b 1
)

echo [codexwebui] Done.
exit /b 0
