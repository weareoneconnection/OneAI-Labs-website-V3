# Technical Evidence Registry, Version 4.0 / 技术证据登记表 4.0 版

Public edition. Most OneAI Labs repositories are private, so repository paths, commits, source files, tests and experiment identifiers of private projects are withheld here and kept in an internal copy.

公开版。OneAI Labs 的多数代码仓库是私有的，本表不列出私有项目的仓库路径、提交、源文件、测试与实验标识；这些信息保存在内部副本中。

Reviewed on 18 and 19 December 2026 by reading code, records and automation status at the named commits. **No experiment was re-run, and no entry has been confirmed by an outside party.** "Not recorded (gap)" marks a gap in the evidence. It has not been filled by inference. Passing automated checks is not acceptance in operation, a simulation is not hardware, and a signature shows who signed and not that a statement is true.

本表于 2026 年 12 月 18 日与 19 日，通过阅读指定提交上的代码、记录与自动化状态整理而成。**没有重新运行任何实验，也没有任何条目经外部确认。** “Not recorded (gap)”（未记录）表示证据缺口，未以推断补全。

Entries: 30. Verified existing capability: 6. Implemented, pending acceptance: 6. Active research: 17. Long-term research: 1. Every entry has the twenty fields required by Appendix C of the white paper. A spreadsheet copy with the same content is in `technical-evidence-registry.csv`.

| ID | System | Claim / 主张 | Label |
| --- | --- | --- | --- |
| TER-01 | OneForge | A trained candidate that scored below production was rejected, and production did not change<br>得分低于生产版本的训练候选被拒绝，生产版本未变 | Verified existing capability |
| TER-02 | OneForge | Invoice adapter rose from 0.9857 to 1.0000 and remains a candidate<br>发票适配器由 0.9857 升至 1.0000，仍为候选 | Active research |
| TER-03 | TheOne, OneClaw, OneField, OneForge, OneAI Core | Four interfaces of the learning loop have carried production records<br>学习闭环的四个接口传送过生产记录 | Verified existing capability |
| TER-04 | OneForge | The requester of a promotion cannot approve it<br>晋级的申请者不能自行批准 | Verified existing capability |
| TER-05 | OneGPU | Single request 60.5 against 61.7 tok/s; prompt reading 1691 against 1784 tok/s<br>单请求 60.5 对 61.7 tok/s；读取提示词 1691 对 1784 tok/s | Verified existing capability |
| TER-06 | OneGPU | Eight concurrent requests: 301.7 against 200.0 tok/s<br>八路并发：301.7 对 200.0 tok/s | Verified existing capability |
| TER-07 | OneGPU | Jobs per token fell from 615 to 364 with bit-identical output<br>每词元作业数由 615 减至 364，输出逐位相同 | Verified existing capability |
| TER-08 | OneGPU | Accurate mode reads prompts about 1.5 times as fast as exact mode<br>准确模式读取提示词约为精确模式的 1.5 倍 | Active research |
| TER-09 | OneGPU / OneISA | Simulated cores agree with the reference; 58 of 59 injected faults caught<br>仿真处理器核与参考一致；59 处注入故障检出 58 处 | Active research |
| TER-10 | OneGPU / OneISA | A design synthesises to a generic netlist of 76,096 cells<br>一份设计综合为 76,096 个单元的通用网表 | Active research |
| TER-11 | OneGPU | Negative: tests of one circuit unit caught 4 of 10 injected errors, and some testbenches had been failing in automation<br>否定结果：某单元的测试只检出 10 处注入错误中的 4 处，部分测试台曾在自动化中失败 | Active research |
| TER-12 | OneYi | Negative: two kernel settings were 9.35% and 4.82% faster and were refused<br>否定结果：两种配置快 9.35% 与 4.82%，仍被拒绝 | Active research |
| TER-13 | OneYi | Early version found the exact optimum in 73% and 94% of synthetic runs at 12 and 24 measurements<br>早期版本以 12 与 24 次测量，在合成运行中找到最优解的比例为 73% 与 94% | Active research |
| TER-14 | OneYi | Negative: versions 4 to 6 lost to a simple Gaussian-process control, and version 6 recovered 0.64% of true interactions<br>否定结果：第 4 至 6 版输给简单高斯过程对照，第 6 版仅找回 0.64% 的真实相互作用 | Active research |
| TER-15 | OneMind | Peer review with calculation raised 16 to 24 of 80<br>同伴复核加计算使 80 题中的正确数由 16 升至 24 | Active research |
| TER-16 | OneMind | Negative: a prompt revision raised 199 to 240 of 504 and lost all 108 contradictions, and was not adopted<br>否定结果：提示词修订使 504 题由 199 升至 240，但丢失全部 108 个矛盾识别，未采用 | Active research |
| TER-17 | OneMind | Negative: scheduling pilots solved 0 and 1 of 30<br>否定结果：排程试验 30 题分别答对 0 与 1 题 | Active research |
| TER-18 | OneMind | World-model diagnostic: model 12, fixed prior 31, planner 36 of 36<br>世界模型诊断：36 题中模型 12、固定先验 31、规划器 36 | Active research |
| TER-19 | TheOne | Negative: self-review lowered 21 to 19 and was rolled back; independent review +0.50, interval −0.50 to +1.83, not merged<br>否定结果：自我审查由 21 降至 19 并回滚；独立审查 +0.50，区间 −0.50 至 +1.83，未合并 | Active research |
| TER-20 | TheOne | A separately administered verifier signs receipts with its own key<br>单独管理的验证服务以自有密钥签发收据 | Implemented, pending acceptance |
| TER-21 | OneClaw | Own engine solved 21 of 24 tasks at the lowest cost; outside engines solved 23 and 24<br>自有引擎以最低成本完成 24 项任务中的 21 项；外部引擎完成 23 与 24 项 | Active research |
| TER-22 | AI Recycle OS | An isolated worker runs a candidate and signs the result<br>隔离执行者运行候选并签署结果 | Implemented, pending acceptance |
| TER-23 | AI Recycle OS | Weight arithmetic has run on small synthetic tensors; no real large-model merge<br>权重算术只在小型合成张量上运行；没有真实大模型合并 | Active research |
| TER-24 | OneField | Knowledge is read under consent, and a revocation during transfer voids the read<br>知识在同意之下读取，传输中撤销则读取无效 | Implemented, pending acceptance |
| TER-25 | OneMission | Missions are durable and an assignment does not carry authority<br>使命可持久保存，分派不附带权限 | Implemented, pending acceptance |
| TER-26 | OneAI Digital Human | Median 2.9 s and 95th percentile 4.0 s to first audio; interruption within 9 ms<br>首段音频中位数 2.9 秒、95 分位 4.0 秒；打断在 9 毫秒内 | Active research |
| TER-27 | OneAI Construction Twin | Links building models, schedules and evidence, with an uncalibrated risk heuristic<br>连接建筑模型、进度与证据；风险为未校准的启发式 | Implemented, pending acceptance |
| TER-28 | OneAI Trading OS | Negative: backtests of both live engines show no advantage after costs; orders are simulated by default<br>否定结果：两个实盘引擎的回测在扣除成本后没有优势；默认模拟下单 | Active research |
| TER-29 | OneVideo | Several acceptance milestones have not been passed<br>若干验收里程碑尚未通过 | Implemented, pending acceptance |
| TER-30 | OneComputer Ω, OneChip, OneRobot Ω, OneFactory Ω | Research concepts with no product or prototype<br>研究概念，没有产品，也没有原型 | Long-term research |

