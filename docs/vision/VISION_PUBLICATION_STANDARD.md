# Vision Ω: publication standard

## One source

`content/vision/ONEAI_LABS_VISION_WHITEPAPER_{EN,ZH}.md` are the only texts. `lib/vision/parse.mjs` turns them into one document tree, which renders both the website and the PDF. Do not edit either output by hand.

## Building

```bash
cd publication
npm ci
npm run build   # parity check, figures, social images, PDFs
```

Chrome or Chromium is required. Set `CHROME_PATH` if it is not found. `npm run fit` recalculates `layout.json` after large text changes; it takes a few minutes. `sh review.sh <folder>` renders every page for inspection.

## Rules

1. Every technical statement about a OneAI Labs system carries a maturity label. Use the lowest label the evidence supports.
2. Performance figures state hardware, software version, model, precision, workload, repetitions, comparator and bias.
3. Concept drawings of hardware are marked as conceptual.
4. English and Chinese change together. `npm run check` and `npm run test:content` must pass.
5. References are checked at the source before they are added.
6. No valuation, customer, revenue or market-share claim. No claim of general intelligence or unsupervised self-improvement.
7. The official logo is used unmodified.
8. Every PDF page is inspected as an image before release.

## Versions

A correction raises the third number, new content the second, a change to a definition, separation or conjecture the first. Published PDF files are never replaced under the same name once released. A correction that lowers a label is announced as prominently as one that raises it.

## Typography

PDF: Inter, Source Serif 4, Noto Sans SC, Noto Serif SC, JetBrains Mono, all under the SIL Open Font License. Web: the site's own fonts.
