"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, Flag } from "lucide-react";
import content from "@/data/content.json";

export function EmployerSection() {
  const [view, setView] = useState<"compare" | "after">("compare");
  const mod = content.employerModule;

  return (
    <section id="employer" className="hairline-t py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--accent)]">
              06 · Employer module
            </p>
            <h2 className="mt-3 font-display text-4xl leading-[1.05] tracking-tight md:text-5xl">
              {mod.title}
            </h2>
            <p className="mt-4 text-base text-[var(--muted)]">{mod.lead}</p>
          </div>

          <div className="inline-flex w-fit rounded-full border border-[var(--line)] bg-[var(--card)] p-1 text-xs">
            <button
              type="button"
              onClick={() => setView("compare")}
              className={`rounded-full px-3.5 py-1.5 font-medium transition-colors ${
                view === "compare"
                  ? "bg-[var(--ink)] text-[var(--bg)]"
                  : "text-[var(--muted)]"
              }`}
            >
              Side-by-Side Diff
            </button>
            <button
              type="button"
              onClick={() => setView("after")}
              className={`rounded-full px-3.5 py-1.5 font-medium transition-colors ${
                view === "after"
                  ? "bg-[var(--ink)] text-[var(--bg)]"
                  : "text-[var(--muted)]"
              }`}
            >
              Rewritten Post Only
            </button>
          </div>
        </div>

        <div className={`mt-10 grid gap-6 ${view === "compare" ? "lg:grid-cols-2" : "lg:grid-cols-1 max-w-3xl"}`}>
          {view === "compare" && (
            <div className="rounded-xl border border-[var(--line)] bg-[var(--card)] p-6">
              <div className="flex items-center justify-between gap-2 pb-3 hairline-b">
                <span className="text-xs font-semibold uppercase tracking-wider text-[var(--at-risk)]">
                  {mod.before.label}
                </span>
                <span className="rounded px-2 py-0.5 text-[11px] font-medium" style={{ backgroundColor: "var(--at-risk-soft)", color: "var(--at-risk)" }}>
                  4 Exclusionary Gates Flagged
                </span>
              </div>
              <h3 className="mt-4 font-display text-2xl text-[var(--ink)]">
                {mod.before.roleTitle}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--muted)]">
                {mod.before.text}
              </p>

              <div className="mt-6 space-y-2.5">
                {mod.before.flags.map((f) => (
                  <div
                    key={f.phrase}
                    className="flex items-start gap-2.5 rounded border border-[var(--at-risk)]/30 bg-[var(--at-risk-soft)] p-3 text-xs"
                  >
                    <Flag className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--at-risk)]" />
                    <div>
                      <span className="font-semibold text-[var(--ink)]">
                        “{f.phrase}”
                      </span>
                      <span className="text-[var(--muted)]"> — {f.issue}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="rounded-xl border border-[var(--line)] bg-[var(--card)] p-6">
            <div className="flex items-center justify-between gap-2 pb-3 hairline-b">
              <span className="text-xs font-semibold uppercase tracking-wider text-[var(--safe)]">
                {mod.after.label}
              </span>
              <span className="inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] font-medium" style={{ backgroundColor: "var(--safe-soft)", color: "var(--safe)" }}>
                Skills-First <ArrowRight className="h-3 w-3" />
              </span>
            </div>
            <h3 className="mt-4 font-display text-2xl text-[var(--ink)]">
              {mod.after.roleTitle}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink)]">
              {mod.after.text}
            </p>

            <div className="mt-6 space-y-2.5">
              {mod.after.improvements.map((imp) => (
                <div
                  key={imp}
                  className="flex items-start gap-2.5 rounded border border-[var(--safe)]/30 bg-[var(--safe-soft)] p-3 text-xs text-[var(--ink)]"
                >
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--safe)]" />
                  <span>{imp}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
