import { chromium } from "playwright-core";
import fs from "node:fs/promises";

const executablePath=process.env.CHROME_PATH;
if(!executablePath) throw new Error("CHROME_PATH required");
const browser=await chromium.launch({executablePath,headless:true,args:["--no-sandbox","--disable-dev-shm-usage","--disable-gpu"]});
const origin="http://127.0.0.1:3000";
const systems=[
  ["OneAI Core","/core"],["OneForge","/forge"],["TheOne","/theone"],
  ["OneMission","/mission"],["OneClaw","/oneclaw"],["OneField","/field"],
  ["OneAI Bot","/oneai-bot"],["OneAI Trading OS","/trading"],
  ["OneVideo Studio","/video"],["OneAI Construction","/construction"],
  ["OneHack","/onehack"],["AI Recycle OS","/ai-recycle"],
  ["OneMind","/research/onemind"],["OneGPU","/research/onegpu"]
];
const report={checkedAt:new Date().toISOString(),routes:[],views:[],errors:[]};
await fs.mkdir("release-audit/screenshots",{recursive:true});
try {
  for(const locale of ["en","zh"]) {
    for(const [name,path] of systems) {
      const url=origin+(locale==="zh"?"/zh":"")+path;
      const response=await fetch(url,{signal:AbortSignal.timeout(16000)});
      const body=await response.text();
      const ok=response.ok && /<h1[\s>]/i.test(body) && !/NEXT_NOT_FOUND|Internal Server Error/i.test(body);
      report.routes.push({locale,name,path,status:response.status,ok});
      if(!ok) report.errors.push("route "+locale+" "+name+" "+response.status);
    }
  }
  for(const [locale,width,height] of [["en",1440,900],["zh",1440,900],["en",390,844],["zh",390,844]]) {
    const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1,reducedMotion:"reduce"});
    const consoleErrors=[];
    page.on("pageerror",error=>consoleErrors.push(error.message));
    await page.goto(origin+(locale==="zh"?"/zh":"/"),{waitUntil:"networkidle",timeout:30000});
    await page.evaluate(async()=>{await document.fonts.ready;});
    const section=page.locator(".v81-ecosystem-home");
    await section.waitFor({state:"visible"});
    const nodes=section.locator(".v81-living-node");
    const count=await nodes.count();
    if(count!==12)report.errors.push(`home ${locale}/${width}: expected 12, got ${count}`);
    const names=await nodes.locator("span:nth-child(2)").allTextContents();
    const missing=["OneMission","OneClaw","OneAI Bot","OneAI Trading OS"].filter(x=>!names.includes(x));
    if(missing.length)report.errors.push(`missing ${locale}/${width}: ${missing.join(",")}`);
    const numbered=await nodes.locator("small").allTextContents();
    if(numbered.some(x=>/^0(?:10|11|12)$/.test(x)))report.errors.push("bad node numbers "+locale);
    const geometry=await page.evaluate(()=>{
      const stage=document.querySelector(".v81-living-visual");
      const center=document.querySelector(".v81-living-center");
      const items=[...document.querySelectorAll(".v81-living-node")];
      const b=el=>{const x=el.getBoundingClientRect();return {left:x.left,right:x.right,top:x.top,bottom:x.bottom,width:x.width,height:x.height}};
      const overlap=(a,c)=>Math.max(0,Math.min(a.right,c.right)-Math.max(a.left,c.left))*Math.max(0,Math.min(a.bottom,c.bottom)-Math.max(a.top,c.top));
      const boxes=items.map(b), orb=b(center);
      let nodeIntersections=0,centerIntersections=0;
      for(let i=0;i<boxes.length;i++){if(overlap(boxes[i],orb)>60)centerIntersections++;for(let j=i+1;j<boxes.length;j++)if(overlap(boxes[i],boxes[j])>40)nodeIntersections++}
      return {stage:b(stage),nodes:boxes.length,nodeIntersections,centerIntersections,viewportOverflow:document.documentElement.scrollWidth-innerWidth};
    });
    if(geometry.nodeIntersections)report.errors.push(`node collision ${locale}/${width}: ${geometry.nodeIntersections}`);
    if(geometry.centerIntersections)report.errors.push(`center collision ${locale}/${width}: ${geometry.centerIntersections}`);
    if(geometry.viewportOverflow>3)report.errors.push(`horizontal overflow ${locale}/${width}: ${geometry.viewportOverflow}px`);
    const claw=section.locator(".v81-living-node",{hasText:"OneClaw"});await claw.click();
    const clawLink=await section.getByRole("link",{name:/Explore system|探索项目/}).getAttribute("href");
    if(clawLink!==(locale==="zh"?"/zh/oneclaw":"/oneclaw"))report.errors.push(`OneClaw href ${clawLink}`);
    const recycle=section.locator(".v81-living-node",{hasText:"AI Recycle OS"});await recycle.click();
    const details=await section.locator(".v81-living-info").innerText();
    if(!/research|研发/i.test(details))report.errors.push("AI Recycle classification not visible "+locale);
    await page.addStyleTag({content: ".v7-global-header { visibility: hidden !important; }"});
    const filename=`release-audit/screenshots/ecosystem-${locale}-${width}.png`;
    await section.screenshot({path:filename,animations:"disabled"});
    report.views.push({locale,width,count,geometry,consoleErrors,filename});
    if(consoleErrors.length)report.errors.push(...consoleErrors.map(x=>`page error ${locale}/${width}: ${x}`));
    await page.close();
  }

  // Product/detail pages: visual smoke at actual desktop and mobile widths,
  // including localized headings, runtime errors, and any horizontal overflow.
  report.productViews=[];
  for(const [locale,width,height] of [["en",1440,900],["zh",390,844]]) {
    const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1,reducedMotion:"reduce"});
    let pageErrors=[];
    page.on("pageerror",error=>pageErrors.push(error.message));
    for(const [name,path] of systems) {
      const target=origin+(locale==="zh"?"/zh":"")+path;
      pageErrors=[];
      const response=await page.goto(target,{waitUntil:"domcontentloaded",timeout:25000});
      await page.evaluate(async()=>{await document.fonts.ready});
      const h1=page.locator("h1").first();
      const heading=await h1.textContent().catch(()=>"");
      const horizontalOverflow=await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
      if((response?.status()??500)>=400)report.errors.push(`product view HTTP ${name} ${locale}`);
      if(!heading?.trim())report.errors.push(`product view missing heading ${name} ${locale}`);
      if(horizontalOverflow>3)report.errors.push(`product view overflow ${name} ${locale}: ${horizontalOverflow}px`);
      if(pageErrors.length)report.errors.push(...pageErrors.map(error=>`product view ${name} ${locale}: ${error}`));
      const anchors=await page.locator("a[href]").evaluateAll(els=>els.map(e=>({text:(e.textContent||"").trim().slice(0,90),href:e.getAttribute("href")})).filter(x=>x.href&&(/^https?:\/\//.test(x.href)||x.href.startsWith("/"))).slice(0,35));
      const safe=name.toLowerCase().replace(/[^a-z0-9]+/g,"-");
      const screenshot=`release-audit/screenshots/detail-${locale}-${safe}.png`;
      await page.screenshot({path:screenshot,animations:"disabled",fullPage:false,timeout:25000});
      report.productViews.push({name,locale,width,heading:heading?.trim(),horizontalOverflow,anchors,screenshot});
    }
    await page.close();
  }
} finally {
  await browser.close();
}
await fs.writeFile("release-audit/browser-report.json",JSON.stringify(report,null,2));
console.log("BROWSER AUDIT",JSON.stringify({routes:report.routes.length,views:report.views.map(x=>({locale:x.locale,width:x.width,geometry:x.geometry})),errors:report.errors},null,2));
if(report.errors.length)process.exitCode=1;
