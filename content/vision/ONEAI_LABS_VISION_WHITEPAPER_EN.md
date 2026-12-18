# FRONT

## Publication Statement {#statement}

This document is a strategic research programme. It states what OneAI Labs believes about intelligence, what it intends to build, how each belief could be shown to be wrong, and what has and has not been established at the date of publication.

It is not an offer of securities, a product specification, a delivery schedule or a certification. It contains no valuation, revenue forecast, customer count or market-share estimate. Nothing in it claims artificial general intelligence, superintelligence or autonomous recursive self-improvement.

Every technical statement about a OneAI Labs system carries one of six maturity labels. The labels are used the same way in the text, the figures and the appendices.

| Label | Name | What it means here |
|---|---|---|
| {V} | Verified existing capability | Observed in a stated environment, with evidence retained by the project. Unless a passage says otherwise, the evidence was produced and checked by OneAI Labs, not by a third party. |
| {I} | Implemented, pending acceptance | Code and tests exist. Acceptance in the intended operating environment has not been completed. |
| {R} | Active research | Work is under way. Results are partial, negative or not yet replicated. |
| {P} | Planned integration | A connection between systems that has been designed or proposed but not demonstrated end to end. |
| {L} | Long-term research | A direction with no OneAI Labs implementation. |
| {U} | Ultimate vision | A destination that orients the work. It is not a technical claim. |

The technical status in this edition reflects a review of source repositories, tests, design documents and retained experiment records completed on 18 December 2026. Passing continuous integration is not production acceptance. A design is not an integration. A digital signature proves who signed a record, not that the record is true.

## Executive Summary {#summary}

Artificial intelligence has learned to produce answers faster than anyone can establish whether they are right. That gap, and not the size of the next model, is the problem this paper is organised around.

We begin with a working definition. Intelligence is the capacity to turn a goal into a verified outcome, with finite resources, inside delegated authority, in a way that carries over to the next goal. Under this definition intelligence is a property of a closed loop and not of a model. A model that cannot act, be checked or learn from the check is a component of intelligence, in the way that an engine is a component of a journey.

From that definition follow three separations that shape every system described here. Intelligence is not authority: a system that can think of an action has not thereby earned the right to take it. Execution is not verification: the system that did the work cannot be the one that certifies it. Learning is not promotion: an improvement that has been found has not been released. These are not slogans added to finished products. They are invariants already enforced in OneAI Labs source code, and they have already caused our own candidates to be refused.

The paper makes one central conjecture, which we call verification-bounded evolution: the rate at which an intelligent system can safely improve is limited by the rate at which its improvements can be verified, not by the rate at which they can be generated. If that is right, the scarce resource of the coming decades is trustworthy evidence, and the infrastructure worth building is the infrastructure that produces it. The conjecture is falsifiable, and Chapter 16 says how.

The architecture has four layers. TheOne is the operating system that holds goals, authority and continuity. Six engines supply cognition (OneMind), knowledge (OneField), computation (OneGPU), optimisation (OneYi), regeneration of digital assets (AI Recycle OS) and the manufacture of capabilities (OneForge). A set of runtime services connects models, missions, action, interaction, defensive security and independent verification. Industry systems test all of it against real work.

Strategy unfolds along three axes: vertical depth, from applications down to instruction sets and eventually hardware; horizontal expansion, from three first-party industries to an open ecosystem; and physical evolution, from digital agents toward machines that act in the world. Progress is measured in eight horizons that are entered by evidence and not by date.

The final horizon is not technical. OneAI Labs works on how intelligence is created, run and governed. We Are One Connection (WAOC) asks what that intelligence is for, and answers: connection between people, knowledge, organisations and machines that each party enters freely and can leave.

:::key
**OneAI Labs creates and advances intelligence. WAOC envisions a more connected civilization.**
:::

# PART I — THE ORIGIN
> What intelligence is, where today's approach runs out, and what we mean by One.

## Chapter 01 — The Origin of Intelligence {#ch01}

### The question beneath the question

In 1950 Alan Turing replaced the question "Can machines think?" with one that could be tested [2]. The move was methodological before it was philosophical: exchange an undefined word for an observable procedure. Seventy-five years later the procedure has largely been absorbed. Machines converse. The question has returned in a harder form, because fluent conversation turned out to be possible without much of what we expected to accompany it.

We take the same step again. We do not ask whether a machine is intelligent. We ask what must be observed before the word is justified.

### From information to outcome

Shannon's theory made information measurable by setting meaning aside [1]. That was its strength, and it marks its edge. A message can carry many bits and change nothing. Knowledge begins when information constrains expectation: when, having received it, a system would bet differently about the world. Intelligence begins one step later, when a changed expectation changes what the system does, and the world answers.

Four relations follow, and the rest of this paper depends on them.

- **Information and intelligence.** Information is the raw material. Its value to an intelligent system is the difference it makes to a decision.
- **Computation and intelligence.** Every inference is a physical process with a physical cost. Landauer showed that erasing a bit has a minimum energy price [3]. Intelligence is never free; it is always intelligence per unit of time, energy and attention.
- **Knowledge and intelligence.** Knowledge is what makes the next problem cheaper than the last. A system that solves the same problem at the same cost for ever is competent, but it is not accumulating anything.
- **Feedback and intelligence.** Without a response from outside itself, a system can become more confident but not more correct. Newell and Simon treated the study of symbol systems as an empirical science for the same reason: what a system can do is discovered by building it and watching [5].

### A working definition

:::define
**Definition 1 — Intelligence.** The capacity of a system to turn goals into verified outcomes, under finite resources and within delegated authority, in a way that transfers to goals it has not met before.
:::

The definition owes a debt to Chollet, who argued that skill at a task says little about intelligence unless one controls for prior knowledge and experience, and who proposed measuring the efficiency of acquiring new skill [15]. We keep his insistence on generalisation and efficiency and add two conditions from engineering practice: the outcome must be verified by something other than the system that produced it, and the actions taken must lie within authority that someone actually granted.

It can be written as a measurable quantity. Let goals g be drawn from a distribution D. Let a system S act with resource budget r and authority A, producing outcome o. Let V be a verifier independent of S that returns a score between 0 and 1.

:::formula
Y(S ; D, r, A, V) = E over g∼D [ V(g, o) · 1{every action of S lies in A} ]
:::

We call Y the **verified yield**. An improvement is a positive difference in Y between two systems measured with the same D, r, A and V. Change any of the four and the comparison is void. This is the single most common way in which progress in artificial intelligence is misreported.

### What the definition does not claim

Y is not a theory of mind. It says nothing about experience or consciousness, and we make no claim about either. It is relative: a system may have high yield on one distribution and none on another, so there is no such thing as a score for intelligence in general. It inherits the weaknesses of its verifier: where V is poor, Y is meaningless. And it treats an unauthorised success as worth nothing, which is a normative choice and not a discovery. We make that choice openly. A result obtained by exceeding one's authority is not a smaller success but a different kind of event.

### The origin

Where, then, does intelligence originate? Not in a parameter, a chip or a data set. It originates when a purpose meets a world that can say no. Everything that follows is an attempt to build that meeting well.

## Chapter 02 — The Limits of Today's AI {#ch02}

### What scaling achieved

The dominant paradigm deserves to be described accurately before it is criticised. The Transformer gave the field an architecture that parallelises [17]. Scaling laws showed that loss falls predictably with parameters, data and compute [18], and later work showed how those should be balanced [19]. Sutton's observation that general methods which use computation tend to win has aged well [16]. Systems built in this way have contributed to protein structure prediction [49] and to new mathematical constructions [45]. Any account of the future that treats this as a detour will be wrong.

Our argument is narrower. The paradigm optimises the generation of plausible outputs. Six limits appear when outputs must become outcomes.

### Six structural limits

**The limit of verification.** Generation scales with compute. Verification, outside a few formal domains, still scales with people. Checking each step of a solution helps in mathematics [28], but models used as judges of other models show measurable biases [29]. As output becomes cheap, the cost of establishing that it is correct becomes the dominant cost of using it.

**The limit of continuity.** A context window is not a memory. Systems that retrieve documents [26] or page information in and out of context [25] extend reach, but they do not by themselves decide what was learned, who may see it, when it stopped being true or how to forget it.

**The limit of authority.** Language models that interleave reasoning with action [27] are now commonplace. When such a model calls a tool, intention and permission pass through the same channel: text. Least privilege, a principle stated for computer systems in 1975 [6], is difficult to enforce when the component that decides is also the component that asks.

**The limit of measurement.** Benchmarks saturate, leak and reward format. Apparent emergent abilities can be produced by the choice of metric [23]. We have met this ourselves. In one internal OneMind study {R}, a revised prompt raised the total score on 504 generated items from 199 to 240, an improvement on any dashboard. Broken down by category, the revision had lost every one of the 108 contradictions the original prompt had detected and had gained by answering "insufficient evidence" almost everywhere. It was not adopted. A single aggregate would have recommended releasing a system that had lost one of its three abilities.

**The limit of energy.** Transistor density no longer brings proportional gains in power efficiency [40], and architects have argued for domain-specific hardware and software designed together [39]. Intelligence that depends on indefinitely rising energy use has an economic ceiling even where it has no technical one.

**The limit of embodiment.** Text describes the world without resisting it. Brooks argued that intelligence should be built up from contact with the environment and not from representation alone [8]. A system that has never been contradicted by friction, delay or breakage knows the physical world by hearsay.

### The common cause

These six limits are usually treated as separate engineering problems. We think they share a cause: in each case the loop between producing something and finding out whether it worked has been left open, or closed by the producer.

| Limit | The open loop | What closing it requires |
|---|---|---|
| Verification | Output is not checked by an independent party | A verifier with its own trust boundary |
| Continuity | Experience is not turned into governed memory | Provenance, consent, revision and forgetting |
| Authority | Intention and permission share a channel | Authority carried outside the model |
| Measurement | Aggregate scores hide lost abilities | Frozen, stratified, paired evaluation |
| Energy | Compute is not tied to outcomes | Cost per verified outcome as the objective |
| Embodiment | The environment cannot answer back | Simulation, sensing and supervised contact |

### What we are not saying

We are not saying that larger models have stopped improving, that neural networks cannot reason or that a modular architecture will beat an end-to-end one. The last is an empirical question, and history gives end-to-end learning a strong prior. If a single model closes all six loops internally and can be shown to do so by an outside party, much of our architecture becomes unnecessary. The separations of Chapter 03 would not, because they concern responsibility, and responsibility does not disappear when capability increases.

## Chapter 03 — The Philosophy of One {#ch03}

### Why One

The official declaration of OneAI Labs is ONE ORIGIN. INFINITE INTELLIGENCE. It can be read as a brand line. Here we read it as a design constraint.

One does not mean uniform, centralised or singular. A world with one model, one owner or one opinion would be the failure of this project. One means three things.

**One origin.** Every consequential action taken by a machine must be traceable, through an unbroken chain of delegation, to a human purpose. Intelligence may multiply without limit. Accountability may not become anonymous.

**One continuity.** What is learned, decided and proved should survive the session, the model and the product version in which it happened.

**One connection.** Separate capabilities become valuable to one another when they share contracts for meaning, authority and evidence. The unity lies in the contracts and not in the ownership.

Infinite intelligence, on this reading, is not a forecast of unlimited power. It is the observation that there is no fixed list of forms that intelligence can take, provided that each can be traced to its origin.

### Three separations

Systems that are meant to be trusted for a long time need rules that do not depend on how clever their components become. We adopt three.

:::define
**First separation — Intelligence is not authority.** The ability to devise an action confers no right to perform it. Authority is granted by a person or institution, is scoped and expires, and is carried outside the model.
:::

:::define
**Second separation — Execution is not verification.** No system may certify its own success. A verifier must have its own keys, its own administration and its own access to evidence.
:::

:::define
**Third separation — Learning is not promotion.** A discovered improvement is a candidate. It becomes a capability only after evaluation against a frozen baseline, approval by a principal who did not propose it, and a release that can be reversed.
:::

None of these ideas is new in isolation. Separation of duties is old in accounting, independent verification and validation has a long record in spaceflight software [61], and Wiener warned in 1960 that a machine pursuing a goal quickly and irrevocably had better be given the goal we really want [4]. What we propose is to make all three hold at once, in software, as conditions that cannot be switched off for convenience.

They are already visible in code. OneMind's architecture document states as invariants that model output is not evidence, that consensus is not verification and that learning is not automatic promotion {I}. In OneForge, a request to promote a model returns "accepted" and not "done", because a second principal must approve it {V}. TheOne's verifier is designed as a separately administered service that signs receipts with its own key {I}.

### The cost of separation

Separation is not free. It adds latency, duplicated work and organisational friction, and on easy tasks it may add nothing else. An honest philosophy names the price. Our claim is conditional: the value of separation grows with the irreversibility of the action and with the difficulty of checking it. Chapter 21 turns that claim into a rule for how much autonomy to grant.

### Plurality as a requirement

A system that verifies itself is not one system but one opinion. The philosophy of One therefore requires plurality: several model families, several verifiers, several institutions and people who disagree. Unity without difference is not connection. It is enclosure.

## Chapter 04 — Six Foundations of Intelligence {#ch04}

### From definition to capacities

