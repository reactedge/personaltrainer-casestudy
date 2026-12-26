import { ImageResponse } from "next/og";

export const alt = "Tideway PT | Personal Training in Poole";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function SocialPreview() {
  return new ImageResponse(
    <div style={{
      display: "flex", flexDirection: "column", justifyContent: "center",
      width: "100%", height: "100%", padding: 88, color: "white",
      background: "linear-gradient(110deg, #122e45, #164b71)",
    }}>
      <div style={{ width: 110, height: 10, background: "#8ce4d3", marginBottom: 38 }} />
      <div style={{ display: "flex", fontSize: 128, fontWeight: 700, letterSpacing: -6 }}>
        Tideway<span style={{ color: "#8ce4d3", marginLeft: 26 }}>PT</span>
      </div>
      <div style={{ fontSize: 48, marginTop: 28 }}>Personal training in Poole</div>
      <div style={{ fontSize: 48 }}>and online coaching</div>
    </div>,
    size,
  );
}
