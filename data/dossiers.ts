import type { Locale } from "@/lib/i18n";

/** Copy for the five research product pages and OneForge. Every statement was checked against the
 * project repositories on 18 December 2026. Those repositories are private, so pages
 * must not link to them. A status describes one capability, never a whole product. */
export type DossierId = "onemind" | "onegpu" | "oneyi" | "ai-recycle" | "onehack" | "oneforge";
export type Status = "verified" | "implemented" | "research" | "planned" | "long";
export type Step = { title: string; text: string; tone?: "core" | "check" | "person" };
export type Dossier = {
  eyebrow: string; title: string; intro: string; state: string;
  flow: { title: string; body: string; steps: readonly (Step | readonly Step[])[]; note: string };
  layers?: { title: string; body: string; items: readonly { name: string; text: string; status: Status }[] };
  abilities: { title: string; items: readonly { name: string; text: string; status: Status }[] };
  evidence: { title: string; body: string; table?: { head: readonly string[]; rows: readonly (readonly string[])[]; note: string }; items: readonly { result: string; text: string }[] };
  limits: { title: string; items: readonly string[]; next: string };
  contact: string;
};

export const statusLabels: Record<Status, Record<Locale, string>> = {
  verified: { en: "Verified by us", zh: "内部已验证" },
  implemented: { en: "Implemented", zh: "已实现" },
  research: { en: "Research", zh: "研发中" },
  planned: { en: "Planned", zh: "计划中" },
  long: { en: "Long-term research", zh: "长期研究" }
};

