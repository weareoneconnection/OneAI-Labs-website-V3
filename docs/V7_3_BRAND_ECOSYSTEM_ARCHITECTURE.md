# OneAI Labs V7.3 — Brand Architecture and Ecosystem Clarity

## Evidence driving this change
The V7.1 footer screenshot shows a large secondary hero repeating two external destinations: WAOC and We Are One Connection. Their meaning differs: WAOC is a coordination network, while We Are One Connection communicates the manifesto. Equal large cards overstate their navigational importance, isolate them from OneAI Labs, and consume too much vertical space.

## Implemented in this branch
- Compact editorial footer band with a shared relationship statement and two understated destination links, preserving the exact URLs `https://www.waoc.io/` and `https://www.weareoneconnection.org/`.
- No autoplay network graphic, unnecessary WebGL, or a second competing hero inside the footer.
- Added OneHack as a clearly named independent security research project in Products, navigation, the sitemap and a bilingual information page.
- OneHack page uses explicit authorization requirements and does not assert public product availability or unverified attack functionality. Railway origin is retained as configuration/reference, not treated as a general-user landing page.
- Updated content tests and route smoke coverage.

## Recommended world-class design plan (future phase, NOT all implemented here)
### 1. Brand hierarchy
**OneAI Labs** = research, engineering, and technology products.
**WAOC** = connection and coordination network.
**We Are One Connection** = intellectual / philosophical manifesto.
Use a compact footer relationship module by default, with optional detailed brand lineage on Company. Do not claim live technical integration based on related narrative or shared names.

### 2. Product taxonomy
- **Flagship experience:** TheOne.
- **Platforms and systems:** OneAI Core, OneForge, OneMission, OneClaw, OneField, with clear maturity and integration evidence.
- **Applied products:** OneVideo Studio, OneAI Construction.
- **Specialist intelligence & independent R&D:** OneHack (authorized security assessment), OneMind (cognitive research), OneGPU (independent computing R&D), and other verified research tracks.
The categories above are **editorial groupings**, not verified service topology or release stages.

### 3. Homepage information rhythm
Keep V7's memorable opening, then disclose:
1. Brand thesis (less text, one CTA);
2. One flagship product with factual visual capture;
3. Interactive system map with sourced status;
4. Real evidence/case studies with date and scope;
5. Research frontiers;
6. Human reason/manifesto relationship;
7. Compact corporate footer.
A visual identity should have one signature motif, not ten competing animated artifacts.

### 4. Premium design rules
- Short, precise headlines with optical CJK/Latin type tuning.
- Light/dark contrast on purpose; no heavy full-width card grids.
- High information density only where needed (research and technology), sparse homepage.
- Responsive 320/375/768/1024/1440/1920 screens, reduced-motion settings, keyboard focus and screen readers.
- No automatic dark-to-light scroll hijack, no unverified logos, metrics, certificates, or deployment claims.
- Maintain LCP <=2.5s, CLS <=0.1, and measured interaction targets as performance goals rather than untested claims.

### 5. OneHack product maturity / exposure policy
- Treat the OneHack Railway URL as an API/service endpoint pending public-access verification, not as an interactive website.
- Public site should describe scope, responsible usage, evidence and actual research stage.
- Do not link to internal API capabilities or imply that authorization is optional.
- Add real screenshots, assessments and measured results only when approved.

## Release gates
- CI typecheck, ESLint, content assertions, production dependency audit and bilingual route smoke including `/onehack`.
- Human desktop/mobile visual review of compact footer layout.
- Ensure links are accessible and external sites open safely.
- Merge/deploy only following code review and the current commit's passing CI.
