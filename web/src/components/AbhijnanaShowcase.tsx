"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { ArrowDownRight, Shield, Calendar, Users, Mail, FileText, GitBranch } from "lucide-react";
import content from "@/data/content.json";
import { siteConfig } from "../../site.config";
import { Navigation } from "./Navigation";
import { CustomCursor } from "./CustomCursor";
import { TaskExposureDemo } from "./TaskExposureDemo";
import { ArchitectureDiagram } from "./ArchitectureDiagram";
import { SkillCardSection } from "./SkillCardSection";
import { LiveDemoSection } from "./LiveDemoSection";
import { EmployerSection } from "./EmployerSection";

gsap.registerPlugin(ScrollTrigger);

export function AbhijnanaShowcase() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] = useState("problem");
  const [progress, setProgress] = useState(0);

  const signatureWords = content.nameStory.signatureLine.split(" ");

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Smooth scroll with Lenis synced to ScrollTrigger
    let lenis: Lenis | null = null;
    let rafCallback: ((time: number) => void) | null = null;

    if (!prefersReduced) {
      lenis = new Lenis({
        lerp: 0.1,
        smoothWheel: true,
      });

      lenis.on("scroll", (e: { progress?: number }) => {
        ScrollTrigger.update();
        if (typeof e.progress === "number") {
          setProgress(e.progress);
        }
      });

      rafCallback = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(rafCallback);
      gsap.ticker.lagSmoothing(0);
    }

    const onNativeScroll = () => {
      if (prefersReduced) {
        const doc = document.documentElement;
        const max = doc.scrollHeight - doc.clientHeight;
        setProgress(max > 0 ? window.scrollY / max : 0);
      }
    };
    window.addEventListener("scroll", onNativeScroll, { passive: true });

    // Track active section in nav
    const sectionIds = [
      "problem",
      "solution",
      "exposure",
      "architecture",
      "skill-card",
      "employer",
      "trust",
    ];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    const ctx = gsap.context(() => {
      if (prefersReduced) return;

      // 1. Hero masked headline reveal
      gsap.from("[data-hero-reveal]", {
        y: 36,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: "power3.out",
      });

      // 2. Clip-path image reveals & subtle parallax
      gsap.utils.toArray<HTMLElement>("[data-clip-reveal]").forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: "inset(12% 0% 12% 0%)", opacity: 0.4 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 82%",
              end: "top 40%",
              scrub: 0.6,
            },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        gsap.to(el, {
          yPercent: -6,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      });

      // 3. Why Abhijñāna: Devanagari -> Latin fade, self-drawing ring, word-by-word scrub
      const whyRing = document.querySelector<SVGCircleElement>("[data-why-ring]");
      if (whyRing) {
        const len = 2 * Math.PI * 116;
        gsap.set(whyRing, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(whyRing, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: "#why-abhijnana",
            start: "top 70%",
            end: "center center",
            scrub: 0.6,
          },
        });
      }

      gsap.to("[data-why-dev]", {
        opacity: 0.25,
        y: -8,
        scrollTrigger: {
          trigger: "#why-abhijnana",
          start: "top 55%",
          end: "center center",
          scrub: true,
        },
      });

      gsap.fromTo(
        "[data-why-word]",
        { color: "var(--muted)", opacity: 0.45 },
        {
          color: "var(--ink)",
          opacity: 1,
          stagger: 0.04,
          scrollTrigger: {
            trigger: "[data-why-para]",
            start: "top 78%",
            end: "bottom 55%",
            scrub: true,
          },
        }
      );

      // 4. Desktop pinned horizontal track for 03 Solution
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        const track = document.querySelector<HTMLElement>("[data-solution-track]");
        const wrapper = document.querySelector<HTMLElement>("[data-solution-pin]");
        if (track && wrapper) {
          const getScrollAmount = () => -(track.scrollWidth - wrapper.clientWidth + 40);
          gsap.to(track, {
            x: getScrollAmount,
            ease: "none",
            scrollTrigger: {
              trigger: wrapper,
              pin: true,
              scrub: 0.8,
              start: "top 12%",
              end: () => `+=${Math.max(600, track.scrollWidth - wrapper.clientWidth)}`,
              invalidateOnRefresh: true,
            },
          });
        }
      });

      // 5. Architecture SVG path draw + sequential node highlight
      const archPath = document.querySelector<SVGPathElement>("[data-arch-path]");
      if (archPath) {
        gsap.to(archPath, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: "#architecture",
            start: "top 65%",
            end: "center center",
            scrub: 0.6,
          },
        });
      }

      gsap.utils.toArray<HTMLElement>("[data-arch-node]").forEach((node, idx) => {
        gsap.from(node, {
          y: 20,
          opacity: 0.35,
          duration: 0.5,
          delay: idx * 0.06,
          scrollTrigger: {
            trigger: "#architecture",
            start: "top 68%",
          },
        });
      });
    }, rootRef);

    return () => {
      ctx.revert();
      observer.disconnect();
      window.removeEventListener("scroll", onNativeScroll);
      if (rafCallback) gsap.ticker.remove(rafCallback);
      lenis?.destroy();
    };
  }, []);

  return (
    <div ref={rootRef} id="top" className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <CustomCursor />
      <Navigation activeId={activeId} progress={progress} />

      <main>
        {/* ── HERO ─────────────────────────────────────────────────────────────── */}
        <section className="mx-auto max-w-7xl px-5 pb-20 pt-14 md:px-10 md:pb-28 md:pt-20">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p
                data-hero-reveal
                className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--accent)]"
              >
                {content.hero.eyebrow}
              </p>

              <h1
                data-hero-reveal
                className="mt-5 font-display text-5xl leading-[0.98] tracking-tight sm:text-7xl lg:text-[5.25rem]"
              >
                {content.hero.headline}
              </h1>

              <p
                data-hero-reveal
                className="mt-6 max-w-xl text-base leading-relaxed text-[var(--muted)] md:text-lg"
              >
                {content.meta.oneLiner}
              </p>

              <div data-hero-reveal className="mt-9 flex flex-wrap items-center gap-3.5">
                <a
                  href="#try-it"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-6 py-3 text-xs font-medium text-[var(--bg)] transition-opacity hover:opacity-90"
                >
                  {content.hero.secondaryCta}
                  <ArrowDownRight className="h-4 w-4" />
                </a>
                <a
                  href="#why-abhijnana"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--card)] px-6 py-3 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  {content.hero.primaryCta}
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div
                data-clip-reveal
                data-parallax
                className="overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--card)] p-2 shadow-sm"
              >
                <img
                  src="/assets/img/voice-ring.svg"
                  alt="Editorial illustration showing spoken voice waveforms transforming into a signet ring token"
                  className="h-auto w-full rounded-lg"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ── WHY ABHIJÑĀNA (§2a) ──────────────────────────────────────────────── */}
        <section
          id="why-abhijnana"
          className="hairline-t relative flex min-h-[90vh] items-center py-24 md:py-32"
        >
          <div className="mx-auto max-w-5xl px-5 text-center md:px-10">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--accent)]">
              {content.nameStory.sectionTitle}
            </p>

            {/* Ring motif + Devanagari fading into Latin wordmark */}
            <div className="relative mx-auto mt-10 flex h-64 w-64 items-center justify-center">
              <svg
                viewBox="0 0 260 260"
                className="absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <circle
                  cx="130"
                  cy="130"
                  r="116"
                  fill="none"
                  stroke="var(--line)"
                  strokeWidth="1"
                />
                <circle
                  data-why-ring
                  cx="130"
                  cy="130"
                  r="116"
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="2"
                  transform="rotate(-90 130 130)"
                />
                <circle cx="130" cy="14" r="4.5" fill="var(--accent)" />
              </svg>

              <div className="relative z-10 flex flex-col items-center">
                <span
                  data-why-dev
                  className="font-devanagari text-4xl font-medium text-[var(--accent)] md:text-5xl"
                >
                  {siteConfig.devanagariName}
                </span>
                <span className="mt-2 font-display text-5xl tracking-tight text-[var(--ink)] md:text-6xl">
                  {siteConfig.projectName}
                </span>
              </div>
            </div>

            {/* Word-by-word scrubbed signature line */}
            <p
              data-why-para
              className="mx-auto mt-12 max-w-3xl font-display text-2xl leading-[1.35] tracking-tight sm:text-3xl md:text-4xl"
            >
              {signatureWords.map((word, i) => (
                <span key={`${word}-${i}`} data-why-word className="inline-block mr-[0.26em]">
                  {word}
                </span>
              ))}
            </p>
          </div>
        </section>

        {/* ── 01 PROBLEM & WHO WE INCLUDE ─────────────────────────────────────── */}
        <section id="problem" className="hairline-t py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-5 md:px-10">
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:sticky lg:top-24 lg:col-span-5 lg:self-start">
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--accent)]">
                  01 · Problem &amp; Inclusion
                </p>
                <h2 className="mt-3 font-display text-4xl leading-[1.05] tracking-tight md:text-5xl">
                  {content.problem.title}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[var(--muted)] md:text-base">
                  {content.problem.lead}
                </p>

                {/* Verified PLFS Scale Metrics */}
                <div className="mt-7 grid grid-cols-3 gap-2.5">
                  {content.scaleStats.slice(0, 3).map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-lg border border-[var(--line)] bg-[var(--card)] p-3.5"
                    >
                      <div className="font-display text-2xl text-[var(--accent)] md:text-3xl">
                        {stat.value}
                      </div>
                      <p className="mt-1 text-[10px] leading-snug text-[var(--muted)]">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
                <p className="mt-2 text-[10px] text-[var(--muted)]">
                  Source: MoSPI Periodic Labour Force Survey (2022–23 &amp; 2023–24).
                </p>

                {/* Designed for */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {content.inclusion.groups.map((g) => (
                    <span
                      key={g.title}
                      title={g.design}
                      className="rounded-full border border-[var(--line)] bg-[var(--card)] px-3 py-1 text-[11px] font-medium text-[var(--ink)]"
                    >
                      {g.title}
                    </span>
                  ))}
                </div>
              </div>

              {/* Sticky stacked problem gap cards (concise) */}
              <div className="space-y-4 lg:col-span-7">
                {content.problem.gaps.map((gap, idx) => (
                  <div
                    key={gap.index}
                    className="rounded-xl border border-[var(--line)] bg-[var(--card)] p-6 shadow-sm lg:sticky"
                    style={{ top: `${6 + idx * 1.2}rem` }}
                  >
                    <span className="font-mono text-[11px] font-semibold text-[var(--accent)]">
                      GAP {gap.index}
                    </span>
                    <h3 className="mt-2 font-display text-2xl text-[var(--ink)] md:text-3xl">
                      {gap.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                      {gap.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── 02 SOLUTION (Pinned horizontal track on desktop) ─────────────────── */}
        <section id="solution" className="hairline-t py-20 md:py-24">
          <div data-solution-pin className="mx-auto max-w-7xl overflow-hidden px-5 md:px-10">
            <div className="max-w-2xl">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--accent)]">
                02 · Solution
              </p>
              <h2 className="mt-3 font-display text-4xl leading-[1.05] tracking-tight md:text-5xl">
                {content.solution.title}
              </h2>
            </div>

            <div
              data-solution-track
              className="mt-10 grid gap-4 lg:flex lg:w-max lg:flex-row lg:gap-5"
            >
              {content.solution.steps.map((s) => (
                <article
                  key={s.step}
                  className="flex flex-col justify-between rounded-xl border border-[var(--line)] bg-[var(--card)] p-6 lg:w-[300px] lg:shrink-0"
                >
                  <div>
                    <div className="flex items-center justify-between pb-3 hairline-b">
                      <span className="font-mono text-xs font-semibold text-[var(--accent)]">
                        STEP {s.step}
                      </span>
                      <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
                    </div>
                    <h3 className="mt-4 font-display text-2xl text-[var(--ink)]">
                      {s.name}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--muted)]">
                      {s.summary}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── 04 TASK-LEVEL AI EXPOSURE (Interactive) ─────────────────────────── */}
        <TaskExposureDemo />

        {/* ── 05 ARCHITECTURE (Scrubbed SVG Path + Tech Stack) ────────────────── */}
        <ArchitectureDiagram />

        {/* ── 06 SKILL CARD (Tilt + Flip to QR) ───────────────────────────────── */}
        <SkillCardSection />

        {/* ── LIVE DEMO ("TRY IT") ────────────────────────────────────────────── */}
        <LiveDemoSection />

        {/* ── 07 EMPLOYER MODULE ──────────────────────────────────────────────── */}
        <EmployerSection />

        {/* ── 07 TRUST, METRICS & 3-DAY PLAN (Compact Grid) ───────────────────── */}
        <section id="trust" className="hairline-t py-20 md:py-24">
          <div className="mx-auto max-w-7xl px-5 md:px-10">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--accent)]">
              07 · Trust, Metrics &amp; Execution
            </p>
            <h2 className="mt-3 font-display text-4xl leading-[1.05] tracking-tight md:text-5xl">
              Built responsibly, measured honestly.
            </h2>

            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {/* Responsible AI */}
              <div className="rounded-xl border border-[var(--line)] bg-[var(--card)] p-6">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                  <Shield className="h-3.5 w-3.5" />
                  <span>Responsible AI</span>
                </div>
                <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-[var(--muted)]">
                  {content.responsibleAi.pillars.map((p) => (
                    <li key={p.title}>
                      <strong className="font-medium text-[var(--ink)]">{p.title}:</strong>{" "}
                      {p.detail}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Pilot Metrics (zero fabricated numbers) */}
              <div className="rounded-xl border border-[var(--line)] bg-[var(--card)] p-6">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                  <FileText className="h-3.5 w-3.5" />
                  <span>Pilot Metrics (To Measure)</span>
                </div>
                <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-[var(--muted)]">
                  {content.impactMetrics.metrics.map((m) => (
                    <li key={m.metric}>
                      <strong className="font-medium text-[var(--ink)]">{m.metric}:</strong>{" "}
                      {m.target}
                    </li>
                  ))}
                </ul>
              </div>

              {/* 3-Day On-Site Plan */}
              <div className="rounded-xl border border-[var(--line)] bg-[var(--card)] p-6">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                  <Calendar className="h-3.5 w-3.5" />
                  <span>3-Day IIT Delhi Plan</span>
                </div>
                <div className="mt-4 space-y-3 text-xs leading-relaxed text-[var(--muted)]">
                  {content.onsitePlan.days.map((d) => (
                    <div key={d.day}>
                      <p className="font-medium text-[var(--ink)]">
                        {d.day} · {d.focus}
                      </p>
                      <p className="mt-0.5">{d.tasks[0]}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ── FOOTER ────────────────────────────────────────────────────────────── */}
      <footer className="hairline-t bg-[var(--card)] py-16">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <div className="flex flex-col justify-between gap-8 pb-10 hairline-b md:flex-row md:items-end">
            <div className="max-w-xl">
              <div className="flex items-baseline gap-2.5">
                <span className="font-display text-3xl text-[var(--ink)]">
                  {siteConfig.projectName}
                </span>
                <span className="font-devanagari text-sm text-[var(--accent)]">
                  {siteConfig.devanagariName}
                </span>
              </div>
              <p className="mt-3 font-display text-xl italic text-[var(--ink)]">
                “{content.nameStory.shortForm}”
              </p>
              <p className="mt-2 text-xs text-[var(--muted)]">
                {content.meta.event.submissionNotice} · Delivered by {content.meta.event.organiser}.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 text-xs">
              <a
                href={`mailto:${siteConfig.contactEmail}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] px-3.5 py-2 text-[var(--ink)] hover:border-[var(--accent)]"
              >
                <Mail className="h-3.5 w-3.5" />
                {siteConfig.contactEmail}
              </a>
              <a
                href={siteConfig.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] px-3.5 py-2 text-[var(--ink)] hover:border-[var(--accent)]"
              >
                <GitBranch className="h-3.5 w-3.5" />
                GitHub Repo
              </a>
              <a
                href="/verify"
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] px-3.5 py-2 text-[var(--ink)] hover:border-[var(--accent)]"
              >
                <FileText className="h-3.5 w-3.5" />
                Skill Card Verifier
              </a>
            </div>
          </div>

          {/* Logos row with clear space */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-8">
            <div className="flex flex-wrap items-center gap-8">
              <div className="flex items-center gap-3 py-2">
                <img
                  src="/assets/logos/abhijnana-mark.svg"
                  alt="Abhijñāna minimalistic ring logo"
                  className="h-9 w-9"
                />
                <span className="text-xs font-medium text-[var(--ink)]">
                  Team Abhijñāna
                </span>
              </div>
              <div className="rounded bg-[#FFFDF9] px-3 py-2">
                <img
                  src="/assets/logos/fiit-iitdelhi.webp"
                  alt="Foundation for Innovation and Technology Transfer (FITT), IIT Delhi"
                  className="h-9 w-auto object-contain"
                />
              </div>
              <span className="text-xs font-medium tracking-wide text-[var(--muted)]">
                Unnati AI 2.0 · in partnership with Microsoft
              </span>
            </div>

            <div className="flex items-center gap-2 text-xs text-[var(--muted)]">
              <Users className="h-3.5 w-3.5" />
              <span>Team: Kritik &amp; Suhani · FITT × Microsoft AI Hackathon (2026)</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
