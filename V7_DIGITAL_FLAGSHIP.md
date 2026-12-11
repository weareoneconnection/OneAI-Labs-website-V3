# OneAI Labs V7.0 — Digital Flagship

## Implemented in PR #4
- Six-scene bilingual V7 homepage with Pearl Future visual narrative.
- Global editorial navigation with six audience-first destinations, accessible desktop dropdowns, mobile menu and locale switching.
- Technology destination replaced with a detailed four-layer responsibility index and explicit boundaries.
- Research destination rebuilt into three evidence-aware research tracks, with stage and limitations visible beside descriptions.
- Products destination redesigned with TheOne focus and three further product pathways.
- Developers redesigned with Pearl Future editorial introduction, API interface index and original developer content.
- Company hero redesigned in warm Pearl Future style while keeping corporate facts and governance disclosures; stale homepage evidence claims are redirected to the dedicated evidence page.
- Global premium editorial footer, preserving legal, contact, developer and organization routes.
- Responsive V7 CSS namespaces, reduced-motion support, and preservation of existing legacy deep product pages.
- V7 content gates replace old V6-specific landing-page assertions; CI workflow updated.

## Files
- `components/v7/DigitalFlagship.tsx`
- `components/v7/EditorialPages.tsx`
- `app/v7.css`, `app/v7-deep.css`, `app/v7-footer.css`
- `components/layout/Navbar.tsx`, `components/layout/Footer.tsx`
- `app/[locale]/page.tsx`, `platform/page.tsx`, `research/page.tsx`, `products/page.tsx`
- `data/nav.ts`, `tests/v7-content.test.mjs`, workflow and package scripts.

## Important content guardrails
A conceptual ecosystem illustration is not a deployed topology. OneMind remains adjacent research with incomplete live cross-service evaluation; OneGPU remains independent R&D. No fake metrics, customer logos, or unpublished achievements were added.

## Before merge or launch
1. CI must complete successfully: npm ci, TypeScript, ESLint, V7 content tests, Next production build and bilingual smoke checks.
2. Review desktop / tablet / mobile screenshots, keyboard operation and reduced-motion behavior.
3. Confirm performance and accessibility targets using real browser Lighthouse reports.
4. Review footer legal details, bilingual marketing copy, actual product availability and verified integration statuses.
5. Review remaining detailed product, Trust and legal pages; build an approved high-fidelity product demonstration before complete flagship release.

No claim is made that design, performance or production release have passed acceptance until evidence is available.

## Phase three: trust and interactive walkthrough
- Trust Center replaced its generic V6 card grid with an accessible bilingual trust-index publication. Existing explicit SOC 2 / ISO 27001 non-certification disclosures remain.
- Evidence now opens with a V7 editorial hero without removing `getEvidenceSummary`, live/snapshot disclosure, historic rejection evidence, or underlying evidence sections.
- Homepage TheOne area now features `WorkflowWalkthrough`: a four-stage, keyboard-operated illustrative walkthrough (intent, authority, execution, verification). The UI **never** executes a model, tool, or external action and explicitly communicates this in both languages.
- Added V7 content tests asserting trust claims, evidence fetching, and simulated-demo semantics.

### Additional release checks
- Validate step buttons and `aria-live` announcements in real browsers and with assistive technology.
- Check all visual compositions at 320, 375, 768, 1024, and 1440px; look for overflow, focus visibility and contrast.
- Verify the latest commit's full CI and inspect third-party dependency vulnerability findings before release.

## Final hardening pass
- Confirmed the prior V7 head `0c5d2345` passed the complete GitHub Actions verification job: clean install, TypeScript, ESLint, V7 content checks, Next production build, and bilingual route smoke.
- Expanded route smoke coverage to Trust, Evidence, Developers, Company, and Chinese equivalents.
- Introduced a **production dependency gate** using `npm audit --omit=dev --audit-level=high`. This blocks High/Critical alerts in production dependencies. Existing reported development-dependency issues require separate risk review.
- Hardened navigation focus visibility, edge-aligned desktop menus, touch targets, and reduced-motion behavior.
- Retained the accessibility and responsive testing requirement: CI route status alone is not browser visual approval.

## Release decision
**Hold / Draft** until the newest CI commit passes and a real production-like preview has been visually assessed at narrow and wide viewports. Do not equate successful compilation, route smoke, or source assertions with a complete performance, accessibility or visual quality certification. Do not deploy to production or merge without final review.