## TER-01: A trained candidate that scored below production was rejected, and production did not change

得分低于生产版本的训练候选被拒绝，生产版本未变

| Field | Record |
| --- | --- |
| Claim ID | TER-01 |
| System | OneForge |
| Capability | Governed training and release |
| Repository | Private; withheld (internal copy) |
| Commit SHA | Private; withheld (internal copy) |
| Source file | Private; withheld (internal copy) |
| Test script | Private; withheld (internal copy) |
| Experiment ID | Private; withheld (internal copy) |
| Runtime environment | Managed Kubernetes, two-node CUDA QLoRA, 100 steps, 1437.8 s |
| Hardware | 2 cloud nodes, one NVIDIA T4 each |
| Model version | Qwen3-8B with adapter |
| Baseline | Production adapter v11: 0.6283 |
| Evaluation data set | 50 governance cases; data set version and digest recorded |
| Resource budget | Platform estimate CNY 14.38, excluding failed attempts and standing costs |
| Raw results | Adapter and log digests recorded; objects not re-read in this review |
| Limitations | One run, one adapter. Shows refusal, not the ability to improve a model |
| Verification method | Same harness before and after; digests re-read by the project |
| Maturity label | Verified existing capability |
| Independent replication | None |
| Evidence date | 2026-08-27 |

## TER-02: Invoice adapter rose from 0.9857 to 1.0000 and remains a candidate

发票适配器由 0.9857 升至 1.0000，仍为候选

| Field | Record |
| --- | --- |
| Claim ID | TER-02 |
| System | OneForge |
| Capability | Multimodal training |
| Repository | Private; withheld (internal copy) |
| Commit SHA | Private; withheld (internal copy) |
| Source file | Private; withheld (internal copy) |
| Test script | Private; withheld (internal copy) |
| Experiment ID | Private; withheld (internal copy) |
| Runtime environment | 4-bit QLoRA, 30 steps, 950.3 s |
| Hardware | One NVIDIA T4 |
| Model version | Qwen2.5-VL-3B-Instruct |
| Baseline | Same model before training: 0.9857 |
| Evaluation data set | 100 training and 30 sealed cases, all synthetic |
| Resource budget | Recorded by platform; amount not used here |
| Raw results | Manifest digest recorded; objects not re-read in this review |
| Limitations | Near saturation. No customer invoices, approval, shadow or canary |
| Verification method | Sealed set scored before and after. Developer-run and developer-scored |
| Maturity label | Active research |
| Independent replication | None |
| Evidence date | 2026-09-10 |

