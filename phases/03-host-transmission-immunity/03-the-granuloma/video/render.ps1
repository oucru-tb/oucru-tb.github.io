# Render the granuloma video with seek2mp4 (GPU on Windows), audio already mixed in audio.m4a
$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot
$srv = Start-Process npx.cmd -ArgumentList '-y','http-server','.','-p','8765','-s','-c-1' -PassThru -WindowStyle Hidden
Start-Sleep -Seconds 8
try {
  npx.cmd -y seek2mp4 setup --json
  npx.cmd -y seek2mp4 render "http://localhost:8765/projects/granuloma/index.html?capture=1" `
    -o granuloma-review-16x9-v4.mp4 --width 1920 --height 1080 --fps 30 --duration 188.876 `
    --audio audio.m4a --stats --qp 22
} finally {
  Stop-Process -Id $srv.Id -Force -ErrorAction SilentlyContinue
  Get-CimInstance Win32_Process -Filter "Name='node.exe'" | Where-Object { $_.CommandLine -match 'http-server' } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force }
}
