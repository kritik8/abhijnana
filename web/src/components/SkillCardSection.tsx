"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import QRCode from "qrcode";
import { RotateCw, CheckCircle2, ExternalLink } from "lucide-react";
import content from "@/data/content.json";
import { siteConfig } from "../../site.config";

export function SkillCardSection() {
  const sample = content.skillCard.illustrativeSample;
  const [flipped, setFlipped] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState<string>("");
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  const verifyUrl = `${siteConfig.liveUrl}/verify?id=${encodeURIComponent(sample.cardId)}`;

  useEffect(() => {
    QRCode.toDataURL(verifyUrl, {
      width: 220,
      margin: 1,
      color: { dark: "#16140F", light: "#FFFDF9" },
    })
      .then(setQrDataUrl)
      .catch(() => {});
  }, [verifyUrl]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 8, ry: px * 10 });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  return (
    <section id="skill-card" className="hairline-t py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--accent)]">
              {content.skillCard.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-4xl leading-[1.05] tracking-tight md:text-5xl">
              {content.skillCard.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--muted)]">
              {content.skillCard.lead}
            </p>

            <div className="mt-8 space-y-3 text-sm text-[var(--ink)]">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--safe)]" />
                <span>Every skill listed is explicitly confirmed by the worker before signing.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--safe)]" />
                <span>Portable across cities, employers, and micro-enterprise lenders.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--safe)]" />
                <span>The signet ring motif frames the QR token on the reverse face.</span>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setFlipped((f) => !f)}
                className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-5 py-2.5 text-xs font-medium text-[var(--bg)] transition-opacity hover:opacity-90"
              >
                <RotateCw className="h-3.5 w-3.5" />
                {flipped ? "Show Skill Front" : "Flip to QR Verification"}
              </button>
              <Link
                href={`/verify?id=${encodeURIComponent(sample.cardId)}`}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--card)] px-5 py-2.5 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                Open Verification Page
                <ExternalLink className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div
              ref={cardRef}
              onPointerMove={handlePointerMove}
              onPointerLeave={resetTilt}
              onClick={() => setFlipped((f) => !f)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setFlipped((f) => !f);
                }
              }}
              role="button"
              tabIndex={0}
              aria-label="Interactive Skill Card — click or press Enter to flip between skill summary and QR verification"
              className="perspective-1200 mx-auto max-w-xl cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              <div
                className="preserve-3d relative min-h-[380px] w-full transition-transform duration-500"
                style={{
                  transform: `rotateX(${tilt.rx}deg) rotateY(${flipped ? 180 + tilt.ry : tilt.ry}deg)`,
                }}
              >
                {/* Front Face */}
                <div className="backface-hidden absolute inset-0 flex flex-col justify-between rounded-xl border border-[var(--line)] bg-[var(--card)] p-6 shadow-sm md:p-8">
                  <div className="flex items-start justify-between gap-4 pb-4 hairline-b">
                    <div>
                      <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                        {siteConfig.projectName} · {sample.badge}
                      </span>
                      <h3 className="mt-1 font-display text-3xl text-[var(--ink)]">
                        {sample.workerName}
                      </h3>
                      <p className="text-xs text-[var(--muted)]">
                        {sample.primaryTrade} · {sample.location}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="font-devanagari text-lg text-[var(--accent)]">
                        {siteConfig.devanagariName}
                      </span>
                      <p className="mt-0.5 text-[11px] font-mono text-[var(--muted)]">
                        {sample.cardId}
                      </p>
                    </div>
                  </div>

                  <div className="my-4 space-y-2">
                    <p className="text-[11px] font-medium uppercase tracking-wider text-[var(--muted)]">
                      Worker-Confirmed Skills ({sample.ncoReference})
                    </p>
                    <ul className="grid gap-1.5 sm:grid-cols-2">
                      {sample.confirmedSkills.map((skill) => (
                        <li
                          key={skill}
                          className="flex items-start gap-2 rounded border border-[var(--line)] bg-[var(--bg)] px-2.5 py-2 text-xs text-[var(--ink)]"
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--safe)]" />
                          <span>{skill}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-4 hairline-t text-xs">
                    <div className="flex items-center gap-2">
                      <span className="rounded px-2 py-0.5 font-medium" style={{ backgroundColor: "var(--safe-soft)", color: "var(--safe)" }}>
                        {sample.exposureSummary.safe} Safe
                      </span>
                      <span className="rounded px-2 py-0.5 font-medium" style={{ backgroundColor: "var(--augmented-soft)", color: "var(--augmented)" }}>
                        {sample.exposureSummary.augmented} Augmented
                      </span>
                      <span className="rounded px-2 py-0.5 font-medium" style={{ backgroundColor: "var(--at-risk-soft)", color: "var(--at-risk)" }}>
                        {sample.exposureSummary.atRisk} At Risk
                      </span>
                    </div>
                    <span className="text-[11px] text-[var(--muted)]">
                      Click to inspect QR →
                    </span>
                  </div>
                </div>

                {/* Back Face: Ring-framed QR verification */}
                <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col items-center justify-between rounded-xl border border-[var(--line)] bg-[var(--card)] p-6 shadow-sm md:p-8">
                  <div className="flex w-full items-center justify-between text-xs text-[var(--muted)]">
                    <span>Signed Verification Token</span>
                    <span className="font-mono">{sample.cardId}</span>
                  </div>

                  {/* Ring motif framing the QR */}
                  <div className="relative flex h-52 w-52 items-center justify-center">
                    <svg
                      viewBox="0 0 220 220"
                      className="absolute inset-0 h-full w-full"
                      aria-hidden="true"
                    >
                      <circle
                        cx="110"
                        cy="110"
                        r="104"
                        fill="none"
                        stroke="var(--accent)"
                        strokeWidth="2"
                      />
                      <circle
                        cx="110"
                        cy="110"
                        r="94"
                        fill="none"
                        stroke="var(--line)"
                        strokeWidth="1"
                        strokeDasharray="4 4"
                      />
                      <circle cx="110" cy="6" r="4.5" fill="var(--accent)" />
                    </svg>
                    {qrDataUrl ? (
                      <img
                        src={qrDataUrl}
                        alt={`QR verification code for ${sample.workerName} (${sample.cardId})`}
                        className="relative z-10 h-32 w-32 rounded border border-[var(--line)] bg-[#FFFDF9] p-1.5"
                      />
                    ) : (
                      <div className="relative z-10 flex h-32 w-32 items-center justify-center rounded border border-[var(--line)] bg-[var(--bg)] text-xs text-[var(--muted)]">
                        QR Ready
                      </div>
                    )}
                  </div>

                  <div className="w-full space-y-1 text-center text-[11px] text-[var(--muted)]">
                    <p className="font-mono text-[var(--ink)]">
                      {sample.signatureAlg} · {sample.signatureDigest}
                    </p>
                    <p>{sample.consentScope}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
