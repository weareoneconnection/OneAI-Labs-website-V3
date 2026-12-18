# Vision Ω: research report

Edition 3.0. Review closed on 18 December 2026.

## What was reviewed

| Source | Method | Limit |
| --- | --- | --- |
| OneAI Labs source repositories (17 current systems and sites) | Read-only clones. Architecture documents, source, tests, CI history and retained experiment records were read. | Systems were not run or re-benchmarked for this paper. Figures are the projects' own records. |
| This website | Content, product data, design language, tests and CI. | None. |
| We Are One Connection | Public site and its repository. | Published text describes a shared vision. It does not establish ownership or integration. |
| 69 external references | Each checked against arXiv, Crossref or the publisher's page. | Checking existence and details is not a systematic literature review. |

Most engine repositories are private. A detailed matrix with commits and file paths is kept outside this public repository. The public version is [the evidence matrix](VISION_TECHNICAL_EVIDENCE_MATRIX.md).

## Findings that shaped the paper

1. **Separation of powers is already in the code.** OneMind proposes without execution authority, OneForge requires a second principal for promotion, and a separate verifier service signs receipts. The paper's three separations generalise that practice.
2. **The strongest records are refusals.** OneForge rejected a trained candidate that scored 0.5700 against 0.6283. OneYi configurations that ran faster were refused because outputs did not match. A OneMind prompt with a higher total score was refused because it lost a whole category.
3. **The loop is partly connected.** Four interfaces have a production record. The return path from a released capability into service is coded but not enabled.
4. **Hardware work is simulation.** OneGPU is a software engine with a draft instruction set and register-transfer simulations. There is no FPGA result and no silicon.
5. **OneYi has no repository of its own.** It lives inside OneGPU, and the paper says so.
6. **AI Recycle OS has not performed a real large-model merge,** and no capability gain has been shown.

## Original contributions of the paper

- Intelligence defined as verified outcomes under finite resources and delegated authority, with *verified yield* as a measurable quantity.
- Three separations: intelligence and authority, execution and verification, learning and promotion.
- Hypothesis 1, the limiting capacity.
- Conjecture 1, verification-bounded evolution, and the idea of verification debt.
- The generation test, which asks whether infrastructure helped to make a better version of its own part.
- The autonomy ceiling, set by reversibility and verifiability.
- A test of legitimate connection.

These are proposals. Each has a stated condition under which it would be abandoned. None has been peer reviewed.
