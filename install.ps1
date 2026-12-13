# Menjalankan AI Starter dari salinan repo ini (Windows PowerShell).
# Runs AI Starter from a copy of this repo (Windows PowerShell).
$ErrorActionPreference = 'Stop'
if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
  Write-Error "Node.js 20+ belum terpasang. Pasang dari https://nodejs.org lalu jalankan lagi. / Node.js 20+ is not installed."
  exit 1
}
& node (Join-Path $PSScriptRoot 'bin/ai-starter.mjs') @args
exit $LASTEXITCODE
