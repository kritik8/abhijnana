#!/usr/bin/env python3
"""Generate LaTeX macros and tables from /content/content.json so deck and report never drift."""
from __future__ import annotations

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CONTENT_PATH = ROOT / "content" / "content.json"
OUT_PATH = ROOT / "latex" / "shared" / "generated_content.tex"
OUT_PATH.parent.mkdir(parents=True, exist_ok=True)


def tex_escape(text: str) -> str:
    replacements = [
        ("\\", r"\textbackslash{}"),
        ("&", r"\&"),
        ("%", r"\%"),
        ("$", r"\$"),
        ("#", r"\#"),
        ("_", r"\_"),
        ("{", r"\{"),
        ("}", r"\}"),
        ("~", r"\textasciitilde{}"),
        ("^", r"\textasciicircum{}"),
    ]
    out = text
    for src, dst in replacements:
        out = out.replace(src, dst)
    # Strip markdown-style inline backticks if present
    out = out.replace("`", "")
    return out


def wrap_exposure_chip(status: str) -> str:
    if status == "safe":
        return r"\chipSafe{Safe}"
    if status == "augmented":
        return r"\chipAugmented{Augmented}"
    return r"\chipAtRisk{At Risk}"


def main() -> None:
    data = json.loads(CONTENT_PATH.read_text(encoding="utf-8"))
    meta = data["meta"]
    name_story = data["nameStory"]
    lines: list[str] = [
        "% AUTO-GENERATED from /content/content.json by scripts/content_to_tex.py",
        "% Do not edit manually; update /content/content.json and re-run.",
        "",
        rf"\newcommand{{\projname}}{{{tex_escape(meta['projectName'])}}}",
        rf"\newcommand{{\projascii}}{{{tex_escape(meta['asciiName'])}}}",
        rf"\newcommand{{\projdevanagari}}{{\texthindi{{{meta['devanagariName']}}}}}",
        rf"\newcommand{{\tagline}}{{{tex_escape(meta['tagline'])}}}",
        rf"\newcommand{{\alttagline}}{{{tex_escape(meta['alternateTagline'])}}}",
        rf"\newcommand{{\oneliner}}{{{tex_escape(meta['oneLiner'])}}}",
        rf"\newcommand{{\eventname}}{{{tex_escape(meta['event']['name'])}}}",
        rf"\newcommand{{\programname}}{{{tex_escape(meta['event']['program'])}}}",
        rf"\newcommand{{\submissionnotice}}{{{tex_escape(meta['event']['submissionNotice'])}}}",
        rf"\newcommand{{\eventtheme}}{{{tex_escape(meta['event']['theme'])}}}",
        rf"\newcommand{{\liveurl}}{{{meta['liveUrl']}}}",
        rf"\newcommand{{\repourl}}{{{meta['repoUrl']}}}",
        rf"\newcommand{{\contactemail}}{{{meta['contactEmail']}}}",
        rf"\newcommand{{\signatureline}}{{{tex_escape(name_story['signatureLine'])}}}",
        rf"\newcommand{{\shortformline}}{{{tex_escape(name_story['shortForm'])}}}",
        rf"\newcommand{{\playdevanagari}}{{\texthindi{{{name_story['playSanskrit']}}}}}",
        "",
        "% Taxonomy sample rows",
        r"\newcommand{\taxonomyrows}{%",
    ]

    for row in data["taxonomySample"]:
        lines.append(
            f"  \\texttt{{{tex_escape(row['ncoCode'])}}} & "
            f"{tex_escape(row['nsqf'])} & "
            f"{tex_escape(row['occupation'])} & "
            f"{tex_escape(row['coreTasks'])} & "
            f"{tex_escape(row['adjacentRole'])} \\\\"
        )
    lines.append("}")
    lines.append("")

    # Meena Devi illustrative tasks rows
    tailor = next(t for t in data["taskExposure"]["trades"] if t["id"] == "tailor")
    lines.append("% Illustrative Tailor (Meena Devi) task exposure rows")
    lines.append(r"\newcommand{\meenataskrows}{%")
    for t in tailor["tasks"]:
        lines.append(
            f"  {tex_escape(t['task'])} & "
            f"{wrap_exposure_chip(t['exposure'])} & "
            f"{tex_escape(t['reason'])} \\\\"
        )
    lines.append("}")
    lines.append("")

    # Competitive landscape rows
    lines.append("% Competitive landscape rows")
    lines.append(r"\newcommand{\competitiverows}{%")
    for c in data["competitiveLandscape"]:
        sol = tex_escape(c["solution"])
        if c["solution"] == "Abhijñāna":
            sol = rf"\textbf{{{sol}}}"
        lines.append(
            f"  {sol} & "
            f"{tex_escape(c['voiceFirst'])} & "
            f"{tex_escape(c['taskExposure'])} & "
            f"{tex_escape(c['verifiableProof'])} & "
            f"{tex_escape(c['employerBiasFix'])} \\\\"
        )
    lines.append("}")
    lines.append("")

    # Verified scale stats
    lines.append("% Scale statistics rows")
    lines.append(r"\newcommand{\scalestatsrows}{%")
    for s in data["scaleStats"]:
        val = tex_escape(s["value"])
        lines.append(
            f"  \\textbf{{{val}}} & "
            f"{tex_escape(s['label'])} & "
            f"{tex_escape(s['source'])} \\\\"
        )
    lines.append("}")
    lines.append("")

    # References list
    lines.append("% References items")
    lines.append(r"\newcommand{\referenceitems}{%")
    for ref in data["references"]:
        lines.append(f"  \\item {tex_escape(ref['citation'])}")
    lines.append("}")

    OUT_PATH.write_text("\n".join(lines) + "\n", encoding="utf-8")
    print(f"[ok] Wrote {OUT_PATH}")


if __name__ == "__main__":
    main()