## TER-03: Four interfaces of the learning loop have carried production records

学习闭环的四个接口传送过生产记录

| Field | Record |
| --- | --- |
| Claim ID | TER-03 |
| System | TheOne, OneClaw, OneField, OneForge, OneAI Core |
| Capability | Cross-system integration |
| Repository | Private; withheld (internal copy) |
| Commit SHA | Private; withheld (internal copy) |
| Source file | Private; withheld (internal copy) |
| Test script | Not recorded (gap) |
| Experiment ID | Private; withheld (internal copy) |
| Runtime environment | Not recorded (gap) |
| Hardware | Not recorded (gap) |
| Model version | Not applicable |
| Baseline | Not applicable |
| Evaluation data set | One approved sample on the last interface |
| Resource budget | Not applicable |
| Raw results | Summary table only; underlying receipts were not available to this review |
| Limitations | Shows connection, not learning. Two more interfaces are coded and not used |
| Verification method | Reading of the project record |
| Maturity label | Verified existing capability |
| Independent replication | None |
| Evidence date | 2026-09-10 |

## TER-04: The requester of a promotion cannot approve it

晋级的申请者不能自行批准

| Field | Record |
| --- | --- |
| Claim ID | TER-04 |
| System | OneForge |
| Capability | Separation of duties |
| Repository | Private; withheld (internal copy) |
| Commit SHA | Private; withheld (internal copy) |
| Source file | Private; withheld (internal copy) |
| Test script | Private; withheld (internal copy) |
| Experiment ID | Not applicable |
| Runtime environment | Python test suite |
| Hardware | Not applicable |
| Model version | Not applicable |
| Baseline | Not applicable |
| Evaluation data set | Not applicable |
| Resource budget | Not applicable |
| Raw results | Earlier project test records. The automated workflow fails before running tests, so there is no current automated proof |
| Limitations | Test evidence depends on local runs by the developers |
| Verification method | Code read in this review; tests not re-run |
| Maturity label | Verified existing capability |
| Independent replication | None |
| Evidence date | 2026-11-03 (commit) |

## TER-05: Single request 60.5 against 61.7 tok/s; prompt reading 1691 against 1784 tok/s

单请求 60.5 对 61.7 tok/s；读取提示词 1691 对 1784 tok/s

| Field | Record |
| --- | --- |
| Claim ID | TER-05 |
| System | OneGPU |
| Capability | Local inference |
| Repository | Private; withheld (internal copy) |
| Commit SHA | Private; withheld (internal copy) |
| Source file | Private; withheld (internal copy) |
| Test script | Private; withheld (internal copy) |
| Experiment ID | Private; withheld (internal copy) |
| Runtime environment | Metal, high-performance policy, 16-bit cache |
| Hardware | Apple M5 Pro, 24 GB |
| Model version | Qwen3-8B, 4-bit |
| Baseline | mlx-lm 0.31.3 |
| Evaluation data set | 256 generated tokens; 4K prompt |
| Resource budget | Not applicable |
| Raw results | Figures in report; raw timing files not located |
| Limitations | Best of several runs, about ±2%. One device, one model. Slower than the library on both |
| Verification method | Paired timing after numerical checks. Developer-run and developer-scored |
| Maturity label | Verified existing capability |
| Independent replication | None |
| Evidence date | 2026-12 |

## TER-06: Eight concurrent requests: 301.7 against 200.0 tok/s

八路并发：301.7 对 200.0 tok/s

| Field | Record |
| --- | --- |
| Claim ID | TER-06 |
| System | OneGPU |
| Capability | Batched decoding |
| Repository | Private; withheld (internal copy) |
| Commit SHA | Private; withheld (internal copy) |
| Source file | Private; withheld (internal copy) |
| Test script | Private; withheld (internal copy) |
| Experiment ID | Private; withheld (internal copy) |
| Runtime environment | Metal, high-performance policy |
| Hardware | Apple M5 Pro, 24 GB |
| Model version | Qwen3-8B, 4-bit |
| Baseline | mlx-lm 0.31.3; at four requests 180.0 against 177.2 |
| Evaluation data set | Synthetic concurrent load |
| Resource budget | Not applicable |
| Raw results | Figures in report; raw timing files not located |
| Limitations | Advantage appears at eight requests and is slight at four |
| Verification method | Batched output compared bit for bit with single output. Developer-run and developer-scored |
| Maturity label | Verified existing capability |
| Independent replication | None |
| Evidence date | 2026-12 |

## TER-07: Jobs per token fell from 615 to 364 with bit-identical output

每词元作业数由 615 减至 364，输出逐位相同

