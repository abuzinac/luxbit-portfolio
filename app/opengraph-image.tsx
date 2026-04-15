import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt = "luxbit — web, desktop, cyber security";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "linear-gradient(145deg, #050505 0%, #111111 45%, #0a1620 100%)",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 24,
            marginBottom: 24,
          }}
        >
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 16,
              border: "3px solid #22d3ee",
              background: "#0a0a0a",
            }}
          />
          <div
            style={{
              fontSize: 88,
              fontWeight: 700,
              color: "#a5f3fc",
              letterSpacing: "-0.04em",
            }}
          >
            luxbit
          </div>
        </div>
        <div style={{ fontSize: 32, color: "#a1a1aa", fontWeight: 500 }}>
          Web · Desktop · Cyber Security
        </div>
      </div>
    ),
    { ...size },
  );
}