export const dossiers: Record<DossierId, Record<Locale, Dossier>> = {
  onemind: {
    en: {
      eyebrow: "Cognitive systems research",
      title: "Think in parts.\nAgree on evidence.",
      intro: "OneMind is an intelligence layer above individual models. It breaks a question into bounded work, sends it to different model families, checks what can be calculated and returns a proposal. It never holds permission to act.",
      state: "Research. Newer features are off by default.",
      flow: {
        title: "A council, not a single answer",
        body: "The solver and the critic work from the same material without seeing each other’s answer. Agreement between models is recorded, but it does not count as proof.",
        steps: [
          { title: "Request", text: "Typed goal, limits and sources" },
          { title: "Plan", text: "Bounded steps and budget" },
          [{ title: "Solver", text: "Answers alone", tone: "core" }, { title: "Critic", text: "Answers alone", tone: "core" }],
          { title: "Judge", text: "Reads the original question and sources", tone: "check" },
          { title: "Proposal", text: "Answer, evidence and uncertainty" },
          { title: "Person or TheOne", text: "Decides whether to act", tone: "person" }
        ],
        note: "A claim made only by models stays at the lowest truth level, however confident the models are."
      },
      abilities: {
        title: "What exists today",
        items: [
          { name: "Multi-model council", text: "Staged roles across model families, with checkpoints, budgets and recovery.", status: "implemented" },
          { name: "Deterministic calculation", text: "Arithmetic, schedules and logical constraints are computed by code and compared with model answers.", status: "implemented" },
          { name: "Consented memory", text: "Long-term memory needs outside verification and separate consent. It stays closed until independent keys are configured.", status: "implemented" },
          { name: "Releases with a way back", text: "Draft, shadow, canary and active stages. One transaction restores the earlier release and its policies.", status: "implemented" },
          { name: "World model and simulated experiments", text: "Predicts the effect of stated interventions, compares them with observations and updates.", status: "research" },
          { name: "Learning from feedback", text: "Adjusts to recorded successes and failures, and falls back when results get worse.", status: "research" }
        ]
      },
      evidence: {
        title: "Results, including the ones that failed",
        body: "These are small tests run by the developers on generated questions. They guide the research and do not prove a general gain.",
        items: [
          { result: "16 to 24 of 80", text: "Peer review with calculation raised correct answers from an 8-billion-parameter model. It won 13 questions and lost 5." },
          { result: "199 to 240 of 504, rejected", text: "A new prompt scored higher overall, but lost all 108 contradictions the earlier prompt had found. It was not adopted." },
          { result: "0 and 1 of 30", text: "Two scheduling pilots showed that giving the model a strategy did not solve the problem. This led to the calculators." }
        ]
      },
      limits: {
        title: "What OneMind does not claim",
        items: [
          "An independent cognitive benefit has not been shown. The key test compares it with one strong model at an equal budget.",
          "It is not a foundation model and not a claim of general intelligence.",
          "Its links with TheOne and OneField are advisory and do not affect production decisions.",
          "Simulated outcomes depend on stated assumptions and do not prove real-world causes."
        ],
        next: "Next comes a fixed trial on questions written by others, with equal budgets and an outside evaluator."
      },
      contact: "Discuss OneMind research"
    },
    zh: {
      eyebrow: "认知系统研究",
      title: "分工思考，\n凭证据达成结论。",
      intro: "OneMind 是位于各个模型之上的智能层。它把问题拆成有边界的工作，交给不同的模型家族，对能够计算的部分进行核对，最后给出一份方案。它始终不持有行动权限。",
      state: "研发中，较新的功能默认关闭",
      flow: {
        title: "一个议会，而不是一个答案",
        body: "求解者与批评者使用同一份材料，但看不到对方的答案。模型之间的一致会被记录，但不算作证明。",
        steps: [
          { title: "请求", text: "有类型的目标、限制与来源" },
          { title: "规划", text: "有边界的步骤与预算" },
          [{ title: "求解者", text: "独立作答", tone: "core" }, { title: "批评者", text: "独立作答", tone: "core" }],
          { title: "裁判", text: "直接读取原题与材料", tone: "check" },
          { title: "方案", text: "答案、证据与不确定性" },
          { title: "人或 TheOne", text: "决定是否行动", tone: "person" }
        ],
        note: "只由模型提出的主张，无论模型多么自信，都停留在最低的可信等级。"
      },
      abilities: {
        title: "目前已有的能力",
        items: [
          { name: "多模型议会", text: "跨模型家族的分阶段角色，具备检查点、预算与恢复能力。", status: "implemented" },
          { name: "确定性计算", text: "算术、排程与逻辑约束由代码计算，再与模型答案核对。", status: "implemented" },
          { name: "经同意的记忆", text: "写入长期记忆需要外部验证和单独的同意。未配置独立密钥时，该功能保持关闭。", status: "implemented" },
          { name: "可撤回的发布", text: "经过草案、影子、灰度和激活四个阶段，并可在一次事务中恢复先前的版本与策略。", status: "implemented" },
          { name: "世界模型与模拟实验", text: "预测指定干预的效果，与观测比较后更新。", status: "research" },
          { name: "从反馈中学习", text: "根据成败记录调整，结果变差时自动回退。", status: "research" }
        ]
      },
      evidence: {
        title: "公布结果，也包括失败的结果",
        body: "以下是开发者在生成题上进行的小规模测试，用于指导研究，不能证明普遍的提升。",
        items: [
          { result: "80 题中由 16 题升至 24 题", text: "同伴复核加上计算，使一个 80 亿参数模型答对更多题，其中 13 题变好，5 题变差。" },
          { result: "504 题中由 199 升至 240，仍被拒绝", text: "新提示词总分更高，却丢失了旧提示词识别出的全部 108 处矛盾，因此没有采用。" },
          { result: "30 题中答对 0 题与 1 题", text: "两次排程试验表明，只给模型提供策略并不能解决问题，计算器由此而来。" }
        ]
      },
      limits: {
        title: "OneMind 不作出的主张",
        items: [
          "尚未证明独立认知收益。关键检验是在相同预算下，与单个强模型相比较。",
          "它不是基础模型，也不宣称实现了通用智能。",
          "它与 TheOne、OneField 的连接只提供建议，不影响生产决策。",
          "模拟结果取决于写明的假设，不能证明现实中的因果关系。"
        ],
        next: "下一步是由他人出题、预算相等、由外部评估者评分的固定试验。"
      },
      contact: "交流 OneMind 研究"
    }
  },
  onegpu: {
    en: {
      eyebrow: "Independent compute research",
      title: "Compute that\nchecks itself.",
      intro: "OneGPU runs open language models with its own GPU kernels and checks its arithmetic against a slower, more precise reference. The same project explores a compiler, an instruction set and simulated processor cores. Despite the name, it is not a chip.",
      state: "Independent R&D. The engine runs today on Apple GPUs.",
      flow: {
        title: "One description, several ways to check it",
        body: "Each operation is described once and compiled to more than one target. Random tests compare the targets with each other.",
        steps: [
          { title: "Open model", text: "Weights and operations" },
          { title: "OneIR", text: "One description of each operation", tone: "core" },
          [{ title: "GPU kernels", text: "Fast path" }, { title: "OneISA simulator", text: "Draft instruction set" }],
          { title: "Reference", text: "64-bit arithmetic decides which answer is right", tone: "check" },
          { title: "Release gate", text: "A person approves a new default", tone: "person" }
        ],
        note: "Daily inference uses hand-written kernels. The generated kernels exist to check them."
      },
      layers: {
        title: "From software to silicon",
        body: "Each layer has its own status. Nothing below the simulation has been built.",
        items: [
          { name: "Inference engine", text: "Runs language models on Apple GPUs", status: "verified" },
          { name: "OneIR and OneISA", text: "Intermediate form, draft instruction set and simulator", status: "implemented" },
          { name: "Processor cores", text: "Hardware description tested in simulation only", status: "research" },
          { name: "FPGA", text: "No results yet", status: "long" },
          { name: "Silicon", text: "Not built", status: "long" }
        ]
      },
      abilities: {
        title: "What exists today",
        items: [
          { name: "Open model families", text: "Qwen, Llama, Mistral, Phi and Gemma, plus the mixture-of-experts Mixtral and Qwen models.", status: "implemented" },
          { name: "Local API", text: "An OpenAI-compatible server on your own machine, with streaming, tool calls and concurrent requests.", status: "implemented" },
          { name: "Stated precision", text: "An exact mode, and a faster one with a declared error limit. A third, faster still, is refused for release.", status: "implemented" },
          { name: "LoRA fine-tuning", text: "Trains adapters through PyTorch and runs them on any supported backend.", status: "implemented" },
          { name: "NVIDIA, AMD and several machines", text: "The code paths exist. They have not yet been run on NVIDIA or AMD hardware.", status: "research" },
          { name: "OneYi", text: "Searches for faster configurations. Its candidates must pass the same gate.", status: "research" }
        ]
      },
      evidence: {
        title: "Measured on one machine",
        body: "For a single request, OneGPU is level with or slightly behind a strong existing library. It gains when requests run together.",
        table: {
          head: ["Workload", "OneGPU", "mlx-lm 0.31.3", "Difference"],
          rows: [
            ["One request, 256 tokens", "60.5 tok/s", "61.7 tok/s", "−2%"],
            ["Reading a 4K prompt", "1,691 tok/s", "1,784 tok/s", "−5%"],
            ["Eight requests together", "301.7 tok/s", "200.0 tok/s", "+51%"],
            ["Code editing with prompt lookup", "172.9 tok/s", "59.2 tok/s, without the feature", "2.9×"]
          ],
          note: "Apple M5 Pro, 24 GB. Qwen3-8B at 4 bits. OneGPU V111, high-performance policy, 16-bit cache. Best of several runs, varying by about ±2%. Run by the developers and not independently repeated."
        },
        items: [
          { result: "58 of 59 faults caught", text: "Faults were planted in the simulated hardware design. The one missed fault changes no observable behaviour." },
          { result: "1 of 656 points over the limit", text: "The faster accurate mode missed its published limit once. The limit stayed, and the point counts as a failure." },
          { result: "9.35% faster, rejected", text: "OneYi found a faster setting. It failed the checks for agreement and stable timing, so the default did not change." }
        ]
      },
      limits: {
        title: "What OneGPU does not claim",
        items: [
          "There is no chip, FPGA result, or measured area, power or clock speed.",
          "Performance comes from one device and one model.",
          "It is not integrated into TheOne or OneForge. Its link to the Digital Human has been tested without a GPU or a real model.",
          "Production use still needs hardware and operations approval."
        ],
        next: "Next come repeat measurements by others, on different machines and real workloads."
      },
      contact: "Discuss OneGPU research"
    },
    zh: {
      eyebrow: "独立计算研发",
      title: "会核对自己的\n计算系统。",
      intro: "OneGPU 用自有的 GPU 计算核运行开放语言模型，并把运算结果与更慢、更精确的参考实现核对。同一项目还在研究编译器、指令集与仿真处理器核。尽管名字如此，它并不是芯片。",
      state: "独立研发，推理引擎目前可在苹果 GPU 上运行",
      flow: {
        title: "一份描述，多种核对方式",
        body: "每个运算只描述一次，再编译到多个目标，由随机测试把各个目标相互比较。",
        steps: [
          { title: "开放模型", text: "权重与运算" },
          { title: "OneIR", text: "每个运算只有一份描述", tone: "core" },
          [{ title: "GPU 计算核", text: "快速路径" }, { title: "OneISA 模拟器", text: "指令集草案" }],
          { title: "参考实现", text: "由 64 位运算判定哪个答案正确", tone: "check" },
          { title: "发布门禁", text: "由人批准新的默认设置", tone: "person" }
        ],
        note: "日常推理使用手写计算核，自动生成的计算核用于核对。"
      },
      layers: {
        title: "从软件走向硅片",
        body: "每一层都有各自的状态。仿真以下的部分都还没有制造。",
        items: [
          { name: "推理引擎", text: "在苹果 GPU 上运行语言模型", status: "verified" },
          { name: "OneIR 与 OneISA", text: "中间表示、指令集草案与模拟器", status: "implemented" },
          { name: "处理器核", text: "硬件描述只经过仿真测试", status: "research" },
          { name: "FPGA", text: "尚无结果", status: "long" },
          { name: "硅片", text: "尚未制造", status: "long" }
        ]
      },
      abilities: {
        title: "目前已有的能力",
        items: [
          { name: "开放模型家族", text: "支持 Qwen、Llama、Mistral、Phi 与 Gemma，以及混合专家模型 Mixtral 和 Qwen。", status: "implemented" },
          { name: "本地接口", text: "在自己的机器上提供兼容 OpenAI 的服务，支持流式输出、工具调用与并发请求。", status: "implemented" },
          { name: "写明的精度", text: "提供精确模式，以及声明误差上限的较快模式。第三种模式更快，但不予发布。", status: "implemented" },
          { name: "LoRA 微调", text: "通过 PyTorch 训练适配器，并可在任一受支持的后端运行。", status: "implemented" },
          { name: "NVIDIA、AMD 与多机运行", text: "代码路径已有，尚未在 NVIDIA 或 AMD 硬件上实际运行。", status: "research" },
          { name: "OneYi", text: "寻找更快的配置，其候选必须通过同一道门禁。", status: "research" }
        ]
      },
      evidence: {
        title: "在一台机器上的实测",
        body: "处理单个请求时，OneGPU 与成熟的现有库持平或略慢；多个请求一起运行时则有优势。",
        table: {
          head: ["工作负载", "OneGPU", "mlx-lm 0.31.3", "差异"],
          rows: [
            ["单个请求，256 个词元", "60.5 词元/秒", "61.7 词元/秒", "−2%"],
            ["读取 4K 提示词", "1,691 词元/秒", "1,784 词元/秒", "−5%"],
            ["八个请求一起运行", "301.7 词元/秒", "200.0 词元/秒", "+51%"],
            ["借助提示词查找的代码编辑", "172.9 词元/秒", "59.2 词元/秒，无此功能", "2.9×"]
          ],
          note: "Apple M5 Pro，24 GB。Qwen3-8B，4 位量化。OneGPU V111，高性能策略，16 位缓存。取多次运行的最好值，浮动约 ±2%。由开发者自行测试，没有独立复现。"
        },
        items: [
          { result: "59 处故障检出 58 处", text: "在仿真的硬件设计中故意植入故障。未检出的一处不改变任何可观察行为。" },
          { result: "656 个点中有 1 个超限", text: "较快的准确模式有一次超出公布的上限。上限没有放宽，该点记为失败。" },
          { result: "快 9.35%，仍被拒绝", text: "OneYi 找到更快的设置，但没有通过一致性与计时稳定性检查，因此默认设置不变。" }
        ]
      },
      limits: {
        title: "OneGPU 不作出的主张",
        items: [
          "没有芯片，没有 FPGA 结果，也没有实测的面积、功耗或频率。",
          "性能数据来自一台设备和一个模型。",
          "目前没有接入 TheOne 或 OneForge。它与 Digital Human 的连接只在没有 GPU、没有真实模型的条件下测试过。",
          "用于生产仍需硬件与运维方面的批准。"
        ],
        next: "下一步是由他人在不同机器和真实工作负载上重复测量。"
      },
      contact: "交流 OneGPU 研究"
    }
  },
  oneyi: {
    en: {
      eyebrow: "Autonomous Optimization Intelligence",
      title: "Intelligence that learns\nhow to optimize intelligence.",
      intro: "Fifteen yes-or-no settings make 32,768 combinations, and there may be time to measure two dozen. OneYi decides which ones to try. It learns from each result, and it has to prove that a faster answer is still the right answer.",
      state: "Research. OneYi runs inside OneGPU today and has not changed any default.",
      flow: {
        title: "Every gain has to survive a check",
        body: "A search starts from a fixed description of the machine, model and workload. Candidates and the current setting are measured in turn, so that a drift in the machine affects both.",
        steps: [
          { title: "Declare", text: "Machine, model, workload and budget" },
          { title: "Propose", text: "The setting most worth measuring", tone: "core" },
          [{ title: "Measure", text: "Paired runs on real hardware" }, { title: "Compare", text: "Output against a 64-bit reference", tone: "check" }],
          { title: "Test again", text: "Prompts the search has not seen", tone: "check" },
          { title: "Approve", text: "A person decides on adoption", tone: "person" }
        ],
        note: "A setting that changes the model’s answer is disqualified, however fast it is."
      },
      layers: {
        title: "Where the method could lead",
        body: "Only the first line has been tried. The others share the same shape of problem: many choices that interact, and costly measurements.",
        items: [
          { name: "GPU kernels", text: "Scheduling, precision, cache and tile settings", status: "research" },
          { name: "Models and training", text: "Architecture choices and training recipes", status: "long" },
          { name: "Software manufacture", text: "Choosing and combining parts", status: "long" },
          { name: "Scientific experiments", text: "Deciding which experiment to run next", status: "long" },
          { name: "Computing and engineering systems", text: "Instruction sets, buildings and energy", status: "long" },
          { name: "Robots and factories", text: "Processes in the physical world", status: "long" }
        ]
      },
      abilities: {
        title: "How the search thinks",
        items: [
          { name: "A matrix of states", text: "Each setting is written as a row of choices. A move changes one or more of them, so the search walks from state to state.", status: "implemented" },
          { name: "A smaller space", text: "Impossible and duplicate settings are removed before anything is measured.", status: "implemented" },
          { name: "Learning from uncertainty", text: "A Gaussian process predicts the cost of untried settings and states how unsure it is.", status: "implemented" },
          { name: "Explore or exploit", text: "The same estimate balances unknown regions against promising ones.", status: "implemented" },
          { name: "Several goals", text: "Keeps the best trade-offs between total time, prompt reading, generation and memory. Energy is not measured yet.", status: "implemented" },
          { name: "A budget that adapts", text: "Unstable timings can earn one more round of tests. No unfavourable sample is dropped.", status: "implemented" },
          { name: "Interactions between choices", text: "Looks for the few pairs and groups that matter. Earlier versions found very few of them.", status: "research" },
          { name: "Transfer", text: "A result from one machine can suggest a starting point on another. It must be measured again from the beginning.", status: "research" }
        ]
      },
      evidence: {
        title: "What the search has found",
        body: "The most useful results are refusals. All tests were run by the developers, and nobody outside has repeated them.",
        items: [
          { result: "9.35% faster, refused", text: "The setting won 11 of 12 paired rounds. Reference timings had drifted by more than the gain and some tokens disagreed, so the check said no." },
          { result: "73% and 94%", text: "An early version found the exact best of 32,768 synthetic settings in 73% of runs after 12 measurements, and 94% after 24." },
          { result: "0.64% of interactions", text: "Version 6 recovered almost none of the true interactions, and a simpler method beat it. OneYi 2.0 uses the simple method by default." }
        ]
      },
      limits: {
        title: "What OneYi does not claim",
        items: [
          "It is not shown to be better than standard Bayesian optimisation.",
          "No result has been confirmed on a second machine or by an outside party.",
          "It does not change its own objective, budget or permission.",
          "The name refers to the Book of Changes, whose 64 figures of six lines suggested a way to picture many states. The mathematics is modern, and the classic is not offered as proof of anything."
        ],
        next: "Next comes a registered benchmark on twenty families of problems, half of them chosen by others."
      },
      contact: "Discuss OneYi research"
    },
    zh: {
      eyebrow: "自主优化智能",
      title: "让智能学会\n如何优化智能。",
      intro: "十五个是非选择会组成 32,768 种配置，而时间可能只够测量二十几次。OneYi 决定先试哪一些，从每次结果中学习，并且必须证明：更快的答案仍然是正确的答案。",
      state: "研发中。OneYi 目前在 OneGPU 内运行，尚未改变任何默认设置",
      flow: {
        title: "每一分增益，都要经得起检查",
        body: "搜索从一份固定的说明开始，写明机器、模型与工作负载。候选与当前设置交替测量，这样机器状态的漂移会同时影响两者。",
        steps: [
          { title: "声明", text: "机器、模型、负载与预算" },
          { title: "提议", text: "最值得测量的配置", tone: "core" },
          [{ title: "测量", text: "在真实硬件上配对运行" }, { title: "比对", text: "以 64 位参考核对输出", tone: "check" }],
          { title: "再次测试", text: "使用搜索没有见过的提示词", tone: "check" },
          { title: "批准", text: "由人决定是否采用", tone: "person" }
        ],
        note: "只要配置改变了模型的答案，无论多快都会被取消资格。"
      },
      layers: {
        title: "这套方法可能通向哪里",
        body: "只有第一行已经尝试过。其余方向具有相同形态的问题：选择很多且相互影响，而测量成本很高。",
        items: [
          { name: "GPU 计算核", text: "调度、精度、缓存与分块设置", status: "research" },
          { name: "模型与训练", text: "架构选择与训练方案", status: "long" },
          { name: "软件制造", text: "选择并组合部件", status: "long" },
          { name: "科学实验", text: "决定下一个实验做什么", status: "long" },
          { name: "计算与工程系统", text: "指令集、建筑与能源", status: "long" },
          { name: "机器人与工厂", text: "物理世界中的过程", status: "long" }
        ]
      },
      abilities: {
        title: "搜索如何思考",
        items: [
          { name: "状态矩阵", text: "每种配置写成一行选择。一次移动改变其中一项或多项，搜索由此从一个状态走向另一个状态。", status: "implemented" },
          { name: "更小的空间", text: "在测量之前，先去掉不可能和重复的配置。", status: "implemented" },
          { name: "从不确定中学习", text: "高斯过程预测尚未尝试的配置，并写明自己有多不确定。", status: "implemented" },
          { name: "探索或利用", text: "同一份估计用来平衡未知区域与有希望的区域。", status: "implemented" },
          { name: "多个目标", text: "在总时间、读取提示词、生成与内存之间，保留最好的取舍。能耗尚未测量。", status: "implemented" },
          { name: "自适应的预算", text: "计时不稳定时，可以增加一轮测试。不利的样本不会被丢弃。", status: "implemented" },
          { name: "选择之间的相互作用", text: "寻找真正重要的少数组合。早期版本找回的很少。", status: "research" },
          { name: "迁移", text: "一台机器上的结果可以提示另一台机器的起点，但必须从头重新测量。", status: "research" }
        ]
      },
      evidence: {
        title: "搜索找到了什么",
        body: "最有用的结果是那些拒绝。全部测试由开发者运行，尚无外部人员复现。",
        items: [
          { result: "快 9.35%，被拒绝", text: "该配置在 12 轮配对测试中胜出 11 轮。参考计时的漂移大于增益，且部分词元不一致，因此检查没有通过。" },
          { result: "73% 与 94%", text: "早期版本在 32,768 种合成配置中寻找精确最优，12 次测量后的成功率为 73%，24 次后为 94%。" },
          { result: "0.64% 的相互作用", text: "第 6 版几乎没有找回真实的相互作用，并输给了更简单的方法。OneYi 2.0 默认采用简单方法。" }
        ]
      },
      limits: {
        title: "OneYi 不作出的主张",
        items: [
          "尚未证明它优于标准的贝叶斯优化。",
          "没有任何结果在第二台机器上得到确认，也没有外部复现。",
          "它不会改变自己的目标、预算或权限。",
          "名称取自《易经》。六爻组成的六十四卦，启发了一种描绘众多状态的方式。这里使用的是现代数学，经典并不用来证明任何结论。"
        ],
        next: "下一步是一项事先登记的基准测试，包含二十个问题族，其中一半由他人选定。"
      },
      contact: "交流 OneYi 研究"
    }
  },
  oneforge: {
    en: {
      eyebrow: "Governed Intelligence Capability Manufacturing",
      title: "Make capability.\nKeep the right to refuse it.",
      intro: "Training a model is the easy half. OneForge manages everything around it: where the data came from, how the result was tested, who approved it, and how to return to the previous version. Most of its value lies in what it refuses to release.",
      state: "Operating. Model release and cloud training have been verified. Commercial use has not begun.",
      flow: {
        title: "One release path for every kind of capability",
        body: "A model, an agent and a self-proposed improvement all pass through the same steps. None of them has a shortcut.",
        steps: [
          { title: "Version", text: "Data with its full origin" },
          { title: "Train", text: "Builds a candidate", tone: "core" },
          { title: "Evaluate", text: "Against the version in use", tone: "check" },
          { title: "Approve", text: "A second person with separate credentials", tone: "person" },
          { title: "Release", text: "Shadow, then a small share, then all" },
          { title: "Roll back", text: "The previous version stays ready", tone: "check" }
        ],
        note: "Whoever asks for a release can never approve it. This rule cannot be switched off."
      },
      abilities: {
        title: "Three factories, one set of rules",
        items: [
          { name: "Model Factory", text: "Runs data, training, evaluation and release. Proven on one machine and with cloud GPUs.", status: "verified" },
          { name: "Agent Factory", text: "Versions agents as models are versioned. A coding agent has completed the path in one repository.", status: "implemented" },
          { name: "Evolution Factory", text: "Turns a real failure into a candidate and tests it. No candidate has yet passed its own gate.", status: "research" },
          { name: "Independent approval", text: "A second person signs, with credentials the requester does not hold.", status: "verified" },
          { name: "Controlled release and rollback", text: "Moves traffic in stages and can return to the last good version.", status: "verified" },
          { name: "Isolated work", text: "Engineering runs apart from production. Stronger isolation still awaits acceptance.", status: "implemented" },
          { name: "Recovery at scale", text: "Backup and high-availability code exists. A 30-day observation and recovery drill do not.", status: "implemented" },
          { name: "Many organisations", text: "Enterprise sign-on and tested separation between tenants.", status: "planned" }
        ]
      },
      evidence: {
        title: "A refusal is a result",
        body: "The gate is only worth having if it can say no. All of these runs were made and scored by the developers.",
        items: [
          { result: "0.5700 against 0.6283", text: "On 27 August 2026 a Qwen3-8B adapter was trained on two cloud GPUs. It scored below the version in use and was refused. Production did not change." },
          { result: "0.5417 against a gate of 0.6", text: "The best real score so far for a self-proposed improvement. It did not pass." },
          { result: "0.9857 to 1.0000", text: "An invoice-reading adapter improved on 30 sealed synthetic cases on 10 September 2026. It remains a candidate." }
        ]
      },
      limits: {
        title: "What OneForge does not claim",
        items: [
          "It has not trained a large language model from the beginning.",
          "Fine-tuning with an adapter is not the same as making a new model.",
          "A successful training run does not mean that the model improved.",
          "It cannot widen its own permission or release its own work."
        ],
        next: "Next comes a candidate that passes the same gate on tests prepared by someone else."
      },
      contact: "Discuss OneForge"
    },
    zh: {
      eyebrow: "受治理的智能能力制造",
      title: "制造能力，\n也保留拒绝的权利。",
      intro: "训练模型只是较容易的一半。OneForge 管理围绕训练的一切：数据来自哪里、结果如何测试、由谁批准，以及怎样回到前一版本。它的价值，大多在于它拒绝发布的东西。",
      state: "运行中。模型发布与云端训练已经验证，尚未开始商业使用",
      flow: {
        title: "每一种能力，都走同一条发布路径",
        body: "模型、智能体与系统自己提出的改进，都要经过同样的步骤，没有任何一种可以走捷径。",
        steps: [
          { title: "版本", text: "记录完整来源的数据" },
          { title: "训练", text: "构建候选", tone: "core" },
          { title: "评测", text: "与正在使用的版本比较", tone: "check" },
          { title: "批准", text: "由持独立凭证的第二人签核", tone: "person" },
          { title: "发布", text: "先影子，再小流量，最后全量" },
          { title: "回滚", text: "前一版本随时待命", tone: "check" }
        ],
        note: "提出发布的人永远不能批准自己的发布，这条规则无法关闭。"
      },
      abilities: {
        title: "三座工厂，一套规则",
        items: [
          { name: "模型工厂", text: "管理数据、训练、评测与发布，已在单机与云端 GPU 上验证。", status: "verified" },
          { name: "智能体工厂", text: "像管理模型一样管理智能体版本。一个编程智能体已在单个代码仓库中走完全程。", status: "implemented" },
          { name: "进化工厂", text: "把真实失败变成候选并测试。目前还没有候选通过自己的门禁。", status: "research" },
          { name: "独立批准", text: "由第二人签核，所用凭证不在申请人手中。", status: "verified" },
          { name: "受控发布与回滚", text: "分阶段切换流量，并能回到上一个正常版本。", status: "verified" },
          { name: "隔离工作", text: "工程任务与生产环境分开运行，更强的隔离仍待验收。", status: "implemented" },
          { name: "规模化恢复", text: "已有备份与高可用代码，尚未完成 30 天观测与恢复演练。", status: "implemented" },
          { name: "服务多个组织", text: "企业登录，以及经过测试的租户隔离。", status: "planned" }
        ]
      },
      evidence: {
        title: "拒绝，也是一种结果",
        body: "门禁只有能够说“不”，才有存在的价值。以下运行均由开发者完成并评分。",
        items: [
          { result: "0.5700 对 0.6283", text: "2026 年 8 月 27 日，在两块云端 GPU 上训练了一个 Qwen3-8B 适配器。它的得分低于正在使用的版本，因此被拒绝，生产版本没有改变。" },
          { result: "0.5417，门禁为 0.6", text: "这是系统自行提出的改进目前取得的最好真实成绩，没有通过。" },
          { result: "0.9857 升至 1.0000", text: "2026 年 9 月 10 日，发票读取适配器在 30 个封存的合成案例上有所提高，目前仍是候选。" }
        ]
      },
      limits: {
        title: "OneForge 不作出的主张",
        items: [
          "它没有从头训练过大型语言模型。",
          "用适配器微调，不等于制造了新模型。",
          "训练顺利完成，不代表模型变好。",
          "它不能扩大自己的权限，也不能发布自己的成果。"
        ],
        next: "下一步，是让一个候选在他人准备的测试上通过同一道门禁。"
      },
      contact: "交流 OneForge"
    }
  },
  "ai-recycle": {
    en: {
      eyebrow: "Digital Asset Regeneration & Autonomous Intelligence Manufacturing",
      title: "Give digital assets\na second life.",
      intro: "Most software is abandoned long before its useful parts wear out. AI Recycle OS studies how to take code, models and data apart, recombine what is still useful, and keep a record of where each part came from.",
      state: "In research & development / reference platform",
      flow: {
        title: "From retired asset to accountable candidate",
        body: "Uploaded code is never run on the control system. A separate worker tests it inside a container without network access and signs the result.",
        steps: [
          { title: "Import", text: "Origin, version and stated rights" },
          { title: "Understand", text: "Structure, dependencies and reusable parts" },
          { title: "Approve", text: "A person approves the plan", tone: "person" },
          { title: "Recompose", text: "Builds a new candidate", tone: "core" },
          { title: "Test apart", text: "Isolated worker, signed receipt", tone: "check" },
          { title: "Review", text: "A person decides on use", tone: "person" }
        ],
        note: "Every candidate carries a passport that records its sources, changes, tests and limits."
      },
      abilities: {
        title: "What exists today",
        items: [
          { name: "Asset passport and lineage", text: "Records origin, versions, changes and whatever still blocks release.", status: "implemented" },
          { name: "Recoverable jobs", text: "Work survives interruption through leases, retries and recovery.", status: "implemented" },
          { name: "Separate test worker", text: "Runs candidates in an isolated container and signs what it observed.", status: "implemented" },
          { name: "Cross-project recomposition", text: "Finds compatible Python parts in different projects and assembles a new package for review.", status: "research" },
          { name: "Bounded repair", text: "A model may propose a fix after a real failing test. A person sets the files and the number of attempts.", status: "research" },
          { name: "Knowledge fusion and capability reuse", text: "Carries a useful ability from one asset to another. Design work only.", status: "planned" },
          { name: "Autonomous software manufacture", text: "Builds, tests and repairs a product without step-by-step direction. People would still approve delivery.", status: "long" },
          { name: "Model regeneration", text: "Tools for screening, combining and distilling models. No real large-model merge has been performed.", status: "research" },
          { name: "OneForge and OneClaw connections", text: "Adapters exist and are off by default.", status: "planned" }
        ]
      },
      evidence: {
        title: "What has been shown",
        body: "Acceptance tests use small, fixed examples. They show that the process works, and do not measure results on large projects.",
        items: [
          { result: "Isolated execution, signed", text: "An automated run on 18 December 2026 used a real container, checked the signed receipts and left no container behind." },
          { result: "Failure kept in view", text: "A repair starts only from a signed failing test, and the same tests judge the new version." },
          { result: "No promotion without people", text: "A candidate that passes is still marked for review. The system cannot release it." }
        ]
      },
      limits: {
        title: "What AI Recycle OS does not claim",
        items: [
          "It is not an autonomous code repair service or a public asset marketplace.",
          "A static check does not establish functional correctness.",
          "A stated licence is not legal clearance.",
          "Signed results show who ran a test. They do not prove that isolation was perfect."
        ],
        next: "Next comes work on larger, authorised projects, with tests written by people outside the team."
      },
      contact: "Discuss AI Recycle OS"
    },
    zh: {
      eyebrow: "数字资产再生与自主智能制造",
      title: "让数字资产，\n焕发新的生命力。",
      intro: "大多数软件被放弃时，其中有用的部分还远未失去价值。AI Recycle OS 研究如何拆解代码、模型与数据，重组仍然有用的部分，并记录每个部分的来历。",
      state: "正在研发 / 参考平台",
      flow: {
        title: "从退役资产到可追责的候选",
        body: "上传的代码不会在控制系统上运行。独立的执行者在没有网络的容器中测试，并对结果签名。",
        steps: [
          { title: "导入", text: "来源、版本与权利声明" },
          { title: "理解", text: "结构、依赖与可复用部分" },
          { title: "批准", text: "由人批准方案", tone: "person" },
          { title: "重组", text: "构建新的候选", tone: "core" },
          { title: "隔离测试", text: "独立执行者，签名收据", tone: "check" },
          { title: "审阅", text: "由人决定是否使用", tone: "person" }
        ],
        note: "每个候选都带有一本护照，记录来源、改动、测试与限制。"
      },
      abilities: {
        title: "目前已有的能力",
        items: [
          { name: "资产护照与谱系", text: "记录来源、版本、改动，以及仍在阻止发布的事项。", status: "implemented" },
          { name: "可恢复的任务", text: "通过租约、重试与恢复，任务中断后仍可继续。", status: "implemented" },
          { name: "独立的测试执行者", text: "在隔离容器中运行候选，并对观察到的结果签名。", status: "implemented" },
          { name: "跨项目重组", text: "在不同项目中找到兼容的 Python 部分，组装成新的软件包供审阅。", status: "research" },
          { name: "有界修复", text: "只有出现真实的失败测试后，模型才可以提出修复。可改的文件与次数由人设定。", status: "research" },
          { name: "知识融合与能力复用", text: "把有用的能力从一项资产带到另一项，目前只有设计。", status: "planned" },
          { name: "自主软件制造", text: "无须逐步指挥即可构建、测试并修复产品，交付仍由人批准。", status: "long" },
          { name: "模型再生", text: "用于筛查、组合与蒸馏模型的工具，尚未执行过真实的大模型合并。", status: "research" },
          { name: "与 OneForge、OneClaw 的连接", text: "已有适配器，默认关闭。", status: "planned" }
        ]
      },
      evidence: {
        title: "已经展示的结果",
        body: "验收测试使用小型的固定样例，说明流程可行，不代表在大型项目上的效果。",
        items: [
          { result: "隔离执行并签名", text: "2026 年 12 月 18 日的自动运行使用了真实容器，核对了签名收据，结束后没有残留容器。" },
          { result: "失败始终可见", text: "修复只能从一份签名的失败测试开始，新版本仍由同一组测试评判。" },
          { result: "没有人，就没有晋级", text: "通过测试的候选仍会标记为待审阅，系统不能自行发布。" }
        ]
      },
      limits: {
        title: "AI Recycle OS 不作出的主张",
        items: [
          "它不是自主代码修复服务，也不是公开的资产交易市场。",
          "静态检查不等于功能正确性验证。",
          "许可证声明不等于法律许可。",
          "签名能说明由谁执行了测试，不能证明隔离毫无缺陷。"
        ],
        next: "下一步是在更大的、经授权的项目上工作，并由团队以外的人编写测试。"
      },
      contact: "交流 AI Recycle OS"
    }
  },
  onehack: {
    en: {
      eyebrow: "Authorised security research",
      title: "Security intelligence.\nUnder human authority.",
      intro: "OneHack looks for weaknesses in code its users own or are authorised to test. One process finds a possible problem. A second process, with its own key, repeats the check before signing a receipt.",
      state: "R&D / controlled assessment",
      flow: {
        title: "The finder cannot sign its own findings",
        body: "Every task starts with a written scope that expires. Authority is checked again at each step, and a person can stop everything at once.",
        steps: [
          { title: "Scope", text: "Target, owner and expiry", tone: "person" },
          { title: "Examine", text: "Reads source without running it", tone: "core" },
          { title: "Candidate", text: "A possible weakness, not yet confirmed" },
          { title: "Verify", text: "A separate process repeats the check", tone: "check" },
          { title: "Receipt", text: "Signed and bound to the scope" },
          { title: "Review", text: "A person decides what to fix", tone: "person" }
        ],
        note: "A repeated static check confirms the observation. It does not prove that a weakness can be exploited."
      },
      abilities: {
        title: "What exists today",
        items: [
          { name: "Source analysis", text: "Follows untrusted input through Python, JavaScript and TypeScript code to risky operations.", status: "implemented" },
          { name: "Independent verification", text: "A separate verifier repeats the analysis and signs the receipt with its own key.", status: "implemented" },
          { name: "Repair proposals", text: "Suggested fixes go to a review queue. OneHack never changes the project itself.", status: "implemented" },
          { name: "Release check", text: "Stops a build when a change adds a new finding, and leaves accepted ones alone.", status: "implemented" },
          { name: "Signed requests from TheOne", text: "TheOne can ask for a review through a signed contract tied to one tenant and to permitted modes.", status: "implemented" },
          { name: "Model-assisted research", text: "Models may suggest where to look. They are off by default and cannot decide what counts as evidence.", status: "research" }
        ]
      },
      evidence: {
        title: "Built to be checked",
        body: "These are properties of the system, covered by its automated tests. They are not a measure of how many weaknesses it finds.",
        items: [
          { result: "Two processes, two roles", text: "In the standard container setup, only the verifier receives the signing key." },
          { result: "Receipts can be revoked", text: "When a key is revoked, the receipts it signed no longer pass verification." },
          { result: "Read-only by design", text: "Source review runs no project code and contacts no outside target." }
        ]
      },
      limits: {
        title: "What OneHack does not claim",
        items: [
          "It is not an autonomous attacker, and it never chooses its own targets.",
          "It does not test systems without explicit authorisation.",
          "It holds no security certification and has had no third-party security review.",
          "We publish no detection rate. It may miss weaknesses and may report false ones."
        ],
        next: "Next come detection tests on independent, labelled code and an outside security review."
      },
      contact: "Discuss an authorised assessment"
    },
    zh: {
      eyebrow: "授权安全研究",
      title: "安全智能，\n始终在人类授权之下。",
      intro: "OneHack 在使用者拥有或获准测试的代码中寻找弱点。一个进程发现可能的问题，另一个持有独立密钥的进程重新核对，然后才签发收据。",
      state: "研发 / 受控评估",
      flow: {
        title: "发现者不能为自己的发现签字",
        body: "每项任务都从一份会过期的书面范围开始。每一步都会重新核对授权，人可以随时停止全部任务。",
        steps: [
          { title: "范围", text: "对象、负责人与有效期", tone: "person" },
          { title: "检查", text: "读取源代码，但不运行", tone: "core" },
          { title: "候选", text: "可能的弱点，尚未确认" },
          { title: "验证", text: "独立进程重新核对", tone: "check" },
          { title: "收据", text: "经过签名并绑定范围" },
          { title: "审阅", text: "由人决定修复什么", tone: "person" }
        ],
        note: "重复一次静态检查可以确认观察结果，但不能证明弱点可被利用。"
      },
      abilities: {
        title: "目前已有的能力",
        items: [
          { name: "源代码分析", text: "在 Python、JavaScript 与 TypeScript 代码中，追踪不可信输入如何到达高风险操作。", status: "implemented" },
          { name: "独立验证", text: "独立的验证器重新分析，并用自己的密钥签发收据。", status: "implemented" },
          { name: "修复建议", text: "建议的修复进入审阅队列，OneHack 从不自行改动项目。", status: "implemented" },
          { name: "发布检查", text: "改动带来新的发现时阻止构建，已接受的发现不受影响。", status: "implemented" },
          { name: "来自 TheOne 的签名请求", text: "TheOne 可以通过签名契约请求审查，契约绑定单一租户与允许的模式。", status: "implemented" },
          { name: "模型辅助研究", text: "模型可以建议查看哪里，默认关闭，并且不能决定什么算作证据。", status: "research" }
        ]
      },
      evidence: {
        title: "为可核查而建",
        body: "以下是系统自身的性质，由自动化测试覆盖，并不代表它能发现多少弱点。",
        items: [
          { result: "两个进程，两种角色", text: "在标准的容器部署中，只有验证器持有签名密钥。" },
          { result: "收据可以吊销", text: "密钥一旦吊销，由它签发的收据便不再通过验证。" },
          { result: "设计上只读", text: "源代码审查不运行项目代码，也不联系任何外部目标。" }
        ]
      },
      limits: {
        title: "OneHack 不作出的主张",
        items: [
          "它不是自主攻击者，也从不自行选择目标。",
          "没有明确的授权边界，它不测试任何系统。",
          "它没有安全认证，也没有经过第三方安全评审。",
          "我们没有公布检出率。它可能漏掉弱点，也可能误报。"
        ],
        next: "下一步是在独立标注的代码上测试检出能力，并接受外部安全评审。"
      },
      contact: "交流授权安全评估"
    }
  }
};
