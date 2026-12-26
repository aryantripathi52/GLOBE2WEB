import { ImageResponse } from "next/og";
import { SITE_CONFIG } from "@/config/site";

export const alt = `${SITE_CONFIG.brand} — Creative Web Design & Next.js Digital Agency`;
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
        {/* Subtle coral/amber horizon accent */}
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

        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            position: "relative",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 34,
                height: 34,
                borderRadius: 6,
                background: "#f5f0e8",
                position: "relative",
                display: "flex",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  right: 5,
                  bottom: 5,
                  width: 12,
                  height: 12,
                  borderRadius: 3,
                  background: "#e8985a",
                }}
              />
            </div>
            <span
              style={{
                fontSize: 28,
                fontWeight: 700,
                letterSpacing: "-0.03em",
                color: "#f5f0e8",
              }}
            >
              {SITE_CONFIG.brand}
            </span>
          </div>
          <span
            style={{
              fontSize: 18,
              fontWeight: 500,
              letterSpacing: "0.08em",
              color: "#e8985a",
            }}
          >
            CREATIVE WEB & ENGINEERING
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
            <span>Websites built for</span>
            <span style={{ color: "#e8985a" }}>speed &amp; conversion.</span>
          </div>
          <p
            style={{
              fontSize: 26,
              lineHeight: 1.4,
              color: "#b8b3ab",
              margin: 0,
            }}
          >
            Next.js platforms, UI/UX design systems, Core Web Vitals &amp; technical SEO.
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
          <span style={{ color: "#e8985a", fontWeight: 600 }}>globe2web.studio</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
