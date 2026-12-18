import type { Locale } from "@/lib/i18n";

const copy = {
  en: { title: "OneYi proposes. OneGPU answers.", body: "The two projects keep each other honest. OneYi has ideas about computation and no authority over it. OneGPU supplies the only answer that counts, which is a measurement on a real machine.", yi: "OneYi", yiText: "Chooses which setting to try next", gpu: "OneGPU", gpuText: "Runs it, times it and checks the arithmetic", out: "A candidate setting", back: "Time, memory and error", gate: "Release check", gateText: "At least 3% faster at the median, three rounds in four won, no case more than 5% slower, and every output check passed", stop: "Nothing has passed this check yet, so OneGPU still runs its earlier defaults." },
  zh: { title: "OneYi 提议，OneGPU 作答。", body: "两个项目互相约束。OneYi 对计算有想法，却没有权限；OneGPU 给出唯一算数的答案，即在真实机器上的测量。", yi: "OneYi", yiText: "选择下一个要尝试的配置", gpu: "OneGPU", gpuText: "运行、计时，并核对运算结果", out: "候选配置", back: "时间、内存与误差", gate: "发布检查", gateText: "中位数至少快 3%，四轮中至少胜出三轮，任何情形变慢不超过 5%，并通过全部输出检查", stop: "目前没有任何配置通过这道检查，因此 OneGPU 仍使用原有的默认设置。" }
} as const;

export function OneYiRelation({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return <section className="oy-relation" aria-labelledby="oy-relation-title">
    <div className="pd-head"><h2 id="oy-relation-title">{t.title}</h2><p>{t.body}</p></div>
    <div className="oy-pair">
      <div className="oy-box"><strong>{t.yi}</strong><span>{t.yiText}</span></div>
      <div className="oy-flow"><span data-way="out">{t.out}</span><span data-way="back">{t.back}</span></div>
      <div className="oy-box oy-box-gpu"><strong>{t.gpu}</strong><span>{t.gpuText}</span></div>
    </div>
    <div className="oy-gate"><strong>{t.gate}</strong><p>{t.gateText}</p></div>
    <p className="pd-flow-note">{t.stop}</p>
  </section>;
}
