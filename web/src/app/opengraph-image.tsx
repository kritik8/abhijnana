import { ImageResponse } from "next/og";
import { siteConfig } from "../../site.config";

export const runtime = "edge";
export const alt = `${siteConfig.projectName} — ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#F6F3EE",
          color: "#16140F",
          padding: "64px 72px",
          border: "1px solid #DDD7CC",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 20,
            color: "#76716A",
            fontFamily: "sans-serif",
          }}
        >
          <span>SUBMITTED TO FITT × MICROSOFT AI HACKATHON · UNNATI AI 2.0</span>
          <span style={{ color: "#C2410C" }}>अभिज्ञान</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 96, lineHeight: 1.0, letterSpacing: "-0.02em" }}>
            {siteConfig.projectName}
          </div>
          <div style={{ fontSize: 38, color: "#C2410C", fontFamily: "sans-serif" }}>
            {siteConfig.tagline}
          </div>
          <div
            style={{
              fontSize: 24,
              color: "#76716A",
              fontFamily: "sans-serif",
              maxWidth: 920,
              lineHeight: 1.4,
            }}
          >
            Voice-first AI skill passport, task-level AI exposure scoring, and QR-verifiable proof for India’s informal workers.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #DDD7CC",
            paddingTop: 24,
            fontSize: 18,
            color: "#76716A",
            fontFamily: "sans-serif",
          }}
        >
          <span>Voice → NCO/NSQF Skills → Safe / Augmented / At-Risk → QR Skill Card</span>
          <span>Team: Rashmi · Shardul · Shalini</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
