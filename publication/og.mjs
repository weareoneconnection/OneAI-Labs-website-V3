// Social preview images for /vision and /zh/vision.
import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core"; import { chromePath } from "./chrome.mjs"; import { P, V4, readEdition } from "./edition.mjs";
const here = path.dirname(fileURLToPath(import.meta.url)), pub = path.join(here, "../public");
const edition = readEdition(), out = path.join(pub, V4 ? "vision/v4" : "vision");
const data = (file, type) => `data:${type};base64,${fs.readFileSync(file).toString("base64")}`;
const fonts = path.join(here, "node_modules/@fontsource/inter/files");
const browser = await chromium.launch({ executablePath: chromePath() });
for (const lang of ["en", "zh"]) {
  const e = edition[lang], page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await page.setContent(`<style>@font-face{font-family:I;font-weight:400;src:url(${data(path.join(fonts, "inter-latin-400-normal.woff2"), "font/woff2")})}@font-face{font-family:I;font-weight:600;src:url(${data(path.join(fonts, "inter-latin-600-normal.woff2"), "font/woff2")})}
  body{margin:0;width:1200px;height:630px;background:#070b16;color:#f3f6fc;font-family:I,"PingFang SC","Noto Sans SC",sans-serif;position:relative;overflow:hidden}.a{position:absolute;right:-90px;top:20px;width:880px}.l{position:absolute;left:68px;top:58px;width:196px}
  div{position:absolute;left:72px;bottom:62px}h1{font-size:88px;line-height:1.05;letter-spacing:-3px;margin:0;font-weight:600}p{margin:18px 0 0;font-size:27px;line-height:1.4;width:560px}small{display:block;margin-top:22px;font-size:20px;color:#aeb9cf}</style>
  <img class="a" src="${data(path.join(P.figures, lang, "fig-01.svg"), "image/svg+xml")}"><img class="l" src="${data(path.join(pub, "brand/oneai-v4.1-horizontal-white.svg"), "image/svg+xml")}"><div><h1>${e.title}</h1><p>${e.subtitle}</p><small>${e.kind} ${edition.version}</small></div>`);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path.join(out, `og-${lang}.png`) });
  await page.close();
}
await browser.close();
