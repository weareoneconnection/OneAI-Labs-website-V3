import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** Legible small-scale optical mark aligned with the V7.2 identity. */
export default function Icon() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#F2EEE8", borderRadius: 14 }}>
      <div style={{ display: "flex", width: 48, height: 48, alignItems: "center", justifyContent: "center", borderRadius: "50%", background: "radial-gradient(circle at 30% 23%,#FFFFFF,#CFD6E6 18%,#8B86AA 42%,#303B5B 67%,#BBB2D5 88%,#30354F 100%)", border: "1px solid rgba(34,41,60,.35)" }}>
        <div style={{ display: "flex", width: 20, height: 20, borderRadius: "50%", border: "2px solid rgba(250,247,255,.86)" }} />
      </div>
    </div>, size
  );
}
