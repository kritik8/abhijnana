#!/usr/bin/env python3
"""Generate vector PDF charts for LaTeX deck & report from /content/content.json."""
from __future__ import annotations

import json
from pathlib import Path
import matplotlib as mpl
import matplotlib.pyplot as plt
from matplotlib import font_manager

ROOT = Path(__file__).resolve().parent.parent
CONTENT_PATH = ROOT / "content" / "content.json"
FIG_DIR = ROOT / "latex" / "shared" / "figures"
FONTS_DIR = ROOT / "latex" / "shared" / "fonts"
FIG_DIR.mkdir(parents=True, exist_ok=True)

# Palette from design system
BG = "#F6F3EE"
CARD = "#FFFDF9"
INK = "#16140F"
MUTED = "#76716A"
LINE = "#DDD7CC"
ACCENT = "#C2410C"
SAFE = "#3F7D58"
AUGMENTED = "#B7791F"
AT_RISK = "#B4443A"


def configure_fonts() -> None:
    for fname in ["Inter-Regular.ttf", "Inter-Medium.ttf", "Inter-SemiBold.ttf", "InstrumentSerif-Regular.ttf"]:
        p = FONTS_DIR / fname
        if p.exists():
            font_manager.fontManager.addfont(str(p))
    mpl.rcParams["font.family"] = "Inter"
    mpl.rcParams["axes.edgecolor"] = LINE
    mpl.rcParams["axes.linewidth"] = 0.8
    mpl.rcParams["pdf.fonttype"] = 42


def make_plfs_chart() -> None:
    labels = [
        "Non-agri workers in informal\nsector (2022–23, SDG 8.3.1)",
        "Women non-agri workers in\ninformal enterprises (2023–24)",
        "Total workforce in\nself-employment (2023–24)",
        "Regular wage non-agri workers\nwith no written contract (2023–24)",
    ]
    values = [74.3, 61.0, 58.4, 58.2]
    colors = [ACCENT, INK, INK, MUTED]

    fig, ax = plt.subplots(figsize=(7.6, 3.8), dpi=300)
    fig.patch.set_facecolor(CARD)
    ax.set_facecolor(CARD)

    y_pos = list(range(len(labels)))[::-1]
    bars = ax.barh(y_pos, values, height=0.52, color=colors, edgecolor="none")

    ax.set_yticks(y_pos)
    ax.set_yticklabels(labels, fontsize=9.2, color=INK)
    ax.set_xlim(0, 92)
    ax.set_xlabel("Percentage (%)", fontsize=9, color=MUTED)
    ax.grid(axis="x", color=LINE, linestyle="-", linewidth=0.6, alpha=0.8)
    ax.set_axisbelow(True)
    ax.spines["top"].set_visible(False)
    ax.spines["right"].set_visible(False)
    ax.tick_params(colors=MUTED, labelsize=8.5)

    for bar, val in zip(bars, values):
        suffix = "%" if val != 61.0 else "% (approx.)"
        ax.text(
            val + 1.4,
            bar.get_y() + bar.get_height() / 2,
            f"{val:.1f}{suffix}" if val != 61.0 else "~61%",
            va="center",
            fontsize=9.5,
            fontweight="semibold",
            color=INK,
        )

    ax.set_title(
        "India’s Informality & Paper-Proof Gap (Official PLFS Indicators)",
        loc="left",
        fontsize=11.5,
        fontweight="semibold",
        color=INK,
        pad=14,
    )
    fig.text(
        0.02,
        0.015,
        "Source: NSO, MoSPI Periodic Labour Force Survey (PLFS) Annual Reports (2022–23 & 2023–24).",
        fontsize=7.6,
        color=MUTED,
    )
    plt.tight_layout(rect=[0, 0.05, 1, 1])
    fig.savefig(FIG_DIR / "plfs_scale.pdf", format="pdf")
    plt.close(fig)


