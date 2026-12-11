# OneAI Labs V8.1 — Living Ecosystem & Atlas Refinement

## Why
The V8.0 Atlas introduced a valuable searchable registry but turned the cinematic homepage into a twelve-card administrative-looking index. V8.1 restores the accepted V7 idea: **OneAI Labs at the center, select systems orbiting around it.** The complete interactive registry remains available on the dedicated `/ecosystem` page.

## Implemented
- A new `LivingEcosystem` component, selecting eight systems from the canonical `data/ecosystem.ts` registry, not maintaining a second set of product descriptions or maturity claims.
- Central optical OneAI Labs sculpture and asymmetric curated nodes for TheOne, OneAI Core, OneForge, OneField, OneVideo, OneHack, AI Recycle OS and OneMind.
- Click/tap node -> contextual short description, editorial maturity, validation boundary and product/research detail URL. No fabricated connected-service lines.
- Updated homepage scene: only the map is replaced; existing brand arrival, the intelligent field, TheOne experience, research and closing remain intact.
- Full `IntelligenceAtlas` retained on `/ecosystem` and `/zh/ecosystem`, now with constellation/directory view switch, preserving category and search filters.
- On narrower screens the homepage ring becomes centered emblem + responsive curated grid rather than shrinking tiny pills beyond readability.
- Scoped V8.1 styles, keyboard focus indicators, reduced-motion fallback and existing bilingual UI patterns.
- Content regression tests distinguish V8.1 home constellation from full Atlas subpage.

## Editorial boundaries
Node proximity and membership represent **brand organization only**. The canonical `verifiedIntegrationEdges` registry remains empty: neither the homepage nor the subpage asserts verified live production relationships. OneGPU is independent research and intentionally located on the full Atlas / Research rather than forced into the selected homepage group.

## Review & release checklist
1. Current HEAD CI must pass installation, high/critical production dependency audit, TypeScript, ESLint, content assertions, Next production build and bilingual route smoke.
2. Review screenshots of homepage EN/ZH and complete Atlas at 320, 375, 768, 1024, 1440 and 1920 CSS px.
3. Verify keyboard operation, focus visibility, selected-system announcements, screen reader headings, responsive overflow and pointer target sizing.
4. Verify long Chinese system names on the smallest supported screen.
5. Measure real Lighthouse performance and web vitals; no claimed scores without evidence.
6. Review product names, maturity and research boundaries before merging to main.
7. Do not merge or deploy without review.
