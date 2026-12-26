import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#0b0d10",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 44,
            top: 44,
            width: 58,
            height: 58,
            background: "#f5f0e8",
            borderRadius: 8,
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 92,
            top: 92,
            width: 44,
            height: 44,
            background: "#e8985a",
            borderRadius: 8,
          }}
        />
      </div>
    ),
    { ...size },
  );
}
