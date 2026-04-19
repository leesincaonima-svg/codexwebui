@echo off
setlocal
cd /d "%~dp0"

set "APP_PORT=5900"
set "APP_PASSWORD=caonima123"
set "PID_FILE=%CD%\.codexwebui.pid"
set "OUT_LOG=%CD%\.codexapp-stdout.log"
set "ERR_LOG=%CD%\.codexapp-stderr.log"

echo [codexwebui] Starting from %CD%

powershell -NoProfile -ExecutionPolicy Bypass -Command ^
  "$ErrorActionPreference='Stop';" ^
  "$root=(Resolve-Path '.').Path;" ^
  "$pidFile=Join-Path $root '.codexwebui.pid';" ^
  "$outLog=Join-Path $root '.codexapp-stdout.log';" ^
  "$errLog=Join-Path $root '.codexapp-stderr.log';" ^
  "if (Test-Path $pidFile) {" ^
  "  $oldPid=((Get-Content -LiteralPath $pidFile -ErrorAction SilentlyContinue | Select-Object -First 1) -as [string]);" ^
  "  $oldPid=$oldPid.Trim();" ^
  "  if ($oldPid -match '^\d+$') {" ^
  "    $proc=Get-Process -Id ([int]$oldPid) -ErrorAction SilentlyContinue;" ^
  "    if ($proc) {" ^
  "      Write-Output ('[codexwebui] Already running. PID=' + $oldPid);" ^
  "      exit 0;" ^
  "    }" ^
  "  }" ^
  "  Remove-Item -LiteralPath $pidFile -Force -ErrorAction SilentlyContinue;" ^
  "}" ^
  "if (-not (Test-Path (Join-Path $root 'dist-cli\index.js'))) {" ^
  "  Write-Error 'dist-cli\index.js not found. Please run: npx pnpm build';" ^
  "}" ^
  "$proc=Start-Process -FilePath 'node' -ArgumentList @('dist-cli/index.js','.','--no-tunnel','--no-open','--no-login','--port','5900','--password','caonima123') -WorkingDirectory $root -RedirectStandardOutput $outLog -RedirectStandardError $errLog -PassThru;" ^
  "Start-Sleep -Seconds 3;" ^
  "$running=Get-Process -Id $proc.Id -ErrorAction SilentlyContinue;" ^
  "if (-not $running) { throw 'codexwebui process exited during startup. Check .codexapp-stderr.log'; }" ^
  "Set-Content -LiteralPath $pidFile -Value $proc.Id -NoNewline;" ^
  "Write-Output ('[codexwebui] Started. PID=' + $proc.Id);" ^
  "Write-Output '[codexwebui] URL: http://localhost:5900';" ^
  "Write-Output '[codexwebui] Password: caonima123';"

if errorlevel 1 (
  echo [codexwebui] Start failed.
  exit /b 1
)

echo [codexwebui] Done.
exit /b 0
