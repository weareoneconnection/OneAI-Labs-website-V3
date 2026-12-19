#!/bin/sh
# Render every page and make contact sheets: [EDITION=v4] review.sh <outDir>
S="$1"; rm -rf "$S"; mkdir -p "$S"
if [ "$EDITION" = v4 ]; then en=../public/whitepapers/OneAI-Labs-Omega-Vision-White-Paper-V4.0-EN.pdf; zh=../public/whitepapers/OneAI-Labs-Omega-Vision-White-Paper-V4.0-CN.pdf
else en=../public/whitepapers/oneai-labs-vision-v3.0-en.pdf; zh=../public/whitepapers/oneai-labs-vision-v3.0-zh.pdf; fi
for l in en zh; do (eval f=\$$l; pdftoppm -r 60 -png "$f" "$S/$l" && node sheets.mjs "$S" $l 10) & done; wait
