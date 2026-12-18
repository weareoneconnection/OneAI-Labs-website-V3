# FRONT

## Publication Statement {#statement}

This document is a strategic research programme. It states what OneAI Labs believes about intelligence, what it intends to build, how each belief could be shown to be wrong, and what has and has not been established at the date of publication.

It is not an offer of securities, a product specification, a delivery schedule or a certification. It contains no valuation, revenue forecast, customer count or market-share estimate. Nothing in it claims artificial general intelligence, superintelligence or unlimited recursive self-improvement.

Its highest proposition, Autonomous Intelligence Genesis, is a programme of research. It is not a law that has been proved, and it is not a capability that OneAI Labs possesses.

Every technical statement about a OneAI Labs system carries one of six maturity labels. The labels are used the same way in the text, the figures and the appendices.

| Label | Name | What it means here |
|---|---|---|
| {V} | Verified existing capability | Observed in a stated environment, with evidence retained by the project. Unless a passage says otherwise, the evidence was produced and checked by OneAI Labs, not by a third party. |
| {I} | Implemented, pending acceptance | Code and tests exist. Acceptance in the intended operating environment has not been completed. |
| {R} | Active research | Work is under way. Results are partial, negative or not yet replicated. |
| {P} | Planned integration | A connection between systems that has been designed or proposed but not demonstrated end to end. |
| {L} | Long-term research | A direction with no OneAI Labs implementation. |
| {U} | Ultimate vision | A destination that orients the work. It is not a technical claim. |

The technical status in this edition reflects a review of source repositories, tests, design documents and retained experiment records completed on 19 December 2026. The review read records; it did not rerun the experiments. Passing continuous integration is not production acceptance. A design is not an integration. A digital signature proves who signed a record, not that the record is true.

## Executive Summary {#summary}

For seventy years computing machines have carried out instructions that people wrote. They now write some of those instructions themselves: software, algorithms, parts of chips, and parts of the models that do the writing. This paper asks where that leads, and under what conditions it should be allowed to lead there.

We begin with a working definition. Intelligence is the capacity to turn a goal into a verified outcome, with finite resources, inside delegated authority, in a way that carries over to the next goal. Intelligence so defined belongs to a closed loop and not to a model, in the way that a journey does not belong to the engine.

From the definition follows the proposition that organises this edition. **Autonomous Intelligence Genesis** is the hypothesis that an organised system of intelligences can take part in creating things of every kind that intelligence depends on: knowledge, algorithms, software, models, computing architectures, machines and methods of production, and in time better versions of its own parts. It is a research programme. We state it so that it can fail, through five hypotheses, each with the result that would refute it.

| Hypothesis | What it claims | Where |
|---|---|---|
| H1 Compositional Intelligence | Organised parts can exceed the best single part at equal budget | Chapter 06 |
| H2 Autonomous Computing Intelligence | A system can improve the computation it runs on, within declared accuracy | Chapter 11 |
| H3 Autonomous Intelligence Genesis | Infrastructure can help create a part better than one it already has | Chapter 17 |
| H4 Verification-Bounded Evolution | Safe improvement is limited by the rate of verification | Chapter 20 |
| H5 Digital–Physical Transfer | Skill gained digitally carries into matter in a predictable proportion | Chapter 23 |

Three separations hold the programme together. Intelligence is not authority. Execution is not verification. Learning is not promotion. They are enforced in OneAI Labs source code, and they have already caused our own candidates to be refused. Nothing in the programme permits an intelligent system to enlarge its own authority by evolving.

The architecture is built in layers. TheOne is the flagship intelligence operating system. Six engines supply cognition (OneMind), knowledge (OneField), computation (OneGPU), optimisation (OneYi), regeneration (AI Recycle OS) and the manufacture of capability (OneForge). Services carry work to completion, and industries in video, construction and market research test it. Future computing is treated here as a strategy in its own right. OneComputer Ω is a seven-layer design for a machine organised around goals, and OneChip is a route toward co-designed silicon. Neither exists as a product or a prototype.

The state of the evidence is easily summarised. Parts work, some connections have carried real records, and several of our own improvements were measured and turned down. No system has passed the Generation Test that H3 requires, no third party has verified any capability, and no physical device has been made. The eight stages of Chapter 27 are entered by evidence and not by date.

The last stage is not technical. OneAI Labs works on how intelligence is created, run and governed. We Are One Connection (WAOC) asks what that intelligence is for, and answers: connection between people, knowledge, organisations and machines that each party enters freely and can leave.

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

We are not saying that larger models have stopped improving, that neural networks cannot reason or that a modular architecture will beat an end-to-end one. The last is an empirical question, and history gives end-to-end learning a strong prior. If a single model closes all six loops internally and can be shown to do so by an outside party, much of our architecture becomes unnecessary. The separations of Chapter 04 would not, because they concern responsibility, and responsibility does not disappear when capability increases.

## Chapter 03 — The World Landscape of Intelligence {#ch03}

### How to read this chapter

A programme that ignores the work of others will rediscover it at great expense. This chapter sets out what several leading organisations have reported, what their reports leave open, and where OneAI Labs could reasonably contribute. It is not a ranking. Most of the figures below were published by the organisation they describe, and we have not reproduced any of them. Each entry gives the date of its source, because this picture changes within months.

:::fig 02
:::

### What has been reported

| Direction | Reported | What it shows | What it leaves open |
|---|---|---|---|
| **Computing platforms** NVIDIA, June 2026 | Vera Rubin systems offered as one platform for AI and double-precision simulation, with company performance figures [99] | Computing is designed as a whole system, from chip to library | Cost per verified result; portability away from one vendor |
| **Research automation** OpenAI, September 2026 | An internally measured “research intern” level on well-defined tasks; people set priorities and judge results; the measurements are described as preliminary [101] | AI is already used to speed up AI research | How to verify open-ended research at the rate it is produced |
| **Algorithm discovery** Google DeepMind, May 2026 | AlphaEvolve used in processor design, storage and genomics, with gains reported by the company [102] | Search with an automatic evaluator produces useful engineering | Problems for which no automatic evaluator exists |
| **Personal computing** Apple, 2025–2026 | Neural accelerators in every GPU core of the M5 [104]; models split between the device and a server design open to inspection [105] [106] | Local intelligence on consumer machines is practical | A machine organised by goals and not by applications |
| **Embodied intelligence** Google DeepMind, NVIDIA and Tesla, 2026 | Whole-body robot models for selected partners [103]; simulation tools and robot models [100]; an early production ramp without a published unit count [107] | Robotics has entered its industrial phase | Reliability over rare events, shown by parties other than the maker |
| **Autonomous laboratories** 2023–2024 | A self-driving laboratory reported new inorganic materials [93]. A later analysis concluded that no new materials had been found [94] | Machines can run experiments around the clock | Automated interpretation that survives independent review |

### Five questions

**What is the industry solving?** Scale, speed, cost and reach. It is solving them well. The length of software tasks that AI systems complete at a given reliability has grown quickly [97], and computing platforms now arrive as integrated systems.

**What remains unsolved?** The common gap in the right-hand column is confirmation. Where an automatic evaluator exists, progress is fast. Where it does not, results arrive faster than anyone can judge them. The laboratory case is the clearest warning. The instruments worked, and the conclusion did not survive expert examination.

**How does OneAI Labs relate to this work?** We depend on it. Our systems run on commercial processors and use open and commercial models made by others. We work on the layer that decides what should be done, under whose authority, with what evidence, and on whether separate engines can improve one another under that discipline.

**Could the combination be distinctive?** Possibly. Many groups study operating layers for agents [87], optimisers, model merging or verification separately. We know of no public demonstration of one loop in which all of them are connected, share a verifier that none of them controls, and improve under a fixed budget. That is a statement about what we have found, not proof that no one has done it. We have not done it either.

**Which barriers require real research?** Verification of open-ended work; optimisation that transfers between machines; combining models of different structure; physical reliability; and silicon, where specialised skills, tools and capital cannot be replaced by software. Chapter 13 and Chapter 22 describe the last two without softening them.

### What we take from it

Three lessons shape the rest of this paper. Search works when evaluation is sound, so the evaluator deserves as much engineering as the generator. Systems beat components, so computation should be designed together with the work it serves. And a claim made by the party that benefits from it is the beginning of an inquiry, including when that party is OneAI Labs.

## Chapter 04 — The Philosophy of One {#ch04}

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

Separation is not free. It adds latency, duplicated work and organisational friction, and on easy tasks it may add nothing else. An honest philosophy names the price. Our claim is conditional: the value of separation grows with the irreversibility of the action and with the difficulty of checking it. Chapter 25 turns that claim into a rule for how much autonomy to grant.

### Plurality as a requirement

A system that verifies itself is not one system but one opinion. The philosophy of One therefore requires plurality: several model families, several verifiers, several institutions and people who disagree. Unity without difference is not connection. It is enclosure.

## Chapter 05 — Autonomous Intelligence Genesis {#ch05}

### The proposition

Every tool-making tradition reaches a point at which its tools begin to make better tools. Metalworking reached it with the machine tool, and software reached it with the compiler. The question of this century is whether intelligence can reach it, and whether it can do so while staying answerable to people.

:::define
**Research proposition — Autonomous Intelligence Genesis.** A governed system composed of cognition, knowledge, computation, optimisation, manufacture and verification can take part in creating new knowledge, algorithms, software, models, computing architectures, machines and methods of production; and some of what it creates can replace its own parts with better ones, as judged by a party it does not control.
:::

This is the highest research proposition of OneAI Labs {R}. It is not a scientific law. It has not been demonstrated, by us or, as far as we know, by anyone in this complete form. The word *genesis* names a participation: people supply the purpose, the authority and the final judgement, and the system widens what can be attempted. The word *autonomous* refers to the conduct of the work. It does not refer to the right to decide what the work is for.

### What genesis is not

- It is not recursion without limit. One improvement, or ten, establishes nothing about the next.
- It is not the absence of people. A system that released its own work would fail the proposition as stated.
- It is not novelty. A new artefact that no independent party finds better is output, not genesis.
- It is not a synonym for generation. Language models already generate text and code in quantity. The question is whether something useful, checkable and lasting is added.

### Ten objects of creation

The proposition covers ten kinds of object. They differ in how their quality can be established, and that difference, more than any difference in difficulty of production, determines how soon each can be approached.

| Object | What creating it means | How quality is established | OneAI Labs today |
|---|---|---|---|
| Knowledge and science | A statement that survives attempts to refute it | Independent replication | Internal studies only {R} |
| Algorithms | A procedure better on declared problems | Proof, or exact test | Search over kernels {R} |
| Software and digital assets | Working programs with lineage and rights | Hidden tests and use over time | Restricted composition {I} |
| Models | A capability that was not present before | Sealed evaluation, several fields | Training runs, none released by a full cycle {R} |
| Kernels and compute architecture | The same result for less time and energy | Reference arithmetic and measurement | One engine, one family of devices {V} |
| Intelligent operating systems | Goals carried safely across weeks | Outcomes judged from outside | TheOne, pending acceptance {I} |
| Computers and hardware | A machine organised around goals | Measurement on the device | Simulation of circuits only {R} |
| Robots | Reliable action in the presence of people | Trials, certification | None {L} |
| Autonomous manufacturing | Digital capability made repeatably | Complete, replicated cycles | Parts of a loop {R} |
| Industrial production | Matter shaped to need, inspected by others | Physical inspection | None {L} |

### The lineage of the idea

The idea is old. Good described in 1966 a machine able to design better machines [70]. Schmidhuber gave the thought a formal shape in which a system rewrites itself only when it has proved that the change is useful [71]; the requirement of proof is what makes that design safe and also what makes it hard to apply. Practical systems have taken narrower routes. Search has found neural architectures [74], designs for agents [98], and algorithms that now run in production [46]. A 2026 survey of some 1,250 papers finds that working systems improve themselves within bounds, and that open-ended recursive improvement has not been shown [72].

What we add is a claim about organisation. We propose that genesis is the property of a whole arrangement, with verification held outside it, and that the arrangement can be tested one generation at a time.

:::fig 03
:::

### Five hypotheses

A proposition this broad cannot be tested directly. We divide it into five hypotheses that can be.

| Hypothesis | If it is true | If it is false |
|---|---|---|
| **H1 Compositional Intelligence** | Architecture is a source of capability | The best single model is enough, and our structure is justified only by governance |
| **H2 Autonomous Computing Intelligence** | The cost of verified results can fall by the system's own work | Computation is better left to specialists and vendors |
| **H3 Autonomous Intelligence Genesis** | Infrastructure can raise its own quality by one verified generation | We have built a factory for tools, not for intelligence |
| **H4 Verification-Bounded Evolution** | Investment in verification is investment in speed | Generation alone drives progress, and our priorities are wrong |
| **H5 Digital–Physical Intelligence Transfer** | Digital work shortens the path to safe machines | Physical skill must be learned physically, at physical cost |

H3 carries the name of the whole proposition because it is the decisive one. H1 and H2 supply its means, H4 its limit and H5 its reach. Appendix B records for each the background, the experiment, the baselines, the failure modes and the result that would end it.

### What would end the programme

If H1 and H3 both fail under fair tests, the proposition is wrong in the form stated here. The separations of Chapter 04 and the trust architecture of Chapter 25 would remain useful, because they concern responsibility. The claim that organised intelligence can create better intelligence would be withdrawn, with the evidence, in the next edition.

## Chapter 06 — Six Dimensions of Intelligence {#ch06}

