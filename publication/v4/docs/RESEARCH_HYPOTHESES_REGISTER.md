# Research Hypotheses Register, Version 4.0 / 研究假设登记册 4.0 版

Generated from Appendix B and Chapter 27 of the white paper. Numbers in brackets refer to the bibliography. All thresholds are proposals until they are registered in public. **None of the five hypotheses has been confirmed or refuted.**

由白皮书附录 B 与第 27 章生成。方括号中的数字对应参考文献。所有阈值在公开登记之前都只是建议。**五个假设均未得到证实，也未被推翻。**

# Five hypotheses / 五个假设

## H1. Compositional Intelligence

组合智能

| EN | 中文 |
| --- | --- |
| **Background.** Cognitive architectures divide intelligence into cooperating parts. Scaling research shows how far one undivided model can go [16] [18]. | **科学背景。** 认知架构把智能分为相互合作的部分。缩放研究则表明，一个不加划分的模型能走多远 [16] [18]。 |
| **Related work.** Soar [7], language-agent architectures [24], operating layers for agents [87] and automated design of agents [98]. | **相关工作。** Soar [7]、语言智能体架构 [24]、智能体操作层 [87]，以及智能体的自动设计 [98]。 |
| **Hypothesis.** At equal total budget, an organised composition exceeds its best single component on goals that need several kinds of competence. | **核心假设。** 在总预算相等时，对需要多种本领的目标，有组织的整体优于其中最好的单个部件。 |
| **Scope.** Multi-step goals with checkable outcomes. No claim for short questions or for future models. | **适用范围。** 结果可检查的多步骤目标。对简短问题和未来模型不作主张。 |
| **Formal statement.** Y(C) > max_k Y(c_k) under the same D, r, A and V. Interaction is S(i, j), defined in Chapter 06. | **形式化。** 在相同的 D、r、A、V 下，Y(C) > max_k Y(c_k)。交互项为第 06 章定义的 S(i, j)。 |
| **Refuted if.** The 95% interval of the paired difference includes zero, or any field loses more than five points. | **证伪条件。** 配对差的 95% 区间包含零，或任一领域损失超过五个百分点。 |
| **Experiment.** Factorial removal of routing, council, memory, tools and verification on at least 500 tasks written by others. | **实验设计。** 在至少 500 道由他人编写的任务上，析因式移除路由、议会、记忆、工具与验证。 |
| **Baselines.** The best single model sampled repeatedly to the same budget; the same model with tools only. | **对照基线。** 把最好的单个模型反复采样至相同预算；同一模型只配工具。 |
| **Metrics.** Verified yield, calibration, cost and delay, by field. | **评估指标。** 已验证产出、校准、成本与延迟，按领域列出。 |
| **Failure modes.** Hidden extra budget, a calculator mistaken for cognition, errors shared by related models. | **失效模式。** 隐藏的额外预算，把计算器误当作认知，同源模型的共同错误。 |
| **Current evidence.** Mixed and developer-scored: 16 to 24 of 80 in one study, and revisions rejected or rolled back in others [Research]. | **现有证据。** 好坏参半，由开发者评分：一项研究中 80 题由 16 题升至 24 题，其他研究中的修订被拒绝或回滚 [研发中]。 |
| **Long-term value.** Shows whether intelligence can grow by organisation as well as by size. | **长期价值。** 说明智能能否像通过规模那样，也通过组织而增长。 |
| **From Version 3.0.** Hypothesis 1, kept as a consequence; Research Questions 1, 6, 7 and 10. | **与 3.0 版的对应。** 假设 1，保留为推论；研究问题 1、6、7、10。 |

## H2. Autonomous Computing Intelligence

自主计算智能

| EN | 中文 |
| --- | --- |
| **Background.** Energy and data movement now limit computation [40] [89], and performance depends on many interacting choices. | **科学背景。** 能量与数据搬运如今限制着计算 [40] [89]，性能取决于许多相互作用的选择。 |
| **Related work.** TVM [37], MLIR [38], AlphaEvolve [46], and benchmarks of generated kernels [84] [85] [86]. | **相关工作。** TVM [37]、MLIR [38]、AlphaEvolve [46]，以及对生成计算核的基准评测 [84] [85] [86]。 |
| **Hypothesis.** Self-measured optimisation, within declared tolerance and under approval, lowers time or energy per correct result on machines and models not used for tuning. | **核心假设。** 在声明的容差之内并经批准，以自我测量为依据的优化，能在未用于调优的机器与模型上，降低每个正确结果的时间或能量。 |
| **Scope.** Inference kernels first; training, compilers and circuits later. | **适用范围。** 先是推理计算核，其后是训练、编译器与电路。 |
| **Formal statement.** None beyond paired ratios with error limits. A formula would add no content here. | **形式化。** 除带误差界限的配对比值外，不作其他形式化。此处的公式不会增加内容。 |
| **Refuted if.** The median gain is below 3% on most held-out devices, or numerical limits are exceeded. | **证伪条件。** 在多数留出设备上增益中位数低于 3%，或超出数值界限。 |
| **Experiment.** Five or more devices from two or more vendors, three model families, single and concurrent load. | **实验设计。** 来自两家以上厂商的五台以上设备，三个模型家族，单请求与并发负载。 |
| **Baselines.** The best maintained library on each device, and the strongest manual configuration. | **对照基线。** 每台设备上维护最好的程序库，以及最强的手工配置。 |
| **Metrics.** Throughput, joules per token, error against 64-bit arithmetic and the cost of the search. | **评估指标。** 吞吐、每词元焦耳数、相对 64 位算术的误差，以及搜索成本。 |
| **Failure modes.** Timing drift, tuning to one machine, weak tests, gains too small a share of the whole. | **失效模式。** 计时漂移、针对单台机器调优、测试薄弱、增益占整体的份额过小。 |
| **Current evidence.** One device family measured [Verified]. Two faster configurations refused, and no transfer shown [Research]. | **现有证据。** 已测量一类设备 [已验证]。两种更快的配置被拒绝，尚未证明可以迁移 [研发中]。 |
| **Long-term value.** Lowers the price of every verified result and informs hardware design. | **长期价值。** 降低每个已验证结果的价格，并为硬件设计提供依据。 |
| **From Version 3.0.** Research Questions 2 and 3. | **与 3.0 版的对应。** 研究问题 2 与 3。 |

