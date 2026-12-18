# OneAI Labs company reference

This is the canonical source for company facts and public positioning used by the
corporate website. Product pages may explain a system in more detail, but they must
not contradict this document.

Last reviewed: 19 December 2026, for the V10 website. Systems, maturity, connections,
terminology and official links are held as data in `data/strategy/registry.ts`.

## Legal identity

- Legal name: **ONEAI LABS SDN. BHD.**
- Registration number: **202601020394 (1682491-W)**
- Incorporated: **18 May 2026**
- Jurisdiction: **Malaysia**
- Corporate website: **https://www.oneailabs.ai**
- Official public email: **info@oneailabs.ai**

## Company position

OneAI Labs builds a governed AI operating platform and applied businesses that run
on it. The platform turns model access into durable, authorized, executed and
independently verified work. Applied businesses put that platform under real domain
pressure rather than serving as disconnected demos.

The public company line is:

> Governed AI infrastructure for real-world work.

The long-term strategic position, used for architecture, research and the white paper, is:

> Universal Intelligence Infrastructure. / 通用智能基础设施。

It describes direction, not current capability. Brand lines: "ONE ORIGIN. INFINITE
INTELLIGENCE.", "Think. Compute. Create. Act. Evolve. Connect.", "Beyond Intelligence.
Toward Connected Civilization." and "One Core. Infinite Industries."

WAOC (We Are One Connection, https://www.weareoneconnection.org/) is the highest
civilisational vision. It is never a product, component, service or owner of OneAI Labs.

Do not describe the company as a model wrapper, a chatbot studio or an autonomous
self-evolving system.

## Platform architecture

The platform consists of seven systems with separate production responsibilities:

1. **OneAI Core** — model access, routing, usage, cost and commercial control.
2. **OneForge** — capability evaluation, release, promotion and rollback.
3. **TheOne** — the governed AI operating system for coding, research, documents,
   voice, goals and automations; it coordinates authority, proof, memory and learning.
4. **OneMission** — durable mission and task state, assignment, leases and recovery.
5. **OneClaw** — approved tools, actions, integrations and execution.
6. **OneField** — tenant-scoped context, consent, receipts and shared evidence.
7. **Independent Verifier** — verifies outcomes outside the actor that produced them
   and signs verification evidence.

The operating loop is:

```text
Goal → Govern → Plan → Persist → Execute → Verify → Record → Learn → Controlled release
```

OneMission is the source of truth for current work. OneField is the shared context
and evidence layer, not a second scheduler. Independent verification is a service
boundary, not a self-attestation made by the executing agent.

## Applied businesses and Labs

Applied businesses are products OneAI Labs builds and operates in a domain:

- **OneAI Construction** — intelligence for the built world.
- **OneVideo** — an AI-native cinematic production platform. Short drama is the format that
  works today. The public site of the product is still branded OneVideo Studio.
- **OneAI Trading OS** — market research, risk review and strategy evaluation. Preview; simulated
  orders by default; never investment advice.

Labs surfaces are smaller or earlier explorations. They must not be presented as
equivalent in maturity or commercial weight to the platform or applied businesses.

## Maturity and claims policy

Public maturity labels have specific meanings:

- **GA** — own domain, published SLA and paying customers.
- **Beta** — own domain and usable today, without an SLA commitment.
- **Preview** — no public surface yet or still running on a platform-default domain.

Architecture direction is not production evidence. TheOne's public product line is
"Beyond answers. Into action." / "不止回答，开始行动。" It may be described as a
governed AI operating system that gets to know how a person works, and as an L4
learning Agent OS foundation because durable execution, governed authority, memory,
experience, a self model and independent verification are connected. "Learns" and
"evolves" always mean verified experience and controlled improvement through
evaluation, approval, canary and rollback gates. Do not claim autonomous
self-evolution, unsupervised production promotion or an independently proven L5
system.

Metrics must come from a queryable operating system. If live evidence is unavailable,
the website must say so or show a clearly dated snapshot.

## Commercial path

The public path for enterprise agent work is:

```text
Use case → Assessment → Written scope → 30-day pilot → Outcome review → Proposal or stop
```

The pilot is bounded to one operational workflow, up to five named actors, explicit
authority, written success criteria, governed execution and an evidence-backed review.
Scope and pricing are set after assessment. Starting a pilot does not imply a production
SLA, unrestricted access or automatic expansion.

Founder-led delivery is currently limited to two concurrent engagements.

## Public product endpoints

- OneAI Core: https://app.oneai.network
- Core API: https://api.oneai.network
- Core documentation: https://app.oneai.network/docs
- OneForge: https://forge.oneai.network
- TheOne: https://www.the1os.io
- OneMission: https://onemission-agent-production.up.railway.app
- OneClaw: https://oneclaw-production.up.railway.app
- OneField: https://www.waoc.network
- OneAI Construction: https://www.oneaiconstruction.com
- OneVideo Studio: https://www.onevideo.studio

Environment variables may override product URLs at deployment time. The live website
and deployment configuration remain the final source for current endpoints.

## Document ownership

When company facts, platform ownership or maturity change:

1. update this file;
2. update `lib/constants.ts` and `data/products.ts`;
3. update the affected English and Chinese pages together;
4. run the release gate in `docs/WEBSITE_OPERATIONS.md`;
5. record the change in the current release note.

Historical V2 and V3 notes are preserved only as release history and are not current
company documentation.


## V6 website hierarchy — updated 12 December 2026

The public homepage is a **flagship architecture statement**, not an exhaustive
product directory, investor deck or release dashboard. It contains:
- OneAI Labs' real-work intelligence-infrastructure thesis.
- Four navigable layers: Intelligence, Cognition & Control, Durable Execution,
  Memory & Proof.
- Four deep-page entrances: Products, Research, Trust and Developers.

Seven existing platform responsibilities remain as documented above. OneMind is
an adjacent independent cognitive research platform, not an eighth production
service silently merged into the platform. The read-only OneField ↔ OneMind
P10.6 protocol was merged and automatically tested in both source repositories;
real staging credentials, live consent-revocation demonstration and blinded
paired-task benefits remain separate acceptance gates. The public website
must not claim that these live checks or production activation occurred.

OneGPU is independent compute R&D and has not been integrated into TheOne or
OneForge. OneHack, YiVerse and other specialized agents must be portrayed as
independent exploratory systems unless their public deployment, commercial
readiness and security scope are verified separately.

No public enterprise customer, service-level commitment, independent assurance
certification, model-quality increase or universal multi-agent integration may
be inferred from code milestones. Every research card names what remains
unverified. Existing product stage labels must also be checked against real
public service availability before release.