| Field | Record |
| --- | --- |
| Claim ID | TER-07 |
| System | OneGPU |
| Capability | Kernel fusion |
| Repository | Private; withheld (internal copy) |
| Commit SHA | Private; withheld (internal copy) |
| Source file | Private; withheld (internal copy) |
| Test script | Private; withheld (internal copy) |
| Experiment ID | Private; withheld (internal copy) |
| Runtime environment | Metal |
| Hardware | Apple M5 Pro, 24 GB |
| Model version | Qwen3-8B, 4-bit |
| Baseline | Previous OneGPU version |
| Evaluation data set | Greedy decoding |
| Resource budget | Not applicable |
| Raw results | 307 tests passed and 19 skipped, as reported |
| Limitations | Made by developers with coding agents. Not an autonomous discovery |
| Verification method | Bit comparison with the earlier version. Developer-run and developer-scored |
| Maturity label | Verified existing capability |
| Independent replication | None |
| Evidence date | 2026-12 |

## TER-08: Accurate mode reads prompts about 1.5 times as fast as exact mode

准确模式读取提示词约为精确模式的 1.5 倍

| Field | Record |
| --- | --- |
| Claim ID | TER-08 |
| System | OneGPU |
| Capability | Precision contract |
| Repository | Private; withheld (internal copy) |
| Commit SHA | Private; withheld (internal copy) |
| Source file | Private; withheld (internal copy) |
| Test script | Private; withheld (internal copy) |
| Experiment ID | Private; withheld (internal copy) |
| Runtime environment | Metal, 32-bit cache |
| Hardware | Apple M5 Pro, 24 GB |
| Model version | Qwen3-8B, 4-bit |
| Baseline | Exact mode, and a 64-bit reference on eleven prompts |
| Evaluation data set | 41 prompts, 656 points |
| Resource budget | Not applicable |
| Raw results | Tables in report |
| Limitations | One of 656 points over the limit in each run. Battery power and memory pressure; 1.45 to 1.70 |
| Verification method | Declared limits on error, divergence and changed choices. Developer-run and developer-scored |
| Maturity label | Active research |
| Independent replication | None |
| Evidence date | 2026-12 |

## TER-09: Simulated cores agree with the reference; 58 of 59 injected faults caught

仿真处理器核与参考一致；59 处注入故障检出 58 处

| Field | Record |
| --- | --- |
| Claim ID | TER-09 |
| System | OneGPU / OneISA |
| Capability | Circuit verification |
| Repository | Private; withheld (internal copy) |
| Commit SHA | Private; withheld (internal copy) |
| Source file | Private; withheld (internal copy) |
| Test script | Private; withheld (internal copy) |
| Experiment ID | Private; withheld (internal copy) |
| Runtime environment | Icarus Verilog 13.0 |
| Hardware | Simulation only |
| Model version | Not applicable |
| Baseline | C++ simulator |
| Evaluation data set | 3,000 random programs per core |
| Resource budget | None |
| Raw results | Summary in repository; logs not located |
| Limitations | The uncaught fault changed no observable behaviour. No FPGA or silicon |
| Verification method | Random differential testing and fault injection. Developer-run and developer-scored |
| Maturity label | Active research |
| Independent replication | None |
| Evidence date | 2026-12-08 |

## TER-10: A design synthesises to a generic netlist of 76,096 cells

一份设计综合为 76,096 个单元的通用网表

| Field | Record |
| --- | --- |
| Claim ID | TER-10 |
| System | OneGPU / OneISA |
| Capability | Generic synthesis |
| Repository | Private; withheld (internal copy) |
| Commit SHA | Private; withheld (internal copy) |
| Source file | Private; withheld (internal copy) |
| Test script | Private; withheld (internal copy) |
| Experiment ID | Private; withheld (internal copy) |
| Runtime environment | Yosys 0.33 on a hosted runner |
| Hardware | None |
| Model version | Not applicable |
| Baseline | None |
| Evaluation data set | None |
| Resource budget | None |
| Raw results | Workflow log read in this review |
| Limitations | No timing, power, area, bitstream or board |
| Verification method | Automated open-tool run. Developer-run and developer-scored |
| Maturity label | Active research |
| Independent replication | None |
| Evidence date | 2026-12-18 |

## TER-11: Negative: tests of one circuit unit caught 4 of 10 injected errors, and some testbenches had been failing in automation

否定结果：某单元的测试只检出 10 处注入错误中的 4 处，部分测试台曾在自动化中失败

| Field | Record |
| --- | --- |
| Claim ID | TER-11 |
| System | OneGPU |
| Capability | Test quality |
| Repository | Private; withheld (internal copy) |
| Commit SHA | Private; withheld (internal copy) |
| Source file | Private; withheld (internal copy) |
| Test script | Private; withheld (internal copy) |
| Experiment ID | Private; withheld (internal copy) |
| Runtime environment | RTL simulation |
| Hardware | Simulation only |
| Model version | Not applicable |
| Baseline | None |
| Evaluation data set | Ten mutations |
| Resource budget | None |
| Raw results | Analysis document |
| Limitations | Weak test suite. Different unit from TER-09 |
| Verification method | Mutation testing. Developer-run and developer-scored |
| Maturity label | Active research |
| Independent replication | None |
| Evidence date | 2026-12-16 |