## H3. Autonomous Intelligence Genesis

自主智能创生

| EN | 中文 |
| --- | --- |
| **Background.** Compilers and machine tools show that tools can make better tools. Formal self-improvement has been studied since 2003 [71]. | **科学背景。** 编译器与机床表明工具能制造更好的工具。形式化的自我改进自 2003 年起就有研究 [71]。 |
| **Related work.** AlphaEvolve [46], the Darwin Gödel Machine [48], model merging [31–34], and a survey of bounded self-improvement [72]. | **相关工作。** AlphaEvolve [46]、达尔文—哥德尔机 [48]、模型合并 [31–34]，以及关于有界自我改进的综述 [72]。 |
| **Hypothesis.** Some governed infrastructure passes the Generation Test, and does better than the same people without it. | **核心假设。** 存在某个受治理的基础设施能通过创生检验，并优于同一批人不使用它时的成绩。 |
| **Scope.** One named class of goals at a time. No claim about unlimited recursion or general intelligence. | **适用范围。** 每次只针对一类写明的目标。对无限递归或通用智能不作主张。 |
| **Formal statement.** Definition 2: Y(I′) > Y(I) on tasks frozen beforehand, at equal total budget. | **形式化。** 定义 2：在事先冻结的任务上，总预算相等时，Y(I′) > Y(I)。 |
| **Refuted if.** Repeated preregistered attempts across software, models and computation produce no replicated pass. | **证伪条件。** 在软件、模型与计算三个方面反复进行事先登记的尝试，仍没有一次可复现的通过。 |
| **Experiment.** Twelve consecutive cycles, with an outer evaluation that is used once, at the end. | **实验设计。** 连续十二个周期，外层评测只在最后使用一次。 |
| **Baselines.** The same team and budget without the infrastructure; random choice among candidates; plain fine-tuning. | **对照基线。** 同一团队、同样预算但不使用基础设施；在候选中随机选择；单纯微调。 |
| **Metrics.** Replicated gains per cycle, regressions by field, total cost and human hours. | **评估指标。** 每个周期中可复现的增益、各领域退化、总成本与人工时数。 |
| **Failure modes.** Leakage of tests, credit given to the machine for human work, choosing the best of many runs. | **失效模式。** 测试泄漏，把人的工作算作机器的功劳，从多次运行中挑选最好的一次。 |
| **Current evidence.** Parts of the loop [Implemented] [Research]; one rejected adapter [Verified]; no complete cycle and no pass. | **现有证据。** 闭环的若干部分 [已实现] [研发中]；一个被拒绝的适配器 [已验证]；没有完整周期，没有通过。 |
| **Long-term value.** Decides whether the highest proposition of this paper is true. | **长期价值。** 决定本文的最高命题是否为真。 |
| **From Version 3.0.** Definition 2; Research Questions 4, 5 and 9. | **与 3.0 版的对应。** 定义 2；研究问题 4、5、9。 |

## H4. Verification-Bounded Evolution

验证有界进化

| EN | 中文 |
| --- | --- |
| **Background.** Unreliable findings accumulate when tests are cheap to run and slow to check [11]. | **科学背景。** 当实验做起来便宜、核查起来缓慢时，不可靠的发现就会累积 [11]。 |
| **Related work.** Reward exploitation [57], over-optimisation of learned judges [108], step-by-step verification [28]. | **相关工作。** 奖励被钻空子 [57]、对学习型评判者的过度优化 [108]、逐步验证 [28]。 |
| **Hypothesis.** The sustained rate of replicable improvement grows with verification capacity and not with generation beyond it. | **核心假设。** 可复现改进的持续速率随验证能力增长；超过这一能力后，不随生成增长。 |
| **Scope.** Work without a cheap and complete automatic check. Formal proof may lie outside it. | **适用范围。** 没有廉价而完备的自动检查的工作。形式化证明可能不在此列。 |
| **Formal statement.** Rate ≤ min(λ, μ) · p · (1 − β), and D(t + 1) = max(0, D(t) + u(t) − μ(t)). | **形式化。** 速率 ≤ min(λ, μ) · p · (1 − β)，以及 D(t + 1) = max(0, D(t) + u(t) − μ(t))。 |
| **Refuted if.** With verification held constant, replicated improvements rise in proportion to generation. | **证伪条件。** 在验证保持不变时，可复现的改进随生成成比例增加。 |
| **Experiment.** Vary generation with verification fixed, then the reverse, over matched projects. | **实验设计。** 在相互匹配的项目上，先固定验证、改变生成，再反过来。 |
| **Baselines.** Release without independent checking; checking by a model of the same family. | **对照基线。** 不经独立检查即发布；由同一家族的模型检查。 |
| **Metrics.** Improvements that replicate, false promotions, debt D and the cost of late correction. | **评估指标。** 可复现的改进、错误晋级、债务 D，以及迟到修正的成本。 |
| **Failure modes.** A verifier that shares the maker's blind spots, or a standard that drifts. | **失效模式。** 验证者与制作者有同样的盲点，或标准发生漂移。 |
| **Current evidence.** Consistent cases in our own records [Research]. No controlled test. | **现有证据。** 我们自己的记录中有与之一致的案例 [研发中]。没有受控检验。 |
| **Long-term value.** Tells societies where to invest if progress is to be both fast and real. | **长期价值。** 告诉社会，若要进步既快又真，应当投资于何处。 |
| **From Version 3.0.** Conjecture 1, unchanged; Research Question 9. | **与 3.0 版的对应。** 猜想 1，内容不变；研究问题 9。 |

