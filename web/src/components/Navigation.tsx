"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { siteConfig } from "../../site.config";

const SECTIONS = [
  { id: "problem", num: "01", label: "Problem" },
  { id: "inclusion", num: "02", label: "Include" },
  { id: "solution", num: "03", label: "Solution" },
  { id: "exposure", num: "04", label: "Exposure" },
  { id: "architecture", num: "05", label: "Architecture" },
  { id: "skill-card", num: "06", label: "Card" },
  { id: "employer", num: "07", label: "Employer" },
  { id: "metrics", num: "08", label: "Metrics" },
  { id: "responsible-ai", num: "09", label: "Ethics" },
  { id: "plan", num: "10", label: "Plan" },
  { id: "team", num: "11", label: "Team" },
];

export function Navigation({
  activeId,
  progress,
}: {
  activeId: string;
  progress: number;
}) {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const isDark = document.documentElement.classList.contains("dark");
    setDark(isDark);
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
  };

  return (
    <header className="sticky top-0 z-50 bg-[var(--bg)]/90 backdrop-blur-md hairline-b">
      {/* Scroll progress hairline */}
      <div className="h-[2px] w-full bg-[var(--line)]/50">
        <div
          className="h-full bg-[var(--accent)] transition-[width] duration-75"
          style={{ width: `${Math.min(100, Math.max(0, progress * 100))}%` }}
        />
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 md:px-10">
        <a
          href="#top"
          className="flex items-baseline gap-2.5 text-[var(--ink)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
        >
          <span className="font-display text-2xl tracking-tight">
            {siteConfig.projectName}
          </span>
          <span className="font-devanagari text-xs text-[var(--accent)]">
            {siteConfig.devanagariName}
          </span>
        </a>

        {/* Section index 01-11 on large screens */}
        <nav
          aria-label="Section index"
          className="hidden items-center gap-1 lg:flex"
        >
          {SECTIONS.map((s) => {
            const isActive = activeId === s.id;
            return (
              <a
                key={s.id}
                href={`#${s.id}`}
                title={`${s.num} ${s.label}`}
                className={`rounded px-2 py-1 text-[11px] font-medium tracking-wide transition-colors ${
                  isActive
                    ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                    : "text-[var(--muted)] hover:text-[var(--ink)]"
                }`}
              >
                {s.num}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href="#try-it"
            className="rounded-full border border-[var(--line)] bg-[var(--card)] px-3.5 py-1.5 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            Try Voice Demo
          </a>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--card)] text-[var(--ink)] transition-colors hover:border-[var(--accent)]"
          >
            {dark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>
    </header>
  );
}