## TER-12: Negative: two kernel settings were 9.35% and 4.82% faster and were refused

否定结果：两种配置快 9.35% 与 4.82%，仍被拒绝

| Field | Record |
| --- | --- |
| Claim ID | TER-12 |
| System | OneYi |
| Capability | Kernel search |
| Repository | Private; withheld (internal copy) |
| Commit SHA | Private; withheld (internal copy) |
| Source file | Private; withheld (internal copy) |
| Test script | Private; withheld (internal copy) |
| Experiment ID | Private; withheld (internal copy) |
| Runtime environment | Metal |
| Hardware | Apple M5 Pro, 24 GB |
| Model version | Qwen3-8B, 4-bit |
| Baseline | Current defaults and mlx-lm |
| Evaluation data set | 12 paired rounds each; wins 11 and 9 |
| Resource budget | Fixed number of rounds |
| Raw results | Tables in report |
| Limitations | Library timing drifted by more than the effect. Reference tokens disagreed |
| Verification method | Paired rounds and a promotion gate. Developer-run and developer-scored |
| Maturity label | Active research |
| Independent replication | None |
| Evidence date | 2026-12 |

## TER-13: Early version found the exact optimum in 73% and 94% of synthetic runs at 12 and 24 measurements

早期版本以 12 与 24 次测量，在合成运行中找到最优解的比例为 73% 与 94%

| Field | Record |
| --- | --- |
| Claim ID | TER-13 |
| System | OneYi |
| Capability | Discrete optimisation |
| Repository | Private; withheld (internal copy) |
| Commit SHA | Private; withheld (internal copy) |
| Source file | Private; withheld (internal copy) |
| Test script | Private; withheld (internal copy) |
| Experiment ID | Private; withheld (internal copy) |
| Runtime environment | Python |
| Hardware | CPU |
| Model version | Not applicable |
| Baseline | Random and simpler searches |
| Evaluation data set | Synthetic, 15 binary choices |
| Resource budget | 12 and 24 evaluations |
| Raw results | Tables in report |
| Limitations | Synthetic functions written by the developers |
| Verification method | Repeated seeds. Developer-run and developer-scored |
| Maturity label | Active research |
| Independent replication | None |
| Evidence date | Not dated in record |

## TER-14: Negative: versions 4 to 6 lost to a simple Gaussian-process control, and version 6 recovered 0.64% of true interactions

否定结果：第 4 至 6 版输给简单高斯过程对照，第 6 版仅找回 0.64% 的真实相互作用

| Field | Record |
| --- | --- |
| Claim ID | TER-14 |
| System | OneYi |
| Capability | Discrete optimisation |
| Repository | Private; withheld (internal copy) |
| Commit SHA | Private; withheld (internal copy) |
| Source file | Private; withheld (internal copy) |
| Test script | Private; withheld (internal copy) |
| Experiment ID | Private; withheld (internal copy) |
| Runtime environment | Python |
| Hardware | CPU |
| Model version | Not applicable |
| Baseline | Gaussian process with Hamming distance |
| Evaluation data set | Synthetic, 64 and 128 choices |
| Resource budget | Equal evaluations per method |
| Raw results | Tables in report |
| Limitations | Version 6 also took about four times as long to decide |
| Verification method | Correction for multiple comparisons. Developer-run and developer-scored |
| Maturity label | Active research |
| Independent replication | None |
| Evidence date | Not dated in record |

## TER-15: Peer review with calculation raised 16 to 24 of 80

同伴复核加计算使 80 题中的正确数由 16 升至 24

| Field | Record |
| --- | --- |
| Claim ID | TER-15 |
| System | OneMind |
| Capability | Cognitive architecture |
| Repository | Private; withheld (internal copy) |
| Commit SHA | Private; withheld (internal copy) |
| Source file | Private; withheld (internal copy) |
| Test script | Private; withheld (internal copy) |
| Experiment ID | Private; withheld (internal copy) |
| Runtime environment | Local inference |
| Hardware | Not recorded (gap) |
| Model version | Qwen3 8B |
| Baseline | Earlier method, same items |
| Evaluation data set | 80 generated problems that can be decomposed |
| Resource budget | 12 incomplete answers counted as errors; longer total time |
| Raw results | JSON record in repository |
| Limitations | 13 wins, 5 losses. Budget not equal. Gain includes a calculator |
| Verification method | Automatic scoring, paired. Developer-run and developer-scored |
| Maturity label | Active research |
| Independent replication | None |
| Evidence date | 2026-12 |

## TER-16: Negative: a prompt revision raised 199 to 240 of 504 and lost all 108 contradictions, and was not adopted

否定结果：提示词修订使 504 题由 199 升至 240，但丢失全部 108 个矛盾识别，未采用