def make_task_exposure_chart(data: dict) -> None:
    trades = data["taskExposure"]["trades"]
    names = [t["trade"].replace(" & ", "\n& ") for t in trades]
    safe_counts = [sum(1 for x in t["tasks"] if x["exposure"] == "safe") for t in trades]
    aug_counts = [sum(1 for x in t["tasks"] if x["exposure"] == "augmented") for t in trades]
    risk_counts = [sum(1 for x in t["tasks"] if x["exposure"] == "at_risk") for t in trades]

    fig, ax = plt.subplots(figsize=(7.6, 3.9), dpi=300)
    fig.patch.set_facecolor(CARD)
    ax.set_facecolor(CARD)

    y = list(range(len(names)))[::-1]
    ax.barh(y, safe_counts, height=0.52, color=SAFE, label="Safe (Human Craft)")
    ax.barh(y, aug_counts, left=safe_counts, height=0.52, color=AUGMENTED, label="Augmented (AI-Assisted)")
    left_risk = [s + a for s, a in zip(safe_counts, aug_counts)]
    ax.barh(y, risk_counts, left=left_risk, height=0.52, color=AT_RISK, label="At Risk (Routine Admin)")

    ax.set_yticks(y)
    ax.set_yticklabels(names, fontsize=8.8, color=INK)
    ax.set_xlim(0, 6)
    ax.set_xticks([0, 1, 2, 3, 4, 5])
    ax.set_xlabel("Number of Core Tasks in Sample Profile", fontsize=9, color=MUTED)
    ax.grid(axis="x", color=LINE, linestyle="-", linewidth=0.6, alpha=0.8)
    ax.set_axisbelow(True)
    ax.spines["top"].set_visible(False)
    ax.spines["right"].set_visible(False)
    ax.tick_params(colors=MUTED, labelsize=8.5)

    for yi, s, a, r in zip(y, safe_counts, aug_counts, risk_counts):
        if s:
            ax.text(s / 2, yi, str(s), ha="center", va="center", color="white", fontsize=8.8, fontweight="semibold")
        if a:
            ax.text(s + a / 2, yi, str(a), ha="center", va="center", color="white", fontsize=8.8, fontweight="semibold")
        if r:
            ax.text(s + a + r / 2, yi, str(r), ha="center", va="center", color="white", fontsize=8.8, fontweight="semibold")

    ax.legend(
        frameon=False,
        loc="upper right",
        bbox_to_anchor=(1.0, 1.13),
        ncol=3,
        fontsize=8.2,
    )
    ax.set_title(
        "Task-Level AI Exposure Across 5 Informal Trades (Illustrative)",
        loc="left",
        fontsize=11.5,
        fontweight="semibold",
        color=INK,
        pad=24,
    )
    fig.text(
        0.02,
        0.015,
        "Illustrative sample from curated NCO-2015 / NSQF taxonomy profiles; every tag includes a plain-language reason.",
        fontsize=7.6,
        color=MUTED,
    )
    plt.tight_layout(rect=[0, 0.05, 1, 0.96])
    fig.savefig(FIG_DIR / "task_exposure_illustrative.pdf", format="pdf")
    plt.close(fig)


def make_evaluation_framework_chart() -> None:
    pillars = [
        "Extraction Precision\n(NCO/NSQF Match)",
        "Worker Edit &\nConfirmation Rate",
        "Audio Comprehension\n(Hindi & English)",
        "Subgroup Parity\n(Gender & Dialect)",
    ]
    targets = [100, 100, 100, 100]  # Planned evaluation axes (100% benchmark coverage)

    fig, ax = plt.subplots(figsize=(7.6, 3.3), dpi=300)
    fig.patch.set_facecolor(CARD)
    ax.set_facecolor(CARD)

    x = range(len(pillars))
    ax.bar(x, targets, width=0.45, color=BG, edgecolor=LINE, linewidth=1.2)
    # Accent marker caps representing evaluation gates to be measured
    for xi in x:
        ax.plot([xi - 0.225, xi + 0.225], [85, 85], color=ACCENT, linewidth=2.2)
        ax.text(xi, 50, "TO MEASURE\nIN PILOT", ha="center", va="center", fontsize=8.0, fontweight="semibold", color=MUTED)
        ax.text(xi, 90, "Benchmark Target", ha="center", va="bottom", fontsize=7.5, color=ACCENT)

    ax.set_xticks(list(x))
    ax.set_xticklabels(pillars, fontsize=8.5, color=INK)
    ax.set_ylim(0, 115)
    ax.set_yticks([])
    for s in ["top", "right", "left"]:
        ax.spines[s].set_visible(False)

    ax.set_title(
        "Evaluation & Audit Framework (Planned Metrics — No Fabricated Scores)",
        loc="left",
        fontsize=11.0,
        fontweight="semibold",
        color=INK,
        pad=12,
    )
    fig.text(
        0.02,
        0.02,
        "Note: Quantitative pilot scores will be populated only after controlled field testing across 5 trades.",
        fontsize=7.6,
        color=MUTED,
    )
    plt.tight_layout(rect=[0, 0.06, 1, 1])
    fig.savefig(FIG_DIR / "impact_framework.pdf", format="pdf")
    plt.close(fig)


def main() -> None:
    data = json.loads(CONTENT_PATH.read_text(encoding="utf-8"))
    configure_fonts()
    make_plfs_chart()
    make_task_exposure_chart(data)
    make_evaluation_framework_chart()
    print(f"[ok] Generated figures in {FIG_DIR}")


if __name__ == "__main__":
    main()