If intelligence is the closing of a loop between goal and verified outcome, one can ask what a system must be able to do for the loop to close. We identify six capacities. They are a research framework and not a claim about the structure of the brain. Cognitive architectures since Soar have proposed other decompositions [7], and recent work has organised language agents around memory, action and decision [24]. Ours differs in treating computation, creation and connection as capacities of intelligence and not as its supporting services.

:::fig 02
:::

| Capacity | The question it answers | What it produces | How it fails |
|---|---|---|---|
| **THINK** | What is the case, and what follows? | Models, plans and stated uncertainty | Fluent error |
| **COMPUTE** | What does it cost to find out? | Executed work within a budget | Waste, or false precision |
| **CREATE** | What does not yet exist that should? | Software, models, algorithms, designs | Novelty without use |
| **ACT** | What may be changed, and by whom? | Authorised change in the world | Unauthorised or irreversible harm |
| **EVOLVE** | What did the result teach? | Verified improvement | Drift mistaken for progress |
| **CONNECT** | Who else is affected, and who else knows? | Shared meaning, consent and trust | Isolation, or capture |

### The limiting-capacity hypothesis

The capacities form a cycle, and a cycle is only as strong as its weakest stage. This suggests a hypothesis that resembles Amdahl's reasoning about parallel speed-up.

:::define
**Hypothesis 1 — The limiting capacity.** For a given class of goals, verified yield is governed mainly by the weakest of the six capacities. Strengthening any other capacity produces gains within measurement noise until the limiting one changes.
:::

This can be tested. Take a fixed goal distribution, perturb one capacity at a time under an equal budget and measure the change in yield. The hypothesis fails if gains are spread evenly across capacities, or if improving an already strong capacity reliably helps.

A small internal result shows the kind of observation that motivates it. In two exploratory OneMind pilots {R}, an 8-billion-parameter open model was asked to schedule eight dependent jobs. Given a strategic hint about critical paths, it solved 0 of 30 problems, the same as without the hint. Given the earliest start times computed for it, it solved 1 of 30. The obstacle was evidently not the missing strategy. Thirty synthetic problems establish nothing general. They illustrate why one measures before deciding which capacity to strengthen.

### Nine relations

The framework lets us state positions on the relations that any theory of intelligence must address.

- **Information** is potential difference. Intelligence is what does work with it.
- **Computation** is the metabolism of intelligence: necessary, measurable and never the purpose.
- **Knowledge** is intelligence that has been paid for once and can be spent again.
- **Action** is the only way intelligence can be wrong in a manner that matters.
- **Creation** is intelligence directed at the space of possible tools, including its own.
- **Feedback** is the teacher. Independent feedback is the only teacher that cannot be flattered.
- **Autonomy** is delegated, graded and revocable. It is a relationship and not an attribute of a machine.
- **The physical world** is the verifier of last resort.
- **Civilization** is the longest-running intelligent system we know. It has always worked by connecting minds that did not fully understand one another.

### Scope and limits

The six capacities are not proven to be minimal, complete or independent. THINK and CREATE overlap. CONNECT may prove to be a property of the other five. We keep the framework as long as it predicts where effort pays, and Appendix B states the conditions under which we would abandon it.

# PART II — THE ARCHITECTURE
> How separate capabilities become one infrastructure without becoming one point of failure.

## Chapter 05 — Universal Intelligence Infrastructure {#ch05}

### What infrastructure means

Infrastructure is what others can build on without asking how it works. Roads, power grids and the internet became infrastructure when three conditions were met: stable interfaces, predictable failure and open use. Intelligence today meets none of them fully. Interfaces change with each model, failures are silent and fluent, and the terms of use belong to the provider.

Universal Intelligence Infrastructure is the long-term position of OneAI Labs {U}. It names the systems through which intelligence is produced, run, remembered, verified and connected. Universal describes the ambition of the interfaces. It does not mean that one company should supply everything, and it does not describe the present state of our products.

:::fig 03
:::

### Four layers and one boundary

**The operating layer** is TheOne. It receives goals, holds identity and continuity, decides what is needed and carries authority.

**The engine layer** holds six engines, each with one responsibility. OneMind reasons and proposes. OneField remembers and records consent. OneGPU computes. OneYi searches for better configurations. AI Recycle OS takes existing digital assets apart and recombines them. OneForge trains, evaluates and releases capabilities.

**The service layer** carries work to completion. OneAI Core provides model access, routing and cost accounting. OneMission holds long-running work as durable task graphs. OneClaw performs authorised actions with tools. OneAI Bot and OneAI Digital Human are ways for people to meet the system. OneHack conducts authorised defensive security research.

**The industry layer** confronts the rest with reality: OneVideo in professional video production, OneAI Construction (Construction OS and Construction Twin) in the built environment, and OneAI Trading OS in market research and risk control, for which we make no claim of investment performance.

Across all four runs one boundary: the **Independent Verifier**. It belongs to no layer because it judges them all.

### What flows between systems

An architecture is defined less by its boxes than by what crosses their edges. Five kinds of traffic are kept distinct.

| Flow | Carries | Typical path | Rule |
|---|---|---|---|
| Goal flow | Intent, constraints, success criteria | Person → TheOne → OneMission | The goal is never rewritten silently |
| Authority flow | Scoped, expiring permission | Person → TheOne → OneClaw | Models cannot create it |
| Data flow | Context, artefacts, results | OneField ⇄ OneMind, OneClaw | Consent and tenancy travel with the data |
| Evidence flow | Receipts, measurements, digests | Any system → Independent Verifier → OneField | The subject cannot edit its own evidence |
| Capability flow | Candidate models, tools, kernels | AI Recycle OS, OneYi → OneForge → runtime | Nothing arrives without evaluation |

### What exists and what does not

:::fig 04
:::

Figure 4 separates the present from the target. Within the OneAI Labs records we reviewed, four interfaces have a retained production record: OneAI Core serving models to TheOne, TheOne dispatching execution to OneClaw, TheOne depositing signed run receipts in OneField, and OneField exporting approved evidence to OneForge as a versioned data set {V}. The last of these had carried a single approved sample at the time of the record. It shows that the path is connected, not that the cycle produces learning. The return path, in which a model released by OneForge is served back through OneAI Core, is coded and not enabled {I}.

Contracts and shadow-mode integrations exist between OneMind and OneField and between OneMind and TheOne {I}. They are advisory: they do not influence production decisions. OneGPU, OneYi and AI Recycle OS are independent research and development programmes. Their connection to OneForge and TheOne is proposed {P}.

We state this plainly because a diagram in which every box is joined to every other box would be easy to draw and would mislead everyone who used it, starting with ourselves.

### Why build it as one architecture

The case for a shared infrastructure is economic and epistemic. Economically, each industry would otherwise rebuild identity, memory, routing, evaluation and audit. Epistemically, evidence gathered in one domain can inform another only if both record it in the same form. Whether that reuse is real is an open question, and Research Question 10 is designed to answer it.

## Chapter 06 — Cognitive Intelligence and World Models {#ch06}

### Cognition as compilation

A compiler takes a description of what is wanted and produces a sequence of operations, with guarantees about how the two relate. OneMind treats cognition in a similar way. A request becomes a typed task, the task becomes a bounded graph of cognitive operations, and the graph is executed by whichever models and calculators suit each node. What comes out is a proposal with a digest, an account of its evidence and an estimate of its uncertainty.

OneMind is therefore not a model. It is an intelligence plane above models {I}. Its implemented components include strict request typing, a context firewall that separates trusted from untrusted input, multi-family model routing, staged councils in which solver and critic work in isolation, deterministic calculators for arithmetic and scheduling, durable trajectories and externally verified memory write-back. It holds no execution authority.

:::fig 05
:::

### Levels of truth

OneMind grades what it believes. A claim produced by a model stands at the lowest usable level, whatever the model's confidence. Attested evidence raises it. Agreement among models does not. Only an externally verified outcome reaches the top. The design reflects a simple observation: when several models share training data, their agreement may be one error reported several times.

### World models

Prediction is the test of understanding. Clark's account of the brain as a prediction engine [12] and the line of work from learned latent simulators [20] to agents that plan in imagination across many domains [21] and generative interactive environments [22] point in the same direction: systems act better when they can ask what would happen if. Lake and colleagues argued that causal models of this kind separate understanding from pattern recognition [14].

We distinguish three kinds of world model, because confusing them causes harm.

- **Explicit models** state their variables and rules. They can be inspected and will be wrong in visible ways. OneMind's current world-model work is of this kind {R}: bounded linear state graphs with declared interventions, updated each period by comparing prediction with observation.
- **Learned models** infer dynamics from data. They scale to perception and control but are hard to audit.
- **Institutional models** are the schedules, drawings and registers with which organisations already represent themselves. Construction Twin begins here.

Our long-term hypothesis is that useful world models will be hybrids: learned perception feeding explicit structure, with institutional records as a source of correction {L}.

### Does architecture add intelligence?

This is the most important question that can be put to OneMind, and it is not settled. Routing, councils and memory all consume tokens. If a single strong model given the same total budget does as well, the architecture is overhead.

Evidence so far is mixed, and we report it as such {R}. On 80 generated problems that could be decomposed, peer review supported by local calculation raised an 8-billion-parameter model from 16 correct to 24, with 13 wins, 5 losses and longer running times. The gain came with a deterministic calculator in the loop and cannot be credited to the council alone. These runs were designed, executed and scored by the developers on synthetic problems. They justify a controlled trial. They do not replace one.

The trial we propose fixes the base models, freezes the questions, equalises the total budget and includes an arm that uses the calculators with no council. It is set out as Research Question 1.

### What would change our mind

If, at equal budget, a single model matches the full architecture on held-out problems written by someone else, we will keep the governance functions of OneMind, which stand on other grounds, and stop claiming that its cognitive structure adds intelligence.

## Chapter 07 — Knowledge, Memory and Shared Context {#ch07}

### Memory is a social contract

Storage is a solved problem. Memory is not, because memory involves decisions that storage never has to make. Is this true? Who said so? Who may know? Until when? What else changes if it is withdrawn? For an individual these questions are handled by tact and forgetting. For an infrastructure they must be handled by design.

OneField is the knowledge and memory infrastructure of OneAI Labs. Its premise is that a remembered item has four inseparable parts: content, provenance, permission and lifecycle. Remove any one and what remains is data.

:::fig 06
:::

### What is implemented

The current system provides tenant-isolated memory with row-level security enforced by the database, a private-by-default graph that stores references and digests in place of content, an event journal committed in the same transaction as the change it describes, consent receipts and signed evidence receipts from other systems {I}. Revoking consent disables the associated records for training and emits an event that downstream systems can observe. A federated protocol allows OneMind to read scoped knowledge packs and requires the authorisation revision to remain identical before, during and after the read, so that a revocation during the transfer invalidates it {I}.

Two limits matter. Revocation cannot recall data that has already been exported. And a stored record carries no presumption of truth: it records that something was said, by whom and under what permission.

### The life of a piece of knowledge

Knowledge in OneField is meant to move through states and not to accumulate without end: observed, attributed, corroborated, verified, contested, superseded and forgotten. Most memory systems for language agents concentrate on recall. We consider demotion and forgetting equally important. An organisation that cannot retire an old belief will go on acting on it.

### Shared context without shared exposure

When several agents and people work on one goal, they need common ground. The usual solution is to give everyone everything. The alternative is to let context be projected: each participant receives the part of the shared state that its role and permission allow, derived from a single source, with a record of what was disclosed. Standards for expressing provenance [65] and verifiable credentials [66] offer a vocabulary that others can read.

### Transfer across tasks

The long-term promise of shared memory is that work in one project makes the next project easier. This is the least proven claim in the chapter. Retrieval can hurt as well as help, and a lesson from one context may be an error in another. OneMind's integration with OneField therefore runs in shadow: a response that uses memory is compared with one that does not, and the gate requires at least 30 paired tasks, a mean gain of at least 0.05, a confidence interval that excludes zero, bounded extra latency and cost, and no violation of scope or consent. The code for this gate exists. The trial with independent graders has not been run {I}.

### A principle of return

People who contribute knowledge to a shared system are usually the last to benefit from it. We intend that contributors should be able to see where their knowledge was used, withdraw it going forward and receive attribution {L}. This is a design goal shared with WAOC and is taken up in Chapter 24.

## Chapter 08 — The Intelligence Operating System {#ch08}

### What an operating system is for

Operating systems exist because programs cannot be trusted to share a machine politely. They allocate scarce resources, isolate failures and enforce permissions, and they hide complexity behind a small set of abstractions: process, file, user. An intelligence operating system faces the same need with different resources. What is scarce now is attention, trust, budget and authority.

TheOne is our attempt at such a system. Its surface is intended to become simpler as the structure underneath it deepens. A person states a goal. The system works out whether it needs memory, models, skills, other agents, code, a browser or a person's approval.

:::fig 07
:::

### The abstractions

| Classical OS | Intelligence OS | Why it changes |
|---|---|---|
| Process | Goal or mission | Work is defined by its outcome and may last for weeks |
| Scheduler | Cognitive and compute allocation | The choice is which model, how much thought and when to stop |
| File | Memory with provenance | Content without origin and permission cannot be used safely |
| User and permission | Delegated authority with scope, budget and expiry | The actor may be software acting for someone |
| System call | Governed tool use | Each call may change the world outside |
| Exit code | Independent verification receipt | The process cannot report its own success |
| Log | Experience | Records are kept in order to improve future work |