### From definition to capacities

If intelligence is the closing of a loop between a goal and a verified outcome, one can ask what a system must be able to do for the loop to close. We count six capacities, and they give this programme its working cycle: Think. Compute. Create. Act. Evolve. Connect. They are a research framework, not a claim about the structure of the brain. Cognitive architectures since Soar have proposed other divisions [7], and recent work organises language agents around memory, action and decision [24]. We differ in treating computation, creation and connection as capacities of intelligence itself and not as services to it.

| Capacity | Question it answers | What it produces | How it fails |
|---|---|---|---|
| **THINK** | What is the case, and what follows? | Models, plans and stated uncertainty | Fluent error |
| **COMPUTE** | What does it cost to find out? | Results within a budget | Waste, or false precision |
| **CREATE** | What does not exist, and should? | Software, models, algorithms, designs | Novelty without use |
| **ACT** | What may be changed, and by whom? | Authorised change in the world | Overreach or irreversible harm |
| **EVOLVE** | What did the result teach? | Verified improvement | Drift mistaken for progress |
| **CONNECT** | Who else is affected, and who else knows? | Shared meaning, consent and trust | Isolation, or capture |

### From capacities to engineering dimensions

Capacities describe what a system must do. To decide who builds what, we need a second view that describes where improvement can be engineered and measured. We use six dimensions of intelligence. They belong to an engineering framework proposed by OneAI Labs. They are not universal laws of intelligence, and other divisions may prove better. Work elsewhere defines general intelligence by profiles of human cognitive abilities [73], which answers a different question from ours.

:::fig 04
:::

| Dimension | What improves | Leading system | Depends on | Scarce resource |
|---|---|---|---|---|
| **Cognitive** | Decomposition, reasoning, calibrated uncertainty | OneMind | Knowledge, Computing | Tokens and time |
| **Knowledge** | What is retained, with source and consent | OneField | Evolutionary feedback | Trust and attention |
| **Computing** | Exactness, speed, energy | OneGPU | Optimization | Memory bandwidth, energy |
| **Optimization** | Quality reached per measurement | OneYi | Computing, Knowledge | Number of measurements |
| **Generative & Manufacturing** | New software, models and assets | AI Recycle OS, OneForge | All of the above | Rights, training budget |
| **Evolutionary** | Which changes are kept | The governed loop | Independent verification | Verification capacity |

### How the dimensions act on one another

**Dependency.** A dimension can be held back by another. Better search is useless if measurements are noisy, and better plans are useless if the facts are stale.

**Feedback.** Verified outcomes return as knowledge, and knowledge changes what is tried next. Feedback that has not been verified also returns, as error. Training on the unchecked output of models degrades later models [82].

**Limits.** All six draw on the same budget of energy, money and human judgement. A gain in one dimension that is paid for by another is a transfer, not an improvement.

**Transfer.** A capability is worth more if it helps elsewhere. Transfer between tasks can also do harm [81], so it must be measured and not assumed.

**System-level gain.** The reason to build six dimensions together is that their joint effect may exceed the sum of separate effects. That can be measured in a factorial experiment. Let ΔY(i) be the change in verified yield when only dimension *i* is improved, and ΔY(i, j) the change when both are.

:::formula
S(i, j) = ΔY(i, j) − ΔY(i) − ΔY(j)
:::
S is the ordinary interaction term of a factorial design. If it is reliably positive, the dimensions reinforce one another. If it is near zero, they are separate products that happen to share a name. We have not yet run this experiment {P}.

### H1 — Compositional intelligence

:::define
**H1 — Compositional Intelligence.** For goals that require several kinds of competence, an organised composition of models, knowledge, tools and verification reaches a higher verified yield than its best single component, when both are given the same total budget.
:::
:::formula
H1:  Y(C ; D, r, A, V)  >  max_k Y(c_k ; D, r, A, V)
:::
The equal budget is the whole difficulty. A composition that spends ten times as much and does slightly better has shown that spending helps. The natural rival is a single strong model sampled repeatedly until the budget is gone, and it is a strong rival.

### The limiting capacity

The capacities form a cycle, and a cycle is as strong as its weakest member. This gives a consequence of H1 that resembles Amdahl's reasoning about parallel speed-up. It was Hypothesis 1 of Version 3.0 and is kept unchanged.

:::define
**Limiting-capacity hypothesis.** For a given class of goals, verified yield is governed mainly by the weakest of the six capacities. Strengthening any other capacity produces gains within measurement noise until the limiting one changes.
:::
It can be tested. Fix a distribution of goals, perturb one capacity at a time at equal budget and measure the change in yield. If gains are spread evenly across capacities, or if strengthening an already strong one helps reliably, the hypothesis is wrong.

A small internal result illustrates why the observation matters. In two exploratory OneMind trials {R}, an open model with 8 billion parameters was asked to schedule eight interdependent tasks. Given a strategy hint about critical paths it solved 0 of 30 problems, the same as without the hint. Given the calculated earliest start times it solved 1 of 30. Lack of strategy was evidently not the obstacle. Thirty synthetic problems establish nothing general, but they show why one should measure before deciding which capacity to strengthen.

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

Neither the six capacities nor the six dimensions have been shown to be minimal, complete or independent. Reasoning and creation overlap, and connection may be a property of the other five. We keep the framework for as long as it predicts where effort should go. Appendix B states the results that would make us abandon it.

# PART II — THE ARCHITECTURE
> How separate capabilities become one infrastructure without becoming one point of failure.

## Chapter 07 — Universal Intelligence Infrastructure {#ch07}

### What infrastructure means

Infrastructure is what others can build on without asking how it works. Roads, power grids and the internet became infrastructure when three conditions were met: stable interfaces, predictable failure and open use. Intelligence today meets none of them fully. Interfaces change with each model, failures are silent and fluent, and the terms of use belong to the provider.

Universal Intelligence Infrastructure is the long-term position of OneAI Labs {U}. It names the systems through which intelligence is produced, run, remembered, verified and connected. Universal describes the ambition of the interfaces. It does not mean that one company should supply everything, and it does not describe the present state of our products.

:::fig 05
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

:::fig 06
:::

Figure 6 separates the present from the target. Within the OneAI Labs records we reviewed, four interfaces have a retained production record: OneAI Core serving models to TheOne, TheOne dispatching execution to OneClaw, TheOne depositing signed run receipts in OneField, and OneField exporting approved evidence to OneForge as a versioned data set {V}. The last of these had carried a single approved sample at the time of the record. It shows that the path is connected, not that the cycle produces learning. The return path, in which a model released by OneForge is served back through OneAI Core, is coded and not enabled {I}.

Contracts and shadow-mode integrations exist between OneMind and OneField and between OneMind and TheOne {I}. They are advisory: they do not influence production decisions. OneGPU, OneYi and AI Recycle OS are independent research and development programmes. Their connection to OneForge and TheOne is proposed {P}.

We state this plainly because a diagram in which every box is joined to every other box would be easy to draw and would mislead everyone who used it, starting with ourselves.

### Six engines, one discipline

The engines are separate because their errors are separate. Each has a long-term role that the others cannot take over, and each is useful alone. Their value together depends on what passes between them.

| Engine | Long-term role | What it gives the others | Closest neighbour, and the difference |
|---|---|---|---|
| **OneMind** | Cognitive core: decompose, plan, criticise, model | Plans with stated uncertainty | OneField holds what is known; OneMind decides what follows |
| **OneField** | Knowledge, memory, consent and provenance | Evidence that can be trusted to its source | The verifier judges a claim; OneField remembers the judgement |
| **OneGPU** | Autonomous computing: execution that can be checked | Exact, measured computation | OneYi proposes a configuration; OneGPU runs and measures it |
| **OneYi** | General optimisation under uncertainty | Better choices for fewer trials | OneMind reasons about causes; OneYi searches a declared space |
| **AI Recycle OS** | Regeneration of software, models, knowledge and assets | Described parts with rights and history | It makes candidates from what exists; OneForge trains and evaluates them |
| **OneForge** | Manufacture: training, evaluation, release | Capabilities with lineage and status | It decides fitness for release and not what should exist |

:::fig 07
:::

The last two need a word, because they are easily confused. AI Recycle OS is more than a way to produce software. It covers the regeneration of software, the recombination of models, the fusion of knowledge and the renewal of any digital asset whose rights are clear. OneForge begins where a candidate must become dependable. The first asks whether something new can be made from what is already there. The second asks whether it is good enough to use.

### The services that complete the work

| Service | Duty | Present boundary |
|---|---|---|
| **OneAI Core** | Access to models, routing, cost | Serves models to TheOne in retained production records {V} |
| **OneMission** | Durable missions, assignment, recovery | An assignment does not carry authority {I} |
| **OneClaw** | Authorised execution with tools | On the developers' 24-task benchmark, its own engine was the cheapest and scored lowest {R} |
| **OneHack** | Authorised defensive security | Deterministic analysis and controlled reproduction. It is not an autonomous attacker {I} |
| **OneAI Bot** and **OneAI Digital Human** | Conversation and presence | No motor control and no default authority to act {I} |
| **Independent Verification** | Judging evidence from outside | An architectural duty with a working service. It is not a mature independent product {I} |

### Why build it as one architecture

The case for a shared infrastructure is economic and epistemic. Economically, each industry would otherwise rebuild identity, memory, routing, evaluation and audit. Epistemically, evidence gathered in one domain can inform another only if both record it in the same form. Whether that reuse is real is an open question, and Research Question 10 is designed to answer it.

## Chapter 08 — Cognitive Intelligence and World Models {#ch08}

### Cognition as compilation

A compiler takes a description of what is wanted and produces a sequence of operations, with guarantees about how the two relate. OneMind treats cognition in a similar way. A request becomes a typed task, the task becomes a bounded graph of cognitive operations, and the graph is executed by whichever models and calculators suit each node. What comes out is a proposal with a digest, an account of its evidence and an estimate of its uncertainty.

OneMind is therefore not a model. It is an intelligence plane above models {I}. Its implemented components include strict request typing, a context firewall that separates trusted from untrusted input, multi-family model routing, staged councils in which solver and critic work in isolation, deterministic calculators for arithmetic and scheduling, durable trajectories and externally verified memory write-back. It holds no execution authority.

:::fig 08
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

An early diagnostic shows how far the present work has to go {R}. On 36 synthetic forced-choice problems about the effect of an intervention, a language model answered 12 correctly, which is what it would score by always choosing the first option, and that is what it did. A fixed prior scored 31. An explicit planner, for which the problems were solvable by construction, scored 36. The result supports explicit structure only where the structure is known. It says nothing about real environments, and the feature remains off by default.

### Does architecture add intelligence?

This is the most important question that can be put to OneMind, and it is not settled. Routing, councils and memory all consume tokens. If a single strong model given the same total budget does as well, the architecture is overhead.

Evidence so far is mixed, and we report it as such {R}. On 80 generated problems that could be decomposed, peer review supported by local calculation raised an 8-billion-parameter model from 16 correct to 24, with 13 wins, 5 losses and longer running times. The gain came with a deterministic calculator in the loop and cannot be credited to the council alone. These runs were designed, executed and scored by the developers on synthetic problems. They justify a controlled trial. They do not replace one.

The trial we propose fixes the base models, freezes the questions, equalises the total budget and includes an arm that uses the calculators with no council. It is set out as Research Question 1.

### What would change our mind

If, at equal budget, a single model matches the full architecture on held-out problems written by someone else, we will keep the governance functions of OneMind, which stand on other grounds, and stop claiming that its cognitive structure adds intelligence.

## Chapter 09 — Knowledge, Memory and Shared Context {#ch09}

### Memory is a social contract

Storage is a solved problem. Memory is not, because memory involves decisions that storage never has to make. Is this true? Who said so? Who may know? Until when? What else changes if it is withdrawn? For an individual these questions are handled by tact and forgetting. For an infrastructure they must be handled by design.

OneField is the knowledge and memory infrastructure of OneAI Labs. Its premise is that a remembered item has four inseparable parts: content, provenance, permission and lifecycle. Remove any one and what remains is data.

:::fig 09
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

People who contribute knowledge to a shared system are usually the last to benefit from it. We intend that contributors should be able to see where their knowledge was used, withdraw it going forward and receive attribution {L}. This is a design goal shared with WAOC and is taken up in Chapter 28.

## Chapter 10 — The Intelligence Operating System {#ch10}

### What an operating system is for

Operating systems exist because programs cannot be trusted to share a machine politely. They allocate scarce resources, isolate failures and enforce permissions, and they hide complexity behind a small set of abstractions: process, file, user. An intelligence operating system faces the same need with different resources. What is scarce now is attention, trust, budget and authority.

TheOne is our attempt at such a system. Its surface is intended to become simpler as the structure underneath it deepens. A person states a goal. The system works out whether it needs memory, models, skills, other agents, code, a browser or a person's approval.

:::fig 10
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

Its efforts to improve itself are also instructive, mostly through failure {R}. In one internal study a self-review step lowered the score from 21 to 19 and was rolled back. An independent review step raised it by 0.50 with a 95% interval from −0.50 to +1.83, which is no evidence of improvement, and it was not merged. Splitting work among several agents solved none of six attempts, as a single agent solved none of four, at about twice the cost. The current design lets the system group its own failures and draft changes. Changes to its authority, its verifier and its roots of trust are excluded from evolution altogether.

### Knowing what it does not know

