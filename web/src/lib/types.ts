export type ExposureLabel = "safe" | "augmented" | "at_risk";

export interface ExtractedTask {
  task: string;
  exposure: ExposureLabel;
  score: number;
  reason: string;
}

export interface AdjacentRole {
  role: string;
  nsqfLevel: number;
  bridge: string;
}

export interface AnalyzeResult {
  mode: "live" | "illustrative";
  occupation: string;
  ncoCode: string;
  nsqfLevel: number;
  confirmedSkills: string[];
  tasks: ExtractedTask[];
  adjacentRoles: AdjacentRole[];
  microPlan: string[];
  audioSummary: string;
  cardId: string;
  issuedAt: string;
  signatureDigest: string;
  note: string;
}
