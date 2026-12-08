import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import taxonomyData from "@/data/taxonomy.json";
import type { AnalyzeResult } from "@/lib/types";

const RequestSchema = z.object({
  transcript: z.string().trim().min(8).max(800),
  language: z.enum(["hi-IN", "en-IN"]).default("hi-IN"),
});

const LlmResponseSchema = z.object({
  occupation: z.string().min(2).max(120),
  ncoCode: z.string().min(4).max(20),
  nsqfLevel: z.number().int().min(1).max(8),
  confirmedSkills: z.array(z.string().min(2).max(160)).min(2).max(6),
  tasks: z
    .array(
      z.object({
        task: z.string().min(3).max(160),
        exposure: z.enum(["safe", "augmented", "at_risk"]),
        score: z.number().int().min(1).max(99),
        reason: z.string().min(6).max(220),
      })
    )
    .min(2)
    .max(6),
  adjacentRoles: z
    .array(
      z.object({
        role: z.string().min(3).max(120),
        nsqfLevel: z.number().int().min(1).max(8),
        bridge: z.string().min(6).max(220),
      })
    )
    .min(1)
    .max(3),
  microPlan: z.array(z.string().min(6).max(220)).min(2).max(4),
  audioSummary: z.string().min(10).max(420),
});

// Simple per-IP sliding window rate limiter (20 requests / 5 minutes)
const rateMap = new Map<string, number[]>();
const WINDOW_MS = 5 * 60 * 1000;
const MAX_REQUESTS = 20;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateMap.get(ip) || []).filter((ts) => now - ts < WINDOW_MS);
  if (timestamps.length >= MAX_REQUESTS) {
    rateMap.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateMap.set(ip, timestamps);
  return false;
}

function makeDigest(payload: object): string {
  return crypto
    .createHash("sha256")
    .update(JSON.stringify(payload))
    .digest("hex")
    .slice(0, 20);
}