Among the capabilities we hope to develop, one deserves separate mention. A capability self-model would let TheOne state, for a given kind of task, how often it has succeeded, how recently, with which tools and with what uncertainty, and decline or ask for help on that basis. It is an engineering notion and not a claim about awareness. It is also testable: a good self-model is calibrated, and calibration can be scored.

### The unified runtime question

Is a unified runtime better than a well-chosen collection of tools? It might not be. Unification can add latency, hide faults and spread errors. Research Question 6 compares the same complex tasks, with the same models and budgets, executed with and without TheOne's shared state, recovery and verification. The measures are completion verified by an outside party, recovery after injected faults, human minutes spent and total cost. If the unified runtime does not win on verified completion at comparable cost, its case would rest on governance alone.

# PART III — THE COMPUTATION
> Intelligence has a physical price. This part is about who sets it, and whether it can be checked.

## Chapter 11 — Autonomous Computing {#ch11}

### Why an intelligence company studies computation

Most organisations that build with artificial intelligence treat computation as something to rent. For many purposes that is right. We study it directly for two reasons. The first is cost: the price of a verified outcome depends on what happens inside the kernel as well as on the quality of the model. The second is trust. If an answer depends on arithmetic that nobody can reproduce, independent verification stops at the surface.

OneGPU is an independent research and development programme in computation {R}. Despite its name it is not a chip. Precision about this matters enough to set out in a table.

| Level | What it is | Status in OneGPU |
|---|---|---|
| Software engine | Kernels and a runtime that execute models on existing processors | Running on Apple GPUs, measured locally {V} |
| Instruction architecture | A draft 32-bit instruction set, OneISA, with a simulator | Implemented, experimental and not binary-stable {I} |
| Hardware description | Register-transfer code for scalar, vector and tensor units | Simulated, and synthesised to a generic netlist; no timing or board {R} |
| FPGA | Logic running on reconfigurable hardware | No evidence yet {L} |
| Silicon | A manufactured chip | No implementation {L} |

### A checkable engine

The software engine runs several open model families with its own Metal kernels and uses a NumPy implementation as a reference. Its distinguishing aim is that each step can be checked: exact mode is compared with a 64-bit reference, batched decoding is tested to give the same bits as decoding alone, and faults are deliberately injected into kernels to see whether the tests notice.

:::fig 11
:::

Table 11.2 reports measurements retained by the project. They were made by the developers on a single machine and should be read with the conditions beneath them.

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

Autonomous computing, as we use the phrase, is a system that measures its own execution, proposes changes and submits them for approval. It does not change its defaults on its own authority. The distinction is the third separation applied to kernels. Chapter 12 describes the part that proposes.

### Precision as a service level

A later development shows what checkable computation makes possible {R}. The engine offers an exact mode, which is the default, and an accurate mode whose deviation from 64-bit arithmetic is bounded. In the developers' measurements the accurate mode read prompts about one and a half times as fast as the exact mode and changed no decision, while one point in 656 exceeded the numerical limit in each run. The limit was not moved to accommodate that point. The measurements were taken on battery power with memory under pressure, so the ratios are more trustworthy than the absolute speeds.

### H2 — Autonomous computing intelligence

:::define
**H2 — Autonomous Computing Intelligence.** A system that measures its own execution can, within a declared tolerance and under human approval, find changes to kernels, schedules and representations that lower the time or energy per correct result on machines and models it was not tuned on.
:::
The last clause carries the weight. Tuning one kernel on one machine is ordinary engineering, and it overfits easily. A 2026 re-evaluation of kernels written by language models found that the best model reached a geometric mean of 0.88 times the speed of the standard library once results were properly verified [85]. Another study of real workloads found that such kernels could address between about 9% and 58% of the running time, and that for transformers the possible end-to-end gain was near 1% [86]. H2 may be true and still matter little in some settings. Both outcomes are worth knowing.

## Chapter 12 — Optimization Intelligence: OneYi {#ch12}

### The problem of interacting choices

A compiler setting, a training recipe, a construction sequence and a laboratory protocol have the same shape. There are many choices, the choices affect one another, each trial is expensive and noisy, and only a few trials can be afforded. Fifteen yes-or-no options make 32,768 combinations, of which perhaps two dozen can be measured.

OneYi is the OneAI Labs programme for problems of this shape {R}. Its long-term aim is general optimisation intelligence: one disciplined way of deciding what to try next, whatever the trial happens to be. At present it lives inside the OneGPU repository and works on inference kernels and synthetic benchmarks.

### The name, and where its influence ends

The *Yijing* arranges sixty-four hexagrams from six broken or unbroken lines and attends to the changes between them. From it OneYi takes a way of picturing a combinatorial space: a state is a vector of lines, a move changes some of them, and attention falls on how lines act together. Three things must be kept apart.

| Layer | What belongs to it | What it can justify |
|---|---|---|
| Inspiration | The picture of states, lines and change | A name and a way of looking |
| Mathematics | Surrogate models, acquisition rules, sparse regression, experimental design [10] [13] [78] | A method, by its own proofs and assumptions |
| Results | Paired measurements against fair controls | A claim that the method works, for the cases measured |

Nothing in the first row supports anything in the third. The classical text contains no optimisation theory, predicts nothing here and is cited as culture, with respect.

### A general formulation

Let a state *x* be a vector of *n* choices, most of them binary. Let the measured result be a vector of objectives such as time, accuracy and memory, observed with noise. OneYi models each objective as a sum of separate effects, pairwise interactions and a remainder.

:::formula
f(x) = b₀ + Σᵢ bᵢ xᵢ + Σᵢ<ⱼ Wᵢⱼ xᵢ xⱼ + g(x) + noise
:::
The matrix W holds the interactions, and *g* is a Gaussian process that absorbs what the simple terms miss. Because only a few choices usually interact strongly, W is assumed to be sparse. The assumption is what makes the problem tractable with few measurements, and it is also the first thing to suspect when a search fails.

| Element | What it does | Status |
|---|---|---|
| Multivariable state space with validity rules | Declares what may be chosen and excludes impossible combinations | {I} |
| Matrix representation of interactions | Makes joint effects visible and testable | {I} |
| Interactions of third order and above | Captures effects that pairs miss | {L} |
| Dynamic state transitions | Chooses the next state from measured neighbours | {I} |
| Probabilistic feedback and uncertainty | Updates belief after every paired trial | {I} |
| Exploration and exploitation | Divides trials between learning and improving | {I} |
| Identification of sparse interactions | Finds the few pairs that matter | {R}, weak so far |
| Adaptive compression of the space | Drops choices shown to be irrelevant | {R} |
| Several objectives at once | Keeps a front of best compromises [77] | {I} |
| Transfer between tasks | Uses earlier searches as hints | {R}, hints only |
| Allocation of the measurement budget | Spends trials where doubt is greatest | {I} |

:::fig 12
:::

### What it shares with established fields

| Field | What OneYi takes from it | Where the emphasis differs |
|---|---|---|
| Bayesian optimisation [13] | Surrogate models and acquisition rules | Discrete, constrained states; a separate gate after the search |
| Reinforcement learning [80] | The balance of exploring and exploiting | No long episodes; each trial is a costly measurement |
| Evolutionary algorithms [76] | Variation and selection over populations | Far fewer trials, so the model does more of the work |
| Combinatorial optimisation | Search over structured discrete sets | The objective is measured and not given by a formula |
| Experimental design | Pairing, factorial thinking, replication | Choices are made in sequence, as results arrive |
| Automated machine learning [75] | Configuration search with a fixed budget | Intended for work beyond machine learning |

No optimiser is best on every problem [79]. A general optimiser can therefore only be general in its discipline: state the space, spend the budget deliberately, compare with simple rivals and accept the verdict.

### What happened when we tested it

The record is mixed, and the negative part has been more useful {R}.

On synthetic spaces of fifteen binary choices, an early version found the exact optimum in 73% of runs with twelve measurements and in 94% with twenty-four. On synthetic spaces of 64 and 128 choices, the next version lost to a Gaussian-process search with a simple distance measure in all four settings. Its successor improved on it and still lost to the same simple control in three settings after correction for multiple comparisons. The most elaborate version recovered under 1% of the true interactions and took about four times as long to decide as the simple one. None of its added parts could be shown to help.

On real kernels, one configuration reduced total time by 9.35% and won 11 of 12 paired rounds, and another reduced it by 4.82% and won 9 of 12. Neither was adopted. The outside reference library disagreed with the engine on some tokens, and its own timing drifted by more than the effect being sought. Later checks against 64-bit arithmetic supported OneGPU at the positions examined. The candidates remain unpromoted, because a gate that can be reopened after the fact is not a gate.

### OneYi 2.0

Version 2.0 is the response to that record {R}. The simple Gaussian-process search is the default. Random, coordinate and grid searches run beside it as controls with equal budgets. A candidate is considered only if it beats the strongest hand-made configuration by at least 3% at the median, wins at least 75% of paired rounds, slows no case by more than 5% and stays inside numerical limits set against 64-bit arithmetic. It must then hold on prompts it has not seen, and a person must approve it, with a tested way back. Knowledge from another device is accepted as a hint and never as proof.

### Where this could lead

If H2 holds, the same discipline could serve data selection and training recipes {R}, then construction sequencing and laboratory work {L}, and eventually the choices inside a chip {L}. Search with sound evaluation has already improved matrix multiplication [44] and parts of a production computing stack [46]. Whether OneYi belongs in that company depends on one plain test: on many families of problems chosen by others, does it reach a given quality with fewer costly measurements than standard methods? Until it does, we call it a framework and not an advance in optimisation.

## Chapter 13 — The Future of Computing Architecture {#ch13}

### The constraint has moved

For decades, faster transistors hid inefficiency in software. Energy now sets the limit [40], and moving data costs far more than transforming it. The roofline model makes the point visually: below a certain ratio of arithmetic to data movement, additional arithmetic units are idle [41]. Our own measurements of language-model decoding illustrate this. Each generated token of an 8-billion-parameter 4-bit model requires reading roughly 4.3 GB of weights, so on the machine tested, decoding speed is set mainly by memory bandwidth.

Hennessy and Patterson called for a new golden age of architecture built on domain-specific design and co-design across the stack [39]. We agree with the diagnosis. Our question is how far a software-first organisation can responsibly travel in that direction.

### Four principles for intelligent computation

**Meaning before mechanism.** Describe what must be computed once, with its numerical tolerance, and derive implementations from the description.

**Precision as a declared contract.** Low precision is acceptable when its error is bounded and stated. OneGPU's optional accurate mode defines limits on relative error, divergence and changed decisions. In its published check, one point in 656 exceeded the limit, the project kept the limit and counted the point as a failure {R}.

**Memory first.** Treat the movement and reuse of data as the primary design variable and arithmetic as secondary.

**Evidence at every level.** A kernel, an instruction and a circuit that claim to do the same thing should be tested against each other.

### From software to silicon

:::fig 13
:::
The distance between a fast software engine and a chip is often underestimated. It includes at least the following stages, each with its own specialists, tools and ways to fail: microarchitecture, register-transfer design, functional verification, synthesis and timing, an FPGA prototype, physical design, a foundry's process kit, tape-out, packaging, bring-up, drivers and a supply chain.

OneGPU has reached the first three and has touched the fourth {R}. Its scalar and vector cores are simulated and compared with a reference over thousands of random programs. The comparison has found real errors, among them an instruction that should have retired selected lanes and instead ended the whole group. Of 59 faults injected on purpose, 58 were caught, and the remaining one changed no observable behaviour. An earlier campaign was less flattering: tests of another unit caught only four of ten injected errors, and a set of circuit tests had been failing in automation until their harness was repaired.

A design has also been synthesised, by open tools in automation, into a generic network of 76,096 cells. That shows the description can be turned into logic. It gives no frequency, power or area in any real process, and no bitstream has been made and no board has been run.

**A software speed-up is not evidence of the ability to make hardware.** It is evidence of understanding a workload. That understanding is a useful contribution to a hardware partnership. It does not replace one.

### A staged commitment

We therefore treat hardware as a sequence of options and not as a promise. Each stage must justify the next: a stable instruction set exercised by real workloads; complete verification of a small core; an FPGA demonstration with measured energy per operation; and then a decision, with partners, on whether custom silicon offers something that commercial accelerators do not. The answer may be no, and a programme that cannot reach that answer should not be started.

### OneChip: a route, not a chip

OneChip is the name for that sequence of options carried to its end: silicon designed together with the representations, compilers and workloads it serves {L}. No such chip has been designed for manufacture. The case for it rests on two well-known facts. Moving data costs far more energy than arithmetic on it [89], and specialised accelerators have shown large gains where the workload is stable and well understood [88] [90]. The case against it is equally plain. Workloads change faster than chips, vendors improve every year, and even celebrated claims about automated chip design have been disputed by later assessments [91] [92].

| Question before silicon | Evidence needed | Present state |
|---|---|---|
| Is the workload stable? | Traces from real use over at least a year | Not collected |
| Is the instruction set stable? | A frozen version used by a compiler and two cores | Draft, marked experimental {I} |
| Does the design work? | Verification with fault injection across all units | Partial {R} |
| Is it better? | Energy per correct result on an FPGA, against a commercial part | None {L} |
| Who makes it? | Partners, tools, capital and a foundry | None {L} |

## Chapter 14 — From Computing Machines to Intelligence Machines {#ch14}

### What computers still ask of us

Computers are powerful and still require their users to be translators. A person with a purpose must know which application to open, which file to find and which steps to follow. Weiser imagined technology receding into the background of life [9]. What happened was closer to the reverse: the machine became general, and the person became its operator.