### The present system

TheOne today is a governed execution system that brings together conversation, coding, agents and missions behind tenant-scoped authority {I}. Durable checkpoints, provider routing, approval and budget gates, evidence records and a migration-safe promotion path are in place, and its release process is designed to fail closed: without a separate candidate deployment, a fresh end-to-end canary and a receipt bound to the exact revision, promotion does not occur. Its own documentation distinguishes current operational truth from roadmap and from history, and we have followed that distinction here.

The wider picture of a persistent root intelligence, which keeps its identity, its experience and a measured model of its own abilities, is a direction and not a description {L}.

### Knowing what it does not know

Among the capabilities we hope to develop, one deserves separate mention. A capability self-model would let TheOne state, for a given kind of task, how often it has succeeded, how recently, with which tools and with what uncertainty, and decline or ask for help on that basis. It is an engineering notion and not a claim about awareness. It is also testable: a good self-model is calibrated, and calibration can be scored.

### The unified runtime question

Is a unified runtime better than a well-chosen collection of tools? It might not be. Unification can add latency, hide faults and spread errors. Research Question 6 compares the same complex tasks, with the same models and budgets, executed with and without TheOne's shared state, recovery and verification. The measures are completion verified by an outside party, recovery after injected faults, human minutes spent and total cost. If the unified runtime does not win on verified completion at comparable cost, its case would rest on governance alone.

# PART III — THE COMPUTATION
> Intelligence has a physical price. This part is about who sets it, and whether it can be checked.

## Chapter 09 — Autonomous Computing {#ch09}

### Why an intelligence company studies computation

Most organisations that build with artificial intelligence treat computation as something to rent. For many purposes that is right. We study it directly for two reasons. The first is cost: the price of a verified outcome depends on what happens inside the kernel as well as on the quality of the model. The second is trust. If an answer depends on arithmetic that nobody can reproduce, independent verification stops at the surface.

OneGPU is an independent research and development programme in computation {R}. Despite its name it is not a chip. Precision about this matters enough to set out in a table.

| Level | What it is | Status in OneGPU |
|---|---|---|
| Software engine | Kernels and a runtime that execute models on existing processors | Running on Apple GPUs, measured locally {V} |
| Instruction architecture | A draft 32-bit instruction set, OneISA, with a simulator | Implemented, experimental and not binary-stable {I} |
| Hardware description | Register-transfer code for scalar, vector and tensor units | Simulated only {R} |
| FPGA | Logic running on reconfigurable hardware | No evidence yet {L} |
| Silicon | A manufactured chip | No implementation {L} |

### A checkable engine

The software engine runs several open model families with its own Metal kernels and uses a NumPy implementation as a reference. Its distinguishing aim is that each step can be checked: exact mode is compared with a 64-bit reference, batched decoding is tested to give the same bits as decoding alone, and faults are deliberately injected into kernels to see whether the tests notice.

:::fig 08
:::

Table 9.2 reports measurements retained by the project. They were made by the developers on a single machine and should be read with the conditions beneath them.

| Workload | OneGPU | mlx-lm 0.31.3 | Difference |
|---|---|---|---|
| Single-sequence greedy decoding, 256 tokens | 60.5 tok/s | 61.7 tok/s | −2% |
| Prompt reading, 4K context | 1691 tok/s | 1784 tok/s | −5% |
| Eight concurrent requests, total throughput | 301.7 tok/s | 200.0 tok/s | +51% |
| Code editing with prompt-lookup speculation | 172.9 tok/s | 59.2 tok/s (feature absent) | 2.9× |

:::note
**Conditions.** Apple M5 Pro, 24 GB. Model Qwen3-8B, 4-bit (mlx-community). OneGPU V111, high-performance policy, 16-bit key-value cache. Best of several runs per item; figures vary by about ±2% with machine state. Developer-run, one device, one model, no independent replication. The speculation row compares a feature with its absence and is not a kernel-for-kernel comparison; the technique is established [42]. CUDA, ROCm and multi-machine paths have been exercised only through CPU and Apple devices. These are software results and say nothing about chip performance.
:::

The fair summary is that for a single request the engine is level with or slightly behind a strong existing library, and that it gains where work can be shared or predicted. Concurrency is a known source of leverage in language-model serving [43]. Independent replication on other machines is the next requirement.

### One description, several targets

Compilers such as TVM [37] and infrastructures such as MLIR [38] showed how a single description can be lowered to many targets. OneGPU's intermediate form, OneIR, describes the model's unquantised operations once and generates both a program for the OneISA simulator and a Metal kernel. Random differential tests compare the two with each other and with hand-written kernels {I}. The generated kernels exist to check, not to be fast. The long-term idea is to keep a single verified meaning while the hardware beneath it changes.

### What autonomous should mean

Autonomous computing, as we use the phrase, is a system that measures its own execution, proposes changes and submits them for approval. It does not change its defaults on its own authority. The distinction is the third separation applied to kernels. Chapter 10 describes the part that proposes.

## Chapter 10 — Optimization Intelligence {#ch10}

### The problem of interacting choices

Performance engineering, hyperparameter tuning and experiment planning share a structure: many discrete choices, strong interactions, expensive and noisy evaluation and a small budget. With fifteen yes-or-no options there are 32,768 combinations, and perhaps two dozen can be measured.

OneYi is the OneAI Labs programme for such problems {R}. It currently lives inside the OneGPU repository and is applied to real inference kernels and to synthetic high-dimensional benchmarks.

### On the name

The I Ching arranges 64 hexagrams as six binary lines and attends to the transitions between them. OneYi takes from it a way of picturing a combinatorial state space: a state is a binary vector, a move flips one or more lines and attention falls on how lines interact. That is the extent of the inheritance. The methods are established ones, including Gaussian-process surrogates, acquisition functions, regularised interaction models and designed experiments [10] [13]. We make no claim that the classical text contains mathematics it does not contain, or that it predicts anything.

:::fig 09
:::

### How a search is run

A search begins by declaring the context: device, operating system, model, code version and workload. States that cannot apply are excluded. Every candidate is measured in alternating pairs against the unchanged baseline, and any candidate that changes the model's output is disqualified however fast it is. The winner is frozen and then tested on prompts it has not seen. Random, coordinate and plain Gaussian-process searches receive the same budget.

### What happened

The result we find most instructive is a refusal. On real hardware, OneYi found one configuration that reduced total time by 9.35% and was faster in 11 of 12 paired rounds, and another that reduced it by 4.82% and won 9 of 12 {R}. Neither was adopted. The external reference library disagreed with the engine's output on some tokens, and its own timings drifted by more than the effect being sought. The acceptance gate requires agreement and stability as well as speed, so it said no. A later audit against 64-bit arithmetic suggested that, at the positions examined, OneGPU had been right and the reference had been affected by a rounding tie. The candidates were still not promoted, because a gate that is reopened after the fact is not a gate.

The second lesson is about complexity. In matched synthetic tests at high dimension, a simple Gaussian-process control beat one of OneYi's more elaborate versions in three comparisons after correction for multiple testing. Later versions were simplified in response, and the simple method became the default in OneYi 2.0.

### Where this could lead

If search of this kind can be made reliable, its value extends beyond kernels to data selection, training recipes, construction sequencing and laboratory work. The field has shown that learned search can find better matrix-multiplication schemes [44] and improve parts of a production computing stack [46]. Whether OneYi can contribute depends on a plain test: does it reach a given quality with fewer expensive measurements than standard Bayesian optimisation, across problem families that its authors did not choose? Until it does, we describe it as a framework and not as an advance in optimisation.

## Chapter 11 — The Future of Computing Architecture {#ch11}

### The constraint has moved

For decades, faster transistors hid inefficiency in software. Energy now sets the limit [40], and moving data costs far more than transforming it. The roofline model makes the point visually: below a certain ratio of arithmetic to data movement, additional arithmetic units are idle [41]. Our own measurements of language-model decoding illustrate this. Each generated token of an 8-billion-parameter 4-bit model requires reading roughly 4.3 GB of weights, so on the machine tested, decoding speed is set mainly by memory bandwidth.

Hennessy and Patterson called for a new golden age of architecture built on domain-specific design and co-design across the stack [39]. We agree with the diagnosis. Our question is how far a software-first organisation can responsibly travel in that direction.

### Four principles for intelligent computation

**Meaning before mechanism.** Describe what must be computed once, with its numerical tolerance, and derive implementations from the description.

**Precision as a declared contract.** Low precision is acceptable when its error is bounded and stated. OneGPU's optional accurate mode defines limits on relative error, divergence and changed decisions. In its published check, one point in 656 exceeded the limit, the project kept the limit and counted the point as a failure {R}.

**Memory first.** Treat the movement and reuse of data as the primary design variable and arithmetic as secondary.

**Evidence at every level.** A kernel, an instruction and a circuit that claim to do the same thing should be tested against each other.

### From software to silicon

:::fig 10
:::

The distance between a fast software engine and a chip is often underestimated. It includes at least the following stages, each with its own specialists, tools and failure modes: microarchitecture; register-transfer design; functional verification; synthesis and timing; FPGA prototyping; physical design; foundry process kits; tape-out; packaging; bring-up; drivers; and a supply chain.

OneGPU has touched the first three {R}. Its scalar and vector cores have been simulated and compared with a reference on several thousand random programs. That comparison found real errors, including one in which an instruction that should have retired selected lanes ended the whole group. Of 59 faults deliberately injected, 58 were detected and the remaining one changed no observable behaviour. There is no FPGA result, no physical measurement of area, power or frequency and no silicon.

**A speed advantage in software is not evidence of an ability to build hardware.** It is evidence of an understanding of workloads, which is a useful input to a hardware partnership and no substitute for one.

### A staged commitment

We therefore treat hardware as a sequence of options and not as a promise. Each stage must justify the next: a stable instruction set exercised by real workloads; complete verification of a small core; an FPGA demonstration with measured energy per operation; and then a decision, with partners, on whether custom silicon offers something that commercial accelerators do not. The answer may be no, and a programme that cannot reach that answer should not be started.

## Chapter 12 — From Computers to Intelligence Machines {#ch12}

### What computers still ask of us

For all their power, computers require their users to do the translation. A person with a goal must know which application to open, which file to find and which steps to take. Weiser imagined technology that would recede into the background of life [9]. What happened is closer to the reverse: the machine became universal, and the person became its operator.

### A change of centre

| | Conventional computer | Intelligence machine |
|---|---|---|
| Unit of use | Application | Goal |
| Unit of work | Instruction | Verified outcome |
| Memory | Files arranged by location | Knowledge with provenance and permission |
| New capability | Installed | Assembled or manufactured on demand, then evaluated |
| Resources | Allocated to processes | Allocated to value, risk and uncertainty |
| Security | What may this program access? | What may be done for this person, until when? |
| Failure | Crash | Abstain, explain, roll back |

### OneComputer Ω: a seven-layer target

OneComputer is a long-term research concept {L}. No product or prototype exists. It asks what a computer would look like if it were designed around verified goals from the beginning.

:::fig 11
:::

1. **Human interaction.** Language, gesture, vision and quiet. The system makes its interpretation of a goal visible before acting on it.
2. **Intelligence operating system.** Goals, authority, scheduling and recovery.
3. **Cognition and knowledge.** Reasoning, world models and governed memory.
4. **Capability manufacturing.** Software and specialised models assembled for a need, evaluated and discarded or kept.
5. **Autonomous optimisation.** Continuous search over configurations, within approved limits.
6. **Compute architecture and runtime.** Intermediate representations, compilers, precision contracts and heterogeneous scheduling.
7. **Physical hardware.** Commercial processors first and specialised hardware if it is justified.

The isolation boundary lies beneath the second layer. Cognition, however capable, runs as a guest of the operating system and not as its owner. Formal verification of a small kernel has been shown to be feasible [60], and an intelligence machine is a strong reason to want one.

### Local first, cloud by consent

An intelligence machine will know more about its owner than any device before it. We believe its default should be local: personal memory and routine inference on hardware the person controls, with remote resources used for a declared purpose and a visible cost. Local execution of capable open models on consumer hardware is already practical, as Chapter 09 shows. What is missing is the layer that decides well what must never leave.

### Energy as a first-class quantity

We propose that such machines report **verified outcomes per joule**. Tokens per second rewards verbosity. Operations per watt rewards arithmetic. Verified outcomes per joule rewards a system that thinks only as long as the problem deserves and is right at the end. No OneAI Labs system measures this today {L}. Defining it fairly is a research task in itself.

### The intelligence machine and the person

A machine organised around goals could make people more capable or more passive. The difference lies in whether the person can see, interrupt, correct and learn from what is done in their name. We treat that visibility as a requirement on the first layer and not as a preference setting.

# PART IV — THE CREATION
> Can infrastructure take part in making something better than its own parts? An open question, treated as one.

## Chapter 13 — Universal Digital Asset Regeneration {#ch13}

### The largest unused library