## H5. Digital–Physical Intelligence Transfer

数字—物理智能迁移

| EN | 中文 |
| --- | --- |
| **Background.** Simulators are always wrong in some respect, and skill learned in them can still transfer [51–53]. | **科学背景。** 模拟器总在某些方面是错的，但在其中学到的本领仍可迁移 [51–53]。 |
| **Related work.** Vision-language-action models [54] [55] [95] [96], and digital twins in industry [56]. | **相关工作。** 视觉—语言—动作模型 [54] [55] [95] [96]，以及工业中的数字孪生 [56]。 |
| **Hypothesis.** The share of performance kept in physical use can be predicted, and verified feedback improves the prediction. | **核心假设。** 在物理使用中保留的表现比例可以预测，且经验证的反馈会改进预测。 |
| **Scope.** Bounded tasks in prepared spaces. No claim about homes, streets or general labour. | **适用范围。** 在准备好的空间中完成的有界任务。对家庭、街道或一般劳动不作主张。 |
| **Formal statement.** Predicted minus observed success, reported with its interval. No further formula is warranted yet. | **形式化。** 预测成功率减去观测成功率，并附区间。目前没有理由采用更多公式。 |
| **Refuted if.** The difference exceeds ten points on most tasks, or does not shrink over rounds of feedback. | **证伪条件。** 在多数任务上差值超过十个百分点，或不随反馈轮次缩小。 |
| **Experiment.** One commercial arm, ten tasks, 1,000 trials per condition, with predictions locked in advance. | **实验设计。** 一条商用机械臂，十项任务，每种条件 1,000 次试验，预测事先锁定。 |
| **Baselines.** Scripted control, and training on real data only. | **对照基线。** 脚本控制，以及只用真实数据训练。 |
| **Metrics.** Success, prediction error, interventions and protective stops. | **评估指标。** 成功率、预测误差、人工介入次数与保护性停机次数。 |
| **Failure modes.** Rare events, worn parts, a test cell unlike the place of use. | **失效模式。** 罕见事件、部件磨损、测试单元与使用场所不同。 |
| **Current evidence.** None of our own [Long-term research]. Published transfer results by others. | **现有证据。** 我们自己没有任何证据 [长期研究]。他人已发表迁移结果。 |
| **Long-term value.** A measured bridge from digital creation to physical production. | **长期价值。** 在数字创造与物理生产之间，架起一座经过测量的桥。 |
| **From Version 3.0.** Research Questions 7 and 8. | **与 3.0 版的对应。** 研究问题 7 与 8。 |

# Ten research questions / 十个研究问题

## RQ 01. Can a cognitive architecture produce repeatable gains from the same base models?

认知架构能否在相同基础模型上产生可重复的增益？

| EN | 中文 |
| --- | --- |
| **Hypothesis.** With base models and total budget held equal, structured cognition raises verified yield on held-out problems. | **假设。** 在基础模型与总预算相等时，结构化认知能提高留出题目上的已验证产出。 |
| **Present basis.** OneMind routing, councils, calculators and trajectories [Implemented]. Developer-run results are mixed [Research]. | **现有依据。** OneMind 的路由、议会、计算器与轨迹 [已实现]。开发者自测结果有好有坏 [研发中]。 |
| **Main obstacle.** Extra calls consume budget. Calculators can be mistaken for cognition. | **主要障碍。** 额外调用消耗预算；计算器的作用可能被误认为认知。 |
| **Method.** Factorial ablation of routing, council, memory and tools. | **方法。** 对路由、议会、记忆与工具做析因消融。 |
| **Experiment.** At least 500 externally written problems in six or more domains, frozen in advance, with paired arms. | **实验。** 至少 500 道由外部编写的题目，覆盖六个以上领域，事先冻结，各组配对。 |
| **Baselines.** The single best model with repeated sampling at equal budget; tools alone. | **基线。** 相等预算下对单个最佳模型重复采样；只用工具。 |
| **Measures.** Paired difference in verified yield, calibration, cost and latency, each by domain. | **指标。** 已验证产出的配对差、校准、成本与延迟，均按领域列出。 |
| **Failure.** The 95% interval for the gain includes zero, or any domain loses more than five points. | **失败条件。** 增益的 95% 区间包含零，或任一领域损失超过五个百分点。 |
| **Independent verification.** An outside group writes, holds and scores the problems. | **独立验证。** 由外部团队编写、保管题目并评分。 |
| **Safety boundary.** Advisory output only. No execution. | **安全边界。** 只输出建议，不执行。 |
| **Long-term value.** Shows whether intelligence can be added by structure as well as by scale. | **长期价值。** 说明智能能否通过结构增加，而不只是通过规模。 |

## RQ 02. Can an autonomous computing engine improve efficiency and utilisation?

自主计算引擎能否提高效率与利用率？

