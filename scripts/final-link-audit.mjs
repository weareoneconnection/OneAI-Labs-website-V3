// Production release readiness: resolve real product destinations without inventing live status.
// This diagnostic NEVER changes production data or submits forms / credentials.
import fs from "node:fs/promises";

const destinations = [
  ["OneAI Core app","https://app.oneai.network/"],
  ["OneForge","https://forge.oneai.network/"],
  ["TheOne","https://www.the1os.io/"],
  ["OneMission","https://onemission-agent-production.up.railway.app/"],
  ["OneClaw","https://oneclaw-production.up.railway.app/"],
  ["OneField","https://www.waoc.network/"],
  ["OneVideo Studio","https://www.onevideo.studio/"],
  ["OneAI Construction","https://www.oneaiconstruction.com/"],
  ["OneHack","https://onehack-production-4c279731.up.railway.app/"],
  ["OneAI Trading OS","https://oneaitradingbot.vercel.app/"],
  ["WAOC","https://www.waoc.io/"],
  ["We Are One Connection","https://www.weareoneconnection.org/"],
  ["Core Docs","https://app.oneai.network/docs"]
];
const records=[];
for (const [name,url] of destinations) {
  let status=null, finalUrl=url, error=null, durationMs=0;
  const started=Date.now();
  try {
    // Many hosts do not implement HEAD; GET is closer to how a visitor opens a product.
    const response=await fetch(url,{method:"GET",redirect:"follow",signal:AbortSignal.timeout(13000),headers:{"User-Agent":"OneAILabsReleaseQA/1.0"}});
    status=response.status;
    finalUrl=response.url;
    await response.body?.cancel();
  } catch(e) { error=e instanceof Error?e.message:String(e); }
  durationMs=Date.now()-started;
  const state= status===null?"unverified":status>=200&&status<400?"responding":(status===401||status===403)?"access-gated":"failing";
  records.push({name,url,status,finalUrl,state,error,durationMs});
  console.log(`[${state}] ${name}: ${status??"N/A"} ${finalUrl}${error?" "+error:""}`);
}
await fs.mkdir("release-audit",{recursive:true});
await fs.writeFile("release-audit/external-link-report.json",JSON.stringify({checkedAt:new Date().toISOString(),records},null,2));
const markdown=["# OneAI Labs external product-link audit","",
  "A network response is **not** proof the product features work. Login/access gates require manual review.",
  "", "| Destination | HTTP | Assessment | Final URL |","|---|---:|---|---|",
  ...records.map(r=>`| ${r.name} | ${r.status??"—"} | ${r.state} | ${r.finalUrl} |`),
  "","Inspect every failing and unverified destination before approving a public demo link."].join("\n");
await fs.writeFile("release-audit/external-link-report.md",markdown);
console.log("AUDIT SUMMARY",JSON.stringify(records.reduce((acc,r)=>(acc[r.state]=(acc[r.state]||0)+1,acc),{})));
// Exit successfully so that the diagnostic report is always uploaded for human triage.