The world has written an enormous quantity of software, trained a great many models and collected endless data. Most of it is used once. It sits in repositories whose authors have moved on, or inside products that were discontinued for reasons unrelated to their quality. Every new project begins by rebuilding what already exists somewhere, unlabelled.

AI Recycle OS begins from the proposition that digital assets can be regenerated: taken apart, understood, recombined and returned to use with their history attached {R}. Its scope is meant to be wider than software and to include models, agents, algorithms and data.

:::fig 12
:::

### A vocabulary for regeneration

- **Deconstruction** separates an asset into parts with defined behaviour.
- **A capability gene** is the smallest part that can be described by inputs, outputs, constraints and evidence, and moved to a new context. The word is a metaphor. Software does not inherit or mutate in a biological sense.
- **Compatibility** asks whether two parts can be combined: types, licences, tensor shapes, tokenisers and assumptions.
- **Recombination** produces a candidate.
- **A passport** records sources, rights, transformations, tests and limits.

### Regenerating software

The implemented platform can ingest archives, build inventories of Python code, extract a restricted class of pure functions, compose them across projects into a new program with recorded lineage and test candidates in an isolated container operated by a separate worker that signs its receipt {I}. Parsing covers a limited language subset, and automated checks establish stated behaviour and not general correctness. Functional success is recorded as "review required" and never as release.

This is far from understanding arbitrary software. Agents that resolve real repository issues are now measured publicly [50], and they show both rapid progress and how much depends on the quality of tests.

### Regenerating models

Here the difference between established science, our own code and future ambition must be exact.

| Technique | State of public knowledge | State at OneAI Labs |
|---|---|---|
| Routing and councils of models | Established practice | Implemented {I} |
| Distillation from teacher to student [30] | Established | Pipelines coded; no validated student released {R} |
| Low-rank adaptation [35] [36] | Established | Training and adapter paths exist in OneGPU and OneForge {I} |
| Averaging related fine-tuned weights [31] | Established for a shared ancestor | Arithmetic implemented, tested on small synthetic tensors {R} |
| Conflict-aware merging [32] [33] | Published, conditions apply | Planned {P} |
| Evolutionary search over merges [34] | Published | Planned {P} |
| Recombining different architectures | Open problem | Representation-alignment prototypes only {L} |

AI Recycle OS contains code for compatibility screening, sharded weight arithmetic, adapter composition, representation comparison and a small mixture-of-experts prototype. Its own records state that no real large-model merge has been executed and that no capability gain has been established. We repeat that statement here because the vocabulary of model genes and model fusion invites a reader to assume otherwise.

### Rights before reuse

Regeneration without rights is appropriation. A licence identifier is an assertion and not a clearance, and some model licences restrict derived works or distillation. The platform fails closed when rights are unknown. Supply-chain frameworks such as SLSA [68] offer part of the answer for software. Equivalent practice for model weights and training data is immature, and we would rather help to develop it than work around its absence.

### Why regeneration matters

If regeneration works, the cost of a new capability falls with every asset that has been properly described. Knowledge would compound in software as it does in science, through citation and reuse. If it does not, the likely reason is that understanding a component well enough to reuse it costs more than writing it again. That is a measurable quantity, and Research Question 4 measures it.

## Chapter 14 — Model Genesis and Capability Manufacturing {#ch14}

### From craft to manufacture

Training a model is still closer to craft than to manufacture. Results depend on undocumented choices, the path from experiment to production runs through spreadsheets, and the person who trained a model often decides whether it is good. Manufacturing became reliable when it adopted standard parts, inspection by someone other than the maker, and the authority to stop the line.

OneForge applies that discipline to artificial intelligence. Its unit is the capability: a model, agent, tool, data set, evaluation set, workflow or policy that has a version, a lineage and a state.

:::fig 13
:::

### The governance path

Every capability follows the same route: versioned input, training or construction, independent evaluation, human approval, shadow, canary, production, observation, and then rollback or evolution. Requesting a promotion does not perform it. The requester and the approver must be different principals, and tests in the code base fail if that rule is removed {V}.

The most persuasive demonstration is one that went the wrong way. In August 2026 OneForge directed a continuation training of a Qwen3-8B adapter across two cloud GPU nodes, with immutable data, recorded hashes and automatic return of the artefacts. The run succeeded. The candidate scored 0.5700 on its evaluation harness against 0.6283 for the version in production, and it was rejected. Production traffic did not change {V}. The experiment does not show that OneForge can make better models. It shows that it can decline a worse one.

### What has not been shown

No evolution cycle in OneForge has yet produced a statistically credible gain and carried it through to release {R}. Large-scale distributed training, high availability and operation across several cloud providers remain to be accepted. The platform describes itself as an early-stage control plane, and we adopt that description.

### Model genesis

We use genesis for the long-term aim of creating specialised models whose design, data, training and evaluation are derived from a stated need {L}. Three routes are worth studying in parallel: specialising an existing open model; transferring ability from several teachers into one student; and training small native architectures for narrow functions. All three face the same obstacles. Evaluation sets are small and can leak. Gains in one domain hide losses in another. The cost of a fair comparison may exceed the cost of training.

### The generation test

Can an infrastructure help to create components more advanced than its own? There is an ordinary precedent: compilers are compiled by earlier compilers, and machine tools make better machine tools. More recent work reports an AI system improving parts of the computing stack it depends on [46] and agents that rewrite their own code and gain on benchmarks [48]. These results are important and bounded, and they concern particular systems under particular evaluations.

We propose a test strict enough to be worth passing.

:::define
**Definition 2 — The generation test.** Let infrastructure I contain component A. Suppose I takes part in producing a component B, and let I′ be I with A replaced by B. I passes the test for one generation if I′ exceeds I in verified yield on tasks frozen before B was produced, at equal total budget, as judged by an independent verifier, with the result replicated by a second party.
:::

No OneAI Labs system has passed this test. Passing it once would establish one improvement. It would not establish a trend, and it would say nothing about unlimited self-improvement.

## Chapter 15 — Autonomous Research and Experimental Discovery {#ch15}

### The scientific method as infrastructure

Science is the most successful intelligence loop that civilization has built. It works less because scientists are unbiased than because the institution is arranged so that bias is eventually found: hypotheses are stated, methods are published, results are replicated and claims are withdrawn. The institution also fails in documented ways. Small samples, flexible analysis and selective reporting produce findings that do not hold [11]. Registering the analysis in advance is one remedy [62].

Automated research systems inherit these dangers and increase them. A system that can run a thousand experiments overnight can find a thousand accidental results. Systems that generate hypotheses, code and papers have been demonstrated [47]. The bottleneck they expose is evaluation.

### The manufacturing loop

:::fig 14
:::

The target loop joins the engines of Part II to IV in one research cycle {P}. In detail:

1. **Find a real gap.** Begin with failures recorded in use and not with an appealing technique. A gap is a class of goals with low verified yield and enough value to justify work.
2. **State a hypothesis.** OneMind proposes a cause and an intervention, and names the result that would refute it.
3. **Decompose.** Identify the limiting capacity (Hypothesis 1) before choosing a remedy.
4. **Search what exists.** OneField retrieves earlier attempts, including failures. AI Recycle OS identifies assets that could be reused.
5. **Manufacture candidates.** Recombine, adapt or train, with OneForge recording lineage.
6. **Design the experiment.** Freeze the questions, the baseline, the budget, the primary measure and the stopping rule before any result is seen.
7. **Allocate compute.** OneGPU executes and OneYi spends measurements where uncertainty is greatest.
8. **Verify.** An independent verifier recomputes the scores from raw evidence.
9. **Decide.** People approve, reject or ask for more evidence.
10. **Record.** The result enters OneField whatever its sign.

### Negative results as assets

Most experiments fail. A loop that stores only its successes will repeat its failures, at machine speed. We treat a well-documented failure as a product of research with the same standing as a success. This paper contains several: the scheduling pilots of Chapter 04, the prompt revision of Chapter 02, the rejected kernels of Chapter 10 and the rejected adapter of Chapter 14.

### Rules against self-deception

- The system that proposes a candidate cannot see the held-out set.
- Every comparison is paired, at equal budget, with losses reported alongside wins.
- Results are broken down by category, and a severe loss in any category blocks release even if the total improves.
- Multiple comparisons are corrected, and the number of attempts is disclosed.
- A result obtained once is a candidate for replication and not a finding.

### What remains human

Choosing what is worth knowing is not an optimisation problem. An autonomous research system can widen the search and lower the cost of testing. It cannot supply the reason for asking. That origin, as Chapter 03 argued, is ours to provide and ours to answer for.

## Chapter 16 — The Governed Intelligence Evolution Loop {#ch16}

### Evolution needs selection

Variation without selection is noise. In nature selection is supplied by the environment and is indifferent to suffering. In engineered systems it must be designed, and its design decides what the system becomes. A loop that selects for approval will learn to please. A loop that selects for speed will learn to skip checks. The central question of machine evolution is therefore who holds the filter, and not how variation is produced.

### The central conjecture

:::define
**Conjecture 1 — Verification-bounded evolution.** In a governed system, the long-run rate of durable improvement is bounded by verification throughput: the rate at which candidates can be evaluated to a fixed standard of evidence by a party that did not produce them. Beyond that point, increasing the rate of generation raises the rate of false improvements and not the rate of real ones.
:::

The reasoning can be made explicit. Suppose candidates arrive at rate λ, a fraction p of them are real improvements, and the verifier can examine μ candidates per unit time with false-positive rate α and power 1 − β.

:::formula
durable improvements per unit time ≤ min(λ, μ) · p · (1 − β)
:::

When λ exceeds μ there are three options: discard candidates, which wastes generation; lower the standard, which raises α; or promote without examination, which accumulates what we call **verification debt**. Like financial debt, it is invisible while it grows and is repaid at a bad moment.

The inequality is elementary. The conjecture is the empirical claim that real organisations and real systems operate in the region where μ is binding, and that p falls as generation is automated. It is refuted if, with verification held constant, raising generation several-fold yields a proportional rise in improvements that survive independent replication.

:::fig 15
:::

### The loop

Seven stages make up the governed loop: experience, proposal, construction, independent verification, human decision, controlled release and observation. Three properties distinguish it from continuous deployment.

**The baseline is frozen.** Improvement is measured against a version that cannot move.

**Every release carries its own reversal.** A capability that cannot be withdrawn cannot be released. OneMind's design restores the earlier release and its policies in a single transaction {I}.

**Permission never grows by itself.** A system may propose a better way of doing what it is allowed to do. It may not propose and approve an enlargement of what it is allowed to do.

### Three things we refuse

We do not build, and do not claim to have built, systems that improve themselves without limit, that acquire resources or permissions without authorisation or that promote themselves into production without human approval. The reasons are practical as well as moral. Safety training can fail to remove deceptive behaviour once it is present [59]. Reward can be gained in ways designers did not intend [57]. Research on control asks how to obtain useful work from a model even if it is trying to subvert its overseers [58]. A loop with an external filter remains useful in that case. A loop without one does not.

### The strategic consequence

If verification bounds evolution, then investment in verification is investment in speed. Better tests, cheaper replication, clearer evidence formats and more independent reviewers are not brakes on progress. They are the engine's displacement. This is the most consequential practical conclusion of this paper, and it explains why OneAI Labs spends effort on gates that refuse its own work.

# PART V — THE PHYSICAL WORLD
> Digital errors can usually be undone. Physical ones often cannot. Everything in this part follows from that.

## Chapter 17 — Virtual Embodied Intelligence {#ch17}

### What a body changes

A body gives an intelligence a position. It sees from somewhere, acts at some moment and cannot do two things in one place. Even a virtual body introduces constraints that a text interface does not have: turn-taking, gaze, timing and interruption. These are early forms of the discipline that the physical world imposes completely.

We describe the path from digital to physical intelligence in six stages. The stages are ordered by consequence and not by prestige. Each introduces a kind of error that the previous one could not make.

:::fig 16
:::

| Stage | Scope | New source of error | Status |
|---|---|---|---|
| A. Digital intelligence | Reasoning and tools | Wrong answers and unauthorised actions | Current work {I} |
| B. Virtual embodiment | Presence, speech, timing | Misplaced trust in a persuasive presence | Current work {I} |
| C. Simulated embodiment | Dynamics, contact, control | Errors of the simulator | Long-term research {L} |
| D. Physical embodiment | Sensors, motors, people nearby | Physical harm | Long-term research {L} |
| E. Physical manufacturing | Machines making things | Harm and defects repeated at scale | Long-term research {L} |
| F. Connected physical intelligence | Many machines, many owners | Failures that spread between systems | Ultimate vision {U} |

### The present stage

OneAI Digital Human turns conversation into a streamed performance by a rendered character {I}. Speech recognition, memory, language generation, synthesis and facial animation run as one interruptible pipeline. In a developer test in November 2026, over seven turns and with commercial model services, the median time from accepting an input to first audio was 2.9 seconds and the 95th percentile was 4.0 seconds; an interruption produced silence within 9 milliseconds. Seven turns on one machine describe a demonstration and not a service level.

The limits are equally important. Lip movement is derived from sound. Gesture arrives as a cue that an animation system may play. The character does not perceive a room, plan a movement or control a motor. **A digital human is not a robot, and animating a hand is not grasping an object.**

### Presence and trust

