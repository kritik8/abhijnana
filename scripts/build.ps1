$ErrorActionPreference = "Stop"

$RootDir = Split-Path -Parent $PSScriptRoot
Set-Location $RootDir

Write-Host "==> Syncing /content/content.json -> /latex/shared/generated_content.tex"
python scripts/content_to_tex.py

Write-Host "==> Generating Matplotlib vector figures"
python scripts/generate_figures.py

New-Item -ItemType Directory -Force -Path "latex/dist" | Out-Null

Write-Host "==> Building Beamer Deck (deck.tex)"
Push-Location "latex/deck"
try {
    latexmk -g -xelatex -interaction=nonstopmode -halt-on-error deck.tex
    if ($LASTEXITCODE -ne 0) { throw "deck.tex build failed" }
} finally {
    Pop-Location
}
Copy-Item "latex/deck/deck.pdf" "latex/dist/abhijnana-deck.pdf" -Force

$DeckSize = (Get-Item "latex/dist/abhijnana-deck.pdf").Length
$MaxBytes = 10 * 1024 * 1024
Write-Host "Deck PDF size: $DeckSize bytes (limit: $MaxBytes bytes)"
if ($DeckSize -gt $MaxBytes) {
    throw "ERROR: abhijnana-deck.pdf exceeds 10 MB limit!"
}

Write-Host "==> Building A4 Report (report.tex)"
Push-Location "latex/report"
try {
    latexmk -g -xelatex -interaction=nonstopmode -halt-on-error report.tex
    if ($LASTEXITCODE -ne 0) { throw "report.tex build failed" }
} finally {
    Pop-Location
}
Copy-Item "latex/report/report.pdf" "latex/dist/abhijnana-report.pdf" -Force

Write-Host "==> Build complete:"
Get-ChildItem "latex/dist" | Select-Object Name, Length
