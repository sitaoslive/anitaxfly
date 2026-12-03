import { ImageResponse } from "next/og";

export const size = { width: 512, height: 512 };
export const contentType = "image/png";

export default function Icon() {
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
          border: "16px solid #F2C894",
          borderRadius: "96px",
          color: "#F2C894",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 164, fontWeight: 900, letterSpacing: -6, lineHeight: 1 }}>
          ROF
        </div>
        <div
          style={{
            fontSize: 38,
            fontWeight: 700,
            color: "#60BEDA",
            marginTop: 14,
            letterSpacing: 6,
          }}
        >
          RIDE OR FLY
        </div>
      </div>
    ),
    { ...size }
  );
}
