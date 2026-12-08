# CONTEXT.md — Abhijñāna: Hackathon Showcase Site + LaTeX Idea Deck

Place this file in the repo root. If your editor looks for a specific name, copy it to `AGENTS.md` (Antigravity and most agents) or `CLAUDE.md` (Claude Code). Read it fully before writing any code.

---

## 1. Who and why

- **Event:** FITT × Microsoft AI Hackathon, under **Unnati AI 2.0**, delivered by **FITT, IIT Delhi** in partnership with Microsoft.
- **Theme (ours):** *AI-Powered Workforce Transformation: Building an Inclusive Future of Work.*
- **Team:** Rashmi, Shardul, Shalini (2–4 allowed).
- **Dates:** Application closes **10 Dec 2026, 11:00 p.m. IST**. On-site hackathon **16–18 Dec 2026** (25 teams on-site, 10 finalists, 4 winners).
- **Application needs:** idea title (80 chars), short description (250 chars), **idea deck as PDF, max 10 MB**, team details.
- **Judges** see: the form, the PDF deck, and a link to our website. First impression matters. Be minimal, classy, and substantive.

## 2. The idea

**Project name (final):** **Abhijñāna** (अभिज्ञान). ASCII form for URLs, repo, package names and filenames: `abhijnana`. Display form with diacritics: `Abhijñāna`. Keep the name in ONE config constant (`site.config.ts` and `\newcommand{\projname}{Abhijñāna}` in LaTeX).
**Meaning:** in Sanskrit, *abhijñāna* is recognition, a token by which a person is recognised. **Tagline (default):** “Be recognised for what you know.” Alternate: “A passport of skill, spoken into existence.”

**One-liner:** A voice-first AI skill passport for India’s informal workers. They speak about their day; AI agents extract skills, score **task-level** AI exposure, build a reskilling path, and issue a **QR-verifiable skill card**.

**Problem.** Most of India’s workforce is informal (masons, tailors, delivery riders, domestic workers, kirana staff). They have real skills but no paper proof, so they cannot access better jobs or credit. Reskilling tools assume English literacy and long forms. Nobody tells them which *tasks* in their work AI will change.

**Who is usually left out (our inclusion angle):** low-literacy workers, vernacular speakers, home-based women workers, persons with disabilities.

**Pipeline:**
1. Voice input (Web Speech API; Hindi + English) → transcript
2. **Skill Extractor agent** → structured skills/tasks mapped to a small occupation taxonomy (NCO/NSQF-style, curated JSON file)
3. **Task Exposure agent** → each task labelled `safe | augmented | at_risk` with a one-line reason
4. **Reskilling Path agent** → 2–3 adjacent higher-value roles + a micro-learning plan (simple language, audio playback)
5. **Skill Card** → shareable image/PDF with QR to a verification page (signed JSON)
6. **Employer module** → paste a job description; AI flags exclusionary requirements (“graduate only”, gendered language) and rewrites skills-first

**Differentiators:** task-level (not job-level) AI exposure; voice-first inclusion; verifiable portable credential; employer-side bias fix; human-in-the-loop confirmation; no model training needed.

**Responsible AI:** explicit consent, deletable data, worker confirms every extracted skill, bias audits across gender/dialect/occupation, transparent “why” on every label, no sensitive-attribute inference.

**Truthfulness rule (hard):** NEVER invent statistics, quotes, user counts, partnerships or testimonials. Any number must carry a source or be marked `[VERIFY: source]` in the text and listed in the final requirements. Sample data on screen must be labelled “Illustrative”. Do not imply endorsement by Microsoft, FITT or IIT Delhi beyond “Submitted to the FITT × Microsoft AI Hackathon”.

## 2a. The name story (use it, tastefully, to leave an impression)

Kālidāsa’s play **Abhijñānaśākuntalam** (अभिज्ञानशाकुन्तलम्, “Shakuntala recognised by the token”) turns on a ring. Under a curse, King Dushyanta fails to recognise Shakuntala, his own wife, until the ring he gave her, the *abhijñāna*, is found and he remembers. The ring is what makes a person seen.

**Signature line (use verbatim, or trim, never embellish):**
> In Kālidāsa’s *Abhijñānaśākuntalam*, a ring of recognition, an *abhijñāna*, is what lets a person be seen for who they are. India’s informal workers carry great skill but no ring. Abhijñāna is that ring, made of their own voice.

**Short form:** “Every worker deserves an *abhijñāna*: a token that says, ‘I know this, and I can prove it.’”

