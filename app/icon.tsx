import { readFileSync } from "node:fs";
import { join } from "node:path";

// Exact approved OneAI Labs emblem. Replaces the obsolete blue "1A" placeholder.
// Icon route is a WebP image (128px), not a procedurally recreated logo.
export const size = { width: 128, height: 128 };
export const contentType = "image/webp";
export const dynamic = "force-static";

export default function Icon() {
  const bytes = readFileSync(join(process.cwd(), "public", "brand", "oneai-official-icon.webp"));
  return new Response(bytes, {
    headers: { "Content-Type": "image/webp", "Cache-Control": "public, max-age=86400" }
  });
}
