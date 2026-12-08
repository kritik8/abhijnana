#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

echo "==> Syncing /content/content.json -> /latex/shared/generated_content.tex"
python3 scripts/content_to_tex.py || python scripts/content_to_tex.py

echo "==> Generating Matplotlib vector figures"
python3 scripts/generate_figures.py || python scripts/generate_figures.py

mkdir -p latex/dist

echo "==> Building Beamer Deck (deck.tex)"
(
  cd latex/deck
  latexmk -g -xelatex -interaction=nonstopmode -halt-on-error deck.tex
)
cp latex/deck/deck.pdf latex/dist/abhijnana-deck.pdf

# Enforce <= 10 MB limit for hackathon submission
DECK_BYTES=$(wc -c < latex/dist/abhijnana-deck.pdf | tr -d ' ')
MAX_BYTES=$((10 * 1024 * 1024))
echo "Deck PDF size: ${DECK_BYTES} bytes (limit: ${MAX_BYTES} bytes)"
if [ "$DECK_BYTES" -gt "$MAX_BYTES" ]; then
  echo "ERROR: abhijnana-deck.pdf exceeds 10 MB limit!" >&2
  exit 1
fi

echo "==> Building A4 Report (report.tex)"
(
  cd latex/report
  latexmk -g -xelatex -interaction=nonstopmode -halt-on-error report.tex
)
cp latex/report/report.pdf latex/dist/abhijnana-report.pdf

echo "==> Build complete:"
ls -lh latex/dist/