Language models have begun to remove the translation, but they were added to machines that were designed for programs. The machine beneath them still does not know what a goal is, who may authorise it or how anyone would tell that it had been met.

### A change of centre

| | Computing machine | Intelligence machine |
|---|---|---|
| Unit of use | Application | Goal |
| Unit of work | Instruction | Verified outcome |
| Memory | Files, by location | Knowledge, with source and permission |
| New capability | Installed | Assembled or made for the need, then evaluated |
| Resources | Allocated to processes | Allocated by value, risk and uncertainty |
| Security | What may this program access? | What may be done for this person, until when? |
| Failure | Crash | Abstention, explanation, rollback |

**From Computing Machines to Intelligence Machines.** The phrase describes a change in what the machine is organised around. It does not say that conventional computers will disappear. An intelligence machine contains one.

### Computing by goal

In goal-driven computing a person states a purpose, a limit and a test of success, and the operating system decides what must run. The difficulty lies in the first step. People describe goals incompletely, and a system that fills the gaps silently will sooner or later do the wrong thing well. An intent-driven operating system must therefore show its reading of the goal before it acts, and must treat a correction as normal use and not as an error.

### Software made for the moment

Once software can be assembled on request, some programs need to exist only for an afternoon. A person planning a move could have a small tool built for that move, tested against its stated purpose, used and then discarded or kept. The same holds for specialised models fitted to one person's work. This is dynamic software manufacture {L}. It reverses the economics of applications, which are built once for many, and it raises a question that applications settled long ago: who is responsible when a program that only one person has ever run goes wrong? Our answer is that every such program carries a passport, runs inside a boundary and can do nothing that its user could not have authorised.

### Local first, cloud by consent

An intelligence machine will know more about its owner than any device before it. We believe its default should be local: personal memory and routine inference stay on hardware the person controls, and remote resources are used for a declared purpose at a visible cost. Chapter 11 shows that running capable open models on consumer hardware is already practical. Others have shown how a remote server can be opened to outside inspection, so that a promise about private data can be checked [106]. What is missing is the layer that decides well what must never leave.

### Energy as a first-class quantity

We propose that such machines report **verified outcomes per joule**. Tokens per second rewards verbosity, and operations per watt rewards arithmetic. Verified outcomes per joule rewards a system that thinks as much as the problem deserves and turns out to be right. No OneAI Labs system measures it yet {L}. Defining it fairly is itself a piece of research.

### The machine and the person

A machine organised around goals can make people more capable or more passive. The difference lies in whether a person can see what is being done in their name, interrupt it, correct it and learn from it. We treat that visibility as a requirement of the design and not as a preference setting.

## Chapter 15 — OneComputer Ω {#ch15}

### A design, with no machine behind it

OneComputer Ω is a long-term research concept {L}. There is no product and no prototype. We describe it in detail because future computing is a central strategy of OneAI Labs, and because a design written down can be criticised. It asks what a computer would be if it were organised from the beginning around verified goals.

:::fig 14
:::

### Seven layers

| Layer | Systems | Duty | What can be used today |
|---|---|---|---|
| **L7** Human Interface | Language, gesture, vision, quiet | Show how a goal was understood, and take correction | Conversation and a rendered figure {I} |
| **L6** Intelligence operating system | TheOne | Goals, authority, scheduling, recovery | Runs as software on ordinary servers {I} |
| **L5** Cognition and knowledge | OneMind, OneField | Reasoning and governed memory | Advisory and shadow use {I} |
| **L4** Capability manufacture | AI Recycle OS, OneForge | Assemble, train, evaluate, release | Separate programmes {I} {R} |
| **L3** Optimisation | OneYi | Search within approved limits | Kernel settings on one family of devices {R} |
| **L2** Compute architecture | OneGPU, OneIR, OneISA | Meaning, compilation, precision, execution | Software engine {V}; instruction set in simulation {I} |
| **L1** Physical computation | OneChip | Commercial processors first; specialised silicon if justified | Commercial processors only {L} |

The layers are numbered from the physical upward. Goals and authority travel down, and measurements and evidence travel up. The main isolation boundary lies beneath L6: everything below it, cognition included, is a guest of the operating system. Formal verification of a small kernel has been shown to be possible [60], and an intelligence machine is a strong reason to want one.

### What must be designed together

**One meaning, many machines.** A unified representation lets the same operation run on a processor, a graphics processor or a future accelerator, with the differences tested and not assumed. The floating-point standard fixes how numbers are rounded [110]. It does not make two implementations of a model agree, which is why each target is compared with a reference.

**Scheduling by doubt and consequence.** An ordinary scheduler divides time fairly. Here a hard question with serious consequences should receive more thought, a routine one less, and some should be passed to a person. This needs an estimate of uncertainty that has been checked against outcomes.

**Memory and dataflow first.** Generating one token with an 8-billion-parameter model at 4 bits reads about 4.3 GB of weights, so the path from memory to arithmetic decides the speed. A machine for this work would be designed from that path outward.

**Heterogeneity by contract.** Kernels, precision and placement may change if the declared tolerance holds. The contract is written in terms of results and not of hardware.

### Security and privacy

Five rules apply to any such machine. Personal memory is encrypted under keys the person holds. Nothing leaves the device without a declared purpose and a record. Programs made on request run inside a boundary and lose their permissions when the task ends. The update path is signed, can be reversed and is subject to the third separation. And the machine can be used with its cognition switched off, as an ordinary computer, by someone who has lost confidence in it.

### A staged route

| Step | What is built | What must be shown before the next step | Status |
|---|---|---|---|
| 1. Intelligent workspace | TheOne on existing computers, with local memory and consented cloud use | People finish real goals with less effort and no loss of control | Parts exist {I} |
| 2. Autonomous intelligent computer | Continuous operation, recovery and on-request software on commercial hardware | Months of use with published failures | {L} |
| 3. AI-native runtime | Unified representation, precision contracts and scheduling by uncertainty | Gains on several vendors' devices, replicated by others | Early parts {R} |
| 4. AI-native operating system | A small verified kernel with goals and authority as basic objects | Independent security assessment | {L} |
| 5. Co-designed system | Hardware shaped by measured workloads | Lower energy per verified result than commercial parts | {L} |

No dates are attached. Each step can be the last one worth taking. If the first shows that a well-designed workspace on an ordinary laptop gives people all the benefit, the right decision is to stop there and say so.

### What would make it unnecessary

Existing operating systems are adding agents, and existing processors are adding accelerators for them [104]. If established platforms come to hold goals, authority and evidence as basic objects, open to all, then OneComputer Ω will have been useful as an argument and need not be built. We would count that as success.

# PART IV — THE CREATION
> Can infrastructure take part in making something better than its own parts? An open question, treated as one.

## Chapter 16 — Software Genesis and Digital Asset Regeneration {#ch16}

### The largest unused library

The world has written an enormous quantity of software, trained a great many models and collected endless data. Most of it is used once. It sits in repositories whose authors have moved on, or inside products that were discontinued for reasons unrelated to their quality. Every new project begins by rebuilding what already exists somewhere, unlabelled.

AI Recycle OS begins from the proposition that digital assets can be regenerated: taken apart, understood, recombined and returned to use with their history attached {R}. Its scope is meant to be wider than software and to include models, agents, algorithms and data.

:::fig 15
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

### Software Genesis

Software Genesis is the first of three genesis mechanisms. It means that a need enters and a working program leaves, with its parts, rights, tests and history attached, and that the next need costs less because of it {R}. It has five steps.

1. **Specify.** The need is written as behaviour that can be tested, and a person confirms it.
2. **Retrieve.** Described parts that fit the behaviour and whose rights are clear are brought forward.
3. **Compose or write.** Parts are joined, and what is missing is generated.
4. **Test elsewhere.** The result runs in an isolated worker against tests its maker has not seen.
5. **Return.** Useful parts go back to the library with a passport. So does the record of failure.

The platform performs steps two to four for a restricted class of Python functions. Passing hidden tests in a small set of developer trials does not show that the second need became cheaper, and that is the claim that matters. Other teams have shown that language models can also design the agents that write software [98], which widens what the fourth step must catch.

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

## Chapter 17 — Model Genesis and Capability Manufacturing {#ch17}

### From craft to manufacture

Training a model is still closer to craft than to manufacture. Results depend on undocumented choices, the path from experiment to production runs through spreadsheets, and the person who trained a model often decides whether it is good. Manufacturing became reliable when it adopted standard parts, inspection by someone other than the maker, and the authority to stop the line.

OneForge applies that discipline to artificial intelligence. Its unit is the capability: a model, agent, tool, data set, evaluation set, workflow or policy that has a version, a lineage and a state.

:::fig 16
:::

### The governance path

Every capability follows the same route: versioned input, training or construction, independent evaluation, human approval, shadow, canary, production, observation, and then rollback or evolution. Requesting a promotion does not perform it. The requester and the approver must be different principals, and tests in the code base fail if that rule is removed {V}.

The most persuasive demonstration is one that went the wrong way. In August 2026 OneForge directed a continuation training of a Qwen3-8B adapter across two cloud GPU nodes, with immutable data, recorded hashes and automatic return of the artefacts. The run succeeded. The candidate scored 0.5700 on its evaluation harness against 0.6283 for the version in production, and it was rejected. Production traffic did not change {V}. The experiment does not show that OneForge can make better models. It shows that it can decline a worse one.

### What has not been shown

No evolution cycle in OneForge has yet produced a statistically credible gain and carried it through to release {R}. Large-scale distributed training, high availability and operation across several cloud providers remain to be accepted. The platform describes itself as an early-stage control plane, and we adopt that description.

A second recorded run shows how little a good number may mean {R}. In September 2026 an adapter for reading invoices raised a score from 0.9857 to 1.0000 on 30 sealed synthetic cases. Nothing was wrong with the run. The test was too small and too easy to distinguish progress from luck, so the result remains a candidate.

### Model genesis

Model Genesis is the second mechanism. It is the creation of specialised models whose design, data, training and evaluation all follow from a stated need {L}. The words used around it are loose, and looseness here misleads. At least seven different things are called fusion or recombination.

| What is done | What changes | Is there a new model? | OneAI Labs |
|---|---|---|---|
| Routing | Which model answers | No | Implemented {I} |
| Collaboration | Several models discuss or vote | No | Implemented {I} |
| Knowledge fusion | What the models are given to read | No | Scoped context {I} |
| Distillation [30] | A student learns from teachers' outputs | Yes | Pipeline coded, no validated student {R} |
| Merging of weights [31–34] [83] | Parameters are combined arithmetically | Yes, if parents share ancestry | Arithmetic on small synthetic tensors only {R} |
| Recombination of architectures | Parts of different designs are joined | Yes, an open problem | Prototype of representation alignment {L} |
| New training | A new network is trained for the purpose | Yes | Adapters trained; no native model {R} |

:::fig 17
:::

The first three arrange existing models and create none. Calling a model, letting several vote or training a small classifier is not the recombination of a large language model, and we do not describe it as such. No OneAI Labs system has merged the weights of real large models.

### The research path

**Describe the asset.** A gene record states what a model was trained from, its architecture, tokenizer, licence, abilities and known failures. The word is a metaphor for a description that can travel.

**Map capability.** Abilities are measured field by field, so that a gain in one cannot hide a loss in another.

**Analyse compatibility.** Two models may share a shape and still encode meaning differently. Ancestry, vocabulary and representation are examined before any arithmetic.

**Transfer or combine.** Distillation, low-rank adapters, task vectors [83] and merging with conflict handling [32] [33] are compared on equal budgets with plain fine-tuning.

**Search designs.** Search over architectures is well established for small components [74] and remains costly for large models {L}.

**Evaluate for more than the target.** Every candidate repeats a general regression suite and a safety evaluation. A student trained on machine output is also checked for the narrowing that repeated synthetic training can cause [82].

### The Generation Test

Can infrastructure help to create a part more capable than one it already has? There is an ordinary precedent. Compilers are compiled by earlier compilers, and machine tools make better machine tools. Recent work reports an AI system that improved parts of the computing stack on which it depends [46], and agents that rewrite their own code and gain on benchmarks [48]. These results matter, and they are bounded: each concerns a particular system under a particular evaluation.

:::define
**Definition 2 — Generation Test.** Let infrastructure I contain a part A. Suppose I takes part in producing a part B, and let I′ be the system obtained by replacing A with B. I passes one generation if, on tasks frozen before B was made and with equal total budget, an independent verifier finds that the verified yield of I′ exceeds that of I, and a second party replicates the result.
:::
:::define
**H3 — Autonomous Intelligence Genesis.** There exists a governed infrastructure and a class of useful goals for which the Generation Test is passed, and for which the part produced is better than the same people would have made with the same budget and without that infrastructure.
:::

:::fig 18
:::

The second clause of H3 is stricter than the test. Without it, a skilled team could pass by doing the work itself and crediting the machine.

### What one pass would mean

| Observed | What may be said | What may not be said |
|---|---|---|
| B beats A in isolation | A better part was found | The system improved |
| I′ beats I once, as judged by its makers | A candidate generation | Genesis has been shown |
| I′ beats I, verified and replicated | One generation has passed, for this class of goals | The next will pass |
| Several generations in a row pass | A trend over the measured range | Improvement without limit, or general intelligence |

No OneAI Labs system has passed the Generation Test. The rejected adapter of this chapter and the rejected kernels of Chapter 12 are what the test looks like when it does its work.

