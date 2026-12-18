# Change log, Version 3.0 to Version 4.0 / 3.0 版至 4.0 版变更记录

Version 3.0 (18 December 2026) is kept complete and unchanged. 3.0 版完整保留，未作改动。

## Extent / 规模

| | V3.0 | V4.0 |
| --- | --- | --- |
| Parts / 篇 | 6 | 6 |
| Chapters / 章 | 24 | 28 |
| Appendices / 附录 | 7 | 8 |
| Figures / 图 | 25 | 33 |
| References / 参考文献 | 69 | 110 |
| Text blocks per language / 每种语言的文本块 | 947 | 1,513 |
| Pages, English / 英文页数 | 91 | 127 |
| Pages, Chinese / 中文页数 | 81 | 117 |

## Upgrade matrix / 升级矩阵

| Area / 领域 | V3.0 | V4.0 | Place / 位置 |
| --- | --- | --- | --- |
| Central proposition / 核心命题 | Governed evolution | Autonomous Intelligence Genesis, stated as a research programme that can fail / 自主智能创生，作为可以失败的研究纲领 | Ch. 05 |
| Hypotheses / 假设 | One hypothesis, one conjecture | Five named hypotheses, each with a refutation condition / 五个假设，各有证伪条件 | Ch. 06, 11, 17, 20, 23; App. B |
| Framework / 框架 | Six capacities | Six capacities kept, six engineering dimensions added and marked as our own framework / 保留六种能力，增加六个工程维度 | Ch. 06 |
| World landscape / 全球图景 | Absent | Six directions, dated sources, and what each leaves open / 六个方向，注明来源日期 | Ch. 03 |
| Engines / 引擎 | Described one by one | Roles, boundaries, and a matrix of 18 exchanges with the state of each / 职责、边界与十八项交换的状态 | Ch. 07 |
| OneYi | Optimiser for kernels | General optimisation programme, kept separate from its cultural source / 通用优化研究项目，与文化来源分开 | Ch. 12 |
| Chips / 芯片 | Brief passage | OneChip as a route of ten steps, most of them unproved / 十个阶段的路线，大部分尚未得到证明 | Ch. 13 |
| OneComputer Ω | One chapter | A strategy of its own in two chapters, seven layers, staged route / 独立战略，两章，七个层次 | Ch. 14, 15 |
| Creation / 创造 | Regeneration and manufacture | Software, Model and Computing Genesis, and the twelve-step loop / 软件、模型与计算创生，十二步闭环 | Ch. 16 to 19 |
| Evolution / 进化 | Verification-bounded conjecture | Conjecture kept, with verification debt made countable / 保留猜想，验证债务可以计数 | Ch. 20 |
| Physical world / 物理世界 | Robotics, manufacturing | Six levels, the digital–physical loop and H5 / 六个层级、数字—物理闭环与 H5 | Ch. 21 to 23 |
| Roadmap / 路线图 | Eight horizons | Eight stages with question, entry condition, evidence, safety limit and stopping rule / 八个阶段，含进入条件与停止规则 | Ch. 27 |
| Evidence / 证据 | Evidence matrix | Registry of 30 claims with 20 fields, gaps shown / 30 条、20 个字段的登记表，如实标出缺口 | App. C; registry |

Appendix H of the paper gives the correspondence chapter by chapter. 逐章对应关系见白皮书附录 H。

## Kept without change / 未改动的内容

The definition of intelligence and verified yield, the three separations, Conjecture 1, the Generation Test, the autonomy ceiling, the ten research questions with their numbers, the six maturity labels, and the official brand lines.

智能与已验证产出的定义、三重分离、猜想 1、创生检验、自主权上限、十个研究问题及其编号、六种成熟度标签，以及官方品牌用语。

## Negative results added / 新增的否定结果

- OneGPU: tests of one circuit unit caught only 4 of 10 injected errors. / 某电路单元的测试只检出 10 处注入错误中的 4 处。
- OneYi: a fuller record of versions 4 to 6 losing to a simple control. / 更完整地记录第 4 至 6 版输给简单对照。
- TheOne: a self-review step lowered a score from 21 to 19 and was rolled back. / 自我审查步骤使得分由 21 降至 19，已回滚。
- OneMind: in a world-model diagnostic the model scored 12 of 36, below a fixed guess at 31. / 世界模型诊断中，模型 36 题答对 12 题，低于固定先验的 31 题。
- OneAI Trading OS: backtests show no advantage after costs. / 回测扣除成本后没有优势。
- Others' work: an outside analysis rejected the new materials claimed by an autonomous laboratory. / 外部分析否定了某自主实验室宣称的新材料。

## Build changes / 构建变更

The parser accepts three-digit citations, Appendix H, hypothesis links and two new block types. The build scripts take `EDITION=v4`. Without it they still build Version 3.0. The regenerated V3.0 figures are identical to the published ones.