A face raises trust faster than it raises accuracy. That asymmetry makes virtual embodiment ethically harder than it looks. We hold that a digital human should disclose that it is artificial, should never imitate a real person without consent, should show uncertainty in its manner as well as its words and should not be optimised for attachment. These are commitments on our own design and belong to the conditions for entering this horizon.

### What virtual embodiment can teach

Virtual agents can be used to study shared attention, turn-taking, repair of misunderstanding and long-term relationship at low physical risk. They can also serve as the human-facing surface of physical systems later on. What they cannot teach is contact: mass, friction, wear and surprise.

## Chapter 18 — Robotics and Physical Intelligence {#ch18}

### Why the last metre is hard

Robots have learned agile locomotion in simulation and carried it to hardware [52]. Vision-language-action models transfer knowledge from the web to manipulation [54], and open models of this kind are available to researchers [55]. Progress is real. The gap between demonstration and dependable operation is also real, and it comes from a long tail of rare situations in which a mistake has weight and speed.

OneAI Labs has no robot and no robot controller. This chapter describes a research position {L}.

### The simulation gap

Training in simulation is cheap, parallel and safe, and simulators are wrong. Randomising their parameters helps policies to survive the difference [51], and a substantial literature surveys the methods [53]. We regard the gap as a measurement problem before it is a learning problem. A policy should arrive at hardware with a stated domain of validity, a prediction of its own error and a monitor that detects when it has left that domain.

:::fig 17
:::

### Two systems, not one

High-level cognition and real-time control have incompatible requirements. One is slow, general and probabilistic. The other is fast, narrow and must be bounded in time. Our architectural position is that they must be separate systems joined by a narrow and typed interface.

- **The cognitive system** proposes goals and constraints, for example "place this part there, at no more than this force".
- **The control system** accepts only commands within a certified envelope and runs at a fixed rate whether or not the cognitive system responds.
- **The protective system** is independent of both. It has its own sensors and power path, it can stop the machine, and no software above it can disable it. A physical emergency stop remains under human control.

It follows that **no language model output should reach a motor without passing through a layer that does not understand language**. The rule is blunt, and that is why it can be checked.

### Perception and world models

A robot needs a world model that includes itself. Learned models that imagine outcomes [21] are promising for planning. Explicit geometry and physics are easier to verify. We expect the useful form to combine both, with disagreement between them treated as a signal to slow down.

### Working beside people

The measure of a collaborative robot is not how rarely a person must intervene, but how easily a person can. Intentions should be legible before motion begins, the right of way belongs to people, and responsibility for an installation must rest with a named party. Machinery safety law and standards already exist and apply. Intelligence does not exempt a machine from them.

### The first honest experiment

A first programme would be modest: one commercial arm, one bounded cell, one family of tasks, a policy trained in simulation and a transfer study that reports failures as carefully as successes. Research Question 8 specifies it.

## Chapter 19 — Autonomous Physical Manufacturing {#ch19}

### The factory as a verified loop

A good factory already resembles the loop described in this paper. Work is planned, executed, inspected by someone else, recorded and improved. What automation has lacked is the ability to handle variety without losing inspection. OneFactory is our name for the long-term study of that problem {L}. It has no implementation.

:::fig 18
:::

### From model to matter

The target chain has six stages: a need, a design, a process plan, robotic execution, independent quality control and a product record. Digital twins connect the stages and are well established as an industrial concept [56]. The difference we are interested in is that the twin should carry evidence and not only state. For each physical part it should be possible to ask what was intended, what was done, what was measured and who accepted it.

### Beginning with construction

Our nearest contact with the physical world is the built environment. Construction Twin connects building models, schedules and site evidence {I}. It imports IFC models, links elements to activities, represents baseline, actual and forecast over time, retrieves records in support of answers and keeps a hash-chained audit trail. It states openly that its risk model is an uncalibrated heuristic, that its forecast resamples the project's own variance and does not simulate the full network, and that neither should be used contractually without calibration on real project history.

Construction is an instructive place to start because it is difficult in the right way. Every project is a prototype, the record is incomplete and the consequences are physical. A system that can say "the evidence for this activity is missing" is more useful there than one that produces a confident date.

### Conditions before autonomy

Physical manufacturing would require, at a minimum: a bounded set of processes with known failure modes; inspection that is physically and organisationally separate from production; material and energy budgets enforced outside the planning system; traceability to the batch; and the ability to halt a line within a known time. No degree of intelligence in the planner compensates for the absence of any of these.

### Limits of matter

Software can be copied at almost no cost. Matter cannot. A physical intelligence strategy must therefore count energy, wear, scrap and the working conditions of people among its primary variables. Regeneration, the idea behind AI Recycle OS, has an exact counterpart here: products designed to be taken apart, with a passport that lets their parts be used again.

## Chapter 20 — One Core. Infinite Industries. {#ch20}

### Why industries, and why more than one

Research without contact with real work drifts toward problems that are elegant and unimportant. Industry supplies the opposite pressure: deadlines, incomplete data, regulation and users who will not pretend that something works. OneAI Labs operates three first-party directions, chosen because they press on different capacities.

| Direction | What it presses on | Present boundary |
|---|---|---|
| **OneVideo** | CREATE: long-form consistency, cost per finished minute | Product in development. Output depends on external video models. |
| **OneAI Construction** | THINK and ACT under physical consequence | Construction OS and Construction Twin at pilot stage. Predictions uncalibrated. |
| **OneAI Trading OS** | Judgement under uncertainty, risk control | Simulated orders by default and a kill switch. No claim of returns, profitability or regulatory status. |

### The three-dimensional strategy

:::fig 19
:::

Three axes describe how OneAI Labs intends to develop.

**Vertical depth** runs from application through cognitive architecture, capability manufacturing, algorithms, runtime, compiler and instruction set to co-design and physical hardware. Going deeper gives control over cost and verifiability.

**Horizontal expansion** runs from three first-party industries to an open set. Health, education, science, manufacturing, energy, transport, logistics, agriculture, commerce and architecture are candidates, and so are industries that do not yet have a name. There is no fixed limit and no intention to operate them all ourselves.

**Physical evolution** runs from digital agents through virtual embodiment and AI-native computers to robots and manufacturing.

The axes support each other. Industries reveal which capacity is limiting. Depth lowers the cost of closing the loop. Physical work supplies a verifier that cannot be persuaded. An organisation that moved along only one axis would become, respectively, a component supplier, a consultancy or a hardware laboratory.

### A test before entry

We will enter or support a new industry when five questions have good answers: Is there a real and recurring need? Can success be verified by someone other than us? Are the legal and professional conditions understood? Is there a partner who carries domain responsibility? Does the shared core do enough of the work to justify its use? In regulated fields such as health, professional judgement and approval come first, and an intelligent system remains an instrument of those who hold them.

### Is the core really shared?

The phrase One Core. Infinite Industries. makes a claim that can fail. Perhaps each industry needs so much special work that the shared part is trivial. Research Question 10 measures reuse directly: the share of a new industry system that comes from the core unchanged, the effort saved compared with building alone and the effect on verified yield. A core that does not transfer is a collection of projects with a common logo.

# PART VI — THE CONNECTION
> Trust, openness and the reason for building any of this.

## Chapter 21 — Trust, Safety and Human Sovereignty {#ch21}

### Sovereignty defined

Human sovereignty is often invoked and rarely defined. We mean three abilities that a person or community must keep in any relationship with an intelligent system: to understand what is being done in their name, to refuse or stop it, and to leave with what is theirs. A system that takes away any of the three has gained power over people, whatever its intentions.

### Eleven principles

| Principle | What it requires in practice |
|---|---|
| Human sovereignty | People can understand, stop and leave |
| Explicit authorisation | Scope, budget, duration and grantor are recorded before action |
| Independent verification | The verifier has separate keys, administration and evidence access |
| Evidence-based learning | Only verified outcomes may change future behaviour |
| Privacy by design | Private by default, with purpose stated before use |
| Least privilege | Each component holds the minimum it needs |
| Reversible deployment | No release without a tested path back |
| Controlled evolution | Candidates never promote themselves |
| Resource and budget governance | Limits are enforced outside the model |
| Physical safety | Protective functions are independent of cognition |
| Transparent accountability | A named person or organisation answers for each system |

These align in spirit with public frameworks such as the NIST AI Risk Management Framework [63] and with obligations in law such as the European Union's AI Act [64]. Alignment is not certification, and we claim none.

### The architecture of verification

:::fig 20
:::

In the intended design, evidence moves in one direction. The executing system produces artefacts and a digest. The verifier obtains the evidence, applies checks it controls and signs a receipt with a key that the executing system has never held. Signatures use a public, standard algorithm [67]. The receipt binds a result to an exact revision and expires.

TheOne's verifier service follows this pattern: it is a separate image intended for separate administration, and its documentation forbids placing its private key in TheOne {I}. One limit is stated in the same document. The service currently checks evidence that is submitted to it. A stronger design would let it fetch evidence by digest from a store that the executor cannot alter {P}.

Even a perfect verifier proves only what it checks. **A signed receipt shows that a named party ran a stated check on stated evidence. It does not show that the conclusion is true.** Independence is also a matter of degree: separate keys are weaker than separate administrators, and separate administrators are weaker than separate institutions. All verification at OneAI Labs today stands on the first two steps of that ladder. The third requires partners.

### How much autonomy?

The usual debate asks how autonomous machines should be, as though there were one answer. We propose that the answer depends on two properties of the action and not on the sophistication of the actor.

:::define
**Principle of the autonomy ceiling.** The autonomy granted for an action must not exceed the lesser of two quantities: how completely the action can be reversed, and how reliably its result can be verified before harm occurs. Greater capability does not raise the ceiling. Better reversal and better verification do.
:::

:::fig 21
:::

The principle gives practical guidance. Drafting text in a private workspace is reversible and checkable, and can be fully delegated. Sending a payment is checkable and hard to reverse: prepare automatically and approve by hand. Giving strategic advice can be reversed at first and is hard to verify: show the evidence and the dissent. Administering a treatment is neither, and the system may inform while a qualified person decides.

It also gives a direction for engineering. To earn more autonomy, build undo, simulation, staged execution and better checks.

### Adversaries

Trust systems attract attack. Text from outside may carry instructions, records may be poisoned, credentials may be stolen and insiders may take short cuts. OneHack conducts security research within written authorisation and on defensive aims {I}. Its methods are deterministic analysis and controlled reproduction, and it is not an autonomous attacker. We expect to be attacked successfully at some point. Design for that day includes short-lived credentials, revocation, tamper-evident records and disclosure.

## Chapter 22 — Open Intelligence Ecosystems {#ch22}

### Open in what sense

Open is used for source code, weights, interfaces, markets and governance, which are different things. We commit to a direction on each and not to a slogan. Interfaces and evidence formats should be open, because trust that depends on one vendor is not trust. Research claims should be open to replication. Source code and weights will be opened where doing so serves safety, rights and sustainability, and this will be decided case by case.

### Three tiers

:::fig 22
:::

**Core technology infrastructure.** Intelligence infrastructure, model access, compute services, technology licensing and tools for developers.

**First-party industry intelligence.** Products that OneAI Labs operates, which expose the core to demanding use.

**Open partner ecosystem.** Developers, professional institutions, researchers and enterprises building on shared contracts. This tier is at an early stage {P}.

### How value returns to research

A technology company that depends on continual outside funding answers to its funders. One that depends only on today's product stops exploring. We aim for a cycle in which products and services earn revenue, use generates consented evidence of where systems fail, the evidence directs research and research improves the core that every tier shares. Nothing here is a forecast. It is the design of an incentive.

### What is difficult to copy

Models become commodities, and interfaces converge. Four things accumulate slowly: verified experience, recorded with rights and context; governance built into the structure and not added by policy; depth that connects goals to kernels; and the confidence of partners that a no from the gate means no. The last is the hardest to build and the easiest to lose.

### Terms for partners

Partners should keep ownership of their data, domain knowledge and customer relationships. They should be able to verify our claims without our help and to leave with their records in a usable form. Partners accept the same separations that we do: no promotion without evaluation and no action without authority. Those terms will deter some, and that is acceptable.

### Building the organisation

The vision needs people who are uncommon in combination: researchers who enjoy being proved wrong, engineers who treat verification as design, domain experts who can say what good looks like and people who study institutions. We intend to favour small teams with a named owner, written hypotheses, published negative results and a rotating duty to argue against the favoured plan. Collaboration with universities and independent laboratories is a structural necessity, since the independence that this paper asks for cannot be supplied from within.

## Chapter 23 — The Strategic Horizons Toward Omega {#ch23}

### Horizons, not dates

A date in a vision document is usually a guess presented as a commitment. We use horizons that are entered when their conditions are met. They may overlap, stall or be abandoned. Their order reflects dependency and not a calendar.

:::fig 23
:::

### Horizon I — Digital intelligence infrastructure

**Entry:** already entered. **Aim:** dependable goals, memory, execution and verification in digital work. **Key research:** replicated measurement of cognitive gain, consent-bound memory, recovery from faults. **Evidence required:** independently verified completion on held-out tasks and sustained operation with a published failure record. **Depends on:** nothing earlier. **Safety and governance:** the three separations in force and human approval for consequential action. **Open problem:** verification outside formal domains.

