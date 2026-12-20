import { ImageResponse } from "next/og";

export const dynamic = "force-static";

// תמונת שיתוף בצבעי המותג. באנגלית בלבד, כי הגופן המובנה של ImageResponse בלי עברית.
export const alt = "HUSH · the race car that floats on a magnetic field · demo site, fictional data";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 64, background: "#0e1a2b", color: "#ebe7dc", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg width="56" height="56" viewBox="0 0 40 40">
            <rect x="3" y="3" width="8" height="34" fill="#ebe7dc" />
            <rect x="29" y="3" width="8" height="34" fill="#ebe7dc" />
            <rect x="14" y="14" width="12" height="7" fill="#ebe7dc" />
            <rect x="14" y="24" width="12" height="1.6" fill="#f2c230" />
          </svg>
          <span style={{ fontSize: 48, fontWeight: 800, letterSpacing: 6 }}>HUSH</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: 120, fontWeight: 800, lineHeight: 0.95 }}>The race car</span>
          <span style={{ fontSize: 120, fontWeight: 800, lineHeight: 0.95, color: "#f2c230" }}>that floats.</span>
          <span style={{ fontSize: 30, marginTop: 18, color: "rgba(235,231,220,.75)" }}>14 mm of air · magnetic levitation · 300 km/h</span>
          <div style={{ marginTop: 26, width: 420, height: 3, background: "#f2c230" }} />
        </div>
        <span style={{ fontSize: 26, color: "rgba(235,231,220,.6)" }}>SEED ROUND · DEMO SITE · ALL DATA IS FICTIONAL</span>
      </div>
    ),
    size
  );
}
