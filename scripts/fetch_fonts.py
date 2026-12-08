#!/usr/bin/env python3
"""Download full unsubsetted fonts from Google Fonts, instantiate static weights for XeLaTeX, and verify diacritics."""
from __future__ import annotations

import tempfile
import urllib.request
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

ROOT = Path(__file__).resolve().parent.parent
FONTS_DIR = ROOT / "latex" / "shared" / "fonts"
FONTS_DIR.mkdir(parents=True, exist_ok=True)

DIRECT_URLS = {
    "InstrumentSerif-Regular.ttf": "https://github.com/google/fonts/raw/main/ofl/instrumentserif/InstrumentSerif-Regular.ttf",
    "InstrumentSerif-Italic.ttf": "https://github.com/google/fonts/raw/main/ofl/instrumentserif/InstrumentSerif-Italic.ttf",
}

VARIABLE_SOURCES = {
    "Inter": (
        "https://github.com/google/fonts/raw/main/ofl/inter/Inter%5Bopsz%2Cwght%5D.ttf",
        {
            "Inter-Light.ttf": {"opsz": 14, "wght": 300},
            "Inter-Regular.ttf": {"opsz": 14, "wght": 400},
            "Inter-Medium.ttf": {"opsz": 14, "wght": 500},
            "Inter-SemiBold.ttf": {"opsz": 14, "wght": 600},
        },
    ),
    "InterItalic": (
        "https://github.com/google/fonts/raw/main/ofl/inter/Inter-Italic%5Bopsz%2Cwght%5D.ttf",
        {
            "Inter-Italic.ttf": {"opsz": 14, "wght": 400},
        },
    ),
    "NotoSansDevanagari": (
        "https://github.com/google/fonts/raw/main/ofl/notosansdevanagari/NotoSansDevanagari%5Bwdth%2Cwght%5D.ttf",
        {
            "NotoSansDevanagari-Regular.ttf": {"wdth": 100, "wght": 400},
            "NotoSansDevanagari-Bold.ttf": {"wdth": 100, "wght": 600},
        },
    ),
}


def download_bytes(url: str) -> bytes:
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(req, timeout=60) as resp:
        return resp.read()


def main() -> None:
    for filename, url in DIRECT_URLS.items():
        dest = FONTS_DIR / filename
        if not dest.exists() or dest.stat().st_size < 10_000:
            print(f"[dl] {filename}")
            dest.write_bytes(download_bytes(url))
        else:
            print(f"[ok] {filename}")

    with tempfile.TemporaryDirectory() as tmpdir:
        for group, (url, targets) in VARIABLE_SOURCES.items():
            print(f"[dl-var] {group}")
            var_path = Path(tmpdir) / f"{group}.ttf"
            var_path.write_bytes(download_bytes(url))
            var_font = TTFont(var_path)
            for out_name, axes in targets.items():
                static_font = instancer.instantiateVariableFont(var_font, axes)
                out_path = FONTS_DIR / out_name
                static_font.save(out_path)
                print(f"[instanced] {out_name} ({out_path.stat().st_size} bytes)")

    # Remove unused subsetted leftovers if any
    for stale in ["CormorantGaramond-Regular.ttf", "CormorantGaramond-SemiBold.ttf", "CormorantGaramond-Italic.ttf",
                  "SourceSerif4-Regular.ttf", "SourceSerif4-SemiBold.ttf", "SourceSerif4-Italic.ttf"]:
        p = FONTS_DIR / stale
        if p.exists():
            p.unlink()

    needed = {"ā": 0x0101, "ñ": 0x00F1, "ś": 0x015B, "ū": 0x016B, "×": 0x00D7, "—": 0x2014}
    for ttf_name in ["InstrumentSerif-Regular.ttf", "Inter-Regular.ttf", "Inter-Medium.ttf", "Inter-SemiBold.ttf"]:
        font = TTFont(FONTS_DIR / ttf_name)
        cmap = font.getBestCmap() or {}
        missing = [ch for ch, cp in needed.items() if cp not in cmap]
        print(f"[glyphs] {ttf_name}: missing={missing}")


if __name__ == "__main__":
    main()
