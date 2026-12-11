import { ImageResponse } from "next/og";
import { readFileSync } from "node:fs";
import { join } from "node:path";

export const alt = "ONEAI LABS — ONE ORIGIN. INFINITE INTELLIGENCE.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Official approved emblem is embedded from the repository's brand asset at
// render time; don't redraw or substitute the old 1A glyph.
export default function OpengraphImage() {
  const emblem = "data:image/svg+xml;base64," + readFileSync(
    join(process.cwd(), "public", "brand", "oneai-v4.1-symbol-white.svg")
  ).toString("base64");

  return new ImageResponse(
    <div style={{
      display: "flex", flexDirection: "column", justifyContent: "space-between",
      position: "relative", width: "100%", height: "100%", padding: 76,
      color: "#F6F3FC",
      background: "linear-gradient(135deg, #0B0F2E 0%, #181934 64%, #23244B 100%)"
    }}>
      <div style={{
        display: "flex", position: "absolute", width: 640, height: 640,
        top: -270, right: -180, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(116,86,211,0.3), rgba(116,86,211,0))"
      }}/>
      <div style={{display:"flex",alignItems:"center",gap:22}}>
        <img src={emblem} width={104} height={104} alt=""/>
        <div style={{display:"flex",flexDirection:"column",justifyContent:"center"}}>
          <div style={{fontWeight:800,fontSize:42,letterSpacing:-2}}>ONEAI</div>
          <div style={{fontWeight:650,fontSize:20,letterSpacing:14,color:"#B4A5E8",marginLeft:4}}>LABS</div>
        </div>
      </div>
      <div style={{display:"flex",flexDirection:"column",maxWidth:1030}}>
        <div style={{display:"flex",flexDirection:"column",fontSize:66,fontWeight:620,letterSpacing:-2,lineHeight:1.08}}>
          <span>ONE ORIGIN.</span><span>INFINITE INTELLIGENCE.</span>
        </div>
        <div style={{fontSize:23,lineHeight:1.55,color:"#C4C1D4",marginTop:30}}>
          Research. Technology. Products. Building what comes after AI.
        </div>
      </div>
      <div style={{display:"flex",justifyContent:"space-between",width:"100%",fontSize:17,letterSpacing:3,color:"#AFA8C8"}}>
        <div>ONEAI LABS</div><div>ONEAILABS.AI</div>
      </div>
    </div>,
    size
  );
}