| Field | Record |
| --- | --- |
| Claim ID | TER-16 |
| System | OneMind |
| Capability | Evidence review |
| Repository | Private; withheld (internal copy) |
| Commit SHA | Private; withheld (internal copy) |
| Source file | Private; withheld (internal copy) |
| Test script | Private; withheld (internal copy) |
| Experiment ID | Private; withheld (internal copy) |
| Runtime environment | Local inference |
| Hardware | Not recorded (gap) |
| Model version | Qwen3 8B |
| Baseline | Original prompt, same items |
| Evaluation data set | 504 generated items in six fields |
| Resource budget | One pass per item |
| Raw results | JSON record in repository |
| Limitations | Templates written by the developers |
| Verification method | Labels committed by salted hash before collection. Developer-run and developer-scored |
| Maturity label | Active research |
| Independent replication | None |
| Evidence date | 2026-12 |

## TER-17: Negative: scheduling pilots solved 0 and 1 of 30

否定结果：排程试验 30 题分别答对 0 与 1 题

| Field | Record |
| --- | --- |
| Claim ID | TER-17 |
| System | OneMind |
| Capability | Strategy transfer |
| Repository | Private; withheld (internal copy) |
| Commit SHA | Private; withheld (internal copy) |
| Source file | Private; withheld (internal copy) |
| Test script | Not recorded (gap) |
| Experiment ID | Private; withheld (internal copy) |
| Runtime environment | Local inference |
| Hardware | Not recorded (gap) |
| Model version | 8-billion-parameter open model |
| Baseline | Same items without the hint: 0 of 30 |
| Evaluation data set | Two sets of 30 synthetic schedules |
| Resource budget | Not recorded (gap) |
| Raw results | Summary in documentation |
| Limitations | Tiny samples; one-sided p = 1.0 and 0.5 |
| Verification method | Exact test. Developer-run and developer-scored |
| Maturity label | Active research |
| Independent replication | None |
| Evidence date | Not dated in record |

## TER-18: World-model diagnostic: model 12, fixed prior 31, planner 36 of 36

世界模型诊断：36 题中模型 12、固定先验 31、规划器 36

| Field | Record |
| --- | --- |
| Claim ID | TER-18 |
| System | OneMind |
| Capability | World models |
| Repository | Private; withheld (internal copy) |
| Commit SHA | Private; withheld (internal copy) |
| Source file | Private; withheld (internal copy) |
| Test script | Private; withheld (internal copy) |
| Experiment ID | Private; withheld (internal copy) |
| Runtime environment | Not recorded (gap) |
| Hardware | Not recorded (gap) |
| Model version | Not recorded (gap) |
| Baseline | Fixed prior |
| Evaluation data set | 36 synthetic forced choices |
| Resource budget | Not recorded (gap) |
| Raw results | JSON record in repository |
| Limitations | Solvable by the planner by construction. Off by default |
| Verification method | Automatic scoring with options swapped. Developer-run and developer-scored |
| Maturity label | Active research |
| Independent replication | None |
| Evidence date | 2026-12 |

## TER-19: Negative: self-review lowered 21 to 19 and was rolled back; independent review +0.50, interval −0.50 to +1.83, not merged

否定结果：自我审查由 21 降至 19 并回滚；独立审查 +0.50，区间 −0.50 至 +1.83，未合并

| Field | Record |
| --- | --- |
| Claim ID | TER-19 |
| System | TheOne |
| Capability | Self-improvement |
| Repository | Private; withheld (internal copy) |
| Commit SHA | Private; withheld (internal copy) |
| Source file | Private; withheld (internal copy) |
| Test script | Private; withheld (internal copy) |
| Experiment ID | Private; withheld (internal copy) |
| Runtime environment | Not recorded (gap) |
| Hardware | Commercial model services |
| Model version | Not recorded (gap) |
| Baseline | Previous version |
| Evaluation data set | Small internal task set |
| Resource budget | Not recorded (gap) |
| Raw results | Summary in documentation; raw runs not located |
| Limitations | The benchmark had flaws of its own |
| Verification method | Paired comparison. Developer-run and developer-scored |
| Maturity label | Active research |
| Independent replication | None |
| Evidence date | 2026-10-29 |

## TER-20: A separately administered verifier signs receipts with its own key

单独管理的验证服务以自有密钥签发收据

| Field | Record |
| --- | --- |
| Claim ID | TER-20 |
| System | TheOne |
| Capability | Independent verification |
| Repository | Private; withheld (internal copy) |
| Commit SHA | Private; withheld (internal copy) |
| Source file | Private; withheld (internal copy) |
| Test script | Private; withheld (internal copy) |
| Experiment ID | Not applicable |
| Runtime environment | Container image |
| Hardware | Not applicable |
| Model version | Not applicable |
| Baseline | Not applicable |
| Evaluation data set | Not applicable |
| Resource budget | Not applicable |
| Raw results | Automated checks passed on the reviewed commit, except candidate audit and release automation |
| Limitations | It judges evidence that is submitted to it. Not a mature independent product |
| Verification method | Code read in this review |
| Maturity label | Implemented, pending acceptance |
| Independent replication | None |
| Evidence date | 2026-12-19 |

## TER-21: Own engine solved 21 of 24 tasks at the lowest cost; outside engines solved 23 and 24

