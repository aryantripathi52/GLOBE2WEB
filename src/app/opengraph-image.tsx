import { ImageResponse } from "next/og";

export const alt = "Glode2Web — Glow + Code Web Design & Engineering Studio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0b0d10",
          color: "#f5f0e8",
          padding: "64px 72px",
          position: "relative",
        }}
      >
        {/* Subtle coral/amber glow */}
        <div
          style={{
            position: "absolute",
            right: -120,
            top: -120,
            width: 520,
            height: 520,
            borderRadius: 260,
            background: "rgba(232, 152, 90, 0.16)",
            display: "flex",
          }}
        />

        {/* Styled Wordmark */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            position: "relative",
          }}
        >
          <div style={{ display: "flex", alignItems: "baseline", fontSize: 34, letterSpacing: "-0.03em" }}>
            <span style={{ fontWeight: 700, color: "#f5f0e8" }}>GLO</span>
            <span style={{ fontWeight: 700, color: "#e8985a" }}>DE</span>
            <span style={{ fontWeight: 500, color: "#d8d3cb" }}>2WEB</span>
          </div>
          <span
            style={{
              fontSize: 18,
              fontWeight: 600,
              letterSpacing: "0.08em",
              color: "#e8985a",
            }}
          >
            GLOW + CODE → WEB
          </span>
        </div>

        {/* Center Headline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 20,
            maxWidth: 920,
            position: "relative",
          }}
        >
          <div
            style={{
              fontSize: 78,
              fontWeight: 700,
              lineHeight: 0.98,
              letterSpacing: "-0.04em",
              color: "#f5f0e8",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>Radiant design.</span>
            <span style={{ color: "#e8985a" }}>Clean code. Fast web.</span>
          </div>
          <p
            style={{
              fontSize: 26,
              lineHeight: 1.4,
              color: "#b8b3ab",
              margin: 0,
            }}
          >
            UI/UX design systems, Next.js engineering &amp; high-speed technical SEO.
          </p>
        </div>

        {/* Bottom strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(245, 240, 232, 0.14)",
            paddingTop: 24,
            fontSize: 20,
            color: "#b8b3ab",
            position: "relative",
          }}
        >
          <span>99+ Lighthouse Avg  ·  &lt; 1.2s LCP  ·  24+ Launches</span>
          <span style={{ color: "#e8985a", fontWeight: 600 }}>glode2web.xyz</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