**Placement (all three, do not overdo it):**
1. Website: a quiet full-height “Why Abhijñāna” section right after the hero (large Devanagari **अभिज्ञान** fading into the Latin wordmark, the signature line revealed word by word on scroll, a thin ring motif that draws itself as an SVG circle and later becomes the skill card’s QR frame). Footer carries the short form.
2. Deck: one dedicated slide “Why the name” after the title slide, plus the short form on the closing slide.
3. Report: a short epigraph on the cover/first page and a paragraph in the introduction.

**Rules:** do NOT invent or paraphrase verses from the play and do NOT put any Sanskrit verse in quotation marks unless the team supplies and verifies it. Refer only to the well-known plot point above. Keep the tone respectful, not decorative. Devanagari set in Noto Serif/Sans Devanagari. Check that the chosen display serif has glyphs for `ā` and `ñ`; if Instrument Serif lacks them, use the nearest serif that has them (e.g. Source Serif 4 or Cormorant Garamond) for all diacritic text, consistently.

## 2b. Code repository

- **Remote:** https://github.com/kritik8/abhijnana.git (all code lives here; this repo is the single deliverable codebase).
- **First actions:** clone or open it, run `git status`, `git log --oneline -10` and list the tree. Treat anything already in the repo as the team’s work: do not delete or overwrite it. Adapt this plan to what exists (if it is empty, start from the layout in §4).
- **Branching:** work on `main` unless branch protection or existing history says otherwise; small, meaningful commits; never force-push; never rewrite history.
- **Hygiene:** add `.gitignore` (node, Next, LaTeX build artefacts such as `*.aux *.log *.out *.toc *.nav *.snm *.fls *.fdb_latexmk`, `.env*`), commit `.env.example` with variable names only. Commit final PDFs under `/latex/dist/`.
- **Deploy:** Vercel project linked to this repo, root directory `web`, framework Next.js. Production branch `main`. Report the live URL.
- **README:** project name and meaning, one-paragraph pitch, live URL, how to run (`pnpm i && pnpm dev` inside `/web`), how to build PDFs, environment variables, repo layout, team, hackathon credit.

## 3. Deliverables

| # | Deliverable | Output |
|---|---|---|
| A | Scroll-driven showcase website, deployed | `/web` (Next.js) in the GitHub repo, live URL on Vercel |
| B | Idea deck, LaTeX Beamer 16:9, very detailed | `/latex/dist/abhijnana-deck.pdf` (≤ 10 MB) |
| C | Detailed document version of the same content | `/latex/dist/abhijnana-report.pdf` |
| D | Final requirements checklist | printed at the end of the run (see §9) |

Single source of truth for content: `/content/content.json` (copy, labels, sample data, taxonomy sample). Both the website and the LaTeX files read from it (generate `.tex` snippets from the JSON with a small script) so facts never drift.

## 4. Repo layout

```
/content/content.json        # all copy and sample data
/assets/logos/               # team, FITT IIT Delhi, Unnati AI, (Microsoft only if allowed)
/assets/icons/               # Lucide SVGs
/assets/img/                 # generated illustrations
/web/                        # Next.js app
/latex/shared/               # theme, palette, macros, generated figures
/latex/deck/deck.tex
/latex/dist/                 # final PDFs committed here
/latex/report/report.tex
/scripts/                    # content→tex, figures (matplotlib), build
README.md
```

## 5. Design system (both web and LaTeX)

- **Mood:** editorial, quiet, warm; generous whitespace; huge serif headlines; thin hairlines; one accent colour.
- **Palette (light):** bg `#F6F3EE`, ink `#16140F`, muted `#76716A`, line `#DDD7CC`, card `#FFFDF9`, accent `#C2410C`, safe `#3F7D58`, augmented `#B7791F`, at-risk `#B4443A`.
- **Palette (dark):** bg `#0F0E0C`, ink `#F1EDE6`, accent `#FB923C`. Web supports both via CSS variables; LaTeX uses light only.
- **Type:** Display **Instrument Serif**; body **Inter** (300/400/500); Devanagari **Noto Sans Devanagari**. In LaTeX use the same families via `fontspec` (XeLaTeX/LuaLaTeX) with fallbacks.
- **Icons:** Lucide (web, SVG), FontAwesome 5 (`fontawesome5` package) or exported Lucide SVG→PDF (LaTeX). One stroke weight, no mixed icon sets in one view.
- **Logo rules:** use the supplied files only. Never redraw or recolour FITT/IIT Delhi/Microsoft logos. Keep clear space equal to logo height. Place: footer + title slide + closing slide. Provide a monochrome variant for dark mode (ask in requirements if missing).
- **Copy style:** short sentences, plain words, no buzzwords, no emojis.

