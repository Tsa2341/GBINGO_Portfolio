import { ImageResponse } from "next/og";

export const alt = "G.BINGO Ltd — Office supplies, branding and IT solutions in Rwanda";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "linear-gradient(135deg, #0b1324 0%, #14213d 60%, #3a3412 100%)",
          color: "white",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <div
            style={{
              display: "flex",
              width: 96,
              height: 96,
              borderRadius: 48,
              border: "10px solid #f4b400",
              alignItems: "center",
              justifyContent: "center",
              color: "#f4b400",
              fontSize: 36,
              fontWeight: 800,
            }}
          >
            GB
          </div>
          <div style={{ fontSize: 44, fontWeight: 700 }}>G.BINGO Ltd</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.05, maxWidth: 950 }}>
            Office supplies, branding and IT solutions
          </div>
          <div style={{ fontSize: 30, color: "#ffd25a" }}>Kigali, Rwanda · Trusted by banks, government and NGOs</div>
        </div>
      </div>
    ),
    size,
  );
}
