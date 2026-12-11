# OneAI Labs V7.2 — Living Intelligence Identity

## Positioning
V7.2 **refines** the accepted V7 Pearl Future aesthetic, rather than restarting the brand. It inherits V7.1's WAOC and We Are One Connection footer. The aim is a memorable, ownable visual system with a clear technical identity and reliable accessibility.

## Delivered in this upgrade
1. **Signature artifact** (`components/v7/LivingIntelligenceField.tsx`): deterministic vector construction with 22 interwoven spatial rings, 12 filaments and a single optical core. Three contexts (`pearl`, `nocturne`, `research`) share one geometry and alter only presentation. No downloaded imagery, expensive WebGL, autoplay video, network requests or claimed production topology.
2. **Brand rhythm**: arrival, the intelligence field, research transition and platform/product/research page introductions use the same signature, avoiding inconsistent decorative gradient balls.
3. **Responsive typography & cinematic spacing**: a more precise CJK line-height and letter-spacing scale; tighter editorial proportions on desktop, soft artifacts on mobile, and very narrow viewport overrides.
4. **Motion ethics**: two low-speed rotational motion layers and one deliberate breathing motion; `prefers-reduced-motion` disables all, no parallax scroll hijacking or cursor-tracking.
5. **Contextual chapter index**: a keyboard-accessible six-section navigation rail on wider displays; plain hash anchors work independently of JavaScript. An IntersectionObserver only updates the current-location label; the content never depends on it.
6. **Microinteraction refinement**: actionable destination nodes, navigation popovers, product indices and footer links receive restrained focus/hover feedback.
7. **Preserved boundaries**: TheOne workflow remains explicitly simulated; OneMind integration is research-state and OneGPU independent; no fabricated performance, product integrations or customer evidence.
8. **Release gates**: content source assertions cover shared artwork reuse, motion fallback, chapter anchors and the previous V7.1 external links.

## Design tokens
- Pearl Paper: #F2EEE8
- Ink: #202535
- Deep Space: #131A29
- Optical Pearl: #D6D5E7
- Amethyst: #807AA6
- Text Secondary: #5C6270
- Temporal rhythm: 11s breath; 48s/58s contrasting ring cycles, disabled for reduced motion.
- Motion curve: cubic-bezier(.22,1,.36,1)
- No novelty font asset or unlicensed logo introduced.

## Verification needed before production
- CI: `npm ci`, prod dependency audit, TypeScript, ESLint, content tests, production build and bilingual route smoke.
- Visual QA widths: 320, 375, 768, 1024, 1440 and 1920; check the artifact does not cover heading text or CTA, no 320px overflow, and dark/light scene contrast.
- Keyboard & accessibility: chapter index links and current state, nav escape/focus, dynamic workflow announcements, WCAG 2.2 AA.
- Motion: reduced-motion settings on iOS, Android and desktop browsers.
- Real Lighthouse measurement, including LCP/CLS/INP, remains required. CI success alone is not proof of these values.
- Deploy a **preview** to inspect before any production release.

## Next design iteration (not included)
- Verified real product recordings/captures with source and date labels.
- Sourced architecture graph with a concept layer and separately verified production-integration layer.
- Editorial technical notes and benchmark registry with provenance.
- User-approved, privacy-reviewed interactive product demo backed by sandboxed test accounts.

## Merge policy
Stacked PR against `feat/v7-1-connected-universe` until V7.1 PR is merged. After V7.1 merges to main, rebase or retarget V7.2 against main, rerun full CI, and review the exact resulting diff. No auto merge or production deployment.

## Complete-brand touchpoints implemented
- Share cards (`app/opengraph-image.tsx`) now use the Pearl Future palette, minimal brand thesis and restrained optical motif instead of the older blue/gold control-plane promotion.
- The browser icon (`app/icon.tsx`) now uses a small-scale, high-contrast optical glyph.
- EN/ZH metadata in `app/[locale]/layout.tsx` uses the current V7.2 brand line while retaining product/technical discovery keywords.
- A dedicated workflow (`.github/workflows/v7-visual-preview.yml`) builds the site and records ten viewport screenshots (EN/ZH home, Technology, Research, Products, each at desktop/mobile). **The artifacts are for human review, not automated design acceptance.**