| EN | 中文 |
| --- | --- |
| **Hypothesis.** Measured self-optimisation lowers energy and time per correct token without changing results beyond a declared tolerance. | **假设。** 以测量为依据的自我优化，能降低每个正确词元的能耗与时间，且结果变化不超出声明的容差。 |
| **Present basis.** OneGPU local measurements on one device [Verified]; exact and accurate modes with 64-bit checks. | **现有依据。** OneGPU 在一台设备上的本机测量 [已验证]；精确模式与准确模式，以及 64 位核对。 |
| **Main obstacle.** Timing noise, memory-bandwidth limits and narrow device coverage. | **主要障碍。** 计时噪声、内存带宽限制，以及设备覆盖面窄。 |
| **Method.** Paired benchmarking with numerical acceptance before timing. | **方法。** 先通过数值验收，再做配对基准测试。 |
| **Experiment.** Five or more devices from at least two vendors, three model families, and single and concurrent workloads. | **实验。** 至少两家厂商的五台以上设备，三个模型家族，单请求与并发负载。 |
| **Baselines.** The strongest maintained library on each device at the same precision. | **基线。** 每台设备上同精度下维护最好、性能最强的库。 |
| **Measures.** Throughput, time to first token, joules per token, error against the 64-bit reference. | **指标。** 吞吐、首词元时间、每词元焦耳数、相对 64 位参考的误差。 |
| **Failure.** Median gain under 3%, or the numerical limit exceeded, on most devices. | **失败条件。** 在多数设备上增益中位数低于 3%，或超出数值界限。 |
| **Independent verification.** Replication from a public package on machines we do not own. | **独立验证。** 用公开软件包在不属于我们的机器上复现。 |
| **Safety boundary.** No change to defaults without approval; automatic fallback. | **安全边界。** 未经批准不改变默认设置；自动退回。 |
| **Long-term value.** Lower cost per verified outcome and a basis for co-design. | **长期价值。** 降低每个已验证结果的成本，为协同设计提供依据。 |

## RQ 03. Can autonomous optimisation lower the cost of algorithm research?

自主优化能否降低算法研究的成本？

| EN | 中文 |
| --- | --- |
| **Hypothesis.** OneYi reaches a target quality with fewer expensive evaluations than standard methods. | **假设。** 与标准方法相比，OneYi 用更少的昂贵评估达到目标质量。 |
| **Present basis.** Synthetic suites and real kernel searches [Research]; simple surrogates have matched or beaten complex versions. | **现有依据。** 合成测试集与真实计算核搜索 [研发中]；简单代理模型曾追平或胜过复杂版本。 |
| **Main obstacle.** Small budgets, strong noise and the limits expressed by no-free-lunch arguments. | **主要障碍。** 预算小、噪声强，以及“没有免费午餐”论证所表达的限度。 |
| **Method.** Preregistered benchmark with a fixed evaluation budget. | **方法。** 事先登记、评估预算固定的基准测试。 |
| **Experiment.** Twenty problem families, half of them chosen by outsiders, with 30 seeds each. | **实验。** 二十个问题族，其中一半由外部选定，每族 30 个随机种子。 |
| **Baselines.** Random search, Gaussian-process optimisation and a tree-based optimiser. | **基线。** 随机搜索、高斯过程优化与一种基于树的优化器。 |
| **Measures.** Regret at fixed budget, evaluations to target, optimiser overhead. | **指标。** 固定预算下的遗憾值、达到目标所需评估数、优化器自身开销。 |
| **Failure.** No significant advantage over Gaussian-process optimisation after correction for multiple tests. | **失败条件。** 经多重检验校正后，相对高斯过程优化没有显著优势。 |
| **Independent verification.** Outside parties choose the held-out families and run the code. | **独立验证。** 由外部选择留出的问题族并运行代码。 |
| **Safety boundary.** Candidates that change results are invalid, whatever their speed. | **安全边界。** 改变结果的候选一律无效，无论多快。 |
| **Long-term value.** Cheaper experimentation in every other programme. | **长期价值。** 让其他所有项目的实验都更便宜。 |

## RQ 04. Can software recombination reduce the cost of new software?

软件重组能否降低新软件的成本？

| EN | 中文 |
| --- | --- |
| **Hypothesis.** Building from described, tested parts takes less total effort than building anew, at equal quality. | **假设。** 在质量相等时，用描述清楚、经过测试的部件建造，总投入少于从头建造。 |
| **Present basis.** Extraction and composition of restricted Python functions with lineage and isolated testing [Implemented]. | **现有依据。** 提取并组合受限的 Python 函数，带谱系记录与隔离测试 [已实现]。 |
| **Main obstacle.** Understanding, hidden assumptions, licences and integration effort. | **主要障碍。** 理解成本、隐藏假设、许可证与集成投入。 |
| **Method.** Matched tasks assigned at random to reuse or fresh construction. | **方法。** 把匹配的任务随机分配给复用组或全新建造组。 |
| **Experiment.** Sixty specified projects with hidden acceptance tests and mixed human and machine teams. | **实验。** 六十个有规格说明的项目，配隐藏的验收测试，由人机混合团队完成。 |
| **Baselines.** A current coding agent without the asset library; human developers. | **基线。** 不带资产库的当前编程智能体；人类开发者。 |
| **Measures.** Total cost to acceptance, defects after 90 days, rights incidents. | **指标。** 直到验收的总成本、90 天后的缺陷数、权利事件。 |
| **Failure.** No cost reduction, or a higher defect rate, at equal functionality. | **失败条件。** 功能相同而成本没有降低，或缺陷率更高。 |
| **Independent verification.** Tests written and held by a third party. | **独立验证。** 测试由第三方编写并保管。 |
| **Safety boundary.** Isolated execution; unknown rights block use. | **安全边界。** 隔离执行；权利不明即禁止使用。 |
| **Long-term value.** Compounding software knowledge and less waste. | **长期价值。** 软件知识得以累积，浪费减少。 |

