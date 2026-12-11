import { chromium } from "playwright-core";
import fs from "node:fs/promises";

const chrome = process.env.CHROME_PATH;
if (!chrome) throw new Error("CHROME_PATH is required");
const browser = await chromium.launch({
  executablePath: chrome,
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage", "--disable-gpu"]
});
const origin = "http://127.0.0.1:3000";
const scenes = [
  ["arrival", ".v7-arrival"],
  ["ecosystem", ".v81-ecosystem-home"],
  ["research", ".v7-research"],
  ["closing", ".v7-ending"],
  ["vision", ".v82-future-vision"],
  ["footer", ".v82-signature-footer"]
];
await fs.mkdir("visual-review-v82", { recursive: true });
for (const [label,width,height] of [["desktop",1440,900],["mobile",390,844]]) {
  const page = await browser.newPage({
    viewport: { width, height },
    deviceScaleFactor: 1,
    reducedMotion: "reduce"
  });
  await page.goto(origin+"/", { waitUntil: "networkidle" });
  await page.evaluate(async () => { await document.fonts.ready; });
  for (const [name, selector] of scenes) {
    const element = page.locator(selector);
    await element.waitFor({ state: "visible" });
    await element.screenshot({ path: `visual-review-v82/${name}-${label}.png`, animations: "disabled", timeout: 30000 });
    if (name === "arrival") await page.addStyleTag({content: ".v7-global-header { visibility: hidden !important; }"});
    const dims = await element.evaluate(el => ({ scrollWidth:el.scrollWidth, clientWidth:el.clientWidth }));
    console.log(label, name, dims);
  }
  await page.close();
}
await browser.close();