自有引擎以最低成本完成 24 项任务中的 21 项；外部引擎完成 23 与 24 项

| Field | Record |
| --- | --- |
| Claim ID | TER-21 |
| System | OneClaw |
| Capability | Coding agents |
| Repository | Private; withheld (internal copy) |
| Commit SHA | Private; withheld (internal copy) |
| Source file | Private; withheld (internal copy) |
| Test script | Private; withheld (internal copy) |
| Experiment ID | Private; withheld (internal copy) |
| Runtime environment | Four arms, one attempt each, 25-minute limit |
| Hardware | Not recorded (gap) |
| Model version | Commercial model named in the record; tool versions not recorded |
| Baseline | Two outside coding engines and an escalating arm (22 of 24) |
| Evaluation data set | 24 tasks written by the developers |
| Resource budget | US$8.34 spent, of which 6.53 estimated |
| Raw results | Original JSON named in the report; not in the repository |
| Limitations | One round, own tasks |
| Verification method | Automatic acceptance tests. Developer-run and developer-scored |
| Maturity label | Active research |
| Independent replication | None |
| Evidence date | 2026-10-11 |

## TER-22: An isolated worker runs a candidate and signs the result

隔离执行者运行候选并签署结果

| Field | Record |
| --- | --- |
| Claim ID | TER-22 |
| System | AI Recycle OS |
| Capability | Software regeneration |
| Repository | Private; withheld (internal copy) |
| Commit SHA | Private; withheld (internal copy) |
| Source file | Private; withheld (internal copy) |
| Test script | Private; withheld (internal copy) |
| Experiment ID | Private; withheld (internal copy) |
| Runtime environment | Container on a hosted runner |
| Hardware | Hosted runner |
| Model version | Not applicable |
| Baseline | Not applicable |
| Evaluation data set | Fixed synthetic candidates |
| Resource budget | Not applicable |
| Raw results | Workflow status read in this review |
| Limitations | Restricted Python functions only |
| Verification method | Signature check. Developer-run and developer-scored |
| Maturity label | Implemented, pending acceptance |
| Independent replication | None |
| Evidence date | 2026-12-18 |

## TER-23: Weight arithmetic has run on small synthetic tensors; no real large-model merge

权重算术只在小型合成张量上运行；没有真实大模型合并

| Field | Record |
| --- | --- |
| Claim ID | TER-23 |
| System | AI Recycle OS |
| Capability | Model regeneration |
| Repository | Private; withheld (internal copy) |
| Commit SHA | Private; withheld (internal copy) |
| Source file | Private; withheld (internal copy) |
| Test script | Private; withheld (internal copy) |
| Experiment ID | Not applicable |
| Runtime environment | Python |
| Hardware | CPU |
| Model version | None |
| Baseline | Not applicable |
| Evaluation data set | Synthetic tensors |
| Resource budget | Not applicable |
| Raw results | Statement in project records |
| Limitations | No capability gain is claimed |
| Verification method | Reading of project records |
| Maturity label | Active research |
| Independent replication | None |
| Evidence date | 2026-12-18 |

## TER-24: Knowledge is read under consent, and a revocation during transfer voids the read

知识在同意之下读取，传输中撤销则读取无效

| Field | Record |
| --- | --- |
| Claim ID | TER-24 |
| System | OneField |
| Capability | Governed memory |
| Repository | Private; withheld (internal copy) |
| Commit SHA | Private; withheld (internal copy) |
| Source file | Private; withheld (internal copy) |
| Test script | Private; withheld (internal copy) |
| Experiment ID | Not applicable |
| Runtime environment | Node.js and PostgreSQL |
| Hardware | Not applicable |
| Model version | Not applicable |
| Baseline | Not applicable |
| Evaluation data set | Not applicable |
| Resource budget | Not applicable |
| Raw results | Automated checks passed on the reviewed commit |
| Limitations | Off by default. The trial of benefit (at least 30 paired tasks) has not been run |
| Verification method | Contract and row-security tests. Developer-run and developer-scored |
| Maturity label | Implemented, pending acceptance |
| Independent replication | None |
| Evidence date | 2026-12-11 |

## TER-25: Missions are durable and an assignment does not carry authority

使命可持久保存，分派不附带权限

| Field | Record |
| --- | --- |
| Claim ID | TER-25 |
| System | OneMission |
| Capability | Mission runtime |
| Repository | Private; withheld (internal copy) |
| Commit SHA | Private; withheld (internal copy) |
| Source file | Private; withheld (internal copy) |
| Test script | Private; withheld (internal copy) |
| Experiment ID | Not applicable |
| Runtime environment | Node.js |
| Hardware | Not applicable |
| Model version | Not applicable |
| Baseline | Not applicable |
| Evaluation data set | Not applicable |
| Resource budget | Not applicable |
| Raw results | Automated checks passed on the reviewed commit |
| Limitations | Not observed in operation |
| Verification method | Code and documents read |
| Maturity label | Implemented, pending acceptance |
| Independent replication | None |
| Evidence date | 2026-11-25 |