## RQ 05. Can model recombination and distillation create new professional ability?

模型重组与蒸馏能否创造新的专业能力？

| EN | 中文 |
| --- | --- |
| **Hypothesis.** A student built from several teachers exceeds each of them in a narrow field at equal serving cost. | **假设。** 由多位教师培养的学生，在服务成本相等时，于某个窄领域超过其中每一位教师。 |
| **Present basis.** Published methods [30–34]. Pipelines and small tensor tests at OneAI Labs [Research]. No real merge. | **现有依据。** 已发表的方法 [30–34]。OneAI Labs 的流程代码与小型张量测试 [研发中]。没有真实合并。 |
| **Main obstacle.** Architectural mismatch, interference, licences and contaminated evaluation. | **主要障碍。** 架构不匹配、相互干扰、许可证与评测污染。 |
| **Method.** Compare routing, distillation, adapter composition and merging under one protocol. | **方法。** 在同一方案下比较路由、蒸馏、适配器组合与合并。 |
| **Experiment.** Three fields, five seeds, frozen held-out sets and a general-ability regression suite. | **实验。** 三个领域、五个随机种子、冻结的留出集，以及一套通用能力回归测试。 |
| **Baselines.** Best single teacher, fine-tuning alone, the unmodified student. | **基线。** 最好的单个教师、单纯微调、未改动的学生。 |
| **Measures.** Field performance, general regression, calibration, cost. | **指标。** 领域表现、通用能力退化、校准、成本。 |
| **Failure.** No arm beats fine-tuning alone, or general ability falls beyond the declared limit. | **失败条件。** 没有任何一组胜过单纯微调，或通用能力下降超出声明的界限。 |
| **Independent verification.** Field experts outside the project grade blind. | **独立验证。** 由项目之外的领域专家盲评。 |
| **Safety boundary.** Derivative rights confirmed; safety evaluation repeated after every merge. | **安全边界。** 确认衍生权利；每次合并后重新进行安全评测。 |
| **Long-term value.** Specialised capability without training from the beginning. | **长期价值。** 不必从头训练就获得专业能力。 |

## RQ 06. Does a unified runtime improve complex work?

统一运行时是否改善复杂工作？

| EN | 中文 |
| --- | --- |
| **Hypothesis.** Shared state, recovery and verification raise completion of long tasks at comparable cost. | **假设。** 在成本相当时，共享状态、恢复与验证能提高长任务的完成率。 |
| **Present basis.** TheOne, OneMission and OneClaw as implemented [Implemented]; a partial production record of their interfaces. | **现有依据。** 已实现的 TheOne、OneMission 与 OneClaw [已实现]；关于其接口的部分生产记录。 |
| **Main obstacle.** Coordination overhead and correlated failure. | **主要障碍。** 协调开销与相关性失效。 |
| **Method.** Same tasks, models and budgets with features removed one at a time; injected faults. | **方法。** 任务、模型、预算均相同，逐一移除功能；注入故障。 |
| **Experiment.** One hundred multi-day tasks across coding, research and operations. | **实验。** 一百项跨多日的任务，涵盖编程、研究与运营。 |
| **Baselines.** The same models with a conventional agent framework; a skilled person with ordinary tools. | **基线。** 相同模型配合常规智能体框架；使用普通工具的熟练人员。 |
| **Measures.** Externally verified completion, recovery rate, human minutes, total cost. | **指标。** 经外部验证的完成率、恢复率、人工分钟数、总成本。 |
| **Failure.** No gain in verified completion, or gain explained entirely by added budget. | **失败条件。** 已验证完成率没有提高，或提高完全可以由增加的预算解释。 |
| **Independent verification.** Outside assessors with access to artefacts and not to system identity. | **独立验证。** 外部评估者能看到制品，但不知道出自哪个系统。 |
| **Safety boundary.** Reversible sandboxes; human approval for external effects. | **安全边界。** 可撤回的沙箱；外部影响须经人批准。 |
| **Long-term value.** Establishes whether an intelligence operating system is a real category. | **长期价值。** 确定“智能操作系统”是否是一个真实的类别。 |

## RQ 07. Can world models improve prediction and decisions in real environments?

世界模型能否在真实环境中改进预测与决策？

| EN | 中文 |
| --- | --- |
| **Hypothesis.** Hybrid world models give calibrated forecasts that change decisions for the better. | **假设。** 混合世界模型给出经过校准的预测，并使决策变得更好。 |
| **Present basis.** Bounded explicit simulation in OneMind [Research]; uncalibrated project forecasting in Construction Twin [Implemented]. | **现有依据。** OneMind 中有界的显式仿真 [研发中]；Construction Twin 中未经校准的项目预测 [已实现]。 |
| **Main obstacle.** Sparse outcomes, confounding and change over time. | **主要障碍。** 结果稀少、混杂因素，以及随时间变化。 |
| **Method.** Prospective forecasting with locked predictions. | **方法。** 前瞻性预测，预测一经作出即锁定。 |
| **Experiment.** Twenty or more real construction projects followed for at least six months. | **实验。** 二十个以上真实工程项目，至少跟踪六个月。 |
| **Baselines.** Planner judgement; critical-path simulation; a simple statistical trend. | **基线。** 计划人员的判断；关键路径仿真；简单统计趋势。 |
| **Measures.** Proper scoring rules, calibration, decision value judged by project teams. | **指标。** 恰当评分规则、校准、由项目团队评定的决策价值。 |
| **Failure.** No improvement on the simple trend, or intervals that miss their stated coverage. | **失败条件。** 没有优于简单趋势，或区间达不到所声明的覆盖率。 |
| **Independent verification.** Predictions time-stamped with a third party before outcomes. | **独立验证。** 结果出现之前，由第三方为预测加盖时间戳。 |
| **Safety boundary.** Advisory only; no contractual use before calibration. | **安全边界。** 仅供参考；校准之前不得用于合同。 |
| **Long-term value.** Foresight that organisations can audit. | **长期价值。** 组织能够审计的预见力。 |