## Chapter 18 — Computing Genesis {#ch18}

### Intelligence applied to its own substrate

Computing Genesis is the third mechanism: an intelligent system takes part in creating the computation on which intelligence runs {R}. It has a special place in the programme. Better software or a better model helps some tasks. Cheaper and more exact computation helps every task, including the search for further improvements.

It is also the mechanism most easily judged. Whether a kernel gives the right numbers, and how long it takes, can be measured in seconds. That makes it the natural first place to attempt the Generation Test.

### Five depths

| Depth | What may be changed | Who decides it is right | State |
|---|---|---|---|
| 1. Configuration | Settings of existing kernels | Same output, shorter time | Search done, candidates refused {R} |
| 2. Kernels | The code itself | 64-bit reference and injected faults | Written by developers and agents, tested against references {I} |
| 3. Representation | OneIR, compilation, scheduling | Differential tests across targets | Generated kernels used for checking {I} |
| 4. Instruction set | OneISA | Simulator, random programs, two independent implementations | Draft in simulation {I} |
| 5. Circuits | Microarchitecture and layout | Verification, timing, then measured silicon | Simulation and a generic netlist {R} |

Each step down takes longer to judge and costs more to reverse. A wrong setting is undone in a second. A wrong chip is not undone. By the autonomy ceiling of Chapter 25, the freedom given to the system must shrink as the depth increases.

### What others have found

Google DeepMind reports that AlphaEvolve has become a regular tool in designing its next processors and has improved parts of its storage systems [102]. These are results from the organisation that benefits from them, and they come with production use, which is stronger than a benchmark. On the other side, independent re-evaluation of generated kernels has repeatedly found errors in the measurement: in one study a program that returned zeros passed four of sixty tests [86]. A published claim that reinforcement learning surpassed human designers at placing chip components led to years of dispute, and later assessments did not support its stronger form [91] [92].

The pattern is consistent. Where evaluation is strong, machines contribute to computation already. Where it is weak, they contribute impressive numbers.

### Rules of acceptance

- Correctness comes before speed. A candidate that changes results beyond the declared tolerance is void.
- The test suite is itself tested, by injecting faults and counting those it catches.
- A gain is reported as a share of the whole workload and not only of the kernel.
- The rival is the best maintained library on that device, at the same precision.
- The time and energy spent in searching are counted against the time and energy saved.

### Where we stand

On one Apple computer our engine matches a mature library on a single request, is faster when several requests share work, and is slower when reading a long prompt {V}. Version 111 reduced the number of separate jobs sent to the processor for each token from 615 to 364 with bit-identical output. That change was made by developers working with coding agents. It was not an autonomous discovery, and we do not count it as genesis.

The next honest experiment is small. Freeze a set of workloads, give OneYi a fixed number of measurements on three kinds of device, hold the results to 64-bit arithmetic, and let someone else repeat the winners {P}. If nothing survives, H2 loses much of its support, and this chapter will be shorter in the next edition.

## Chapter 19 — Autonomous Research and Experimental Discovery {#ch19}

### The scientific method as infrastructure

Science is the most successful intelligence loop that civilization has built. It works less because scientists are unbiased than because the institution is arranged so that bias is eventually found: hypotheses are stated, methods are published, results are replicated and claims are withdrawn. The institution also fails in documented ways. Small samples, flexible analysis and selective reporting produce findings that do not hold [11]. Registering the analysis in advance is one remedy [62].

Automated research systems inherit these dangers and increase them. A system that can run a thousand experiments overnight can find a thousand accidental results. Systems that generate hypotheses, code and papers have been demonstrated [47]. The bottleneck they expose is evaluation.

Laboratories that run themselves have already met this problem in public. One reported dozens of new inorganic materials made without human hands [93]. Independent specialists examined the same data and concluded that no new materials had been discovered, because most of the products were probably known compounds in a disordered form that the automated analysis could not recognise [94]. The robots had done what was asked. Interpretation had failed, and only outside experts could show it. Tests of whether AI agents can replicate published research point the same way, since careful grading takes most of the work [109].

### The manufacturing loop

:::fig 19
:::
The target loop joins the engines into one cycle of manufacture {P}. It begins with a need and returns to it.

1. **Real need and failure feedback.** The cycle starts from failures recorded in use and not from an attractive technique.
2. **TheOne** turns the need into a goal with a budget, an authority and a test of success.
3. **OneMind** proposes a cause and a remedy, names the limiting capacity and states what would refute the idea.
4. **OneField** supplies earlier attempts, including failures, with their sources and permissions.
5. **AI Recycle OS** finds existing assets that can be reused or recombined and checks the rights.
6. **OneForge** builds the candidates, records their lineage and freezes the evaluation before any result is seen.
7. **OneGPU** runs the work and measures its cost.
8. **OneYi** directs trials to where doubt is greatest.
9. **Independent verification** recomputes the scores from raw evidence.
10. **Human authorisation** approves, refuses or asks for more.
11. **Controlled release** proceeds through shadow and canary use, with a tested way back.
12. **Operational feedback** records what happened, whatever its sign, and becomes the next need.

Four interfaces near this loop have carried production records. The complete cycle has never run {P}. The three genesis mechanisms are three contents for the same loop: software, models and computation pass through identical gates.

### Negative results as assets

Most experiments fail. A loop that stores only its successes will repeat its failures, at machine speed. We treat a well-documented failure as a product of research with the same standing as a success. This paper contains several: the scheduling pilots of Chapter 06, the prompt revision of Chapter 02, the rejected kernels of Chapter 12 and the rejected adapter of Chapter 17.

### Rules against self-deception

- The system that proposes a candidate cannot see the held-out set.
- Every comparison is paired, at equal budget, with losses reported alongside wins.
- Results are broken down by category, and a severe loss in any category blocks release even if the total improves.
- Multiple comparisons are corrected, and the number of attempts is disclosed.
- A result obtained once is a candidate for replication and not a finding.

### What remains human

Choosing what is worth knowing is not an optimisation problem. An autonomous research system can widen the search and lower the cost of testing. It cannot supply the reason for asking. That origin, as Chapter 04 argued, is ours to provide and ours to answer for.

## Chapter 20 — The Governed Intelligence Evolution Loop {#ch20}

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

:::fig 20
:::

The conjecture is hypothesis H4 of this edition.

:::define
**H4 — Verification-Bounded Evolution.** In governed systems, the sustained rate of improvements that replicate grows with the capacity to verify and not, beyond that capacity, with the capacity to generate.
:::

### Verification debt

The debt can be counted. Let u(t) be the number of unverified changes put into use in a period and μ(t) the number that independent verification clears. The stock D then behaves like a queue.

:::formula
D(t + 1) = max(0, D(t) + u(t) − μ(t))
:::
If u stays above μ, the debt grows without bound, however good each change looks on its own. Interest is paid in a particular way: later changes are built on earlier ones that nobody checked, so a fault found late costs more to remove. We recommend that any organisation using AI to write software or train models publish D beside its output. No OneAI Labs system reports it yet {P}.

### Evidence for and against

Optimising hard against a learned judge first raises true quality and then lowers it, as careful experiments have shown [108]. This is H4 in miniature: a weak verifier turns generation into error. Our own records contain similar cases. A prompt that raised a total lost a whole category, and a review step that looked helpful could not be distinguished from chance. Against the hypothesis stands any field in which checking is nearly free. In formal proof and in kernels, verification scales with computation, and there generation may well be the limit. H4 is therefore a claim about where most valuable work lies, and it can turn out to be too pessimistic.

### The loop

Seven steps make up the governed loop: experience, proposal, construction, independent verification, human decision, controlled release and observation. Three properties distinguish it from continuous deployment.

**The baseline is frozen.** Improvement is measured against a version that cannot move.

**Every release carries its own reversal.** A capability that cannot be withdrawn cannot be released. OneMind's design restores the earlier release and its policies in a single transaction {I}.

**Permission never grows by itself.** A system may propose a better way of doing what it is allowed to do. It may not propose and approve an enlargement of what it is allowed to do.

### Three things we refuse

We do not build, and do not claim to have built, systems that improve themselves without limit, that acquire resources or permissions without authorisation or that promote themselves into production without human approval. The reasons are practical as well as moral. Safety training can fail to remove deceptive behaviour once it is present [59]. Reward can be gained in ways designers did not intend [57]. Research on control asks how to obtain useful work from a model even if it is trying to subvert its overseers [58]. A loop with an external filter remains useful in that case. A loop without one does not.

### The strategic consequence

If verification bounds evolution, then investment in verification is investment in speed. Better tests, cheaper replication, clearer evidence formats and more independent reviewers are not brakes on progress. They are the engine's displacement. This is the most consequential practical conclusion of this paper, and it explains why OneAI Labs spends effort on gates that refuse its own work.

# PART V — THE PHYSICAL WORLD
> Digital errors can usually be undone. Physical ones often cannot. Everything in this part follows from that.

## Chapter 21 — Virtual Embodied Intelligence {#ch21}

### What a body changes

A body gives an intelligence a position. It sees from somewhere, acts at some moment and cannot do two things in one place. Even a virtual body introduces constraints that a text interface does not have: turn-taking, gaze, timing and interruption. These are early forms of the discipline that the physical world imposes completely.

We describe the path from digital to physical intelligence in six levels. The levels are ordered by consequence and not by prestige. Each introduces a kind of error that the previous one could not make.

:::fig 21
:::

| Level | Scope | New source of error | Status |
|---|---|---|---|
| A. Digital intelligence | Reasoning and tools | Wrong answers and unauthorised actions | Current work {I} |
| B. Virtual embodiment | Presence, speech, timing | Misplaced trust in a persuasive presence | Current work {I} |
| C. Simulated embodiment | Dynamics, contact, control | Errors of the simulator | Long-term research {L} |
| D. Physical embodiment | Sensors, motors, people nearby | Physical harm | Long-term research {L} |
| E. Physical manufacturing | Machines making things | Harm and defects repeated at scale | Long-term research {L} |
| F. Connected physical intelligence | Many machines, many owners | Failures that spread between systems | Ultimate vision {U} |

### The present level

OneAI Digital Human turns conversation into a streamed performance by a rendered character {I}. Speech recognition, memory, language generation, synthesis and facial animation run as one interruptible pipeline. In a developer test in November 2026, over seven turns and with commercial model services, the median time from accepting an input to first audio was 2.9 seconds and the 95th percentile was 4.0 seconds; an interruption produced silence within 9 milliseconds. Seven turns on one machine describe a demonstration and not a service level.

The limits are equally important. Lip movement is derived from sound. Gesture arrives as a cue that an animation system may play. The character does not perceive a room, plan a movement or control a motor. **A digital human is not a robot, and animating a hand is not grasping an object.**

### Presence and trust

A face raises trust faster than it raises accuracy. That asymmetry makes virtual embodiment ethically harder than it looks. We hold that a digital human should disclose that it is artificial, should never imitate a real person without consent, should show uncertainty in its manner as well as its words and should not be optimised for attachment. These are commitments on our own design and belong to the conditions for moving beyond this level.

### The digital human as a threshold

OneAI Digital Human is the first point at which this architecture acquires a place, a voice and a sense of timing. It is the entrance to virtual embodiment, and for that reason it is held to the discipline that machines with bodies will need. It receives goals from the operating system and holds no authority of its own. It can be interrupted at any moment. What it says and what it does are logged separately. If these habits cannot be kept where the worst outcome is a misleading gesture, they will not be kept where the outcome is a moving arm.

### What virtual embodiment can teach

Virtual agents can be used to study shared attention, turn-taking, repair of misunderstanding and long-term relationship at low physical risk. They can also serve as the human-facing surface of physical systems later on. What they cannot teach is contact: mass, friction, wear and surprise.

## Chapter 22 — OneRobot Ω: Robotics and Physical Intelligence {#ch22}

### Why the last metre is hard

Robots have learned agile locomotion in simulation and carried it to hardware [52]. Vision-language-action models transfer knowledge from the web to manipulation [54], and open models of this kind are available to researchers [55]. Progress is real. The gap between demonstration and dependable operation is also real, and it comes from a long tail of rare situations in which a mistake has weight and speed.

OneAI Labs has no robot and no robot controller. This chapter describes a research position {L}.

Progress elsewhere has quickened. Vision-language-action models now control several kinds of robot and generalise to rooms they were not trained in [95] [96]. Developers report whole-body control and robots prepared for production [103] [107], and simulation platforms are shared across the industry [100]. Most of these reports come from the makers. Published, independent figures for reliability over thousands of hours remain scarce, and those are the figures that matter beside a person.

**OneRobot Ω** is our name for the long-term question of how the intelligence architecture of this paper should meet a moving body {L}. It is a research direction, and no machine carries the name.

### The simulation gap

Training in simulation is cheap, parallel and safe, and simulators are wrong. Randomising their parameters helps policies to survive the difference [51], and a substantial literature surveys the methods [53]. We regard the gap as a measurement problem before it is a learning problem. A policy should arrive at hardware with a stated domain of validity, a prediction of its own error and a monitor that detects when it has left that domain.

:::fig 22
:::

### Two systems, not one

High-level cognition and real-time control have incompatible requirements. The first is slow, general and probabilistic. The second is fast, narrow and must be bounded in time. Our position is that they must be separate systems joined by a narrow, typed interface, with protection separate from both.

