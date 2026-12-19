import type { Locale } from "@/lib/i18n";

/** Plain answers for people, and for the assistants they ask. Keep each to what is true today. */
type T = Record<Locale, string>;
export type Answers = { what: T; who: T; now: T };
export const answers = {
  theone: {
    what: { en: "TheOne is an AI agent workspace from OneAI Labs for coding, research, documents and ongoing tasks. It plans the work, asks for permission before consequential actions and keeps a record.", zh: "TheOne 是 OneAI Labs 的 AI 智能体工作空间，用于编程、调研、文档与持续任务。它规划工作，在重要行动之前请求许可，并保留记录。" },
    who: { en: "People and teams who want to hand over whole tasks and still approve what matters.", zh: "希望交出完整任务，同时保留关键决定权的个人与团队。" },
    now: { en: "It is available on the web and on desktop. Features vary by version, and the system as a whole has not passed production acceptance.", zh: "目前提供网页版与桌面版，功能因版本而异。系统整体尚未通过生产验收。" }
  },
  onegpu: {
    what: { en: "OneGPU is an inference engine that runs open language models on Apple GPUs and checks its arithmetic against a more precise reference. It is software, not a chip.", zh: "OneGPU 是一个推理引擎，在 Apple GPU 上运行开放语言模型，并把运算与更精确的参照核对。它是软件，不是芯片。" },
    who: { en: "Engineers who study local inference and need to explain where two results differ.", zh: "研究本地推理，并需要说明两个结果差在哪里的工程师。" },
    now: { en: "It serves Qwen3-8B on one trusted Mac. Operations approval is pending and the code is private.", zh: "可以在一台受信任的 Mac 上运行 Qwen3-8B。运营批准尚未完成，代码没有公开。" }
  },
  onemind: {
    what: { en: "OneMind is a research system that gives several AI models separate roles, checks what can be calculated and returns one proposal with its evidence.", zh: "OneMind 是一个研究系统，让多个 AI 模型分担不同角色，对能够计算的部分进行核对，并给出一份附有证据的方案。" },
    who: { en: "Researchers working on multi-model reasoning and on how to judge disagreement.", zh: "研究多模型推理，以及如何判断分歧的研究者。" },
    now: { en: "The council of models and the calculation checks are coded. Newer features are off by default.", zh: "多模型议会与计算核对已有代码，较新的功能默认关闭。" }
  },
  oneforge: {
    what: { en: "OneForge manages how an AI model or agent is trained, tested, approved, released and rolled back.", zh: "OneForge 管理 AI 模型或智能体的训练、测试、批准、发布与回滚。" },
    who: { en: "Teams that change their own models and need a second person to approve each release.", zh: "会修改自有模型，并需要由第二人批准每次发布的团队。" },
    now: { en: "Model release and cloud training have each been run. Commercial use has not begun.", zh: "模型发布与云端训练都已实际运行过，商业使用尚未开始。" }
  },
  "oneai-core": {
    what: { en: "OneAI Core is an API gateway for AI models. It handles access, routing, usage records and cost limits through an OpenAI-compatible interface.", zh: "OneAI Core 是 AI 模型的 API 网关，通过兼容 OpenAI 的接口管理接入、路由、用量记录与成本上限。" },
    who: { en: "Developers who use more than one model and need to see what each request costs.", zh: "使用多个模型，并需要了解每次请求成本的开发者。" },
    now: { en: "The API and its documentation are online. Available models can change, so check the current catalogue.", zh: "API 与文档已经上线。可用模型可能变化，请以当前目录为准。" }
  }
} as const satisfies Record<string, Answers>;
export type AnswerId = keyof typeof answers;
