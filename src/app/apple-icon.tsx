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
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #0a1116 0%, #172B21 100%)",
          color: "#F2C894",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 64, fontWeight: 900, letterSpacing: -2, lineHeight: 1 }}>
          ROF
        </div>
        <div style={{ fontSize: 16, fontWeight: 700, color: "#60BEDA", marginTop: 6, letterSpacing: 2 }}>
          RIDE OR FLY
        </div>
      </div>
    ),
    { ...size }
  );
}