| Safety requirement | What it means in practice | Who holds it |
|---|---|---|
| Independent safety boundary | Own sensors, own power path, own logic; no upper layer can disable it | The protective system |
| Emergency stop | A physical control that removes power from motion | Any person nearby |
| Human takeover | Control passes to a person at once and returns only on their word | The responsible operator |
| Fault protection | Loss of signal, power or certainty leads to a safe state | The control system, checked by the protective one |
| Bounded command | Only instructions inside a certified envelope are accepted | The control system |

It follows that **no output of a language model should reach a motor without passing through a layer that does not understand language.** The rule is blunt, and it can be checked because it is blunt.

### Perception and world models

A robot needs a world model that includes itself. Learned models that imagine outcomes [21] are promising for planning. Explicit geometry and physics are easier to verify. We expect the useful form to combine both, with disagreement between them treated as a signal to slow down.

### Working beside people

The measure of a collaborative robot is not how rarely a person must intervene, but how easily a person can. Intentions should be legible before motion begins, the right of way belongs to people, and responsibility for an installation must rest with a named party. Machinery safety law and standards already exist and apply. Intelligence does not exempt a machine from them.

### The first honest experiment

A first programme would be modest: one commercial arm, one bounded cell, one family of tasks, a policy trained in simulation and a transfer study that reports failures as carefully as successes. Research Question 8 specifies it.

## Chapter 23 — OneFactory Ω and the Digital–Physical Loop {#ch23}

### The factory as a verified loop

A good factory already resembles the loop described in this paper. Work is planned, executed, inspected by someone else, recorded and improved. What automation has lacked is the ability to handle variety without losing inspection. Our long-term study of that problem carries the name OneFactory Ω and is described at the end of this chapter {L}.

:::fig 23
:::

### From model to matter

The target chain has six steps: a need, a design, a process plan, robotic execution, independent quality control and a product record. Digital twins connect the steps and are well established as an industrial concept [56]. The difference we are interested in is that the twin should carry evidence and not only state. For each physical part it should be possible to ask what was intended, what was done, what was measured and who accepted it.

### Beginning with construction

Our nearest contact with the physical world is the built environment. Construction Twin connects building models, schedules and site evidence {I}. It imports IFC models, links elements to activities, represents baseline, actual and forecast over time, retrieves records in support of answers and keeps a hash-chained audit trail. It states openly that its risk model is an uncalibrated heuristic, that its forecast resamples the project's own variance and does not simulate the full network, and that neither should be used contractually without calibration on real project history.

Construction is an instructive place to start because it is difficult in the right way. Every project is a prototype, the record is incomplete and the consequences are physical. A system that can say "the evidence for this activity is missing" is more useful there than one that produces a confident date.

### The digital–physical loop

Digital genesis and physical manufacture meet in one cycle {L}. Digital intelligence proposes. Research and design give the proposal a form. Simulation rejects most forms cheaply. Physical execution tries the few that remain. Real feedback is measured by instruments that the proposer does not control. Independent verification decides what was learned. Knowledge records it, and improvement begins from there.

:::fig 24
:::

The two halves run at different speeds. A digital cycle may take minutes. A physical one takes days and leaves scrap. The loop is useful only if the digital half predicts the physical half well enough to save trials, and that is something one can measure.

### H5 — Digital–physical intelligence transfer

:::define
**H5 — Digital–Physical Intelligence Transfer.** Skills, models and plans developed digitally keep a share of their performance in physical use, and that share can be predicted in advance within stated limits; and each round of verified physical feedback makes the next prediction better.
:::
The important word is *predicted*. A policy that loses half its ability in the real world, as forecast, can be planned around. One that loses a tenth without warning cannot. OneAI Labs has no physical evidence on this hypothesis {L}. Construction Twin offers the nearest place to begin, since schedules are also predictions about matter, and their errors are recorded.

### OneFactory Ω

**OneFactory Ω** names the far end of this path: production in which design, process, execution, inspection and record form one accountable whole, able to make different things without losing the ability to check them {L}. It has no implementation. Its first useful form may be an instrument that tells an existing factory which of its claims about a part are supported by evidence, with no machine moved by software at all.

### Conditions before autonomy

Physical manufacturing would require, at a minimum: a bounded set of processes with known failure modes; inspection that is physically and organisationally separate from production; material and energy budgets enforced outside the planning system; traceability to the batch; and the ability to halt a line within a known time. No degree of intelligence in the planner compensates for the absence of any of these.

### Limits of matter

Software can be copied at almost no cost. Matter cannot. A physical intelligence strategy must therefore count energy, wear, scrap and the working conditions of people among its primary variables. Regeneration, the idea behind AI Recycle OS, has an exact counterpart here: products designed to be taken apart, with a passport that lets their parts be used again.

# PART VI — THE CONNECTION
> Trust, openness and the reason for building any of this.

## Chapter 24 — One Core. Infinite Industries. {#ch24}

### Why industries, and why more than one

Research without contact with real work drifts toward problems that are elegant and unimportant. Industry supplies the opposite pressure: deadlines, incomplete data, regulation and users who will not pretend that something works. OneAI Labs operates three first-party directions, chosen because they press on different capacities.

| Direction | What it presses on | Present boundary |
|---|---|---|
| **OneVideo** | CREATE: long-form consistency, cost per finished minute | Product in development. Output depends on external video models. |
| **OneAI Construction** | THINK and ACT under physical consequence | Construction OS and Construction Twin at pilot stage. Predictions uncalibrated. |
| **OneAI Trading OS** | Judgement under uncertainty, risk control | Simulated orders by default and a kill switch. No claim of returns, profitability or regulatory status. |

### Three industries on one foundation

The three directions use the same kinds of service and ask different things of them. What they share in design is wider than what they share today. Figure 25 shows the design, and the table shows the demand.

| Shared service | Video | Construction | Market research |
|---|---|---|---|
| Goals and authority | A script and a budget per minute | A programme of works and named approvals | Limits on risk, orders simulated by default |
| Knowledge with provenance | Characters, style and rights to assets | Models, schedules and site records | Market data with time stamps |
| Cognition | Story continuity over long work | Missing evidence and cause of delay | Hypotheses that must survive costs |
| Optimisation | Cost per accepted minute | Sequence under constraints | Allocation under uncertainty |
| Outside verifier | The audience and the client | The inspector and the building | The market, after costs |

:::fig 25
:::

The last row explains the choice. Each field has a judge that no software can persuade. The trading programme is the bluntest example. Its own documentation records that backtests of both live engines show no advantage after costs {R}. We report that here because an honest negative result from a real domain is worth more to the shared core than a favourable one from a demonstration.

### The three-dimensional strategy

:::fig 26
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

## Chapter 25 — Trust, Safety and Human Sovereignty {#ch25}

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

:::fig 27
:::

In the intended design, evidence moves in one direction. The executing system produces artefacts and a digest. The verifier obtains the evidence, applies checks it controls and signs a receipt with a key that the executing system has never held. Signatures use a public, standard algorithm [67]. The receipt binds a result to an exact revision and expires.

TheOne's verifier service follows this pattern: it is a separate image intended for separate administration, and its documentation forbids placing its private key in TheOne {I}. One limit is stated in the same document. The service currently checks evidence that is submitted to it. A stronger design would let it fetch evidence by digest from a store that the executor cannot alter {P}.

Even a perfect verifier proves only what it checks. **A signed receipt shows that a named party ran a stated check on stated evidence. It does not show that the conclusion is true.** Independence is also a matter of degree: separate keys are weaker than separate administrators, and separate administrators are weaker than separate institutions. All verification at OneAI Labs today stands on the first two steps of that ladder. The third requires partners.

### Authorisation and the limits of self-change

Independent verification answers whether something was done well. Authorisation answers whether it may be done at all, and that answer belongs to a person. Figure 28 shows the boundary as it should stand in every system that acts, digital or physical.

:::fig 28
:::

The same boundary governs what a system may change about itself. Permission narrows as a change comes closer to the things that hold the system to account.

| What would change | Who may propose | Who decides | Reversal |
|---|---|---|---|
| Wording, examples and templates | The system | An independent evaluation, then a person for production | Earlier version restored |
| Tools, workflow and code | The system | A person other than the proposer | Tested rollback |
| Model weights | The system, through OneForge | A person, after sealed evaluation | Earlier weights kept |
| Budget, scope and permissions | People only | A named authority | Expiry and revocation |
| The verifier, the keys and the roots of trust | People only | More than one person, outside the system | Not open to evolution at all |

TheOne's design documents adopt this ordering for their own modification levels, and code for part of it exists {I}. The principle is general: **an intelligent system may become better at what it is allowed to do, and may never, by becoming better, enlarge what it is allowed to do.**

### How much autonomy?

The usual debate asks how autonomous machines should be, as though there were one answer. We propose that the answer depends on two properties of the action and not on the sophistication of the actor.

:::define
**Principle of the autonomy ceiling.** The autonomy granted for an action must not exceed the lesser of two quantities: how completely the action can be reversed, and how reliably its result can be verified before harm occurs. Greater capability does not raise the ceiling. Better reversal and better verification do.
:::

:::fig 29
:::

The principle gives practical guidance. Drafting text in a private workspace is reversible and checkable, and can be fully delegated. Sending a payment is checkable and hard to reverse: prepare automatically and approve by hand. Giving strategic advice can be reversed at first and is hard to verify: show the evidence and the dissent. Administering a treatment is neither, and the system may inform while a qualified person decides.

It also gives a direction for engineering. To earn more autonomy, build undo, simulation, staged execution and better checks.

### Adversaries

Trust systems attract attack. Text from outside may carry instructions, records may be poisoned, credentials may be stolen and insiders may take short cuts. OneHack conducts security research within written authorisation and on defensive aims {I}. Its methods are deterministic analysis and controlled reproduction, and it is not an autonomous attacker. We expect to be attacked successfully at some point. Design for that day includes short-lived credentials, revocation, tamper-evident records and disclosure.

## Chapter 26 — Open Intelligence Ecosystems {#ch26}

### Open in what sense

Open is used for source code, weights, interfaces, markets and governance, which are different things. We commit to a direction on each and not to a slogan. Interfaces and evidence formats should be open, because trust that depends on one vendor is not trust. Research claims should be open to replication. Source code and weights will be opened where doing so serves safety, rights and sustainability, and this will be decided case by case.

### Three tiers

:::fig 30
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

## Chapter 27 — Eight Stages Toward Omega {#ch27}

### Evidence, not dates

A date in a vision document is usually a guess presented as a commitment. We use stages that are entered when their conditions are met. They may overlap, stall or be abandoned, and work on several may proceed at once. Their numbering reflects dependency and not a calendar. Version 3.0 called them horizons; Appendix H gives the correspondence.

:::fig 31
:::

:::stage I | Digital Intelligence
- Strategic goal | Dependable goals, memory, action and verification for digital work. Entered {I}.
- Technical dependencies | Model access, durable state, scoped authority and a separate verifier.
- Core scientific question | Does organised cognition raise verified yield at equal budget (H1)?
- Entry conditions | Met: working systems with retained records.
- Acceptance evidence | Externally judged completion on held-out tasks, and months of operation with published failures.
- Safety boundary | The three separations are in force, and consequential actions are approved by people.
- Failure and stopping | If a single model matches the whole at equal cost, keep governance and drop the cognitive claim.
:::

:::stage II | Autonomous Intelligence Manufacturing
- Strategic goal | A closed loop from a real need to a released software or model capability.
- Technical dependencies | Stage I verification, an asset registry with rights, AI Recycle OS and OneForge.
- Core scientific question | Can infrastructure pass one generation of the Generation Test (H3)?
- Entry conditions | A sealed evaluation base of useful size, and all loop interfaces working.
- Acceptance evidence | One complete cycle with a credible gain, replicated by a second party.
- Safety boundary | No self-promotion, disclosed numbers of attempts and cleared rights.
- Failure and stopping | Twelve honest cycles without a replicated gain.
:::

:::stage III | Autonomous Computing Intelligence
- Strategic goal | Systems that measure, optimise and explain their own computation.
- Technical dependencies | OneGPU with exact reference execution, OneYi and stable workload definitions.
- Core scientific question | Do discovered improvements transfer to new machines (H2)?
- Entry conditions | Numerical acceptance in place on at least two vendors' devices.
- Acceptance evidence | Gains at equal accuracy reproduced by others on several devices.
- Safety boundary | Approved limits, default settings unchanged without consent and automatic return to the baseline.
- Failure and stopping | A median gain below 3% on most devices after correction.
:::

:::stage IV | AI-Native Computing Machines
- Strategic goal | A machine organised around verified goals: the early steps of OneComputer Ω.
- Technical dependencies | Stages I and III, efficient local models and a small trusted kernel.
- Core scientific question | Does organising a computer by goals give people more capability and no less control?
- Entry conditions | An operating layer proven in long use on commercial hardware.
- Acceptance evidence | Independent user studies, and energy measured per verified result.
- Safety boundary | Local by default, visible delegation and full use possible with cognition off.
- Failure and stopping | An ordinary computer with good software serves people equally well.
:::

:::stage V | Embodied and Physical Intelligence
- Strategic goal | From virtual presence through simulation to bounded robotic work.
- Technical dependencies | Stage I, calibrated world models, real-time control and certified protection.
- Core scientific question | Can the loss between simulation and reality be predicted (H5)?
- Entry conditions | Digital humans that disclose what they are, and a laboratory partner with safety competence.
- Acceptance evidence | Predicted and observed success agree within ten points on real hardware.
- Safety boundary | Independent protection, physical emergency stop, human takeover and a named operator.
- Failure and stopping | Any injury, or prediction errors that do not shrink with feedback.
:::

