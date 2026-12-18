#!/bin/sh
# Render every page and make contact sheets: review.sh <outDir>
S="$1"; rm -rf "$S"; mkdir -p "$S"
for l in en zh; do (pdftoppm -r 60 -png ../public/whitepapers/oneai-labs-vision-v3.0-$l.pdf "$S/$l" && node sheets.mjs "$S" $l 10) & done; wait