## TER-26: Median 2.9 s and 95th percentile 4.0 s to first audio; interruption within 9 ms

首段音频中位数 2.9 秒、95 分位 4.0 秒；打断在 9 毫秒内

| Field | Record |
| --- | --- |
| Claim ID | TER-26 |
| System | OneAI Digital Human |
| Capability | Virtual embodiment |
| Repository | Private; withheld (internal copy) |
| Commit SHA | Private; withheld (internal copy) |
| Source file | Private; withheld (internal copy) |
| Test script | Not recorded (gap) |
| Experiment ID | Private; withheld (internal copy) |
| Runtime environment | Streaming pipeline |
| Hardware | One machine |
| Model version | Commercial speech and language services |
| Baseline | None |
| Evaluation data set | Seven turns |
| Resource budget | Not recorded (gap) |
| Raw results | Table in documentation; raw log not located |
| Limitations | Demonstration, not a service level |
| Verification method | Built-in timers. Developer-run and developer-scored |
| Maturity label | Active research |
| Independent replication | None |
| Evidence date | 2026-11-06 |

## TER-27: Links building models, schedules and evidence, with an uncalibrated risk heuristic

连接建筑模型、进度与证据；风险为未校准的启发式

| Field | Record |
| --- | --- |
| Claim ID | TER-27 |
| System | OneAI Construction Twin |
| Capability | Construction intelligence |
| Repository | weareoneconnection/oneaiconstractiontwin |
| Commit SHA | d4a9e4683e7f5139ad694ae3a2963843c5c590e3 |
| Source file | apps/api/app/services/intelligence.py; docs/API_REFERENCE.md |
| Test script | Repository test suite (31 tests and 29 browser tests, as reported) |
| Experiment ID | v0.7.1 |
| Runtime environment | Python and Next.js |
| Hardware | Not applicable |
| Model version | Not applicable |
| Baseline | Not applicable |
| Evaluation data set | Sample projects |
| Resource budget | Not applicable |
| Raw results | No automated run on record |
| Limitations | Pilot. Forecasts are not for contractual use |
| Verification method | Code and documents read |
| Maturity label | Implemented, pending acceptance |
| Independent replication | None |
| Evidence date | 2026-09-03 |

## TER-28: Negative: backtests of both live engines show no advantage after costs; orders are simulated by default

否定结果：两个实盘引擎的回测在扣除成本后没有优势；默认模拟下单

| Field | Record |
| --- | --- |
| Claim ID | TER-28 |
| System | OneAI Trading OS |
| Capability | Market research |
| Repository | Private; withheld (internal copy) |
| Commit SHA | Private; withheld (internal copy) |
| Source file | Private; withheld (internal copy) |
| Test script | Not recorded (gap) |
| Experiment ID | Private; withheld (internal copy) |
| Runtime environment | Node.js |
| Hardware | Not applicable |
| Model version | Not applicable |
| Baseline | No trading |
| Evaluation data set | Historical market samples |
| Resource budget | Not applicable |
| Raw results | Statement in documentation; samples not located |
| Limitations | Backtests only. Not investment advice |
| Verification method | Reading of project records |
| Maturity label | Active research |
| Independent replication | None |
| Evidence date | 2026-11-16 |

## TER-29: Several acceptance milestones have not been passed

若干验收里程碑尚未通过

| Field | Record |
| --- | --- |
| Claim ID | TER-29 |
| System | OneVideo |
| Capability | Video production |
| Repository | Private; withheld (internal copy) |
| Commit SHA | Private; withheld (internal copy) |
| Source file | Private; withheld (internal copy) |
| Test script | Private; withheld (internal copy) |
| Experiment ID | Private; withheld (internal copy) |
| Runtime environment | Not recorded (gap) |
| Hardware | Not recorded (gap) |
| Model version | External video models |
| Baseline | Not applicable |
| Evaluation data set | Not recorded (gap) |
| Resource budget | Not recorded (gap) |
| Raw results | Status documents; no automated run on record |
| Limitations | Product in development |
| Verification method | Reading of project records |
| Maturity label | Implemented, pending acceptance |
| Independent replication | None |
| Evidence date | 2026-12-18 |

## TER-30: Research concepts with no product or prototype

研究概念，没有产品，也没有原型

| Field | Record |
| --- | --- |
| Claim ID | TER-30 |
| System | OneComputer Ω, OneChip, OneRobot Ω, OneFactory Ω |
| Capability | Future physical systems |
| Repository | None |
| Commit SHA | None |
| Source file | None |
| Test script | None |
| Experiment ID | None |
| Runtime environment | None |
| Hardware | None |
| Model version | None |
| Baseline | None |
| Evaluation data set | None |
| Resource budget | None |
| Raw results | None |
| Limitations | No evidence exists. Any drawing is conceptual |
| Verification method | Not applicable |
| Maturity label | Long-term research |
| Independent replication | None |
| Evidence date | 2026-12-19 |