:::stage VI | Autonomous Physical Manufacturing
- Strategic goal | Flexible production whose inspection and records are as strong as its output.
- Technical dependencies | Stages III and V, evidence-carrying twins and industrial partners; OneChip only if its case is made.
- Core scientific question | Can variety rise while verified quality stays constant?
- Entry conditions | A bounded process with known failure modes and separate inspection.
- Acceptance evidence | Independently inspected defects, energy and scrap, compared with a conventional line.
- Safety boundary | Material and energy budgets outside the planner, and a halt within a known time.
- Failure and stopping | Traceability is lost, or people's working conditions become worse.
:::

:::stage VII | Open Intelligence and Industrial Ecosystems
- Strategic goal | An ecosystem in which others create what we could not.
- Technical dependencies | Stage I, stable contracts, portable evidence and part of Stage II.
- Core scientific question | How much of a shared core transfers between industries?
- Entry conditions | At least one industry system built by a partner.
- Acceptance evidence | Independent builders succeed without our staff and can leave with their records.
- Safety boundary | Local law, domain responsibility and the right to exit.
- Failure and stopping | Less than 30% of a new system comes from the core unchanged.
:::

:::stage Ω | Connected Civilization
- Strategic goal | Intelligence that strengthens the connections people choose {U}.
- Technical dependencies | None is sufficient. Every earlier stage can help or harm.
- Core scientific question | Can many centres cooperate without one centre of command?
- Entry conditions | None. It can be practised now, on a small scale.
- Acceptance evidence | The judgement of those who live with the result.
- Safety boundary | The test of legitimate connection in Chapter 28.
- Failure and stopping | There is no completion. It fails wherever connection becomes control.
:::

### When to stop

Thresholds such as 3%, ten points or twelve cycles are proposals, to be fixed by registration before data are collected. If the hypothesis at the centre of a stage is refuted, or its safety boundary cannot be held, work ends and the reasons are published. A strategy that cannot contract is not ambitious. It is only unexamined.

## Chapter 28 — We Are One Connection {#ch28}

### What WAOC is

We Are One Connection is a manifesto and a vision [69]. Its argument is that civilization has advanced whenever new kinds of connection became possible, from language and agriculture to industry and the network, and that intelligence expands what is possible while connection decides what becomes of it. It sets out six principles: open collaboration, verifiable trust, human agency, shared knowledge, responsible intelligence and long-term progress.

WAOC is not a product of OneAI Labs and not a feature of any system described here. In its own account, WAOC is the connection layer and OneAI Labs builds the intelligence infrastructure. The published texts describe a shared vision. They do not describe ownership, and they are not evidence of technical integration.

:::fig 32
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

Suppose the programme in this paper succeeded completely. Machines would pursue goals and prove what they had done. Knowledge would survive the projects that produced it. New capabilities would be made from old ones, with the rights of their authors respected. Robots would work beside people who could stop them. None of this would amount to a good civilization. It would remove some excuses for not having one.

What would remain is what has always remained: to decide together what is worth doing, to include those who were left out of earlier decisions and to accept responsibility for the result. Intelligence can widen the choice. It cannot make it for us.

### The question, and our answer

Can intelligence become a foundational force capable of creating new intelligence, new computing architectures, new machines and new forms of production, while remaining accountable to humanity?

On the first half, the honest answer today is that the parts of such a force are visible and the whole has not been shown. Machines already help to write software, find algorithms and design processors. No one has demonstrated, to the standard set in this paper, an infrastructure that creates better intelligence than its own and does so again. We think it is possible. We have written down five ways to find out that we are mistaken.

On the second half, the answer does not depend on machines. Accountability is not something that intelligence will grow into. It has to be built, held by people and paid for, and it can be abandoned in any ordinary week by those who find it slow. The force described here will remain accountable to humanity exactly as long as people keep the means to see, to refuse and to stop it.

We began with a definition in which intelligence ends in a verified outcome. We end with its counterpart. The outcome that matters most has no external verifier. It is judged by those who live in it.

:::fig 33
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
| **OneYi** | Optimisation under uncertainty; search of declared state spaces | Promote its own winners | State space, budget, objective | Candidate configurations, traces | {R} |
| **AI Recycle OS** | Regeneration of software, models, knowledge and digital assets | Reuse without rights | Assets, licences, needs | Candidates with passports | {R} |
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
| **OneComputer Ω, OneChip, OneRobot Ω, OneFactory Ω** | Future physical carriers | Be described as products | — | — | {L} |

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

The programme is organised as five hypotheses. Each states the result that would refute it. Numerical thresholds are proposals, to be fixed by public registration before any data are collected. The ten research questions of Version 3.0 follow with their numbers unchanged, because each is an experiment that serves one or more of the hypotheses.

:::hyp 1 | Compositional Intelligence
- Background | Cognitive architectures divide intelligence into cooperating parts. Scaling research shows how far one undivided model can go [16] [18].
- Related work | Soar [7], language-agent architectures [24], operating layers for agents [87] and automated design of agents [98].
- Hypothesis | At equal total budget, an organised composition exceeds its best single component on goals that need several kinds of competence.
- Scope | Multi-step goals with checkable outcomes. No claim for short questions or for future models.
- Formal statement | Y(C) > max_k Y(c_k) under the same D, r, A and V. Interaction is S(i, j), defined in Chapter 06.
- Refuted if | The 95% interval of the paired difference includes zero, or any field loses more than five points.
- Experiment | Factorial removal of routing, council, memory, tools and verification on at least 500 tasks written by others.
- Baselines | The best single model sampled repeatedly to the same budget; the same model with tools only.
- Metrics | Verified yield, calibration, cost and delay, by field.
- Failure modes | Hidden extra budget, a calculator mistaken for cognition, errors shared by related models.
- Current evidence | Mixed and developer-scored: 16 to 24 of 80 in one study, and revisions rejected or rolled back in others {R}.
- Long-term value | Shows whether intelligence can grow by organisation as well as by size.
- From Version 3.0 | Hypothesis 1, kept as a consequence; Research Questions 1, 6, 7 and 10.
:::

:::hyp 2 | Autonomous Computing Intelligence
- Background | Energy and data movement now limit computation [40] [89], and performance depends on many interacting choices.
- Related work | TVM [37], MLIR [38], AlphaEvolve [46], and benchmarks of generated kernels [84] [85] [86].
- Hypothesis | Self-measured optimisation, within declared tolerance and under approval, lowers time or energy per correct result on machines and models not used for tuning.
- Scope | Inference kernels first; training, compilers and circuits later.
- Formal statement | None beyond paired ratios with error limits. A formula would add no content here.
- Refuted if | The median gain is below 3% on most held-out devices, or numerical limits are exceeded.
- Experiment | Five or more devices from two or more vendors, three model families, single and concurrent load.
- Baselines | The best maintained library on each device, and the strongest manual configuration.
- Metrics | Throughput, joules per token, error against 64-bit arithmetic and the cost of the search.
- Failure modes | Timing drift, tuning to one machine, weak tests, gains too small a share of the whole.
- Current evidence | One device family measured {V}. Two faster configurations refused, and no transfer shown {R}.
- Long-term value | Lowers the price of every verified result and informs hardware design.
- From Version 3.0 | Research Questions 2 and 3.
:::

:::hyp 3 | Autonomous Intelligence Genesis
- Background | Compilers and machine tools show that tools can make better tools. Formal self-improvement has been studied since 2003 [71].
- Related work | AlphaEvolve [46], the Darwin Gödel Machine [48], model merging [31–34], and a survey of bounded self-improvement [72].
- Hypothesis | Some governed infrastructure passes the Generation Test, and does better than the same people without it.
- Scope | One named class of goals at a time. No claim about unlimited recursion or general intelligence.
- Formal statement | Definition 2: Y(I′) > Y(I) on tasks frozen beforehand, at equal total budget.
- Refuted if | Repeated preregistered attempts across software, models and computation produce no replicated pass.
- Experiment | Twelve consecutive cycles, with an outer evaluation that is used once, at the end.
- Baselines | The same team and budget without the infrastructure; random choice among candidates; plain fine-tuning.
- Metrics | Replicated gains per cycle, regressions by field, total cost and human hours.
- Failure modes | Leakage of tests, credit given to the machine for human work, choosing the best of many runs.
- Current evidence | Parts of the loop {I} {R}; one rejected adapter {V}; no complete cycle and no pass.
- Long-term value | Decides whether the highest proposition of this paper is true.
- From Version 3.0 | Definition 2; Research Questions 4, 5 and 9.
:::

:::hyp 4 | Verification-Bounded Evolution
- Background | Unreliable findings accumulate when tests are cheap to run and slow to check [11].
- Related work | Reward exploitation [57], over-optimisation of learned judges [108], step-by-step verification [28].
- Hypothesis | The sustained rate of replicable improvement grows with verification capacity and not with generation beyond it.
- Scope | Work without a cheap and complete automatic check. Formal proof may lie outside it.
- Formal statement | Rate ≤ min(λ, μ) · p · (1 − β), and D(t + 1) = max(0, D(t) + u(t) − μ(t)).
- Refuted if | With verification held constant, replicated improvements rise in proportion to generation.
- Experiment | Vary generation with verification fixed, then the reverse, over matched projects.
- Baselines | Release without independent checking; checking by a model of the same family.
- Metrics | Improvements that replicate, false promotions, debt D and the cost of late correction.
- Failure modes | A verifier that shares the maker's blind spots, or a standard that drifts.
- Current evidence | Consistent cases in our own records {R}. No controlled test.
- Long-term value | Tells societies where to invest if progress is to be both fast and real.
- From Version 3.0 | Conjecture 1, unchanged; Research Question 9.
:::

:::hyp 5 | Digital–Physical Intelligence Transfer
- Background | Simulators are always wrong in some respect, and skill learned in them can still transfer [51–53].
- Related work | Vision-language-action models [54] [55] [95] [96], and digital twins in industry [56].
- Hypothesis | The share of performance kept in physical use can be predicted, and verified feedback improves the prediction.
- Scope | Bounded tasks in prepared spaces. No claim about homes, streets or general labour.
- Formal statement | Predicted minus observed success, reported with its interval. No further formula is warranted yet.
- Refuted if | The difference exceeds ten points on most tasks, or does not shrink over rounds of feedback.
- Experiment | One commercial arm, ten tasks, 1,000 trials per condition, with predictions locked in advance.
- Baselines | Scripted control, and training on real data only.
- Metrics | Success, prediction error, interventions and protective stops.
- Failure modes | Rare events, worn parts, a test cell unlike the place of use.
- Current evidence | None of our own {L}. Published transfer results by others.
- Long-term value | A measured bridge from digital creation to physical production.
- From Version 3.0 | Research Questions 7 and 8.
:::

### Ten research questions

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

### The Technical Evidence Registry

The principal technical claims of this edition have entries in a registry published beside it. Each entry has twenty fields: claim, system, capability, repository, commit, source file, test script, experiment, runtime, hardware, model version, baseline, data set, budget, raw results, limitations, method of verification, label, independent replication and date. Most OneAI Labs repositories are private, so the public registry names the system and withholds repository paths and commit identifiers, which are kept in an internal copy. Where a record is missing, the field says so. An empty field is a gap in the evidence and is not to be filled by inference.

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
| OneGPU design synthesised to a generic netlist of 76,096 cells | Automated synthesis run with open tools, 18 December 2026 | No timing, power, area, bitstream or board | {R} |
| Tests of one OneGPU circuit unit caught 4 of 10 injected errors | Analysis record, 16 December 2026 | Shows a weak test suite; separate from the 58 of 59 result | {R} |
| Accurate mode reads prompts about 1.5 times as fast as exact mode | Version 112 record, December 2026 | Ratios of 1.45 to 1.70; one of 656 points over the limit in each run; battery power | {R} |
| Elaborate versions of OneYi lost to a simple Gaussian-process control | Synthetic benchmark records of versions 4 to 6 | Spaces of 64 and 128 choices; corrected for multiple comparisons | {R} |
| OneMind world-model diagnostic: model 12, prior 31, planner 36 of 36 | Version 19 diagnostic record, December 2026 | Synthetic; solvable by the planner by construction | {R} |
| TheOne self-review lowered a score from 21 to 19 and was rolled back | Self-evolution design record, 29 October 2026 | Small internal task set; flaws in the benchmark were also found | {R} |
| OneClaw's own engine solved 21 of 24 tasks; outside engines solved 23 and 24 | Benchmark record, 11 October 2026 | 24 tasks written by the developers; own engine cheapest | {R} |
| OneForge invoice adapter: 0.9857 to 1.0000, candidate only | Training record, 10 September 2026 | 30 sealed synthetic cases; near saturation | {R} |
| Trading engines show no advantage after costs | Project documentation reviewed December 2026 | Backtests only; not investment advice | {R} |

### What has not been established

