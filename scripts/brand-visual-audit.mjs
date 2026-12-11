import { chromium } from "playwright-core";
import fs from "node:fs/promises";

const origin="http://127.0.0.1:3000";
const chrome=process.env.CHROME_PATH;
if(!chrome)throw new Error("Chrome executable not found");
const browser=await chromium.launch({executablePath:chrome,headless:true,args:["--no-sandbox","--disable-gpu","--disable-dev-shm-usage"]});
const findings=[],errors=[];
await fs.mkdir("brand-qa",{recursive:true});
for(const [locale,width,height] of [["en",1440,900],["zh",1440,900],["en",390,844],["zh",390,844]]){
 const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1,reducedMotion:"reduce"});
 const route=locale==="zh"?"/zh":"/";
 const jsErrors=[];page.on("pageerror",e=>jsErrors.push(e.message));
 await page.goto(origin+route,{waitUntil:"networkidle"});
 await page.evaluate(async()=>document.fonts.ready);
 const brand=page.locator("header.v7-global-header a.v7-brand");
 const logo=brand.locator("img.oneai-official-mark");
 const image=await logo.evaluate(el=>({src:el.getAttribute("src"),loaded:el.complete&&el.naturalWidth>0,naturalWidth:el.naturalWidth,width:el.getBoundingClientRect().width}));
 const logoTransparency=await logo.evaluate(async (img)=>{
   await img.decode();const canvas=document.createElement("canvas");
   canvas.width=img.naturalWidth;canvas.height=img.naturalHeight;
   const c=canvas.getContext("2d");if(!c)return null;
   c.drawImage(img,0,0);
   const sample=(x,y)=>Array.from(c.getImageData(x,y,1,1).data);
   let visible=0; for(let y=2;y<canvas.height-2;y+=12)for(let x=2;x<canvas.width-2;x+=12){if(sample(x,y)[3]>110)visible++}
   return {topLeft:sample(0,0),topRight:sample(canvas.width-1,0),visible};
 });
 if(!logoTransparency||logoTransparency.topLeft[3]>10||logoTransparency.topRight[3]>10)errors.push("Logo still has opaque background tile "+locale+" "+width);
 if(!logoTransparency||logoTransparency.visible<15)errors.push("Logo is transparent/blank at the center "+locale+" "+width);
 const wordmark=await brand.getAttribute("aria-label");
 const footer=page.locator("footer.v82-signature-footer");
 const motto=await footer.locator(".oneai-brand-motto").innerText();
 const footerImage=await footer.locator(".oneai-official-footer-lockup img").evaluate(el=>el.complete&&el.naturalWidth>0);
 const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-window.innerWidth);
 if(!image.loaded||!footerImage)errors.push("Brand image does not load "+locale+" "+width);
 if(!wordmark?.toLowerCase().includes("oneai labs"))errors.push("Wordmark spelling mismatch "+locale+" "+width+": "+wordmark);
 if(motto.trim()!=="ONE ORIGIN. INFINITE INTELLIGENCE.")errors.push("Footer motto wrong "+locale+" "+width);
 if(overflow>3)errors.push("Horizontal overflow "+locale+" "+width+" "+overflow);
 if(jsErrors.length)errors.push(...jsErrors.map(x=>locale+" "+width+": "+x));
 const headerScreenshot=`brand-qa/header-${locale}-${width}.png`;
 await page.locator("header.v7-global-header").screenshot({path:headerScreenshot,animations:"disabled"});
 const footerScreenshot=`brand-qa/footer-${locale}-${width}.png`;
 await footer.screenshot({path:footerScreenshot,animations:"disabled"});
 findings.push({locale,width,image,logoTransparency,wordmark,motto,footerImage,overflow,jsErrors,headerScreenshot,footerScreenshot});
 await page.close();
}
for(const target of ["/icon","/opengraph-image","/brand/oneai-v4.1-horizontal-white.svg"]){
 const res=await fetch(origin+target,{signal:AbortSignal.timeout(18000)});
 const data=new Uint8Array(await res.arrayBuffer());
 const mime=res.headers.get("content-type")||"";
 findings.push({target,status:res.status,contentType:mime,bytes:data.length});
 if(!res.ok||data.length<500)errors.push("Brand metadata image failed: "+target+" "+res.status);
 if(target==="/opengraph-image"&&!mime.startsWith("image/png"))errors.push("OG image MIME mismatch: "+mime);
 if(target==="/icon"&&!mime.startsWith("image/"))errors.push("Favicon MIME mismatch: "+mime);
}
await browser.close();
await fs.writeFile("brand-qa/report.json",JSON.stringify({findings,errors},null,2));
console.log(JSON.stringify({findings,errors},null,2));
if(errors.length)process.exitCode=1;