## 6. Website spec (`/web`)

**Stack:** Next.js (App Router) + TypeScript + Tailwind; **GSAP + ScrollTrigger** for scroll choreography; **Lenis** for smooth scroll (sync with ScrollTrigger via `lenis.on('scroll', ScrollTrigger.update)` and `gsap.ticker`); optional Framer Motion for micro-interactions; `next/font` for fonts; deploy to **Vercel**.

**Scroll references to study (open them, note the techniques, do not copy visuals or code):**
- Lenis — https://lenis.darkroom.engineering (smooth-scroll feel, the baseline)
- GSAP ScrollTrigger demos — https://gsap.com/scroll (pinning, scrubbing, horizontal sections, text reveals)
- Apple product pages, e.g. https://www.apple.com/airpods-pro (scroll-scrubbed sequences, sticky narrative)
- Linear — https://linear.app (restrained, precise motion; typographic hierarchy)
- Stripe — https://stripe.com (gradient and diagram choreography, clarity)
- Lusion — https://lusion.co and Locomotive — https://locomotive.ca (editorial pacing, section transitions)
- Active Theory — https://activetheory.net (immersive scroll storytelling; take pacing ideas, not heaviness)
- Resend — https://resend.com (minimal dark-mode craft)
- Galleries to browse for layout ideas: https://www.awwwards.com, https://godly.website, https://land-book.com, https://minimal.gallery, https://www.siteinspire.com
- Original taste reference from the team: https://unifiersofjapan.framer.website/ (minimal Framer editorial style)

**Techniques to use (pick the best, avoid gimmick overload):**
1. Line-by-line / word-by-word headline reveal (masked, staggered).
2. Scroll-scrubbed paragraph where words move from muted to ink as you scroll.
3. Pinned section with a **horizontal track** for the 5-step solution.
4. **Sticky stacked cards** for problem gaps.
5. SVG **path drawing** (scrub) for the architecture diagram, nodes lighting up in sequence.
6. Clip-path image reveals and slow parallax on illustrations.
7. Interactive **task-exposure demo** (trade selector → animated bars with safe/augmented/at-risk).
8. Skill card that tilts on pointer move and flips to show the QR verification side.
9. Scroll progress line + section index (01–09) in the nav; active section highlight.
10. Subtle custom cursor on desktop only.

**Sections (in order):** Hero · **Why Abhijñāna** (§2a) · 01 Problem · 02 Who we include · 03 Solution (5 steps) · 04 Task-level AI exposure (interactive) · 05 Architecture · 06 Skill card · 07 Employer module (before/after job description rewrite) · 08 Impact metrics (to measure, no invented numbers) · 09 Responsible AI · 10 On-site 3-day plan · 11 Team (photos + roles) · Footer (logos: team, FITT IIT Delhi, Unnati AI 2.0; contact).

**Live demo (“Try it”) section, optional but high value:**
- `POST /api/analyze` calls **LiteLLM** (OpenAI-compatible) server-side. Env: `LITELLM_BASE_URL`, `LITELLM_API_KEY`, `LITELLM_MODEL`. NEVER expose the key to the client; never commit `.env`.
- Force structured JSON (response schema), validate with Zod, 20-second timeout, IP rate-limit, max input 800 chars.
- If the call fails or the key is missing, fall back to canned sample outputs with an “Illustrative” badge. The site must never show an error screen.
- Input via textarea + mic button (Web Speech API, `hi-IN` and `en-IN`); show a graceful message where unsupported.

**Quality bar:** Lighthouse ≥ 90 (perf, a11y, SEO); 60 fps on a mid phone; fully responsive from 360 px; `prefers-reduced-motion` disables pinning and scrubbing; keyboard navigable; contrast AA; OG image + meta; favicon; no layout shift from fonts; images lazy and optimised; total JS lean (dynamic-import heavy bits).

## 7. LaTeX spec

**Engine:** XeLaTeX or LuaLaTeX, built with `latexmk -xelatex` (also works on Overleaf). Provide `scripts/build.sh`.

**Shared theme (`/latex/shared/theme.sty`):** palette via `xcolor`, fonts via `fontspec`, Hindi via `polyglossia` + Noto Sans Devanagari (`\texthindi{}` for Devanagari strings), macros `\projname`, `\tagline`, label chips for safe/augmented/at-risk.

