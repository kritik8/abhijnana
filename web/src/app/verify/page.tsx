import Link from "next/link";
import { ArrowLeft, CheckCircle2, ShieldCheck } from "lucide-react";
import content from "@/data/content.json";
import { siteConfig } from "../../../site.config";

export default async function VerifyPage({
  searchParams,
}: {
  searchParams: Promise<{ id?: string; occ?: string; nco?: string }>;
}) {
  const params = await searchParams;
  const sample = content.skillCard.illustrativeSample;

  const cardId = params.id || sample.cardId;
  const occupation = params.occ || sample.primaryTrade;
  const nco = params.nco || sample.ncoReference;

  const signedJson = {
    schema: "https://abhijnana.in/schemas/skill-card/v1",
    cardId,
    status: "ACTIVE_WORKER_CONFIRMED",
    illustrative: true,
    holder: params.occ ? "Voice Demo Participant (Illustrative)" : sample.workerName,
    occupation,
    taxonomyReference: nco,
    confirmedSkills: params.occ
      ? ["Extracted from voice account and confirmed by participant"]
      : sample.confirmedSkills,
    exposureSummary: sample.exposureSummary,
    consent: sample.consentScope,
    issuedAt: sample.issuedAt,
    proof: {
      algorithm: sample.signatureAlg,
      digest: sample.signatureDigest,
    },
  };

  return (
    <div className="min-h-screen bg-[var(--bg)] px-5 py-14 text-[var(--ink)] md:px-10">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-medium text-[var(--muted)] hover:text-[var(--accent)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to {siteConfig.projectName}
        </Link>

        <div className="mt-8 rounded-xl border border-[var(--line)] bg-[var(--card)] p-7 md:p-10">
          <div className="flex flex-wrap items-start justify-between gap-4 pb-5 hairline-b">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-semibold" style={{ backgroundColor: "var(--safe-soft)", color: "var(--safe)" }}>
                <ShieldCheck className="h-3.5 w-3.5" />
                Verified Credential Structure (Illustrative)
              </div>
              <h1 className="mt-3 font-display text-4xl text-[var(--ink)]">
                {signedJson.holder}
              </h1>
              <p className="mt-1 text-sm text-[var(--muted)]">
                {occupation} · {nco}
              </p>
            </div>
            <div className="text-right font-mono text-xs text-[var(--muted)]">
              <p>{cardId}</p>
              <p className="mt-1">Issued {sample.issuedAt}</p>
            </div>
          </div>

          <div className="mt-6 space-y-2.5">
            <p className="text-xs font-medium uppercase tracking-wider text-[var(--muted)]">
              Worker-Confirmed Skills
            </p>
            {signedJson.confirmedSkills.map((skill) => (
              <div
                key={skill}
                className="flex items-start gap-2.5 rounded border border-[var(--line)] bg-[var(--bg)] p-3 text-sm"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--safe)]" />
                <span>{skill}</span>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <p className="text-xs font-medium uppercase tracking-wider text-[var(--muted)]">
              Signed JSON Payload
            </p>
            <pre className="mt-2 overflow-x-auto rounded-lg border border-[var(--line)] bg-[var(--bg)] p-4 font-mono text-xs leading-relaxed text-[var(--ink)]">
              {JSON.stringify(signedJson, null, 2)}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
