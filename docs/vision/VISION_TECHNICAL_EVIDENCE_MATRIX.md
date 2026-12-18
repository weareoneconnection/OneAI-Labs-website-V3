# Vision Ω: technical evidence matrix

Public version. Evidence was produced and checked by OneAI Labs and not by a third party. Labels follow Appendix C of the paper: **V** verified in a stated environment, **I** implemented and pending acceptance, **R** active research, **P** planned, **L** long-term, **U** ultimate vision.

## Principal claims

| Claim | Conditions | Label | What it does not show |
| --- | --- | --- | --- |
| OneForge rejected a candidate below production | 27 Aug 2026. Qwen3-8B adapter, two T4 nodes, 100 steps, 50 cases, 0.5700 against 0.6283 | V | That OneForge improves models |
| Four learning-loop interfaces connected | Project production record, 10 Sep 2026. One approved sample exported to OneForge | V | That the loop learns |
| OneGPU total throughput, eight concurrent requests: 301.7 against 200.0 tok/s | M5 Pro 24 GB, Qwen3-8B 4-bit, mlx-lm 0.31.3, best of several runs, ±2% | V | Results on other machines, or any chip performance |
| OneGPU single sequence: 60.5 against 61.7 tok/s | Same | V | An advantage. The engine is slightly slower here |
| OneYi configurations 9.35% and 4.82% faster, both refused | Won 11 and 9 of 12 paired rounds. Output mismatch with the reference library, 17.6% timing drift | R | A released improvement |
| OneISA cores agree with the reference | Simulation. 59 faults injected, 58 caught | R | Any FPGA, area, power or silicon result |
| OneMind peer review with calculation, 16 to 24 of 80 | Synthetic problems, 8B model, 13 wins and 5 losses, developer-scored | R | An advantage at equal budget |
| OneMind revised prompt refused, 199 to 240 of 504 | Contradictions detected fell from 108 to 0 | R | A quality gain |
| OneMind scheduling pilots, 0 and 1 of 30 | Synthetic | R | Anything beyond the setup |
| AI Recycle isolated worker executes and signs | Fixed synthetic candidates on a hosted runner | I | Automated repair of general software |
| Digital human first audio, median 2.9 s and 95th percentile 4.0 s | Seven turns, one machine, commercial services, 6 Nov 2026 | R | A service level |

## Interfaces

| Interface | Label |
| --- | --- |
| OneAI Core → TheOne, TheOne → OneClaw, TheOne → OneField, OneField → OneForge | V |
| OneClaw → OneField, OneForge → OneAI Core, OneField → OneMind, TheOne ↔ OneMind, TheOne → OneMission | I |
| AI Recycle OS → OneForge and OneClaw, OneGPU and OneYi → OneForge | P |
| Any system → robot or factory | L |

## Known gaps

- No capability has been verified by an independent third party.
- No result was reproduced during this review.
- The evidence matrix on this page cannot be checked from public material alone, because most source repositories are private.
- The website's own `verifiedIntegrationEdges` remains empty. It requires independent evidence, which is a stricter rule than label V.
