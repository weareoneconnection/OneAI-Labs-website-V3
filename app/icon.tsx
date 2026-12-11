import { readFileSync } from "node:fs";
import { join } from "node:path";

/** ONEAI LABS approved V4.1 monochrome symbol. */
export const size = { width: 1024, height: 1024 };
export const contentType = "image/svg+xml";
export const dynamic = "force-static";

export default function Icon() {
  const bytes = readFileSync(join(process.cwd(), "public", "brand", "oneai-v4.1-symbol-white.svg"));
  return new Response(bytes, { headers: { "Content-Type": "image/svg+xml", "Cache-Control": "public, max-age=86400" } });
}
