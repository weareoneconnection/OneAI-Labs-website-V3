// Selects which edition the publication scripts build. Both write to the files the website
// serves: Version 4.0 is the current edition, Version 3.0 the archived one and the default here.
// usage: EDITION=v4 node build-pdf.mjs
import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), at = (...p) => path.join(root, ...p);
export const V4 = process.env.EDITION === "v4";
export const P = V4
  ? { manuscript: (l) => at(`content/vision/v4/ONEAI_LABS_VISION_WHITEPAPER_V4_${l.toUpperCase()}.md`), edition: at("content/vision/v4/edition.json"), captions: at("content/vision/v4/figures.json"), figures: at("public/vision/v4/figures"), layout: at("publication/v4/layout.json"), pdf: at("public/whitepapers"), count: 33 }
  : { manuscript: (l) => at(`content/vision/ONEAI_LABS_VISION_WHITEPAPER_${l.toUpperCase()}.md`), edition: at("content/vision/edition.json"), captions: at("content/vision/figures.json"), figures: at("public/vision/figures"), layout: at("publication/layout.json"), pdf: at("public/whitepapers"), count: 25 };
export const readEdition = () => JSON.parse(fs.readFileSync(P.edition, "utf8"));
export const manuscript = (l) => fs.readFileSync(P.manuscript(l), "utf8");