## RQ 08. Does virtual embodiment transfer to physical environments?

虚拟具身能否迁移到物理环境？

| EN | 中文 |
| --- | --- |
| **Hypothesis.** Policies and interaction skills learned virtually retain a predicted share of performance on hardware. | **假设。** 在虚拟环境中学到的策略与交互技能，在硬件上能保留预计比例的表现。 |
| **Present basis.** Published transfer methods [51–53]. No OneAI Labs robotics implementation [Long-term research]. | **现有依据。** 已发表的迁移方法 [51–53]。OneAI Labs 没有机器人实现 [长期研究]。 |
| **Main obstacle.** Contact physics, sensing noise and rare events. | **主要障碍。** 接触物理、传感噪声与罕见事件。 |
| **Method.** Randomised simulation, system identification and staged transfer. | **方法。** 随机化仿真、系统辨识与分阶段迁移。 |
| **Experiment.** One commercial arm, ten manipulation tasks, 1,000 trials per condition. | **实验。** 一条商用机械臂，十项操作任务，每种条件 1,000 次试验。 |
| **Baselines.** Scripted control; a policy trained on real data only. | **基线。** 脚本控制；只用真实数据训练的策略。 |
| **Measures.** Success, the error of predicted transfer, interventions, protective stops. | **指标。** 成功率、迁移预测误差、人工介入次数、保护性停机次数。 |
| **Failure.** Predicted and observed success differ by more than ten points on most tasks. | **失败条件。** 在多数任务上，预测成功率与观测成功率相差超过十个百分点。 |
| **Independent verification.** Trials repeated in a partner laboratory. | **独立验证。** 在合作实验室重复试验。 |
| **Safety boundary.** Caged cell, limited force, independent protection and a physical emergency stop. | **安全边界。** 围栏单元、受限的力、独立保护与物理急停。 |
| **Long-term value.** A measured bridge between digital and physical intelligence. | **长期价值。** 在数字智能与物理智能之间架起一座经过测量的桥。 |

## RQ 09. Can the manufacturing loop produce sustained, independently verified progress?

制造闭环能否产生持续的、经独立验证的进步？

| EN | 中文 |
| --- | --- |
| **Hypothesis.** Repeated governed cycles yield improvements that replicate, at a rate bounded by verification (Conjecture 1). | **假设。** 反复运行的受治理周期能产生可以复现的改进，其速率受验证限制（猜想 1）。 |
| **Present basis.** Separate parts of the loop [Implemented] [Research]. No complete successful cycle. | **现有依据。** 闭环的各个部分 [已实现] [研发中]。没有完整的成功周期。 |
| **Main obstacle.** False gains, leakage and the cost of verification. | **主要障碍。** 虚假增益、泄漏与验证成本。 |
| **Method.** Hold verification capacity fixed and vary the generation rate; then reverse. | **方法。** 固定验证能力，改变生成速率；然后反过来。 |
| **Experiment.** Twelve consecutive cycles with a frozen outer evaluation used only at the end. | **实验。** 连续十二个周期，外层评测冻结，只在最后使用。 |
| **Baselines.** A human-led team with the same budget; random selection of candidates. | **基线。** 预算相同、由人主导的团队；随机选择候选。 |
| **Measures.** Replicated improvements per cycle, false-promotion rate, verification debt. | **指标。** 每个周期中可复现的改进数、错误晋级率、验证债务。 |
| **Failure.** Cumulative gain vanishes on the outer evaluation. The conjecture itself fails if replicated gains scale with generation alone. | **失败条件。** 累计增益在外层评测上消失。如果可复现的增益仅随生成增长，则猜想本身被推翻。 |
| **Independent verification.** The outer evaluation is owned by a separate institution. | **独立验证。** 外层评测由另一家机构掌握。 |
| **Safety boundary.** Human release; no growth in permission; tested rollback. | **安全边界。** 由人发布；许可不增长；回滚经过测试。 |
| **Long-term value.** Evidence on the most consequential question in the programme. | **长期价值。** 为纲领中后果最重大的问题提供证据。 |

## RQ 10. Does open infrastructure support reuse of capability across industries?

开放基础设施能否支持跨行业的能力复用？

| EN | 中文 |
| --- | --- |
| **Hypothesis.** A shared core reduces the effort of entering a new industry without reducing verified yield. | **假设。** 共享核心能减少进入新行业的投入，而不降低已验证产出。 |
| **Present basis.** Three first-party directions that share some services [Implemented]. Reuse has not been measured. | **现有依据。** 三个自营方向共享部分服务 [已实现]。复用程度尚未测量。 |
| **Main obstacle.** Domain specificity, regulation and differing definitions of success. | **主要障碍。** 领域特殊性、监管，以及对成功的不同定义。 |
| **Method.** Comparative builds by outside teams with and without the core. | **方法。** 由外部团队分别在使用和不使用核心的条件下建造，加以比较。 |
| **Experiment.** Five industries, two teams in each, the same specification. | **实验。** 五个行业，每个行业两支团队，规格相同。 |
| **Baselines.** General cloud services and open-source frameworks. | **基线。** 通用云服务与开源框架。 |
| **Measures.** Share of core used unchanged, effort to acceptance, verified yield, cost of leaving. | **指标。** 原样使用的核心占比、直到验收的投入、已验证产出、离开的成本。 |
| **Failure.** Less than 30% of the system comes from the core, or no saving in effort. | **失败条件。** 来自核心的部分不足系统的 30%，或投入没有减少。 |
| **Independent verification.** Acceptance by industry bodies or customers. | **独立验证。** 由行业机构或客户验收。 |
| **Safety boundary.** Domain professionals hold final authority; local law applies. | **安全边界。** 领域专业人员拥有最终决定权；适用当地法律。 |
| **Long-term value.** Tests whether One Core. Infinite Industries. is a fact or a wish. | **长期价值。** 检验 One Core. Infinite Industries. 是事实还是愿望。 |