function buildTaxonomyFallback(transcript: string, reasonNote: string): AnalyzeResult {
  const lower = transcript.toLowerCase();
  let best = taxonomyData[0];
  let bestScore = -1;

  for (const entry of taxonomyData) {
    let score = 0;
    for (const kw of entry.keywords) {
      if (lower.includes(kw)) {
        score += 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      best = entry;
    }
  }

  const confirmedSkills = best.coreTasks.slice(0, 4).map((t) => t.task);
  const microPlan = [
    `Step 1: Confirm your ${best.occupation} core tasks (${best.ncoCode}, NSQF L${best.nsqfLevel}).`,
    `Step 2: Adopt one simple smartphone/voice helper for augmented tasks: ${best.coreTasks.find((t) => t.exposure === "augmented")?.task || "digital order & quote tracking"}.`,
    `Step 3: Bridge toward ${best.adjacentRoles[0].role}: ${best.adjacentRoles[0].bridge}`,
  ];

  const basePayload = {
    occupation: best.occupation,
    ncoCode: best.ncoCode,
    nsqfLevel: best.nsqfLevel,
    confirmedSkills,
  };

  return {
    mode: "illustrative",
    occupation: best.occupation,
    ncoCode: best.ncoCode,
    nsqfLevel: best.nsqfLevel,
    confirmedSkills,
    tasks: best.coreTasks.map((t) => ({
      task: t.task,
      exposure: t.exposure as "safe" | "augmented" | "at_risk",
      score: t.score,
      reason: t.reason,
    })),
    adjacentRoles: best.adjacentRoles,
    microPlan,
    audioSummary: `Matched to ${best.occupation} under NCO ${best.ncoCode}. Your hands-on craft tasks remain Safe, while simple voice tools can raise income and prepare you for ${best.adjacentRoles[0].role}.`,
    cardId: `ABH-2026-ILL-${best.ncoCode.slice(0, 4)}`,
    issuedAt: new Date().toISOString().slice(0, 10),
    signatureDigest: makeDigest(basePayload),
    note: reasonNote,
  };
}

export async function POST(req: NextRequest) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "local";

  if (isRateLimited(ip)) {
    const fallback = buildTaxonomyFallback(
      "tailor silai measurement",
      "Rate limit reached; showing illustrative taxonomy match."
    );
    return NextResponse.json(fallback, { status: 200 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      buildTaxonomyFallback("tailor", "Invalid input format; showing illustrative sample."),
      { status: 200 }
    );
  }

  const parsed = RequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      buildTaxonomyFallback(
        "tailor",
        "Input must be 8–800 characters; showing illustrative sample."
      ),
      { status: 200 }
    );
  }

  const { transcript, language } = parsed.data;
  const baseUrl = process.env.LITELLM_BASE_URL?.replace(/\/$/, "");
  const apiKey = process.env.LITELLM_API_KEY;
  const model = process.env.LITELLM_MODEL || "gpt-4o-mini";

  if (!baseUrl || !apiKey) {
    return NextResponse.json(
      buildTaxonomyFallback(
        transcript,
        "Illustrative mode: matched against local NCO/NSQF taxonomy JSON (live LLM key not configured)."
      ),
      { status: 200 }
    );
  }

  const taxonomySummary = taxonomyData.map((t) => ({
    ncoCode: t.ncoCode,
    nsqfLevel: t.nsqfLevel,
    occupation: t.occupation,
  }));

  const systemPrompt = [
    "You are Abhijñāna's Skill Extractor, Task Exposure, and Reskilling Path agent.",
    "Given a worker's spoken work description (Hindi, Hinglish, or English), map it to the closest NCO/NSQF occupation from the provided taxonomy reference.",
    "Rules:",
    "1. Never infer protected attributes (caste, religion, age, gender, disability).",
    "2. Score EACH task individually as 'safe', 'augmented', or 'at_risk' (score 1-99 where higher = higher automation exposure) with a clear 1-line reason.",
    "3. Keep microPlan and audioSummary in simple, encouraging plain language suitable for audio playback.",
    "4. Return STRICT JSON matching the requested schema.",
    `Taxonomy reference: ${JSON.stringify(taxonomySummary)}`,
  ].join("\n");

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20_000);

  try {
    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      signal: controller.signal,
      body: JSON.stringify({
        model,
        temperature: 0.2,
        response_format: {
          type: "json_schema",
          json_schema: {
            name: "abhijnana_analysis",
            strict: true,
            schema: {
              type: "object",
              additionalProperties: false,
              required: [
                "occupation",
                "ncoCode",
                "nsqfLevel",
                "confirmedSkills",
                "tasks",
                "adjacentRoles",
                "microPlan",
                "audioSummary",
              ],
              properties: {
                occupation: { type: "string" },
                ncoCode: { type: "string" },
                nsqfLevel: { type: "integer" },
                confirmedSkills: { type: "array", items: { type: "string" } },
                tasks: {
                  type: "array",
                  items: {
                    type: "object",
                    additionalProperties: false,
                    required: ["task", "exposure", "score", "reason"],
                    properties: {
                      task: { type: "string" },
                      exposure: { type: "string", enum: ["safe", "augmented", "at_risk"] },
                      score: { type: "integer" },
                      reason: { type: "string" },
                    },
                  },
                },
                adjacentRoles: {
                  type: "array",
                  items: {
                    type: "object",
                    additionalProperties: false,
                    required: ["role", "nsqfLevel", "bridge"],
                    properties: {
                      role: { type: "string" },
                      nsqfLevel: { type: "integer" },
                      bridge: { type: "string" },
                    },
                  },
                },
                microPlan: { type: "array", items: { type: "string" } },
                audioSummary: { type: "string" },
              },
            },
          },
        },
        messages: [
          { role: "system", content: systemPrompt },
          {
            role: "user",
            content: `Language hint: ${language}. Worker transcript:\n${transcript}`,
          },
        ],
      }),
    });

    if (!response.ok) {
      throw new Error(`Upstream returned ${response.status}`);
    }

    const raw = await response.json();
    const contentText = raw?.choices?.[0]?.message?.content;
    if (typeof contentText !== "string") {
      throw new Error("Missing message content");
    }

    const parsedJson = LlmResponseSchema.safeParse(JSON.parse(contentText));
    if (!parsedJson.success) {
      throw new Error("Schema mismatch");
    }

    const valid = parsedJson.data;
    const result: AnalyzeResult = {
      mode: "live",
      ...valid,
      cardId: `ABH-2026-LIVE-${Math.floor(1000 + Math.random() * 9000)}`,
      issuedAt: new Date().toISOString().slice(0, 10),
      signatureDigest: makeDigest(valid),
      note: "Live AI extraction grounded against NCO/NSQF schema — please confirm skills before issuing.",
    };

    return NextResponse.json(result, { status: 200 });
  } catch {
    return NextResponse.json(
      buildTaxonomyFallback(
        transcript,
        "Illustrative fallback active (live model unavailable or timed out)."
      ),
      { status: 200 }
    );
  } finally {
    clearTimeout(timeout);
  }
}
