"use client";

import content from "@/data/content.json";

export function ArchitectureDiagram() {
  const { eyebrow, title, lead, nodes, techStack } = content.architecture;

  return (
    <section id="architecture" className="hairline-t py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--accent)]">
            {eyebrow}
          </p>
          <h2 className="mt-3 font-display text-4xl leading-[1.05] tracking-tight md:text-5xl">
            {title}
          </h2>
          <p className="mt-4 text-base text-[var(--muted)]">{lead}</p>
        </div>

        {/* SVG Scroll-Scrubbed Pipeline Path + Nodes */}
        <div className="mt-14 rounded-xl border border-[var(--line)] bg-[var(--card)] p-6 md:p-10">
          <div className="relative">
            {/* Desktop connecting SVG path drawn on scroll */}
            <svg
              viewBox="0 0 1000 44"
              className="mb-6 hidden h-10 w-full md:block"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M 40 22 L 960 22"
                stroke="var(--line)"
                strokeWidth="1.5"
              />
              <path
                data-arch-path
                d="M 40 22 L 960 22"
                stroke="var(--accent)"
                strokeWidth="2.2"
                strokeDasharray="920"
                strokeDashoffset="920"
              />
              {[40, 224, 408, 592, 776, 960].map((cx, idx) => (
                <g key={cx} data-arch-dot={idx}>
                  <circle cx={cx} cy="22" r="9" fill="var(--card)" stroke="var(--accent)" strokeWidth="2" />
                  <circle cx={cx} cy="22" r="3.5" fill="var(--accent)" />
                </g>
              ))}
            </svg>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
              {nodes.map((node, idx) => (
                <div
                  key={node.id}
                  data-arch-node={idx}
                  className="rounded-lg border border-[var(--line)] bg-[var(--bg)] p-4 transition-colors"
                >
                  <span className="font-mono text-[11px] font-semibold text-[var(--accent)]">
                    0{node.step}
                  </span>
                  <h3 className="mt-1.5 text-sm font-semibold text-[var(--ink)]">
                    {node.title}
                  </h3>
                  <p className="mt-1 text-[11px] font-medium text-[var(--muted)]">
                    {node.subtitle}
                  </p>
                  <p className="mt-2.5 text-xs leading-relaxed text-[var(--muted)]">
                    {node.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack Table */}
          <div className="mt-10 pt-8 hairline-t">
            <p className="text-xs font-medium uppercase tracking-wider text-[var(--muted)]">
              Technical Stack
            </p>
            <div className="mt-4 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {techStack.map((item) => (
                <div
                  key={item.layer}
                  className="rounded border border-[var(--line)] bg-[var(--bg)] p-3.5"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                    {item.layer}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--ink)]">
                    {item.choice}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