# Eight stages / 八个阶段

## Stage I. Digital Intelligence

数字智能

| EN | 中文 |
| --- | --- |
| **Strategic goal.** Dependable goals, memory, action and verification for digital work. Entered [Implemented]. | **战略目标。** 在数字工作中做到可靠的目标、记忆、行动与验证。已进入 [已实现]。 |
| **Technical dependencies.** Model access, durable state, scoped authority and a separate verifier. | **技术依赖。** 模型接入、持久状态、限定范围的权限，以及独立的验证器。 |
| **Core scientific question.** Does organised cognition raise verified yield at equal budget (H1)? | **核心科学问题。** 在相等预算下，有组织的认知能否提高已验证产出（H1）？ |
| **Entry conditions.** Met: working systems with retained records. | **进入条件。** 已满足：系统可以运行，并有留存记录。 |
| **Acceptance evidence.** Externally judged completion on held-out tasks, and months of operation with published failures. | **验收证据。** 由外部评判的留出任务完成率，以及附有公开故障记录的数月运行。 |
| **Safety boundary.** The three separations are in force, and consequential actions are approved by people. | **安全边界。** 三重分离生效，有后果的行动由人批准。 |
| **Failure and stopping.** If a single model matches the whole at equal cost, keep governance and drop the cognitive claim. | **失败与停止。** 如果单个模型以相等成本追平整体，则保留治理，放弃认知主张。 |

## Stage II. Autonomous Intelligence Manufacturing

自主智能制造

| EN | 中文 |
| --- | --- |
| **Strategic goal.** A closed loop from a real need to a released software or model capability. | **战略目标。** 从真实需求到软件或模型能力发布的闭环。 |
| **Technical dependencies.** Stage I verification, an asset registry with rights, AI Recycle OS and OneForge. | **技术依赖。** 阶段 I 的验证能力、附有权利信息的资产登记、AI Recycle OS 与 OneForge。 |
| **Core scientific question.** Can infrastructure pass one generation of the Generation Test (H3)? | **核心科学问题。** 基础设施能否通过一代创生检验（H3）？ |
| **Entry conditions.** A sealed evaluation base of useful size, and all loop interfaces working. | **进入条件。** 规模足够的封存评测基础，以及全部闭环接口可用。 |
| **Acceptance evidence.** One complete cycle with a credible gain, replicated by a second party. | **验收证据。** 一个完整周期，取得可信增益，并由第二方复现。 |
| **Safety boundary.** No self-promotion, disclosed numbers of attempts and cleared rights. | **安全边界。** 不得自行晋级，公开尝试次数，权利清楚。 |
| **Failure and stopping.** Twelve honest cycles without a replicated gain. | **失败与停止。** 十二个如实完成的周期仍没有可复现的增益。 |

## Stage III. Autonomous Computing Intelligence

自主计算智能

| EN | 中文 |
| --- | --- |
| **Strategic goal.** Systems that measure, optimise and explain their own computation. | **战略目标。** 能够测量、优化并解释自身计算的系统。 |
| **Technical dependencies.** OneGPU with exact reference execution, OneYi and stable workload definitions. | **技术依赖。** 具备精确参考执行的 OneGPU、OneYi，以及稳定的工作负载定义。 |
| **Core scientific question.** Do discovered improvements transfer to new machines (H2)? | **核心科学问题。** 所发现的改进能否迁移到新的机器（H2）？ |
| **Entry conditions.** Numerical acceptance in place on at least two vendors' devices. | **进入条件。** 至少在两家厂商的设备上建立数值验收。 |
| **Acceptance evidence.** Gains at equal accuracy reproduced by others on several devices. | **验收证据。** 在同等精度下，由他人在多种设备上复现的增益。 |
| **Safety boundary.** Approved limits, default settings unchanged without consent and automatic return to the baseline. | **安全边界。** 批准的限额，未经同意不改变默认设置，自动退回基线。 |
| **Failure and stopping.** A median gain below 3% on most devices after correction. | **失败与停止。** 校正之后，多数设备上的增益中位数低于 3%。 |

## Stage IV. AI-Native Computing Machines

AI 原生计算机器

| EN | 中文 |
| --- | --- |
| **Strategic goal.** A machine organised around verified goals: the early steps of OneComputer Ω. | **战略目标。** 围绕已验证目标组织的机器，即 OneComputer Ω 的最初几步。 |
| **Technical dependencies.** Stages I and III, efficient local models and a small trusted kernel. | **技术依赖。** 阶段 I 与 III、高效的本地模型，以及小型可信内核。 |
| **Core scientific question.** Does organising a computer by goals give people more capability and no less control? | **核心科学问题。** 按目标组织计算机，能否使人能力更强而控制不减？ |
| **Entry conditions.** An operating layer proven in long use on commercial hardware. | **进入条件。** 在商用硬件上经长期使用检验的操作层。 |
| **Acceptance evidence.** Independent user studies, and energy measured per verified result. | **验收证据。** 独立的用户研究，以及每个已验证结果的实测能耗。 |
| **Safety boundary.** Local by default, visible delegation and full use possible with cognition off. | **安全边界。** 默认本地，委托可见，关闭认知后仍可完整使用。 |
| **Failure and stopping.** An ordinary computer with good software serves people equally well. | **失败与停止。** 装有优秀软件的普通计算机同样能很好地服务于人。 |

