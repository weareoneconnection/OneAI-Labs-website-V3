import { ImageResponse } from "next/og";

export const alt = "OneAI Labs — Beyond Intelligence. Into Possibility.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Share identity matches V7.2's pearl canvas and optical-living-intelligence signature. */
export default function OpengraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", overflow: "hidden", background: "#F2EEE8", color: "#222638", padding: "64px 72px", flexDirection: "column", justifyContent: "space-between" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", position: "relative", zIndex: 2 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 13 }}>
          <div style={{ display: "flex", width: 35, height: 35, borderRadius: "50%", background: "radial-gradient(circle at 30% 25%,#FFF,#C6C0DD 38%,#565575 75%)", border: "1px solid #757394" }} />
          <span style={{ fontWeight: 650, fontSize: 29, letterSpacing: -1.5 }}>OneAI Labs</span>
        </div>
        <span style={{ fontSize: 14, letterSpacing: 3, color: "#79758C" }}>THE NEXT FRONTIER</span>
      </div>
      <div style={{ position: "absolute", width: 690, height: 690, top: -23, right: -90, borderRadius: "50%", background: "radial-gradient(circle at 32% 29%,#FFFFFF 0%,#CDD5E5 12%,#9C98B5 24%,#525975 38%,#C6BED5 53%,#F5F0E9 70%,#8F8EA7 83%,#282F47 95%)", opacity: .65 }} />
      <div style={{ position: "absolute", width: 600, height: 400, top: 106, right: -48, border: "1px solid rgba(99,93,132,.37)", borderRadius: "50%", transform: "rotate(-32deg)" }} />
      <div style={{ position: "absolute", width: 620, height: 420, top: 108, right: -60, border: "1px solid rgba(99,93,132,.27)", borderRadius: "50%", transform: "rotate(38deg)" }} />
      <div style={{ display: "flex", flexDirection: "column", position: "relative", zIndex: 2, maxWidth: 845 }}>
        <div style={{ display: "flex", fontSize: 96, fontWeight: 500, lineHeight: 1, letterSpacing: -8 }}>Beyond</div>
        <div style={{ display: "flex", fontSize: 96, fontWeight: 500, lineHeight: 1.05, letterSpacing: -8, color: "#726D9F" }}>intelligence.</div>
        <div style={{ display: "flex", fontSize: 30, marginTop: 23, color: "#525969" }}>Into possibility.</div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", position: "relative", zIndex: 2, borderTop: "1px solid rgba(95,89,123,.37)", paddingTop: 20 }}>
        <span style={{ color: "#77758A", fontSize: 16 }}>Research · Technology · Products</span>
        <span style={{ color: "#77758A", fontSize: 15, letterSpacing: 2 }}>ONEAILABS.AI</span>
      </div>
    </div>,
    size
  );
}