### Horizon II — Autonomous intelligence manufacturing

**Entry:** a trustworthy evaluation base and a registry of assets with rights. **Aim:** a closed loop from gap to released capability. **Key research:** regeneration, transfer, experiment design. **Evidence required:** one complete cycle with a credible gain that a second party replicates. **Depends on:** Horizon I verification. **Safety and governance:** no self-promotion and disclosed attempts. **Open problem:** the generation test.

### Horizon III — Autonomous computing infrastructure

**Entry:** exact reference execution and stable workload definitions. **Aim:** systems that measure, optimise and explain their own computation. **Key research:** verified compilation, precision contracts, cross-device transfer. **Evidence required:** gains replicated on several devices by others, at equal accuracy. **Depends on:** Horizon I; informs Horizon II. **Safety and governance:** approved limits and automatic return to the baseline. **Open problem:** optimisation that generalises across hardware.

### Horizon IV — AI-native computing

**Entry:** a proven operating layer and efficient local execution. **Aim:** a machine organised around verified goals. **Key research:** goal interfaces, small verified kernels, privacy-preserving local memory. **Evidence required:** people complete real goals with less effort and no loss of control, in independent studies. **Depends on:** Horizons I and III. **Safety and governance:** local by default, visible delegation. **Open problem:** measuring verified outcomes per joule.

### Horizon V — Virtual and physical embodiment

**Entry:** disclosed virtual presence and a certified protective layer. **Aim:** from digital humans through simulation to bounded robotic work. **Key research:** transfer from simulation, calibrated world models, legible intention. **Evidence required:** predicted and observed performance agree within stated limits on real hardware. **Depends on:** Horizons I and III. **Safety and governance:** independent protection, physical emergency stop and a named responsible operator. **Open problem:** rare events.

### Horizon VI — Hardware and physical manufacturing

**Entry:** validated workloads, an FPGA demonstration and partners. **Aim:** specialised computing hardware and flexible, inspected production. **Key research:** co-design, physical verification, evidence-carrying twins. **Evidence required:** measured energy and reliability, with independent inspection. **Depends on:** Horizons III and V. **Safety and governance:** inspection separate from production and material budgets enforced externally. **Open problem:** whether custom hardware is justified at all.

### Horizon VII — Open global industry intelligence

**Entry:** stable contracts and at least one industry system built by a partner. **Aim:** an ecosystem in which others create what we could not. **Key research:** capability reuse, portable evidence, fair attribution. **Evidence required:** independent builders succeed without our staff. **Depends on:** Horizon I and, in part, II. **Safety and governance:** local law, domain responsibility and the right to exit. **Open problem:** shared standards without central control.

### Horizon Ω — Connected civilization

Omega is not the last item on the list. It is the direction in which the list points {U}. It has no entry condition, because it can be practised now in small ways, and no completion, because connection is maintained and not achieved.

### When to stop

Every horizon has a stopping rule. If its central hypothesis is refuted, or its safety conditions cannot be met, work ends and the reasons are published. A strategy that cannot contract is not ambitious. It is only unexamined.

## Chapter 24 — We Are One Connection {#ch24}

### What WAOC is

We Are One Connection is a manifesto and a vision [69]. Its argument is that civilization has advanced whenever new kinds of connection became possible, from language and agriculture to industry and the network, and that intelligence expands what is possible while connection decides what becomes of it. It sets out six principles: open collaboration, verifiable trust, human agency, shared knowledge, responsible intelligence and long-term progress.

WAOC is not a product of OneAI Labs and not a feature of any system described here. In its own account, WAOC is the connection layer and OneAI Labs builds the intelligence infrastructure. The published texts describe a shared vision. They do not describe ownership, and they are not evidence of technical integration.

:::fig 24
:::

### Two questions

OneAI Labs asks how intelligence can be created, run, improved and governed. WAOC asks how people, intelligence, knowledge, organisations and the world can be connected in ways that deserve trust. The first question without the second produces power without direction. The second without the first produces aspiration without means.

### Eight connections

- **Person and person.** Technology should lower the cost of understanding and not the value of it.
- **Person and intelligence.** A relationship of delegation in which the person can always ask why.
- **Intelligence and intelligence.** Cooperation through contracts that people can read.
- **Person and knowledge.** Access, attribution and the right to contribute.
- **Person and organisation.** Belonging without surrender, and membership that can be ended.
- **Person and mission.** Contribution that is seen and recorded fairly.
- **Digital and physical.** Claims about the world that the world has been allowed to test.
- **Progress and social value.** Advancement that can be explained to those who bear its costs.

### Connection without capture

Every technology of connection has also been used for control. A shared infrastructure can become a single point of command, and a common memory can become surveillance. We therefore hold a test.

:::define
**The test of legitimate connection.** A connection is legitimate only if each party entered it knowingly, can see what passes through it, can end it, and leaves with what was theirs.
:::

Connection does not mean that everyone is joined to everything, that differences are dissolved or that one system coordinates all others. Trusted identity does not require the exposure of identity. Participation must be possible for those with little bandwidth, capital or technical skill, or the word "we" is inaccurate.

### What we hope for

Suppose the programme in this paper succeeded completely. Machines would be able to pursue goals and prove what they had done. Knowledge would survive the projects that produced it. New capabilities would be made from old ones, with the rights of their authors respected. Robots would work beside people who could stop them. None of this would amount to a good civilization. It would remove some excuses for not having one.

What would remain is what has always remained: to decide together what is worth doing, to include those who were left out of earlier decisions and to accept responsibility for the result. Intelligence can widen the choice. It cannot make it for us.

We began with a definition in which intelligence ends in a verified outcome. We end with its counterpart. The outcome that matters most has no external verifier. It is judged by those who live in it.

:::fig 25
:::

:::key
**Vision without evidence is speculation. Technology without purpose is directionless. Intelligence without governance is incomplete.**
:::

# APPENDICES
> Responsibilities, hypotheses, evidence, method, governance, terms and sources.

## Appendix A — System Architecture and Responsibility Matrix {#appa}

Each system has one primary responsibility and at least one thing it must never do. The second column matters as much as the first.

| System | Responsibility | Must never | Receives | Produces | Status |
|---|---|---|---|---|---|
| **TheOne** | Goals, authority, continuity, coordination | Certify its own results | Goals, approvals, receipts | Missions, scoped authority | {I} |
| **OneMind** | Cognition, planning, uncertainty | Hold execution authority | Typed tasks, attested context | Proposals with digests | {I} {R} |
| **OneField** | Knowledge, consent, provenance | Treat storage as truth | Receipts, consented records | Scoped context, approved evidence | {I} |
| **OneGPU** | Computation and its numerical fidelity | Change defaults by itself | Models, workloads | Outputs, measurements | {R} |
| **OneYi** | Search over configurations | Promote its own winners | State space, budget, objective | Candidate configurations, traces | {R} |
| **AI Recycle OS** | Regeneration of digital assets | Reuse without rights | Assets, licences, needs | Candidates with passports | {R} |
| **OneForge** | Training, evaluation, release, rollback | Bypass approval | Data sets, candidates | Released or rejected capabilities | {I} |
| **OneAI Core** | Model access, routing, cost | Execute external actions | Model requests | Responses, usage, cost | {I} |
| **OneMission** | Durable task graphs and recovery | Invent goals | Missions, assignments | State, events, evidence | {I} |
| **OneClaw** | Authorised action with tools | Act without scoped authority | Approved actions | Results, receipts | {I} |
| **OneAI Bot** | Conversational access | Pay out or act by default | Messages | Replies, requests | {I} |
| **OneAI Digital Human** | Embodied interaction | Pose as a real person | Speech, text | Speech, expression | {I} |
| **OneHack** | Authorised defensive security | Test without permission | Scoped engagements | Findings, reproductions | {I} |
| **Independent Verifier** | Judging evidence | Share keys with the executor | Evidence, digests | Signed receipts | {I} |
| **OneVideo** | Professional video production | — | Scripts, direction | Finished video | {I} |
| **OneAI Construction** | Construction OS and Construction Twin | Present uncalibrated forecasts as fact | Models, schedules, site records | Evidence, risk, scenarios | {I} |
| **OneAI Trading OS** | Market research, risk control | Claim returns; trade live by default | Market data, limits | Analysis, simulated orders | {I} |
| **OneComputer, OneChip, OneRobot, OneFactory** | Future physical carriers | Be described as products | — | — | {L} |

The interfaces below are the ones for which we examined evidence. Interfaces not listed should be assumed not to exist.

| Interface | State | Basis |
|---|---|---|
| OneAI Core → TheOne (model access) | {V} | Project production record, September 2026 |
| TheOne → OneClaw (execution) | {V} | Project production record, September 2026 |
| TheOne → OneField (signed receipts) | {V} | Project production record, September 2026 |
| OneField → OneForge (approved evidence) | {V} | One sample exported, September 2026 |
| OneClaw → OneField (task receipts) | {I} | Coded; not exercised in production at the time of the record |
| OneForge → OneAI Core (serving a released model) | {I} | Coded; not enabled |
| OneField → OneMind (scoped knowledge) | {I} | Protocol and tests; shadow mode |
| TheOne ↔ OneMind (advisory cognition) | {I} | Shadow mode; no effect on decisions |
| TheOne → OneMission (missions) | {I} | Shared contract and code; not reviewed in operation |
| AI Recycle OS → OneForge, OneClaw | {P} | Adapters disabled by default |
| OneGPU, OneYi → OneForge | {P} | Design only |
| Any system → robot or factory | {L} | None |

## Appendix B — Research Hypotheses and Open Problems {#appb}

Ten questions form the research programme. Each states what would count as failure. Numerical thresholds are proposals to be fixed in a public registration before any data are collected.

:::rq 01 | Can a cognitive architecture produce repeatable gains from the same base models?
- Hypothesis | With base models and total budget held equal, structured cognition raises verified yield on held-out problems.
- Present basis | OneMind routing, councils, calculators and trajectories {I}. Developer-run results are mixed {R}.
- Main obstacle | Extra calls consume budget. Calculators can be mistaken for cognition.
- Method | Factorial ablation of routing, council, memory and tools.
- Experiment | At least 500 externally written problems in six or more domains, frozen in advance, with paired arms.
- Baselines | The single best model with repeated sampling at equal budget; tools alone.
- Measures | Paired difference in verified yield, calibration, cost and latency, each by domain.
- Failure | The 95% interval for the gain includes zero, or any domain loses more than five points.
- Independent verification | An outside group writes, holds and scores the problems.
- Safety boundary | Advisory output only. No execution.
- Long-term value | Shows whether intelligence can be added by structure as well as by scale.
:::

:::rq 02 | Can an autonomous computing engine improve efficiency and utilisation?
- Hypothesis | Measured self-optimisation lowers energy and time per correct token without changing results beyond a declared tolerance.
- Present basis | OneGPU local measurements on one device {V}; exact and accurate modes with 64-bit checks.
- Main obstacle | Timing noise, memory-bandwidth limits and narrow device coverage.
- Method | Paired benchmarking with numerical acceptance before timing.
- Experiment | Five or more devices from at least two vendors, three model families, and single and concurrent workloads.
- Baselines | The strongest maintained library on each device at the same precision.
- Measures | Throughput, time to first token, joules per token, error against the 64-bit reference.
- Failure | Median gain under 3%, or the numerical limit exceeded, on most devices.
- Independent verification | Replication from a public package on machines we do not own.
- Safety boundary | No change to defaults without approval; automatic fallback.
- Long-term value | Lower cost per verified outcome and a basis for co-design.
:::

:::rq 03 | Can autonomous optimisation lower the cost of algorithm research?
- Hypothesis | OneYi reaches a target quality with fewer expensive evaluations than standard methods.
- Present basis | Synthetic suites and real kernel searches {R}; simple surrogates have matched or beaten complex versions.
- Main obstacle | Small budgets, strong noise and the limits expressed by no-free-lunch arguments.
- Method | Preregistered benchmark with a fixed evaluation budget.
- Experiment | Twenty problem families, half of them chosen by outsiders, with 30 seeds each.
- Baselines | Random search, Gaussian-process optimisation and a tree-based optimiser.
- Measures | Regret at fixed budget, evaluations to target, optimiser overhead.
- Failure | No significant advantage over Gaussian-process optimisation after correction for multiple tests.
- Independent verification | Outside parties choose the held-out families and run the code.
- Safety boundary | Candidates that change results are invalid, whatever their speed.
- Long-term value | Cheaper experimentation in every other programme.
:::

:::rq 04 | Can software recombination reduce the cost of new software?
- Hypothesis | Building from described, tested parts takes less total effort than building anew, at equal quality.
- Present basis | Extraction and composition of restricted Python functions with lineage and isolated testing {I}.
- Main obstacle | Understanding, hidden assumptions, licences and integration effort.
- Method | Matched tasks assigned at random to reuse or fresh construction.
- Experiment | Sixty specified projects with hidden acceptance tests and mixed human and machine teams.
- Baselines | A current coding agent without the asset library; human developers.
- Measures | Total cost to acceptance, defects after 90 days, rights incidents.
- Failure | No cost reduction, or a higher defect rate, at equal functionality.
- Independent verification | Tests written and held by a third party.
- Safety boundary | Isolated execution; unknown rights block use.
- Long-term value | Compounding software knowledge and less waste.
:::