## Stage V. Embodied and Physical Intelligence

具身与物理智能

| EN | 中文 |
| --- | --- |
| **Strategic goal.** From virtual presence through simulation to bounded robotic work. | **战略目标。** 从虚拟在场，经仿真，走向有界的机器人工作。 |
| **Technical dependencies.** Stage I, calibrated world models, real-time control and certified protection. | **技术依赖。** 阶段 I、校准的世界模型、实时控制与经认证的保护。 |
| **Core scientific question.** Can the loss between simulation and reality be predicted (H5)? | **核心科学问题。** 仿真与现实之间的损失能否预测（H5）？ |
| **Entry conditions.** Digital humans that disclose what they are, and a laboratory partner with safety competence. | **进入条件。** 公开表明自身性质的数字人，以及具备安全能力的实验室合作伙伴。 |
| **Acceptance evidence.** Predicted and observed success agree within ten points on real hardware. | **验收证据。** 在真实硬件上，预测成功率与观测成功率相差不超过十个百分点。 |
| **Safety boundary.** Independent protection, physical emergency stop, human takeover and a named operator. | **安全边界。** 独立保护、物理急停、人类接管与具名操作者。 |
| **Failure and stopping.** Any injury, or prediction errors that do not shrink with feedback. | **失败与停止。** 发生任何伤害，或预测误差不随反馈缩小。 |

## Stage VI. Autonomous Physical Manufacturing

自主物理制造

| EN | 中文 |
| --- | --- |
| **Strategic goal.** Flexible production whose inspection and records are as strong as its output. | **战略目标。** 检验与记录和产出同样过硬的柔性生产。 |
| **Technical dependencies.** Stages III and V, evidence-carrying twins and industrial partners; OneChip only if its case is made. | **技术依赖。** 阶段 III 与 V、承载证据的孪生与工业伙伴；OneChip 仅在理由成立时纳入。 |
| **Core scientific question.** Can variety rise while verified quality stays constant? | **核心科学问题。** 能否在已验证质量不变的条件下增加多样性？ |
| **Entry conditions.** A bounded process with known failure modes and separate inspection. | **进入条件。** 失效模式已知、检验相互独立的有界工艺。 |
| **Acceptance evidence.** Independently inspected defects, energy and scrap, compared with a conventional line. | **验收证据。** 经独立检验的缺陷、能耗与废料，并与常规产线比较。 |
| **Safety boundary.** Material and energy budgets outside the planner, and a halt within a known time. | **安全边界。** 材料与能源预算独立于规划系统，并能在已知时间内停线。 |
| **Failure and stopping.** Traceability is lost, or people's working conditions become worse. | **失败与停止。** 失去可追溯性，或人的工作条件变差。 |

## Stage VII. Open Intelligence and Industrial Ecosystems

开放智能与产业生态

| EN | 中文 |
| --- | --- |
| **Strategic goal.** An ecosystem in which others create what we could not. | **战略目标。** 让他人能够创造我们创造不了的东西的生态。 |
| **Technical dependencies.** Stage I, stable contracts, portable evidence and part of Stage II. | **技术依赖。** 阶段 I、稳定的契约、可携带的证据，以及阶段 II 的一部分。 |
| **Core scientific question.** How much of a shared core transfers between industries? | **核心科学问题。** 共享核心有多少能在行业之间迁移？ |
| **Entry conditions.** At least one industry system built by a partner. | **进入条件。** 至少一个由伙伴建造的行业系统。 |
| **Acceptance evidence.** Independent builders succeed without our staff and can leave with their records. | **验收证据。** 独立建造者在没有我们人员参与的情况下取得成功，并能带着记录离开。 |
| **Safety boundary.** Local law, domain responsibility and the right to exit. | **安全边界。** 当地法律、领域责任与退出权。 |
| **Failure and stopping.** Less than 30% of a new system comes from the core unchanged. | **失败与停止。** 新系统中原样来自核心的部分不足 30%。 |

## Stage Ω. Connected Civilization

连接的文明

| EN | 中文 |
| --- | --- |
| **Strategic goal.** Intelligence that strengthens the connections people choose [Ultimate vision]. | **战略目标。** 使人所选择的连接更加牢固的智能 [终极愿景]。 |
| **Technical dependencies.** None is sufficient. Every earlier stage can help or harm. | **技术依赖。** 没有哪一项足够。此前每个阶段都可能有益，也可能有害。 |
| **Core scientific question.** Can many centres cooperate without one centre of command? | **核心科学问题。** 多个中心能否在没有单一指挥中心的情况下合作？ |
| **Entry conditions.** None. It can be practised now, on a small scale. | **进入条件。** 无。现在就可以从小处实践。 |
| **Acceptance evidence.** The judgement of those who live with the result. | **验收证据。** 与结果共同生活的人所作的评判。 |
| **Safety boundary.** The test of legitimate connection in Chapter 28. | **安全边界。** 第 28 章所述正当连接的检验。 |
| **Failure and stopping.** There is no completion. It fails wherever connection becomes control. | **失败与停止。** 没有完成之时。凡连接变成控制之处，它就失败了。 |
