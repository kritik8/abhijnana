"use client";

import { useState } from "react";
import { ShieldCheck, Sparkles, AlertTriangle, ArrowUpRight, Volume2 } from "lucide-react";
import content from "@/data/content.json";

const EXPOSURE_META = {
  safe: {
    label: "Safe",
    color: "var(--safe)",
    soft: "var(--safe-soft)",
    icon: ShieldCheck,
  },
  augmented: {
    label: "Augmented",
    color: "var(--augmented)",
    soft: "var(--augmented-soft)",
    icon: Sparkles,
  },
  at_risk: {
    label: "At Risk",
    color: "var(--at-risk)",
    soft: "var(--at-risk-soft)",
    icon: AlertTriangle,
  },
} as const;

export function TaskExposureDemo() {
  const trades = content.taskExposure.trades;
  const [selectedId, setSelectedId] = useState(trades[0].id);
  const [speaking, setSpeaking] = useState(false);

  const active = trades.find((t) => t.id === selectedId) || trades[0];

  const speakPlan = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const text = `${active.trade}. Next step: ${active.adjacentRoles[0]?.role}. ${active.microPlan.join(" ")}`;
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "en-IN";
    utter.rate = 0.95;
    utter.onend = () => setSpeaking(false);
    utter.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utter);
  };

  return (
    <section id="exposure" className="hairline-t py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--accent)]">
              {content.taskExposure.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-4xl leading-[1.05] tracking-tight md:text-6xl">
              {content.taskExposure.title}
            </h2>
            <p className="mt-4 text-base text-[var(--muted)] md:text-lg">
              {content.taskExposure.lead}
            </p>
          </div>
          <span className="inline-flex w-fit items-center rounded-full border border-[var(--line)] bg-[var(--card)] px-3 py-1 text-[11px] font-medium text-[var(--muted)]">
            {content.taskExposure.illustrativeBadge}
          </span>
        </div>

        {/* Rubric legend */}
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {content.taskExposure.rubric.map((r) => {
            const meta = EXPOSURE_META[r.status as keyof typeof EXPOSURE_META];
            const Icon = meta.icon;
            return (
              <div
                key={r.status}
                className="rounded-md border border-[var(--line)] bg-[var(--card)] p-4"
              >
                <div className="flex items-center gap-2">
                  <span
                    className="inline-flex items-center gap-1.5 rounded px-2 py-0.5 text-xs font-medium"
                    style={{ backgroundColor: meta.soft, color: meta.color }}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {r.label}
                  </span>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-[var(--muted)]">
                  {r.definition}
                </p>
              </div>
            );
          })}
        </div>

        {/* Trade selector tabs */}
        <div
          role="tablist"
          aria-label="Select informal trade"
          className="mt-10 flex flex-wrap gap-2"
        >
          {trades.map((trade) => {
            const isSelected = trade.id === active.id;
            return (
              <button
                key={trade.id}
                role="tab"
                aria-selected={isSelected}
                type="button"
                onClick={() => setSelectedId(trade.id)}
                className={`rounded-full border px-4 py-2 text-xs font-medium transition-all ${
                  isSelected
                    ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                    : "border-[var(--line)] bg-[var(--card)] text-[var(--ink)] hover:border-[var(--accent)]"
                }`}
              >
                {trade.trade}
              </button>
            );
          })}
        </div>

        {/* Active trade workspace */}
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          {/* Left: Spoken sample + Tasks breakdown */}
          <div className="rounded-lg border border-[var(--line)] bg-[var(--card)] p-6 lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 hairline-b">
              <div>
                <h3 className="font-display text-2xl text-[var(--ink)]">
                  {active.persona}
                </h3>
                <p className="text-xs text-[var(--muted)]">
                  NCO {active.ncoCode} · {active.nsqfLevel} · Illustrative sample
                </p>
              </div>
              <span className="rounded border border-[var(--line)] px-2.5 py-1 text-[11px] font-medium text-[var(--muted)]">
                Illustrative
              </span>
            </div>

            <div className="mt-4 rounded border border-[var(--line)] bg-[var(--bg)] p-4">
              <p className="text-[11px] font-medium uppercase tracking-wider text-[var(--muted)]">
                Spoken account (Hindi / Hinglish)
              </p>
              <p className="mt-1.5 text-sm italic text-[var(--ink)]">
                “{active.spokenSample}”
              </p>
              <p className="mt-1.5 text-xs text-[var(--muted)]">
                Translation: {active.spokenTranslation}
              </p>
            </div>

            <div className="mt-6 space-y-4">
              {active.tasks.map((item) => {
                const meta =
                  EXPOSURE_META[item.exposure as keyof typeof EXPOSURE_META];
                return (
                  <div
                    key={item.task}
                    className="rounded border border-[var(--line)] p-3.5 transition-colors hover:border-[var(--muted)]/50"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-sm font-medium text-[var(--ink)]">
                        {item.task}
                      </span>
                      <span
                        className="rounded px-2 py-0.5 text-[11px] font-semibold"
                        style={{ backgroundColor: meta.soft, color: meta.color }}
                      >
                        {meta.label} · {item.score}%
                      </span>
                    </div>

                    <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[var(--line)]">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${item.score}%`,
                          backgroundColor: meta.color,
                        }}
                      />
                    </div>

                    <p className="mt-2 text-xs text-[var(--muted)]">
                      Why: {item.reason}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Adjacent roles & audio micro-plan */}
          <div className="flex flex-col justify-between gap-6 rounded-lg border border-[var(--line)] bg-[var(--card)] p-6 lg:col-span-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-[var(--accent)]">
                Reskilling Path
              </p>
              <h4 className="mt-2 font-display text-2xl">
                Adjacent higher-value roles
              </h4>

              <div className="mt-4 space-y-3">
                {active.adjacentRoles.map((adj) => (
                  <div
                    key={adj.role}
                    className="rounded border border-[var(--line)] bg-[var(--bg)] p-3.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-sm font-medium text-[var(--ink)]">
                        {adj.role}
                      </span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                    </div>
                    <p className="mt-1 text-[11px] font-medium text-[var(--accent)]">
                      Target {adj.nsqfTarget}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--muted)]">
                      {adj.bridge}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6">
                <p className="text-xs font-medium uppercase tracking-wider text-[var(--muted)]">
                  3-Week Micro-Learning Plan
                </p>
                <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-[var(--ink)]">
                  {active.microPlan.map((step) => (
                    <li key={step} className="flex gap-2">
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <button
              type="button"
              onClick={speakPlan}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-md border border-[var(--line)] bg-[var(--bg)] px-4 py-2.5 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <Volume2 className="h-4 w-4" />
              {speaking ? "Playing audio guide..." : "Listen to reskilling guide"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