**B. Deck (`deck.tex`)** — Beamer, 16:9, custom minimal theme (no default Beamer chrome): thin top hairline, slide number bottom-right, logos bottom-left on title and closing only, big serif titles, lots of whitespace. Length 22–30 slides, each with a clear single message. Required slides: Title (wordmark Abhijñāna with अभिज्ञान, team logo, FITT IIT Delhi logo, “Submitted to FITT × Microsoft AI Hackathon, Unnati AI 2.0”) · **Why the name** (§2a) · Problem (human story first) · Scale (verified numbers only) · Who is left out · Solution overview · User journey storyboard (Meena the tailor, illustrative) · Voice-first UX · Skill Extractor details · Task Exposure method and rubric · Reskilling path · Skill Card + verification flow · Employer module · **Architecture diagram (TikZ)** · Data flow & privacy diagram · Tech stack · Taxonomy sample table · Evaluation plan (accuracy of extraction, bias audit, user comprehension test) · Impact metrics chart · Competitive landscape matrix · Responsible AI · Risks & mitigations · 3-day on-site plan (Gantt in TikZ) · Roadmap beyond hackathon · Team · Closing (short-form name line) + logos + QR to the website. PDF must be **≤ 10 MB** (compress images, vector figures where possible); check size in the build script and fail loudly if over.

**C. Report (`report.tex`)** — `article`/`scrartcl`, A4, same theme: cover, abstract, table of contents, all deck content expanded into prose (15–25 pages), figures with captions, a references section (real, verifiable sources only), appendix with prompts, JSON schemas and the taxonomy sample.

**Figures and graphics:**
- Architecture, flow, Gantt and card mock-ups: **TikZ** (vector).
- Charts: **pgfplots** or Matplotlib exported as PDF with the same palette and fonts. Charts that use illustrative data must say “Illustrative”.
- Icons: `fontawesome5` or Lucide SVG → PDF (`rsvg-convert`/Inkscape).
- Illustrations and images: generate with an image model available through LiteLLM if one exists, else produce clean vector illustrations; style = flat, warm, limited palette, no faces of real people, no stock-photo look. Alt text/captions for all.
- QR codes via the `qrcode` package pointing to the live site URL (variable in config).

## 8. Process rules for the agent

1. Plan first: print a short plan and the file tree, then build.
2. Build order: `content.json` → shared theme → website skeleton + design tokens → sections → live demo → deploy → deck → report → polish.
3. Commit in small steps. Keep `README.md` with run/build/deploy commands.
4. Test: run the site locally, check mobile widths, run Lighthouse; compile both PDFs without warnings; confirm deck size ≤ 10 MB.
5. Do not add dependencies that are not needed. Do not use localStorage for essential state. Do not hotlink assets; self-host.
6. If a required asset (logo, photo, key) is missing, use a clearly marked placeholder and add it to the requirements list. Do not fabricate official logos.

## 9. FINAL STEP — requirements report

When everything builds, print a section titled **“Requirements from you”** as a checklist, grouped and with exact file names and sizes where relevant. At minimum, check for:
- **Team logo** (SVG preferred; PNG ≥ 1000 px, transparent) + monochrome version
- **FITT, IIT Delhi logo** and **Unnati AI 2.0 logo** (official files, SVG/PNG, light + dark variants)
- **Microsoft logo** only if the organisers permit it; otherwise text “in partnership with Microsoft”
- Confirmation of the name rendering (**Abhijñāna** / अभिज्ञान), tagline choice, and **domain/handle availability** (e.g. abhijnana.in, social handles)
- **GitHub:** confirm push access to kritik8/abhijnana and whether to use `main` directly; Vercel connected to the repo
- Any **verified Sanskrit text** the team wants to quote from the play (otherwise none is used)
- **Team photos**, roles, one-line bios, optional LinkedIn/GitHub
- **Verified statistics** with sources (list every `[VERIFY]` found in the content)
- **Env vars:** `LITELLM_BASE_URL`, `LITELLM_API_KEY`, `LITELLM_MODEL`, and the names of image/voice models if available
- Vercel account/project and, optionally, a custom domain
- Whether this idea has been worked on before (form field 12), team skills (field 15), hackathon history (field 16)
- Contact email for the footer
- Any real user interview/pilot evidence the team has (otherwise leave as “planned”)
- Final decisions the agent could not make (palette tweaks, dark mode default, demo on/off)
