"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Mic,
  MicOff,
  Send,
  Volume2,
  CheckSquare,
  Square,
  ExternalLink,
  Loader2,
} from "lucide-react";
import type { AnalyzeResult } from "@/lib/types";

interface SpeechRecognitionEventLike {
  results: ArrayLike<ArrayLike<{ transcript: string }>>;
}

interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult: ((ev: SpeechRecognitionEventLike) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

const SAMPLE_INPUTS = [
  {
    label: "Tailor (Hindi)",
    lang: "hi-IN" as const,
    text: "Main ghar se ladies suits aur blouse silti hoon. Naap leti hoon, paper pe design banati hoon aur WhatsApp pe customers ko photo bhej kar daam batati hoon.",
  },
  {
    label: "Mason (Hindi)",
    lang: "hi-IN" as const,
    text: "Site pe eent ki chinai karta hoon, sahul level check karta hoon, cement masala ka hisaab lagata hoon aur plaster finishing karta hoon.",
  },
  {
    label: "Kirana Staff (English)",
    lang: "en-IN" as const,
    text: "At the grocery shop I weigh loose pulses, manage customer credit notebooks, receive distributor stock and check expiry dates.",
  },
];

export function LiveDemoSection() {
  const [transcript, setTranscript] = useState(SAMPLE_INPUTS[0].text);
  const [language, setLanguage] = useState<"hi-IN" | "en-IN">("hi-IN");
  const [speechSupported, setSpeechSupported] = useState<boolean | null>(null);
  const [listening, setListening] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalyzeResult | null>(null);
  const [confirmedSet, setConfirmedSet] = useState<Record<string, boolean>>({});
  const [speaking, setSpeaking] = useState(false);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);

  useEffect(() => {
    const win = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionLike;
      webkitSpeechRecognition?: new () => SpeechRecognitionLike;
    };
    const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition;
    setSpeechSupported(Boolean(SpeechRec));
  }, []);

  const toggleMic = () => {
    const win = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionLike;
      webkitSpeechRecognition?: new () => SpeechRecognitionLike;
    };
    const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (!SpeechRec) return;

    if (listening && recognitionRef.current) {
      recognitionRef.current.stop();
      setListening(false);
      return;
    }

    const rec = new SpeechRec();
    rec.lang = language;
    rec.interimResults = true;
    rec.continuous = false;
    rec.onresult = (event) => {
      let combined = "";
      for (let i = 0; i < event.results.length; i += 1) {
        combined += event.results[i][0]?.transcript || "";
      }
      setTranscript(combined.slice(0, 800));
    };
    rec.onerror = () => setListening(false);
    rec.onend = () => setListening(false);
    recognitionRef.current = rec;
    setListening(true);
    rec.start();
  };

  const runAnalysis = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (loading || transcript.trim().length < 8) return;
    setLoading(true);
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          transcript: transcript.slice(0, 800),
          language,
        }),
      });
      const data = (await res.json()) as AnalyzeResult;
      setResult(data);
      const initialConfirm: Record<string, boolean> = {};
      data.confirmedSkills.forEach((s) => {
        initialConfirm[s] = true;
      });
      setConfirmedSet(initialConfirm);
    } finally {
      setLoading(false);
    }
  };

  const toggleConfirmSkill = (skill: string) => {
    setConfirmedSet((prev) => ({ ...prev, [skill]: !prev[skill] }));
  };

  const playSummary = () => {
    if (!result || typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(result.audioSummary);
    utter.lang = language;
    utter.rate = 0.95;
    utter.onend = () => setSpeaking(false);
    utter.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utter);
  };

  const confirmedCount = result
    ? result.confirmedSkills.filter((s) => confirmedSet[s]).length
    : 0;

  return (
    <section id="try-it" className="hairline-t py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--accent)]">
            Interactive Sandbox · Voice-First Demo
          </p>
          <h2 className="mt-3 font-display text-4xl leading-[1.05] tracking-tight md:text-5xl">
            Speak about a day’s work.
          </h2>
          <p className="mt-4 text-base text-[var(--muted)]">
            Use your microphone in Hindi or English, or pick a sample below. When a live LiteLLM endpoint is not configured, Abhijñāna falls back smoothly to curated NCO/NSQF illustrative matching.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Input Column */}
          <form
            onSubmit={runAnalysis}
            className="flex flex-col justify-between rounded-xl border border-[var(--line)] bg-[var(--card)] p-6 lg:col-span-5"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-medium uppercase tracking-wider text-[var(--muted)]">
                  Language
                </span>
                <div className="inline-flex rounded-full border border-[var(--line)] bg-[var(--bg)] p-0.5 text-xs">
                  {(["hi-IN", "en-IN"] as const).map((lang) => (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => setLanguage(lang)}
                      className={`rounded-full px-3 py-1 font-medium transition-colors ${
                        language === lang
                          ? "bg-[var(--ink)] text-[var(--bg)]"
                          : "text-[var(--muted)] hover:text-[var(--ink)]"
                      }`}
                    >
                      {lang === "hi-IN" ? "Hindi (hi-IN)" : "English (en-IN)"}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {SAMPLE_INPUTS.map((sample) => (
                  <button
                    key={sample.label}
                    type="button"
                    onClick={() => {
                      setTranscript(sample.text);
                      setLanguage(sample.lang);
                    }}
                    className="rounded border border-[var(--line)] bg-[var(--bg)] px-2.5 py-1 text-[11px] font-medium text-[var(--muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--ink)]"
                  >
                    {sample.label}
                  </button>
                ))}
              </div>

              <label
                htmlFor="worker-transcript"
                className="mt-5 block text-xs font-medium text-[var(--muted)]"
              >
                Work description (max 800 characters)
              </label>
              <textarea
                id="worker-transcript"
                rows={5}
                maxLength={800}
                value={transcript}
                onChange={(e) => setTranscript(e.target.value)}
                placeholder="Describe your daily tasks in Hindi or English..."
                className="mt-2 w-full rounded-lg border border-[var(--line)] bg-[var(--bg)] p-3.5 text-sm leading-relaxed text-[var(--ink)] focus:border-[var(--accent)] focus:outline-none"
              />
              <div className="mt-1.5 flex items-center justify-between text-[11px] text-[var(--muted)]">
                <span>
                  {speechSupported === false
                    ? "Browser voice mic unavailable here — type or edit text directly."
                    : "Web Speech API ready for Hindi & Indian English."}
                </span>
                <span>{transcript.length}/800</span>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={toggleMic}
                disabled={speechSupported === false}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-medium transition-colors disabled:opacity-50 ${
                  listening
                    ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                    : "border-[var(--line)] bg-[var(--bg)] text-[var(--ink)] hover:border-[var(--accent)]"
                }`}
              >
                {listening ? (
                  <>
                    <MicOff className="h-3.5 w-3.5" />
                    Stop Mic
                  </>
                ) : (
                  <>
                    <Mic className="h-3.5 w-3.5" />
                    Speak ({language})
                  </>
                )}
              </button>

              <button
                type="submit"
                disabled={loading || transcript.trim().length < 8}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[var(--ink)] px-5 py-2.5 text-xs font-medium text-[var(--bg)] transition-opacity hover:opacity-90 disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    Extracting Skills...
                  </>
                ) : (
                  <>
                    <Send className="h-3.5 w-3.5" />
                    Extract &amp; Score Tasks
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Output Column */}
          <div className="rounded-xl border border-[var(--line)] bg-[var(--card)] p-6 lg:col-span-7">
            {!result ? (
              <div className="flex h-full min-h-[320px] flex-col items-center justify-center text-center">
                <p className="font-display text-2xl text-[var(--ink)]">
                  Ready to extract structured proof
                </p>
                <p className="mt-2 max-w-md text-xs leading-relaxed text-[var(--muted)]">
                  Click “Extract &amp; Score Tasks” to see NCO/NSQF skill mapping, human-in-the-loop confirmation checkboxes, task-level AI exposure labels, and audio reskilling guidance.
                </p>
              </div>
            ) : (
              <div className="space-y-5">
                <div className="flex flex-wrap items-start justify-between gap-2 pb-4 hairline-b">
                  <div>
                    <span className="inline-block rounded border border-[var(--line)] bg-[var(--bg)] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                      {result.mode === "live" ? "Live AI Extraction" : "Illustrative Match"}
                    </span>
                    <h3 className="mt-1.5 font-display text-3xl text-[var(--ink)]">
                      {result.occupation}
                    </h3>
                    <p className="text-xs text-[var(--muted)]">
                      NCO {result.ncoCode} · NSQF Level {result.nsqfLevel} · {result.note}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={playSummary}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--bg)] px-3.5 py-1.5 text-xs font-medium text-[var(--ink)] hover:border-[var(--accent)]"
                  >
                    <Volume2 className="h-3.5 w-3.5 text-[var(--accent)]" />
                    {speaking ? "Speaking..." : "Play Audio"}
                  </button>
                </div>

                {/* Human-in-the-loop skill confirmation */}
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-wider text-[var(--muted)]">
                    Worker Confirmation ({confirmedCount}/{result.confirmedSkills.length} approved)
                  </p>
                  <div className="mt-2 grid gap-2 sm:grid-cols-2">
                    {result.confirmedSkills.map((skill) => {
                      const checked = Boolean(confirmedSet[skill]);
                      return (
                        <button
                          key={skill}
                          type="button"
                          onClick={() => toggleConfirmSkill(skill)}
                          className={`flex items-start gap-2 rounded border p-2.5 text-left text-xs transition-colors ${
                            checked
                              ? "border-[var(--safe)]/50 bg-[var(--safe-soft)] text-[var(--ink)]"
                              : "border-[var(--line)] bg-[var(--bg)] text-[var(--muted)]"
                          }`}
                        >
                          {checked ? (
                            <CheckSquare className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--safe)]" />
                          ) : (
                            <Square className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                          )}
                          <span>{skill}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Task exposure */}
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-wider text-[var(--muted)]">
                    Task-Level Exposure &amp; Reason
                  </p>
                  <div className="mt-2 space-y-2">
                    {result.tasks.map((t) => {
                      const chipStyle =
                        t.exposure === "safe"
                          ? { bg: "var(--safe-soft)", fg: "var(--safe)", txt: "Safe" }
                          : t.exposure === "augmented"
                            ? { bg: "var(--augmented-soft)", fg: "var(--augmented)", txt: "Augmented" }
                            : { bg: "var(--at-risk-soft)", fg: "var(--at-risk)", txt: "At Risk" };
                      return (
                        <div
                          key={t.task}
                          className="flex flex-col justify-between gap-1 rounded border border-[var(--line)] bg-[var(--bg)] p-2.5 sm:flex-row sm:items-center"
                        >
                          <div className="pr-2">
                            <p className="text-xs font-medium text-[var(--ink)]">{t.task}</p>
                            <p className="text-[11px] text-[var(--muted)]">{t.reason}</p>
                          </div>
                          <span
                            className="w-fit shrink-0 rounded px-2 py-0.5 text-[11px] font-semibold"
                            style={{ backgroundColor: chipStyle.bg, color: chipStyle.fg }}
                          >
                            {chipStyle.txt} · {t.score}%
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Adjacent role + Verify link */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 hairline-t">
                  <p className="text-xs text-[var(--muted)]">
                    Next role:{" "}
                    <span className="font-medium text-[var(--ink)]">
                      {result.adjacentRoles[0]?.role}
                    </span>
                  </p>
                  <Link
                    href={`/verify?id=${encodeURIComponent(result.cardId)}&occ=${encodeURIComponent(result.occupation)}&nco=${encodeURIComponent(result.ncoCode)}`}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent)] hover:underline"
                  >
                    Inspect Skill Card JSON
                    <ExternalLink className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
