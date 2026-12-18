import type { Locale } from "@/lib/i18n";

/** Copy for the four research product pages. Every statement was checked against the
 * project repositories on 18 December 2026. Those repositories are private, so pages
 * must not link to them. A status describes one capability, never a whole product. */
export type DossierId = "onemind" | "onegpu" | "ai-recycle" | "onehack";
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
  verified: { en: "Verified locally", zh: "本机已验证" },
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
          { name: "Stated precision", text: "An exact mode, and a faster mode with published error limits.", status: "implemented" },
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
          "It is not integrated into TheOne or OneForge.",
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
          { name: "写明的精度", text: "提供精确模式，以及公布误差上限的较快模式。", status: "implemented" },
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
          "目前没有接入 TheOne 或 OneForge。",
          "用于生产仍需硬件与运维方面的批准。"
        ],
        next: "下一步是由他人在不同机器和真实工作负载上重复测量。"
      },
      contact: "交流 OneGPU 研究"
    }
  },
  "ai-recycle": {
    en: {
      eyebrow: "Digital asset regeneration",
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
      eyebrow: "数字资产再生",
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