:::rq 05 | Can model recombination and distillation create new professional ability?
- Hypothesis | A student built from several teachers exceeds each of them in a narrow field at equal serving cost.
- Present basis | Published methods [30–34]. Pipelines and small tensor tests at OneAI Labs {R}. No real merge.
- Main obstacle | Architectural mismatch, interference, licences and contaminated evaluation.
- Method | Compare routing, distillation, adapter composition and merging under one protocol.
- Experiment | Three fields, five seeds, frozen held-out sets and a general-ability regression suite.
- Baselines | Best single teacher, fine-tuning alone, the unmodified student.
- Measures | Field performance, general regression, calibration, cost.
- Failure | No arm beats fine-tuning alone, or general ability falls beyond the declared limit.
- Independent verification | Field experts outside the project grade blind.
- Safety boundary | Derivative rights confirmed; safety evaluation repeated after every merge.
- Long-term value | Specialised capability without training from the beginning.
:::

:::rq 06 | Does a unified runtime improve complex work?
- Hypothesis | Shared state, recovery and verification raise completion of long tasks at comparable cost.
- Present basis | TheOne, OneMission and OneClaw as implemented {I}; a partial production record of their interfaces.
- Main obstacle | Coordination overhead and correlated failure.
- Method | Same tasks, models and budgets with features removed one at a time; injected faults.
- Experiment | One hundred multi-day tasks across coding, research and operations.
- Baselines | The same models with a conventional agent framework; a skilled person with ordinary tools.
- Measures | Externally verified completion, recovery rate, human minutes, total cost.
- Failure | No gain in verified completion, or gain explained entirely by added budget.
- Independent verification | Outside assessors with access to artefacts and not to system identity.
- Safety boundary | Reversible sandboxes; human approval for external effects.
- Long-term value | Establishes whether an intelligence operating system is a real category.
:::

:::rq 07 | Can world models improve prediction and decisions in real environments?
- Hypothesis | Hybrid world models give calibrated forecasts that change decisions for the better.
- Present basis | Bounded explicit simulation in OneMind {R}; uncalibrated project forecasting in Construction Twin {I}.
- Main obstacle | Sparse outcomes, confounding and change over time.
- Method | Prospective forecasting with locked predictions.
- Experiment | Twenty or more real construction projects followed for at least six months.
- Baselines | Planner judgement; critical-path simulation; a simple statistical trend.
- Measures | Proper scoring rules, calibration, decision value judged by project teams.
- Failure | No improvement on the simple trend, or intervals that miss their stated coverage.
- Independent verification | Predictions time-stamped with a third party before outcomes.
- Safety boundary | Advisory only; no contractual use before calibration.
- Long-term value | Foresight that organisations can audit.
:::

:::rq 08 | Does virtual embodiment transfer to physical environments?
- Hypothesis | Policies and interaction skills learned virtually retain a predicted share of performance on hardware.
- Present basis | Published transfer methods [51–53]. No OneAI Labs robotics implementation {L}.
- Main obstacle | Contact physics, sensing noise and rare events.
- Method | Randomised simulation, system identification and staged transfer.
- Experiment | One commercial arm, ten manipulation tasks, 1,000 trials per condition.
- Baselines | Scripted control; a policy trained on real data only.
- Measures | Success, the error of predicted transfer, interventions, protective stops.
- Failure | Predicted and observed success differ by more than ten points on most tasks.
- Independent verification | Trials repeated in a partner laboratory.
- Safety boundary | Caged cell, limited force, independent protection and a physical emergency stop.
- Long-term value | A measured bridge between digital and physical intelligence.
:::

:::rq 09 | Can the manufacturing loop produce sustained, independently verified progress?
- Hypothesis | Repeated governed cycles yield improvements that replicate, at a rate bounded by verification (Conjecture 1).
- Present basis | Separate parts of the loop {I} {R}. No complete successful cycle.
- Main obstacle | False gains, leakage and the cost of verification.
- Method | Hold verification capacity fixed and vary the generation rate; then reverse.
- Experiment | Twelve consecutive cycles with a frozen outer evaluation used only at the end.
- Baselines | A human-led team with the same budget; random selection of candidates.
- Measures | Replicated improvements per cycle, false-promotion rate, verification debt.
- Failure | Cumulative gain vanishes on the outer evaluation. The conjecture itself fails if replicated gains scale with generation alone.
- Independent verification | The outer evaluation is owned by a separate institution.
- Safety boundary | Human release; no growth in permission; tested rollback.
- Long-term value | Evidence on the most consequential question in the programme.
:::

:::rq 10 | Does open infrastructure support reuse of capability across industries?
- Hypothesis | A shared core reduces the effort of entering a new industry without reducing verified yield.
- Present basis | Three first-party directions that share some services {I}. Reuse has not been measured.
- Main obstacle | Domain specificity, regulation and differing definitions of success.
- Method | Comparative builds by outside teams with and without the core.
- Experiment | Five industries, two teams in each, the same specification.
- Baselines | General cloud services and open-source frameworks.
- Measures | Share of core used unchanged, effort to acceptance, verified yield, cost of leaving.
- Failure | Less than 30% of the system comes from the core, or no saving in effort.
- Independent verification | Acceptance by industry bodies or customers.
- Safety boundary | Domain professionals hold final authority; local law applies.
- Long-term value | Tests whether One Core. Infinite Industries. is a fact or a wish.
:::

**Foundational open problems.** Beyond the ten questions, five problems have no method we consider adequate: verifying open-ended work without a human expert; attributing credit among many contributors to one capability; forgetting in trained models; governing systems that are shared by parties in conflict; and defining verified yield for goals whose value appears only after years.

## Appendix C — Technical Evidence and Maturity Framework {#appc}

### Rules for assigning a label

1. A label applies to one capability in one environment and never to a whole product.
2. The lowest supported label is used when evidence conflicts.
3. Source code supports {I} at most. {V} requires an observed result with retained evidence.
4. A result produced only by its developers is described as such.
5. Labels can move down. Evidence expires when the system it describes changes.

### Principal evidence used in this edition

| Claim | Evidence | Conditions and limits | Label |
|---|---|---|---|
| OneForge rejected a trained candidate that scored below production | Training, evaluation and artefact record, 27 August 2026 | Qwen3-8B adapter; two T4 nodes; 50 cases; 0.5700 against 0.6283 | {V} |
| Four interfaces of the learning loop connected | Integration record, 10 September 2026 | One exported sample; shows connection and not learning | {V} |
| OneGPU throughput on eight concurrent requests | Version 111 report, December 2026 | One M5 Pro, 24 GB; one model; best of several runs; developer-run | {V} |
| OneYi configurations faster by 9.35% and 4.82%, refused by the gate | Kernel search records, December 2026 | One device; reference disagreement and timing drift | {R} |
| OneISA cores agree with the reference in simulation | RTL simulation record, 8 December 2026 | Simulation only; no FPGA or silicon | {R} |
| OneMind peer review with calculation: 16 to 24 of 80 | Version 18.7 record, December 2026 | Synthetic; 8B model; 13 wins and 5 losses; developer-scored | {R} |
| OneMind prompt revision rejected after category analysis | Version 18.9 record, December 2026 | 504 generated items; 199 to 240 overall; contradiction class lost | {R} |
| OneMind scheduling pilots: 0 and 1 of 30 | Version 15 pilot record | Two sets of 30 synthetic schedules; one-sided p = 1.0 and 0.5 | {R} |
| AI Recycle OS isolated worker executes and signs | Automated acceptance run, 18 December 2026 | Fixed synthetic candidates on a hosted runner | {I} |
| Digital human latency: median 2.9 s | Developer measurement, 6 November 2026 | Seven turns; commercial services; one machine | {R} |

### What has not been established

- No OneAI Labs capability has been verified by an independent third party.
- No system has passed the generation test of Chapter 14.
- No cognitive gain has been shown at equal budget on externally written problems.
- No FPGA, chip, robot, intelligence machine or automated factory exists.
- No real large-model merge has been performed by AI Recycle OS.
- No improvement has completed the whole loop from gap to replicated release.

## Appendix D — Verification and Evaluation Methodology {#appd}

### Protocol

1. **Register.** Record the question, population, baseline, budget, primary measure, sample size, stopping rule and exclusions before collection.
2. **Freeze.** Fix code, models, prompts, data and environment by digest.
3. **Separate.** Those who build do not hold the answers. Those who score do not know which system produced an answer.
4. **Pair.** Every system faces the same cases, in alternating or random order, under the same budget.
5. **Count everything.** Failures, time-outs and refusals remain in the denominator.
6. **Analyse as registered.** Report effect size, interval, paired wins and losses, and results by category. Correct for multiple comparisons.
7. **Recompute.** The verifier derives scores from raw evidence and not from summaries.
8. **Replicate.** A second party repeats the work before a claim is raised to general use.
9. **Publish the sign.** Positive, null and negative results receive equal prominence.

### Required disclosure for performance figures

Hardware, operating system, software version, model and precision, workload, sample size, repetition and selection rule, comparator and its version, known bias, limitation and the location of the evidence. A figure without these is not used in OneAI Labs publications.

### Degrees of independence

| Degree | Separation | Suitable for |
|---|---|---|
| 0 | Self-report | Exploration |
| 1 | Separate process and keys | Routine digital work |
| 2 | Separate administration | Release decisions |
| 3 | Separate institution | Public capability claims |
| 4 | Several institutions, adversarial | Safety-critical and physical systems |

## Appendix E — Governance and Safety Principles {#appe}

### Requirements by consequence

| Class of action | Example | Minimum control |
|---|---|---|
| Reversible and checkable | Draft in a private workspace | Logged, delegated |
| Reversible, hard to check | Strategic recommendation | Evidence and dissent shown to a person |
| Hard to reverse, checkable | Payment or public release | Prepared by machine, approved by a person, staged |
| Hard to reverse, hard to check | Medical or structural decision | Qualified professional decides; machine informs |
| Physical motion near people | Robot operation | Independent protection; physical emergency stop; named operator |

### Standing prohibitions

- No unlimited or unsupervised self-modification.
- No acquisition of permissions, compute or funds without explicit approval.
- No self-promotion into production.
- No security testing without written authorisation.
- No simulated result presented as real.
- No imitation of a real person without consent.
- No cognitive system able to disable a protective system.

### When something goes wrong

Stop, contain, preserve evidence, inform those affected, reverse where possible, learn and publish what can be published. The person who reports a fault is protected, and the fault belongs to the system that allowed it.

### Amending these principles

The three separations can be strengthened by ordinary decision. Weakening them requires a published reason, an outside review and a waiting period. This document does not claim that such a process has yet been exercised.

## Appendix F — Terminology and Definitions {#appf}

| Term | Meaning in this paper |
|---|---|
| Authority | Permission granted by a person or institution, limited in scope, budget and time |
| Autonomy ceiling | The greatest autonomy justified by an action's reversibility and verifiability |
| Baseline | A frozen version against which a candidate is compared |
| Capability | A versioned ability with lineage, evaluation and release state |
| Candidate | A proposed improvement that has not been released |
| Digest | A cryptographic fingerprint that identifies exact content |
| Generation test | The test of whether an infrastructure helped to make a better version of its own part |
| Limiting capacity | The weakest of the six capacities for a given class of goals |
| Passport | The record of an asset's origin, rights, changes, tests and limits |
| Promotion | The authorised act of making a candidate available for use |
| Receipt | A signed statement that a named party performed a stated check or action |
| Regeneration | Taking apart, understanding and recombining digital assets with their history preserved |
| Verification debt | The accumulated use of capabilities that have not been adequately checked |
| Verified yield | Expected verified outcome on a goal distribution, under fixed budget, authority and verifier |
| World model | A representation that predicts how an environment changes, with and without intervention |

## Appendix G — References and Version History {#appg}

### References

References were checked against arXiv, Crossref or the publisher's page on 18 December 2026. Their inclusion does not imply endorsement by their authors. The ideas they contain belong to them.

