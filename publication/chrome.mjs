import fs from "node:fs"; import os from "node:os"; import path from "node:path";
/** Locate a local Chromium. Set CHROME_PATH to override. */
export function chromePath() {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH;
  const base = path.join(os.homedir(), "Library/Caches/ms-playwright");
  const dirs = fs.existsSync(base) ? fs.readdirSync(base).filter((d) => /^chromium-\d+$/.test(d)).sort().reverse() : [];
  for (const d of dirs) for (const app of ["chrome-mac-arm64", "chrome-mac"]) { const r = path.join(base, d, app); if (fs.existsSync(r)) for (const a of fs.readdirSync(r).filter((x) => x.endsWith(".app"))) { const bin = path.join(r, a, "Contents/MacOS"); return path.join(bin, fs.readdirSync(bin)[0]); } }
  throw new Error("Chromium not found. Set CHROME_PATH.");
}
