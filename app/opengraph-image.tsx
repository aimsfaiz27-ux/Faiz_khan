import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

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
          backgroundColor: "#F3F0EB",
          color: "#0D0F0E",
          padding: "72px",
          border: "16px solid #0D0F0E",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
          }}
        >
          <span
            style={{
              fontSize: "24px",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "#6E503B",
            }}
          >
            Software Developer in Karachi
          </span>
          <div
            style={{
              width: "48px",
              height: "48px",
              backgroundColor: "#A68A73",
            }}
          />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "108px",
              lineHeight: 0.92,
              fontWeight: 700,
              color: "#0D0F0E",
            }}
          >
            Faiz Khan
          </div>
          <div
            style={{
              fontSize: "32px",
              color: "#1F1F1D",
            }}
          >
            I build websites that look clean and work fast.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "2px solid #DAD6CF",
            paddingTop: "28px",
            fontSize: "22px",
            color: "#6C716E",
          }}
        >
          <span>React and Next.js and TypeScript and Motion</span>
          <span style={{ color: "#0D0F0E" }}>Karachi Pakistan</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