[1] Shannon, C. E. (1948). A Mathematical Theory of Communication. *Bell System Technical Journal*, 27, 379–423. https://doi.org/10.1002/j.1538-7305.1948.tb01338.x
[2] Turing, A. M. (1950). Computing Machinery and Intelligence. *Mind*, LIX(236), 433–460. https://doi.org/10.1093/mind/LIX.236.433
[3] Landauer, R. (1961). Irreversibility and Heat Generation in the Computing Process. *IBM Journal of Research and Development*, 5, 183–191. https://doi.org/10.1147/rd.53.0183
[4] Wiener, N. (1960). Some Moral and Technical Consequences of Automation. *Science*, 131. Reprinted in *Resonance*, 4 (1999), 80–88. https://doi.org/10.1007/BF02837160
[5] Newell, A., & Simon, H. A. (1976). Computer Science as Empirical Inquiry: Symbols and Search. Reprinted in *ACM Turing Award Lectures* (2007). https://doi.org/10.1145/1283920.1283930
[6] Saltzer, J. H., & Schroeder, M. D. (1975). The Protection of Information in Computer Systems. *Proceedings of the IEEE*, 63, 1278–1308. https://doi.org/10.1109/PROC.1975.9939
[7] Laird, J. E., Newell, A., & Rosenbloom, P. S. (1987). SOAR: An Architecture for General Intelligence. *Artificial Intelligence*, 33, 1–64. https://doi.org/10.1016/0004-3702(87)90050-6
[8] Brooks, R. A. (1991). Intelligence without Representation. *Artificial Intelligence*, 47, 139–159. https://doi.org/10.1016/0004-3702(91)90053-M
[9] Weiser, M. (1991). The Computer for the 21st Century. *Scientific American*, 265, 94–104. https://doi.org/10.1038/scientificamerican0991-94
[10] Jones, D. R., Schonlau, M., & Welch, W. J. (1998). Efficient Global Optimization of Expensive Black-Box Functions. *Journal of Global Optimization*, 13, 455–492. https://doi.org/10.1023/A:1008306431147
[11] Ioannidis, J. P. A. (2005). Why Most Published Research Findings Are False. *PLoS Medicine*, 2, e124. https://doi.org/10.1371/journal.pmed.0020124
[12] Clark, A. (2013). Whatever Next? Predictive Brains, Situated Agents, and the Future of Cognitive Science. *Behavioral and Brain Sciences*, 36, 181–204. https://doi.org/10.1017/S0140525X12000477
[13] Shahriari, B., Swersky, K., Wang, Z., et al. (2016). Taking the Human Out of the Loop: A Review of Bayesian Optimization. *Proceedings of the IEEE*, 104, 148–175. https://doi.org/10.1109/JPROC.2015.2494218
[14] Lake, B. M., Ullman, T. D., Tenenbaum, J. B., & Gershman, S. J. (2016). Building Machines That Learn and Think Like People. *Behavioral and Brain Sciences*, 40. https://doi.org/10.1017/S0140525X16001837
[15] Chollet, F. (2019). On the Measure of Intelligence. arXiv:1911.01547. https://arxiv.org/abs/1911.01547
[16] Sutton, R. (2019). The Bitter Lesson. http://www.incompleteideas.net/IncIdeas/BitterLesson.html
[17] Vaswani, A., Shazeer, N., Parmar, N., et al. (2017). Attention Is All You Need. arXiv:1706.03762. https://arxiv.org/abs/1706.03762
[18] Kaplan, J., McCandlish, S., Henighan, T., et al. (2020). Scaling Laws for Neural Language Models. arXiv:2001.08361. https://arxiv.org/abs/2001.08361
[19] Hoffmann, J., Borgeaud, S., Mensch, A., et al. (2022). Training Compute-Optimal Large Language Models. arXiv:2203.15556. https://arxiv.org/abs/2203.15556
[20] Ha, D., & Schmidhuber, J. (2018). World Models. arXiv:1803.10122. https://arxiv.org/abs/1803.10122
[21] Hafner, D., Pasukonis, J., Ba, J., & Lillicrap, T. (2023). Mastering Diverse Domains through World Models. arXiv:2301.04104. https://arxiv.org/abs/2301.04104
[22] Bruce, J., Dennis, M., Edwards, A., et al. (2024). Genie: Generative Interactive Environments. arXiv:2402.15391. https://arxiv.org/abs/2402.15391
[23] Schaeffer, R., Miranda, B., & Koyejo, S. (2023). Are Emergent Abilities of Large Language Models a Mirage? arXiv:2304.15004. https://arxiv.org/abs/2304.15004
[24] Sumers, T. R., Yao, S., Narasimhan, K., & Griffiths, T. L. (2023). Cognitive Architectures for Language Agents. arXiv:2309.02427. https://arxiv.org/abs/2309.02427
[25] Packer, C., Wooders, S., Lin, K., et al. (2023). MemGPT: Towards LLMs as Operating Systems. arXiv:2310.08560. https://arxiv.org/abs/2310.08560
[26] Lewis, P., Perez, E., Piktus, A., et al. (2020). Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks. arXiv:2005.11401. https://arxiv.org/abs/2005.11401
[27] Yao, S., Zhao, J., Yu, D., et al. (2022). ReAct: Synergizing Reasoning and Acting in Language Models. arXiv:2210.03629. https://arxiv.org/abs/2210.03629
[28] Lightman, H., Kosaraju, V., Burda, Y., et al. (2023). Let's Verify Step by Step. arXiv:2305.20050. https://arxiv.org/abs/2305.20050
[29] Zheng, L., Chiang, W.-L., Sheng, Y., et al. (2023). Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena. arXiv:2306.05685. https://arxiv.org/abs/2306.05685
[30] Hinton, G., Vinyals, O., & Dean, J. (2015). Distilling the Knowledge in a Neural Network. arXiv:1503.02531. https://arxiv.org/abs/1503.02531
[31] Wortsman, M., Ilharco, G., Gadre, S. Y., et al. (2022). Model Soups: Averaging Weights of Multiple Fine-Tuned Models Improves Accuracy without Increasing Inference Time. arXiv:2203.05482. https://arxiv.org/abs/2203.05482
[32] Yadav, P., Tam, D., Choshen, L., et al. (2023). TIES-Merging: Resolving Interference When Merging Models. arXiv:2306.01708. https://arxiv.org/abs/2306.01708
[33] Yu, L., Yu, B., Yu, H., et al. (2023). Language Models Are Super Mario: Absorbing Abilities from Homologous Models as a Free Lunch. arXiv:2311.03099. https://arxiv.org/abs/2311.03099
[34] Akiba, T., Shing, M., Tang, Y., et al. (2024). Evolutionary Optimization of Model Merging Recipes. arXiv:2403.13187. https://arxiv.org/abs/2403.13187
[35] Hu, E. J., Shen, Y., Wallis, P., et al. (2021). LoRA: Low-Rank Adaptation of Large Language Models. arXiv:2106.09685. https://arxiv.org/abs/2106.09685
[36] Dettmers, T., Pagnoni, A., Holtzman, A., & Zettlemoyer, L. (2023). QLoRA: Efficient Finetuning of Quantized LLMs. arXiv:2305.14314. https://arxiv.org/abs/2305.14314
[37] Chen, T., Moreau, T., Jiang, Z., et al. (2018). TVM: An Automated End-to-End Optimizing Compiler for Deep Learning. arXiv:1802.04799. https://arxiv.org/abs/1802.04799
[38] Lattner, C., Amini, M., Bondhugula, U., et al. (2020). MLIR: A Compiler Infrastructure for the End of Moore's Law. arXiv:2002.11054. https://arxiv.org/abs/2002.11054
[39] Hennessy, J. L., & Patterson, D. A. (2019). A New Golden Age for Computer Architecture. *Communications of the ACM*, 62, 48–60. https://doi.org/10.1145/3282307
[40] Borkar, S., & Chien, A. A. (2011). The Future of Microprocessors. *Communications of the ACM*, 54, 67–77. https://doi.org/10.1145/1941487.1941507
[41] Williams, S., Waterman, A., & Patterson, D. (2009). Roofline: An Insightful Visual Performance Model for Multicore Architectures. *Communications of the ACM*, 52, 65–76. https://doi.org/10.1145/1498765.1498785
[42] Leviathan, Y., Kalman, M., & Matias, Y. (2022). Fast Inference from Transformers via Speculative Decoding. arXiv:2211.17192. https://arxiv.org/abs/2211.17192
[43] Kwon, W., Li, Z., Zhuang, S., et al. (2023). Efficient Memory Management for Large Language Model Serving with PagedAttention. arXiv:2309.06180. https://arxiv.org/abs/2309.06180
[44] Fawzi, A., Balog, M., Huang, A., et al. (2022). Discovering Faster Matrix Multiplication Algorithms with Reinforcement Learning. *Nature*, 610, 47–53. https://doi.org/10.1038/s41586-022-05172-4
[45] Romera-Paredes, B., Barekatain, M., Novikov, A., et al. (2023). Mathematical Discoveries from Program Search with Large Language Models. *Nature*, 625, 468–475. https://doi.org/10.1038/s41586-023-06924-6
[46] Novikov, A., Vũ, N., Eisenberger, M., et al. (2025). AlphaEvolve: A Coding Agent for Scientific and Algorithmic Discovery. arXiv:2506.13131. https://arxiv.org/abs/2506.13131
[47] Lu, C., Lu, C., Lange, R. T., et al. (2024). The AI Scientist: Towards Fully Automated Open-Ended Scientific Discovery. arXiv:2408.06292. https://arxiv.org/abs/2408.06292
[48] Zhang, J., Hu, S., Lu, C., et al. (2025). Darwin Gödel Machine: Open-Ended Evolution of Self-Improving Agents. arXiv:2505.22954. https://arxiv.org/abs/2505.22954
[49] Jumper, J., Evans, R., Pritzel, A., et al. (2021). Highly Accurate Protein Structure Prediction with AlphaFold. *Nature*, 596, 583–589. https://doi.org/10.1038/s41586-021-03819-2
[50] Jimenez, C. E., Yang, J., Wettig, A., et al. (2023). SWE-bench: Can Language Models Resolve Real-World GitHub Issues? arXiv:2310.06770. https://arxiv.org/abs/2310.06770
[51] Tobin, J., Fong, R., Ray, A., et al. (2017). Domain Randomization for Transferring Deep Neural Networks from Simulation to the Real World. *IROS 2017*, 23–30. https://doi.org/10.1109/IROS.2017.8202133
[52] Hwangbo, J., Lee, J., Dosovitskiy, A., et al. (2019). Learning Agile and Dynamic Motor Skills for Legged Robots. *Science Robotics*, 4. https://doi.org/10.1126/scirobotics.aau5872
[53] Zhao, W., Queralta, J. P., & Westerlund, T. (2020). Sim-to-Real Transfer in Deep Reinforcement Learning for Robotics: A Survey. *IEEE SSCI 2020*, 737–744. https://doi.org/10.1109/SSCI47803.2020.9308468
[54] Brohan, A., Brown, N., Carbajal, J., et al. (2023). RT-2: Vision-Language-Action Models Transfer Web Knowledge to Robotic Control. arXiv:2307.15818. https://arxiv.org/abs/2307.15818
[55] Kim, M. J., Pertsch, K., Karamcheti, S., et al. (2024). OpenVLA: An Open-Source Vision-Language-Action Model. arXiv:2406.09246. https://arxiv.org/abs/2406.09246
[56] Tao, F., Zhang, H., Liu, A., & Nee, A. Y. C. (2019). Digital Twin in Industry: State-of-the-Art. *IEEE Transactions on Industrial Informatics*, 15, 2405–2415. https://doi.org/10.1109/TII.2018.2873186
[57] Amodei, D., Olah, C., Steinhardt, J., et al. (2016). Concrete Problems in AI Safety. arXiv:1606.06565. https://arxiv.org/abs/1606.06565
[58] Greenblatt, R., Shlegeris, B., Sachan, K., & Roger, F. (2023). AI Control: Improving Safety Despite Intentional Subversion. arXiv:2312.06942. https://arxiv.org/abs/2312.06942
[59] Hubinger, E., Denison, C., Mu, J., et al. (2024). Sleeper Agents: Training Deceptive LLMs That Persist Through Safety Training. arXiv:2401.05566. https://arxiv.org/abs/2401.05566
[60] Klein, G., Elphinstone, K., Heiser, G., et al. (2009). seL4: Formal Verification of an OS Kernel. *SOSP 2009*, 207–220. https://doi.org/10.1145/1629575.1629596
[61] Zelkowitz, M. V., & Rus, I. (2001). The Role of Independent Verification and Validation in Maintaining a Safety Critical Evolutionary Software in a Complex Environment: The NASA Space Shuttle Program. *ICSM 2001*, 118–126. https://doi.org/10.1109/ICSM.2001.972722
[62] Nosek, B. A., Ebersole, C. R., DeHaven, A. C., & Mellor, D. T. (2017). The Preregistration Revolution. OSF Preprints. https://doi.org/10.31219/osf.io/2dxu5
[63] National Institute of Standards and Technology (2023). AI Risk Management Framework. https://www.nist.gov/itl/ai-risk-management-framework
[64] European Union (2024). Regulation (EU) 2024/1689 (Artificial Intelligence Act). https://eur-lex.europa.eu/eli/reg/2024/1689/oj
[65] World Wide Web Consortium (2013). PROV-O: The PROV Ontology. https://www.w3.org/TR/prov-o/
[66] World Wide Web Consortium (2025). Verifiable Credentials Data Model v2.0. https://www.w3.org/TR/vc-data-model-2.0/
[67] Josefsson, S., & Liusvaara, I. (2017). Edwards-Curve Digital Signature Algorithm (EdDSA). RFC 8032. https://www.rfc-editor.org/rfc/rfc8032
[68] SLSA. Supply-chain Levels for Software Artifacts. https://slsa.dev/
[69] WAOC. We Are One Connection: The Manifesto of Connection. https://www.weareoneconnection.org/

### Version history

| Version | Date | Change |
|---|---|---|
| 3.0 | 18 December 2026 | First public edition under the Omega title: definition of intelligence, three separations, verification-bounded evolution, autonomy ceiling, ten research questions and evidence framework |

Corrections are welcome at info@oneailabs.ai. A correction that lowers a maturity label will be published with the same prominence as one that raises it.
