# Vision White Paper V4.0

This folder holds the complete source of Version 4.0. The website still serves Version 3.0, whose files are unchanged.

| Path | Content |
| --- | --- |
| `manuscript/` | Editable English and Chinese sources |
| `figures/{en,zh}/` | 33 vector figures per language. Their generators are `../figures/*.mjs` |
| `pdf/` | The two finished PDFs |
| `docs/` | Evidence registry, hypotheses register, bibliography, website summaries and reports |
| `edition.json`, `layout.json`, `print-v4.css` | Title data, page fitting and print styles for this edition |

## Building

```bash
cd publication
npm ci
EDITION=v4 node check-parity.mjs
EDITION=v4 node figures.mjs
node v4/registers.mjs
EDITION=v4 node build-pdf.mjs
EDITION=v4 sh review.sh /tmp/v4-pages
```

Without `EDITION=v4` the same scripts build Version 3.0. Chrome or Chromium is required. `build-pdf.mjs --fit` recalculates `layout.json` and discards the hand-set values for Appendix C (Chinese) and Appendix F (English), so check those pages afterwards.

The evidence registry is maintained by hand. The other registers are generated from the manuscripts, so edit the manuscripts and not the output.

## Publishing on the website

Version 4.0 is not connected to any page. Switching the website is a separate change that needs the owner's approval, and Version 3.0 should stay available at a permanent address when it happens. `docs/WEBSITE_EXECUTIVE_SUMMARY_{EN,CN}.md` is ready for that change.
