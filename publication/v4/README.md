# Vision White Paper V4.0

Version 4.0 is the current edition on the website. This folder holds its build settings and reports. Version 3.0 is archived at `/vision/v3`, and its files are unchanged.

| Path | Content |
| --- | --- |
| `content/vision/v4/` | Editable English and Chinese sources, `edition.json` and `figures.json` |
| `public/vision/v4/figures/{en,zh}/` | 33 vector figures per language. Their generators are `../figures/*.mjs` |
| `public/whitepapers/` | The finished PDFs of both editions |
| `docs/` | Evidence registry, hypotheses register, bibliography, website summaries and reports |
| `layout.json`, `print-v4.css` | Page fitting and print styles for this edition |

## Building

```bash
cd publication
npm ci
EDITION=v4 node check-parity.mjs
EDITION=v4 node figures.mjs
node v4/registers.mjs
EDITION=v4 node build-pdf.mjs
EDITION=v4 node og.mjs
EDITION=v4 sh review.sh /tmp/v4-pages
```

Without `EDITION=v4` the same scripts build Version 3.0. Chrome or Chromium is required. `build-pdf.mjs --fit` recalculates `layout.json` and discards the hand-set values for Appendix C (Chinese) and Appendix F (English), so check those pages afterwards.

The evidence registry is maintained by hand. The other registers are generated from the manuscripts, so edit the manuscripts and not the output.

## On the website

`lib/vision/load.ts` maps each edition to its files and names the current one. `data/strategy/publications.ts` lists editions for readers. The page reads the manuscript directly, so editing it changes the site; rebuild the PDF at the same time. For a new edition, add it to both files and move Version 4.0 to its own address.

The reports in `docs/` describe the state before release.