- No OneAI Labs capability has been verified by an independent third party.
- No system has passed the Generation Test of Chapter 17.
- No cognitive gain has been shown at equal budget on externally written problems.
- No FPGA prototype, chip, robot, intelligence machine or automated factory exists.
- No synergy between engines, S(i, j) in Chapter 06, has been measured.
- No digital–physical transfer has been attempted.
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
| Autonomous Intelligence Genesis | The research proposition that a governed system can take part in creating what intelligence depends on, including better versions of its own parts |
| Autonomy ceiling | The greatest autonomy justified by an action's reversibility and verifiability |
| Baseline | A frozen version against which a candidate is compared |
| Candidate | A proposed improvement that has not been released |
| Capability | A versioned ability with lineage, evaluation and release state |
| Composition | An organised whole of models, knowledge, tools and verification, judged at equal budget against its best part |
| Computing Genesis | Participation of an intelligent system in creating the computation it runs on |
| Digest | A cryptographic fingerprint that identifies exact content |
| Dimension of intelligence | One of six engineering fields in which improvement can be designed and measured |
| Gene record | A portable description of an asset's origin, structure, rights, abilities and known failures |
| Generation Test | The test of whether an infrastructure helped to make a better version of its own part |
| Genesis mechanism | One of three contents of the manufacturing loop: software, models or computation |
| Limiting capacity | The weakest of the six capacities for a given class of goals |
| Model Genesis | Creation of specialised models whose design, data, training and evaluation follow from a stated need |
| Passport | The record of an asset's origin, rights, changes, tests and limits |
| Promotion | The authorised act of making a candidate available for use |
| Receipt | A signed statement that a named party performed a stated check or action |
| Regeneration | Taking apart, understanding and recombining digital assets with their history preserved |
| Software Genesis | Creation of working software, with parts, rights, tests and history, so that later needs cost less |
| Stage | One of eight conditions of the programme, entered by evidence and not by date |
| Verification debt | The accumulated use of capabilities that have not been adequately checked |
| Verified yield | Expected verified outcome on a goal distribution, under fixed budget, authority and verifier |
| World model | A representation that predicts how an environment changes, with and without intervention |

## Appendix G — References and Version History {#appg}

### References

References 1 to 69 were checked against arXiv, Crossref or the publisher's page on 18 December 2026, and references 70 to 110 on 19 December 2026. Entries marked as company publications report the company's own claims. Their inclusion does not imply endorsement by their authors. The ideas they contain belong to them.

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
[70] Good, I. J. (1966). Speculations Concerning the First Ultraintelligent Machine. *Advances in Computers*, 6, 31–88. https://doi.org/10.1016/S0065-2458(08)60418-0
[71] Schmidhuber, J. (2003). Gödel Machines: Self-Referential Universal Problem Solvers Making Provably Optimal Self-Improvements. arXiv:cs/0309048. https://arxiv.org/abs/cs/0309048
[72] Chen, M., Wang, L., & Qu, B. (2026). Recursive Self-Improvement in AI: From Bounded Self-Refinement to Autonomous Research Loops. arXiv:2607.07663. https://arxiv.org/abs/2607.07663
[73] Hendrycks, D., Song, D., Szegedy, C., et al. (2025). A Definition of AGI. arXiv:2510.18212. https://arxiv.org/abs/2510.18212
[74] Zoph, B., & Le, Q. V. (2016). Neural Architecture Search with Reinforcement Learning. arXiv:1611.01578. https://arxiv.org/abs/1611.01578
[75] Hutter, F., Kotthoff, L., & Vanschoren, J. (Eds.) (2019). *Automated Machine Learning: Methods, Systems, Challenges*. Springer. https://doi.org/10.1007/978-3-030-05318-5
[76] Hansen, N. (2016). The CMA Evolution Strategy: A Tutorial. arXiv:1604.00772. https://arxiv.org/abs/1604.00772
[77] Deb, K., Pratap, A., Agarwal, S., & Meyarivan, T. (2002). A Fast and Elitist Multiobjective Genetic Algorithm: NSGA-II. *IEEE Transactions on Evolutionary Computation*, 6, 182–197. https://doi.org/10.1109/4235.996017
[78] Donoho, D. L. (2006). Compressed Sensing. *IEEE Transactions on Information Theory*, 52, 1289–1306. https://doi.org/10.1109/TIT.2006.871582
[79] Wolpert, D. H., & Macready, W. G. (1997). No Free Lunch Theorems for Optimization. *IEEE Transactions on Evolutionary Computation*, 1, 67–82. https://doi.org/10.1109/4235.585893
[80] Mnih, V., Kavukcuoglu, K., Silver, D., et al. (2015). Human-Level Control through Deep Reinforcement Learning. *Nature*, 518, 529–533. https://doi.org/10.1038/nature14236
[81] Pan, S. J., & Yang, Q. (2010). A Survey on Transfer Learning. *IEEE Transactions on Knowledge and Data Engineering*, 22, 1345–1359. https://doi.org/10.1109/TKDE.2009.191
[82] Shumailov, I., Shumaylov, Z., Zhao, Y., et al. (2024). AI Models Collapse When Trained on Recursively Generated Data. *Nature*, 631, 755–759. https://doi.org/10.1038/s41586-024-07566-y
[83] Ilharco, G., Ribeiro, M. T., Wortsman, M., et al. (2022). Editing Models with Task Arithmetic. arXiv:2212.04089. https://arxiv.org/abs/2212.04089
[84] Ouyang, A., Guo, S., Arora, S., et al. (2025). KernelBench: Can LLMs Write Efficient GPU Kernels? arXiv:2502.10517. https://arxiv.org/abs/2502.10517
[85] Zhang, Y., Yu, P., Wang, J., et al. (2026). KernelBench-Verified: Do LLM-Generated Kernels Actually Beat PyTorch? arXiv:2607.16241. https://arxiv.org/abs/2607.16241
[86] Agarwal, G., Garg, A., & Singhal, I. (2026). How Much of a Real Workload Can LLM-Generated GPU Kernels Actually Reach? arXiv:2609.21058. https://arxiv.org/abs/2609.21058
[87] Mei, K., Zhu, X., Xu, W., et al. (2024). AIOS: LLM Agent Operating System. arXiv:2403.16971. https://arxiv.org/abs/2403.16971
[88] Sze, V., Chen, Y.-H., Yang, T.-J., & Emer, J. S. (2017). Efficient Processing of Deep Neural Networks: A Tutorial and Survey. *Proceedings of the IEEE*, 105, 2295–2329. https://doi.org/10.1109/JPROC.2017.2761740
[89] Horowitz, M. (2014). Computing's Energy Problem (and What We Can Do about It). *ISSCC 2014*, 10–14. https://doi.org/10.1109/ISSCC.2014.6757323
[90] Jouppi, N. P., Young, C., Patil, N., et al. (2017). In-Datacenter Performance Analysis of a Tensor Processing Unit. *ISCA 2017*. https://doi.org/10.1145/3079856.3080246
[91] Markov, I. L. (2024). Reevaluating Google's Reinforcement Learning for IC Macro Placement. *Communications of the ACM*, 67, 60–71. https://doi.org/10.1145/3676845
[92] Cheng, C.-K., Kahng, A. B., Kundu, S., et al. (2023). An Updated Assessment of Reinforcement Learning for Macro Placement. arXiv:2302.11014. https://arxiv.org/abs/2302.11014
[93] Szymanski, N. J., Rendy, B., Fei, Y., et al. (2023). An Autonomous Laboratory for the Accelerated Synthesis of Inorganic Materials. *Nature*, 624, 86–91. https://doi.org/10.1038/s41586-023-06734-w
[94] Leeman, J., Liu, Y., Stiles, J., et al. (2024). Challenges in High-Throughput Inorganic Materials Prediction and Autonomous Synthesis. *PRX Energy*, 3, 011002. https://doi.org/10.1103/PRXEnergy.3.011002
[95] Gemini Robotics Team (2025). Gemini Robotics: Bringing AI into the Physical World. arXiv:2503.20020. https://arxiv.org/abs/2503.20020
[96] Physical Intelligence, Black, K., Brown, N., et al. (2025). π0.5: A Vision-Language-Action Model with Open-World Generalization. arXiv:2504.16054. https://arxiv.org/abs/2504.16054
[97] Kwa, T., West, B., Becker, J., et al. (2025). Measuring AI Ability to Complete Long Software Tasks. arXiv:2503.14499. https://arxiv.org/abs/2503.14499
[98] Hu, S., Lu, C., & Clune, J. (2024). Automated Design of Agentic Systems. arXiv:2408.08435. https://arxiv.org/abs/2408.08435
[99] NVIDIA (22 June 2026). NVIDIA Vera Rubin Delivers World-Class Supercomputers for Science. Company announcement. https://nvidianews.nvidia.com/news/nvidia-vera-rubin-delivers-world-class-supercomputers-for-science
[100] NVIDIA (16 March 2026). NVIDIA and Global Robotics Leaders Take Physical AI to the Real World. Company announcement. https://nvidianews.nvidia.com/news/nvidia-and-global-robotics-leaders-take-physical-ai-to-the-real-world
[101] OpenAI (6 September 2026). Research Acceleration: The View inside OpenAI. Company publication. https://openai.com/index/research-acceleration-view-inside-openai/
[102] Google DeepMind (7 May 2026). AlphaEvolve: Gemini-Powered Coding Agent Scaling Impact across Fields. Company publication. https://deepmind.google/blog/alphaevolve-impact/
[103] Google DeepMind (30 July 2026). Gemini Robotics 2 Brings Whole Body Intelligence to Robots. Company publication. https://deepmind.google/blog/gemini-robotics-2-brings-whole-body-intelligence-to-robots/
[104] Apple (15 October 2025). Apple Unleashes M5, the Next Big Leap in AI Performance for Apple Silicon. Company announcement. https://www.apple.com/newsroom/2025/10/apple-unleashes-m5-the-next-big-leap-in-ai-performance-for-apple-silicon/
[105] Apple (2026; no day stated on the page). Introducing the Third Generation of Apple's Foundation Models. Company publication. https://machinelearning.apple.com/research/introducing-third-generation-of-apple-foundation-models
[106] Apple (2024). Private Cloud Compute: A New Frontier for AI Privacy in the Cloud. Company publication. https://security.apple.com/blog/private-cloud-compute/
[107] Tesla (21 October 2026). Q3 2026 Update. Company report to investors. https://assets-ir.tesla.com/tesla-contents/IR/TSLA-Q3-2026-Update.pdf
[108] Gao, L., Schulman, J., & Hilton, J. (2022). Scaling Laws for Reward Model Overoptimization. arXiv:2210.10760. https://arxiv.org/abs/2210.10760
[109] Starace, G., Jaffe, O., Sherburn, D., et al. (2025). PaperBench: Evaluating AI's Ability to Replicate AI Research. arXiv:2504.01848. https://arxiv.org/abs/2504.01848
[110] IEEE (2019). IEEE Standard for Floating-Point Arithmetic, IEEE Std 754-2019. https://doi.org/10.1109/IEEESTD.2019.8766229

### Version history

| Version | Date | Change |
|---|---|---|
| 4.0 | 19 December 2026 | Autonomous Intelligence Genesis; five hypotheses; six dimensions; OneComputer Ω and OneChip as a strategy; three genesis mechanisms; the digital–physical loop; the world landscape; eight stages; an evidence registry |
| 3.0 | 18 December 2026 | First public edition under the Omega title: definition of intelligence, three separations, verification-bounded evolution, autonomy ceiling, ten research questions and evidence framework |

Corrections are welcome at info@oneailabs.ai. A correction that lowers a maturity label will be published with the same prominence as one that raises it.

## Appendix H — Correspondence with Version 3.0 {#apph}

Version 3.0 remains available as a complete historical edition. Nothing in it has been overwritten. The table shows where its parts now stand.

| Version 3.0 | Version 4.0 | What changed |
|---|---|---|
| Ch. 01–02 | Chapters 01–02 | Definition of intelligence and verified yield unchanged |
| — | Chapter 03 | New: the world landscape, with dated sources |
| Ch. 03 | Chapter 04 | Three separations unchanged |
| — | Chapter 05 | New: Autonomous Intelligence Genesis and the five hypotheses |
| Ch. 04 | Chapter 06 | Six capacities kept; six dimensions and H1 added |
| Ch. 05–08 | Chapters 07–10 | Roles of the engines and services clarified; new negative results |
| Ch. 09–11 | Chapters 11–13 | OneYi rewritten as a general programme; H2; the OneChip route |
| Ch. 12 | Chapters 14–15 | OneComputer Ω becomes a separate strategy; layers renumbered from the physical upward |
| Ch. 13–14 | Chapters 16–17 | Software Genesis and Model Genesis; seven kinds of combination distinguished; H3 |
| — | Chapter 18 | New: Computing Genesis |
| Ch. 15–16 | Chapters 19–20 | Loop extended to twelve steps; H4; verification debt made countable |
| Ch. 17–19 | Chapters 21–23 | OneRobot Ω, OneFactory Ω, the digital–physical loop and H5 |
| Ch. 20–22 | Chapters 24–26 | Shared foundation of three industries; limits of self-change |
| Ch. 23, Horizons I–Ω | Chapter 27, Stages I–Ω | Renamed and reordered; physical manufacture no longer bundled with chips |
| Ch. 24 | Chapter 28 | The closing question is asked and answered |

| Version 3.0 statement | Place in Version 4.0 |
|---|---|
| Hypothesis 1, limiting capacity | Kept without change as a consequence of H1 |
| Definition 2, generation test | Kept; it is the formal core of H3 |
| Conjecture 1, verification-bounded evolution | Kept without change; restated as H4 |
| Research Question 1 | H1 |
| Research Question 2 | H2 |
| Research Question 3 | H2 |
| Research Question 4 | H3 |
| Research Question 5 | H3 |
| Research Question 6 | H1 |
| Research Question 7 | H1 and H5 |
| Research Question 8 | H5 |
| Research Question 9 | H3 and H4 |
| Research Question 10 | H1 |
