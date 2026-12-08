# Abhijñāna (अभिज्ञान)

**Meaning:** In Sanskrit, *abhijñāna* means recognition—a token by which a person is recognised.  
**Tagline:** *Be recognised for what you know.*  
**Live showcase:** `https://abhijnana.vercel.app` *(update once linked to your Vercel project)*

---

## Overview

**Abhijñāna** is a voice-first AI skill passport for India’s informal workers (masons, tailors, delivery riders, domestic workers, kirana staff). Workers speak naturally in Hindi or English about their daily work; grounded AI agents map those tasks to India’s NCO-2015 / NSQF occupation taxonomy, score **task-level** AI exposure (`Safe`, `Augmented`, `At Risk`) with plain-language explanations, generate an audio-friendly reskilling path, and issue a worker-confirmed, QR-verifiable skill card backed by signed JSON. On the hiring side, an employer module flags exclusionary gates (such as “graduate only” or gendered wording) and rewrites job descriptions skills-first.

---

## Repository Layout

```text
/content/
  content.json               # Single source of truth for web & LaTeX copy/data
  taxonomy.json              # Curated NCO-2015 / NSQF occupation & task lookup
/assets/
  logos/                     # Team emblem + FITT IIT Delhi / Unnati AI placeholders
  img/                       # Self-hosted flat vector editorial illustrations
/web/                        # Next.js (App Router) + TypeScript + GSAP + Lenis
/latex/
  shared/                    # theme.sty, self-hosted fonts, generated macros & PDFs
  deck/deck.tex              # 16:9 Beamer Idea Deck (27 slides)
  report/report.tex          # Detailed A4 Technical & Idea Report
  dist/                      # Compiled PDF deliverables (abhijnana-deck.pdf, abhijnana-report.pdf)
/scripts/
  fetch_fonts.py             # Downloads & instances static fonts for XeLaTeX/Matplotlib
  content_to_tex.py          # Syncs /content/content.json -> /latex/shared/generated_content.tex
  generate_figures.py        # Generates Matplotlib vector PDF charts
  build.sh / build.ps1       # Full LaTeX build + 10 MB deck size verification
```

---

## Running the Website (`/web`)

```bash
cd web
pnpm i
pnpm dev
```

Open `http://localhost:3000`.

### Production Build

```bash
cd web
pnpm build
pnpm start
```

### Environment Variables

Copy `.env.example` to `.env.local` (inside `/web` or root as configured on Vercel):

| Variable | Purpose |
|---|---|
| `LITELLM_BASE_URL` | OpenAI-compatible LiteLLM endpoint URL (server-side only) |
| `LITELLM_API_KEY` | LiteLLM API key (server-side only; never exposed to client) |
| `LITELLM_MODEL` | Model identifier used by `POST /api/analyze` |
| `NEXT_PUBLIC_SITE_URL` | Canonical public URL for QR verification links and OpenGraph |

If `LITELLM_BASE_URL` or `LITELLM_API_KEY` is omitted, `/api/analyze` falls back gracefully to deterministic NCO/NSQF taxonomy matching marked **Illustrative**.

---

## Building the LaTeX Deck & Report

Requires **XeLaTeX / latexmk** and **Python 3** with `matplotlib` (plus `fonttools` if re-running `fetch_fonts.py`). All fonts are self-hosted in `/latex/shared/fonts/` and also work on Overleaf.

**Linux / macOS:**
```bash
bash scripts/build.sh
```

**Windows (PowerShell):**
```powershell
powershell -ExecutionPolicy Bypass -File scripts/build.ps1
```

Outputs are written to:
- `latex/dist/abhijnana-deck.pdf` (verified ≤ 10 MB)
- `latex/dist/abhijnana-report.pdf`

---

## Team & Hackathon Credit

- **Team:** Rashmi, Shardul, Shalini
- **Submitted to:** FITT × Microsoft AI Hackathon, under **Unnati AI 2.0**, delivered by **FITT, IIT Delhi** in partnership with Microsoft
- **Theme:** *AI-Powered Workforce Transformation: Building an Inclusive Future of Work*
