import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  const stack = [
    "Next.js",
    "React Native",
    "TypeScript",
    "Node.js",
    "PostgreSQL",
  ];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "#070708",
          color: "#f5f5f7",
          fontFamily: "sans-serif",
          backgroundImage:
            "radial-gradient(circle at 85% 18%, rgba(59, 130, 246, 0.16), transparent 45%)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              padding: "8px 18px",
              borderRadius: "9999px",
              border: "1px solid rgba(255,255,255,0.12)",
              background: "#111114",
              fontSize: "20px",
              color: "#a1a1aa",
            }}
          >
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "9999px",
                background: "#22c55e",
              }}
            />
            <span>Available for Web &amp; Mobile Engineering</span>
          </div>
          <span style={{ fontSize: "20px", color: "#71717a" }}>
            Santa Cruz, Bolivia
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "24px",
              color: "#3b82f6",
              fontWeight: 600,
              letterSpacing: "0.04em",
            }}
          >
            FULL STACK DEVELOPER · 2.5+ YEARS
          </div>
          <div
            style={{
              fontSize: "68px",
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
            }}
          >
            Cristian Blanco
          </div>
          <div
            style={{
              fontSize: "28px",
              color: "#a1a1aa",
              maxWidth: "880px",
              lineHeight: 1.4,
            }}
          >
            Production web platforms, native mobile apps, and scalable APIs.
          </div>
        </div>

        <div style={{ display: "flex", gap: "12px" }}>
          {stack.map((tech) => (
            <div
              key={tech}
              style={{
                padding: "10px 20px",
                borderRadius: "10px",
                background: "#111114",
                border: "1px solid rgba(255,255,255,0.1)",
                fontSize: "20px",
                color: "#e4e4e7",
              }}
            >
              {tech}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
