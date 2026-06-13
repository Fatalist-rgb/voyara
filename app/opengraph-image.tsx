import { ImageResponse } from "next/og";

export const alt = "Voyara — Luxury Travel Studio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(160deg, #2a6267 0%, #1d474b 70%, #163a3d 100%)",
          color: "#fff",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* inset frame */}
        <div
          style={{
            position: "absolute",
            top: 40,
            left: 40,
            right: 40,
            bottom: 40,
            border: "1px solid rgba(215,186,106,0.5)",
            display: "flex",
          }}
        />
        <div
          style={{
            fontSize: 22,
            letterSpacing: 10,
            textTransform: "uppercase",
            color: "#d7ba6a",
            fontWeight: 700,
            display: "flex",
          }}
        >
          Luxury Travel Studio
        </div>
        <div
          style={{
            fontSize: 150,
            letterSpacing: 22,
            fontWeight: 700,
            marginTop: 12,
            marginLeft: 22,
            display: "flex",
          }}
        >
          VOYARA
        </div>
        <div style={{ width: 70, height: 3, background: "#dc9596", marginTop: 18, marginBottom: 26, display: "flex" }} />
        <div
          style={{
            fontSize: 30,
            color: "rgba(255,255,255,0.9)",
            fontWeight: 300,
            maxWidth: 820,
            textAlign: "center",
            lineHeight: 1.3,
            display: "flex",
          }}
        >
          Expert advisors behind every extraordinary journey
        </div>
      </div>
    ),
    { ...size }
  );
}
