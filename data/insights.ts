import type { Locale } from "@/lib/i18n";

/** Articles. Every measured number must appear in an evidence record listed under `sources`;
 * tests/search.test.mjs checks this in both languages. Nothing here is written for a search engine alone.
 */
type T = Record<Locale, string>;
type List = Record<Locale, readonly string[]>;
export type Block = { heading: T; text: List; list?: List; table?: { head: List; rows: readonly List[]; note: T } };
export type Article = { slug: string; published: string; updated?: string; title: T; description: T; answer: T; blocks: readonly Block[]; sources: readonly string[]; related: readonly { label: T; href: string }[] };

export const articles: readonly Article[] = [
  {
    slug: "onegpu-vs-mlx-apple-silicon", published: "2026-12-19",
    title: { en: "OneGPU and MLX on an Apple M5 Pro: speed and numerical error", zh: "Apple M5 Pro 上的 OneGPU 与 MLX：速度与数值误差" },
    description: { en: "Qwen3-8B on one 24 GB Mac. MLX was faster for one request, OneGPU was faster for eight. Includes the error test, the conditions and the limits.", zh: "在一台 24 GB 的 Mac 上运行 Qwen3-8B：单请求 MLX 更快，八路并发 OneGPU 更快。文中给出误差测试、条件与限制。" },
    answer: { en: "For one request, mlx-lm was slightly faster. For eight requests at once, OneGPU produced about half as many tokens again. Both results come from one computer and one model, and we ran the test ourselves.", zh: "单个请求时，mlx-lm 略快。八个请求同时进行时，OneGPU 的总输出约多一半。两项结果都来自同一台电脑、同一个模型，并由我们自己测试。" },
    blocks: [
      { heading: { en: "What we compared", zh: "比较了什么" }, text: {
        en: ["OneGPU is our own inference engine. MLX is Apple's open machine learning framework, and mlx-lm is the library that runs language models on it. We used mlx-lm 0.31.3 because it is well maintained and hard to beat on this hardware.", "Both ran Qwen3-8B in 4-bit form on an Apple M5 Pro with 24 GB of memory."],
        zh: ["OneGPU 是我们自己的推理引擎。MLX 是 Apple 的开源机器学习框架，mlx-lm 是在它之上运行语言模型的库。我们选用 mlx-lm 0.31.3，因为它维护良好，在这种硬件上也很难超越。", "两者都在配有 24 GB 内存的 Apple M5 Pro 上运行 4 位的 Qwen3-8B。"] } },
      { heading: { en: "Speed", zh: "速度" }, text: {
        en: ["Batching explains the difference. With one request there is little to share, and the mature library wins. With eight, the engine can run the same step for all of them together."],
        zh: ["差别来自批处理。只有一个请求时，几乎没有可以共用的工作，成熟的库更占优势。有八个请求时，引擎可以把同一步骤合在一起执行。"] },
        table: { head: { en: ["Tokens per second", "OneGPU V111", "mlx-lm 0.31.3"], zh: ["每秒词元数", "OneGPU V111", "mlx-lm 0.31.3"] }, rows: [
          { en: ["One request", "60.5", "61.7"], zh: ["单个请求", "60.5", "61.7"] },
          { en: ["Reading a 4K prompt", "1,691", "1,784"], zh: ["读取 4K 提示词", "1,691", "1,784"] },
          { en: ["Eight requests together", "301.7", "200.0"], zh: ["八个请求合计", "301.7", "200.0"] } ],
          note: { en: "Best of several runs. Results moved by about 2% between runs.", zh: "取多次运行的最好值，各次结果浮动约 2%。" } } },
      { heading: { en: "Numerical error", zh: "数值误差" }, text: {
        en: ["Faster arithmetic usually means fewer bits, so the numbers inside the model drift from the full calculation. In a separate test we counted how often four settings moved more than 0.002 away from 32-bit arithmetic, over 656 points.", "This test uses a later OneGPU version than the speed test above. The two tables should not be joined into one ranking."],
        zh: ["更快的运算通常意味着更少的位数，模型内部的数值因此会偏离完整计算。在另一项测试中，我们在 656 个检查点上统计四种设置与 32 位运算相差超过 0.002 的次数。", "这项测试使用的 OneGPU 版本晚于上面的速度测试，两张表不应合并成一个排名。"] },
        table: { head: { en: ["Setting", "Points over the limit"], zh: ["设置", "超限的检查点"] }, rows: [
          { en: ["OneGPU Accurate", "1 of 656"], zh: ["OneGPU 准确模式", "656 个中有 1 个"] },
          { en: ["OneGPU Fast", "120 of 656"], zh: ["OneGPU 快速模式", "656 个中有 120 个"] },
          { en: ["mlx-lm at 32 bits", "152 of 656"], zh: ["mlx-lm，32 位", "656 个中有 152 个"] },
          { en: ["mlx-lm, default", "656 of 656"], zh: ["mlx-lm，默认设置", "656 个中有 656 个"] } ],
          note: { en: "We wrote the limit and supplied the reference. MLX was never designed to meet it.", zh: "界限与参照都由我们给出，MLX 本来就不是为满足它而设计的。" } } },
      { heading: { en: "Does the error matter?", zh: "误差重要吗？" }, text: {
        en: ["Often it does not. A larger error did not always change the word the model chose. For chat on a laptop, the MLX default is a sensible choice.", "It matters when you need to explain why two runs differ, or when a release must be compared with the one before it. Those are the cases OneGPU is built for."],
        zh: ["多数时候并不重要。误差较大，也不一定会改变模型选出的词。在笔记本电脑上聊天，MLX 的默认设置是合理的选择。", "当你需要解释两次运行为何不同，或者要把新版本与前一版本比较时，它就重要了。OneGPU 正是为这些情况而做。"] } },
      { heading: { en: "What this does not show", zh: "这些结果不能说明什么" }, text: {
        en: ["One device and one model cannot tell you how either engine behaves elsewhere. Nobody outside OneAI Labs has repeated the test, and the OneGPU code is private. Treat these as our measurements until someone else confirms them."],
        zh: ["一台设备、一个模型，无法说明两种引擎在其他环境中的表现。OneAI Labs 以外还没有人重复过这项测试，OneGPU 的代码也没有公开。在得到他人确认之前，请把它们看作我们自己的测量。"] } }
    ],
    sources: ["OAL-GPU-01", "OAL-GPU-07"],
    related: [{ label: { en: "OneGPU", zh: "OneGPU" }, href: "/research/onegpu" }]
  },
  {
    slug: "why-we-refused-our-fastest-inference-mode", published: "2026-12-19",
    title: { en: "Why we refused to release our fastest inference mode", zh: "为什么我们拒绝发布最快的推理模式" },
    description: { en: "Fast mode read prompts up to 3.34 times as quickly and no chosen word changed. It still failed the limit we had written down. Here is how the decision was made.", zh: "快速模式读取提示词最多快 3.34 倍，所选词元也没有改变，但它没有通过事先写定的界限。本文说明这个决定是怎样做出的。" },
    answer: { en: "Because it broke a limit we had set before measuring. Fast mode was 2.48 to 3.34 times as quick at reading prompts, and 120 of 656 checked points were too far from the reference.", zh: "因为它突破了我们在测量之前定下的界限。快速模式读取提示词快 2.48 至 3.34 倍，但 656 个检查点中有 120 个偏离参照过多。" },
    blocks: [
      { heading: { en: "The tempting argument", zh: "很有诱惑力的理由" }, text: {
        en: ["In our sample, Fast mode never changed a word the model chose. It would have been easy to say that the error is invisible and ship the speed.", "The sample had 41 prompts. Text that never changed in 41 prompts may still change in the next one. The size of the drift was a warning: the worst point was 0.079 from the reference, and 0.27 when several requests were decoded together. Our limit was 0.002."],
        zh: ["在我们的样本中，快速模式从未改变模型选出的词。完全可以说误差看不出来，然后直接发布。", "但样本只有 41 个提示词。41 次没有改变，不代表下一次也不会。偏离的大小已经是警告：最差的点与参照相差 0.079，多个请求一起解码时为 0.27，而我们的界限是 0.002。"] } },
      { heading: { en: "Write the limit first", zh: "先写下界限" }, text: {
        en: ["A limit chosen after the result will always fit the result. Ours was written down before the test, and it also applies to modes we like. Accurate mode gains about 1.5 times the speed and went over the limit at one point of 656. We kept the limit and recorded that point as a failure."],
        zh: ["看到结果之后再定的界限，总能迁就结果。我们的界限在测试之前写定，对我们喜欢的模式同样有效。准确模式约快 1.5 倍，在 656 个检查点中有 1 个超限。我们没有放宽界限，而是把那个点记为失败。"] } },
      { heading: { en: "Two more results we turned down", zh: "另外两个被拒绝的结果" }, text: {
        en: ["OneYi, our optimisation project, searched for better GPU settings and found two that were 9.35% and 4.82% faster. They won 11 and 9 of 12 paired rounds.", "We adopted neither. The timing of the reference drifted by more than the gain, so we could not tell how much of the improvement was real. Some output tokens also disagreed."],
        zh: ["我们的优化项目 OneYi 在搜索更好的 GPU 配置时，找到两种分别快 9.35% 与 4.82% 的配置，在 12 轮配对测试中胜出 11 轮与 9 轮。", "两者都没有采用。参照的计时漂移超过了增益本身，无法判断有多少是真正的提升。部分输出词元也不一致。"] } },
      { heading: { en: "A release check you can copy", zh: "可以直接采用的发布检查" }, text: { en: ["None of this needs special tools."], zh: ["这些都不需要特殊工具。"] },
        list: { en: ["Write the limit and the number of test points before you measure.", "Keep a slow, precise version as the reference.", "Time the old and new versions in alternating order.", "Measure how far the reference itself drifts. Ignore any gain smaller than that.", "Record refused results where the next person will find them."],
          zh: ["在测量之前写下界限与检查点数量。", "保留一个较慢但精确的版本作为参照。", "交替运行新旧版本来计时。", "测量参照自身的漂移，小于漂移的增益一律不算。", "把被拒绝的结果记录在后来者能找到的地方。"] } },
      { heading: { en: "Limits of this account", zh: "本文的限制" }, text: {
        en: ["All tests ran on one Apple M5 Pro with one model, partly on battery power and with memory under pressure. Fast mode is a working version that has not been merged. The speed ratios are more reliable than any absolute number."],
        zh: ["所有测试都在一台 Apple M5 Pro 上用一个模型完成，部分测试使用电池供电，内存也处于压力之下。快速模式是尚未合并的工作版本。速度比值比任何绝对数字更可靠。"] } }
    ],
    sources: ["OAL-GPU-03", "OAL-GPU-06", "OAL-YI-02"],
    related: [{ label: { en: "OneGPU", zh: "OneGPU" }, href: "/research/onegpu" }, { label: { en: "OneYi", zh: "OneYi" }, href: "/research/oneyi" }]
  },
  {
    slug: "ai-self-review-made-results-worse", published: "2026-12-19",
    title: { en: "We asked an AI agent to review its own work. The results got worse", zh: "让 AI 智能体审查自己的工作，结果反而变差" },
    description: { en: "Self-review lowered our agent's score from 21 to 19. Independent review was inconclusive. In a second test, an agent accepted a fault that did not exist.", zh: "自我审查使智能体得分由 21 降至 19，独立审查没有得出定论。在另一项测试中，智能体接受了并不存在的缺陷。" },
    answer: { en: "Self-review lowered the score from 21 to 19, so we rolled it back. A separate reviewer looked slightly better, but the uncertainty was too wide to call it an improvement.", zh: "自我审查使得分由 21 降至 19，因此我们将其回滚。由另一个系统审查时略有提高，但不确定范围太大，不能算作改进。" },
    blocks: [
      { heading: { en: "What we tried", zh: "我们做了什么" }, text: {
        en: ["Asking a model to check its own answer is common advice. We tested it on a small internal set of tasks by comparing the same agent with and without a review step.", "Self-review lost two points. Independent review, where another system did the checking, added 0.50 on average, with an interval from −0.50 to +1.83. That range includes zero, so we did not merge it."],
        zh: ["让模型检查自己的答案，是一条常见的建议。我们在一组小型内部任务上做了测试，比较同一个智能体在有无审查步骤时的表现。", "自我审查少了两分。由另一个系统进行的独立审查平均增加 0.50，区间为 −0.50 至 +1.83。这个范围包含零，所以我们没有合并。"] } },
      { heading: { en: "A possible reason", zh: "一个可能的原因" }, text: {
        en: ["A reviewer that is asked to find problems tends to find some. When there are none, it may change work that was already right. Our data does not prove this is what happened here.", "A later test points the same way. We gave TheOne one case with a real fault and one that described a fault that did not exist. It found the real one in 3 of 3 attempts. It rejected the false one in 0 of 3, and two of those attempts ran out of time. That version was not promoted."],
        zh: ["被要求找问题的审查者，往往总能找出一些。没有问题时，它可能会改动原本正确的内容。我们的数据不能证明这里就是如此。", "后来的一项测试指向同一方向。我们给 TheOne 两个案例，一个含有真实缺陷，另一个描述了并不存在的缺陷。真实的缺陷 3 次中找到 3 次，虚假的缺陷 3 次中识破 0 次，其中两次超时。该版本未获晋级。"] } },
      { heading: { en: "What we do instead", zh: "我们现在的做法" }, text: { en: ["We now treat a review as one opinion and look for something outside the model to settle the question."], zh: ["现在我们把审查看作一种意见，并寻找模型之外的依据来作出判断。"] },
        list: { en: ["Prefer checks that run: tests, builds, calculations and comparisons with a source.", "Include cases where the right answer is to change nothing.", "Compare with and without the review step before keeping it.", "Let a person make the final decision on changes that matter."],
          zh: ["优先使用能够运行的检查：测试、构建、计算，以及与来源比对。", "在测试中加入“正确答案是不做改动”的案例。", "保留审查步骤之前，先比较有它和没有它的结果。", "重要的改动由人作最后决定。"] } },
      { heading: { en: "How far to trust this", zh: "这些结果有多可信" }, text: {
        en: ["Not very far. The task set was small and had flaws of its own, and we could not find the raw runs when we prepared the record. Two cases are too few for a rate. We publish the result because it is a reason to test the advice on your own tasks, not because it settles the matter."],
        zh: ["可信度有限。任务集很小，自身也有缺陷，整理记录时没有找到原始运行数据。两个案例也远不足以得出比率。我们公开这个结果，是因为它值得你在自己的任务上验证这条建议，而不是因为问题已有定论。"] } }
    ],
    sources: ["OAL-ONE-02", "OAL-ONE-04"],
    related: [{ label: { en: "TheOne", zh: "TheOne" }, href: "/theone" }, { label: { en: "OneMind", zh: "OneMind" }, href: "/research/onemind" }]
  },
  {
    slug: "ai-agent-permissions-and-approval", published: "2026-12-19",
    title: { en: "How to control what an AI agent is allowed to do", zh: "如何控制 AI 智能体的权限与审批" },
    description: { en: "Five decisions to make before an AI agent touches real work: scope, approval, evidence, separate checking and the way back. With one recorded example.", zh: "让 AI 智能体接触真实工作之前，需要先作出五个决定：范围、审批、证据、独立检查与回退方式。附一个有记录的例子。" },
    answer: { en: "Give the agent a narrow task and only the access that task needs. Ask a person before any step that is hard to undo. Let something other than the agent check the result, and know how to go back before you start.", zh: "给智能体一项范围明确的任务，只开放完成任务所需的权限。凡是难以撤销的步骤，先由人批准。由智能体以外的一方检查结果，并在开始之前就想好怎样退回。" },
    blocks: [
      { heading: { en: "Five decisions before you start", zh: "开始之前的五个决定" }, text: { en: ["Write the answers down. If nobody can answer one of them, the workflow is not ready for an agent."], zh: ["把答案写下来。如果其中任何一项没有人能回答，这个流程就还不适合交给智能体。"] },
        list: { en: ["Scope. Which task, which files or accounts, and when does permission end?", "Approval. Which steps need a person, and who is that person?", "Evidence. What must the agent leave behind so that someone can see what happened?", "Checking. Who or what judges the result, and is it separate from the agent?", "Return. How do you undo the work, and have you tried it?"],
          zh: ["范围：哪项任务，涉及哪些文件或账号，权限何时结束？", "审批：哪些步骤需要人批准，由谁批准？", "证据：智能体必须留下什么，别人才能看清发生过的事？", "检查：由谁或用什么判断结果，它是否独立于智能体？", "回退：怎样撤销这些工作，你是否试过？"] } },
      { heading: { en: "Which steps need approval", zh: "哪些步骤需要批准" }, text: { en: ["Asking for everything teaches people to click yes without reading. Sort actions by how hard they are to undo instead."], zh: ["事事都要批准，只会让人习惯于不看就点同意。更好的办法是按撤销的难度来划分。"] },
        table: { head: { en: ["Action", "Suggested rule"], zh: ["行动", "建议的规则"] }, rows: [
          { en: ["Read, search, draft", "Allow within the agreed scope"], zh: ["阅读、搜索、起草", "在约定范围内允许"] },
          { en: ["Change a copy or a branch", "Allow, and keep a record"], zh: ["修改副本或分支", "允许，并保留记录"] },
          { en: ["Send, publish, merge, delete", "Ask a named person each time"], zh: ["发送、发布、合并、删除", "每次由指定的人批准"] },
          { en: ["Pay, sign, change access rights", "Keep with people"], zh: ["付款、签署、更改权限", "由人自己完成"] } ],
          note: { en: "A starting point, not a legal or security standard. Adjust it to your own risks.", zh: "这是一个起点，不是法律或安全标准，请按自身风险调整。" } } },
      { heading: { en: "One recorded example", zh: "一个有记录的例子" }, text: {
        en: ["In November 2026, TheOne was given six named faults on its own website. It changed 20 files and sent them for review. Automated quality and build checks passed, and a person merged the work 20 minutes later.", "The agent could propose but the decision stayed with a person. The record has gaps too: it does not show the reasoning, the cost, or which lines a person may have edited. One task on our own site is an example, not a success rate."],
        zh: ["2026 年 11 月，TheOne 收到自己官网上六处列明的问题。它改动了 20 个文件并提交审阅，自动质量检查与构建检查通过，20 分钟后由人合并。", "智能体可以提出改动，决定权仍在人手中。这份记录也有缺口：没有说明推理过程、成本，也没有说明哪些行可能由人修改。自有网站上的一项任务只是例子，不是成功率。"] } },
      { heading: { en: "Do not let the agent grade itself", zh: "不要让智能体给自己打分" }, text: {
        en: ["In our tests, self-review made an agent's results worse. Use checks that run outside the model, and keep the key that signs a result away from the agent that produced it."],
        zh: ["在我们的测试中，自我审查让智能体的结果变差。应使用在模型之外运行的检查，并把签署结果的密钥与产生结果的智能体分开。"] } },
      { heading: { en: "Start with one workflow", zh: "从一个流程开始" }, text: {
        en: ["Choose a task that happens often, has an owner and is cheap to undo. Agree on what would make you stop. Widen the scope only after the records show that the checks catch mistakes."],
        zh: ["选择一项经常发生、有负责人、撤销成本低的任务，事先约定什么情况下停止。等记录表明检查确实能发现错误，再扩大范围。"] } }
    ],
    sources: ["OAL-ONE-03", "OAL-ONE-02"],
    related: [{ label: { en: "Agent workflows", zh: "智能体流程" }, href: "/solutions/agents" }, { label: { en: "TheOne", zh: "TheOne" }, href: "/theone" }]
  }
];
export const getArticle = (slug: string) => articles.find((item) => item.slug === slug);
