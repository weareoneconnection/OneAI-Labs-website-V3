"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, CircleDot, ShieldCheck } from "lucide-react";
import type { Locale } from "@/lib/i18n";

const steps = {
  en: [
    { title: "Understand the goal", state: "INTENT", description: "The task is decomposed into an objective, expected outputs and explicit constraints.", detail: "Objective captured · scope clarified" },
    { title: "Check authorization", state: "AUTHORITY", description: "Actions that affect tools, accounts or external state require clear and limited authorization.", detail: "Approval boundary · scoped permissions" },
    { title: "Carry out the plan", state: "EXECUTION", description: "The execution layer follows approved steps and records outcomes; this display does not run an actual task.", detail: "Task steps · observable progress" },
    { title: "Review the evidence", state: "VERIFICATION", description: "Independent verification evaluates results and links relevant evidence before completion.", detail: "Evidence references · review decision" }
  ],
  zh: [
    { title: "理解目标", state: "目标", description: "将任务分解为明确目标、预期产出与约束条件。", detail: "目标记录 · 范围确认" },
    { title: "检查授权", state: "授权", description: "涉及工具、账号或外部状态的动作，必须通过明确且有限的授权。", detail: "审批边界 · 最小权限" },
    { title: "执行计划", state: "执行", description: "执行层根据已批准的步骤推进并记录结果。此界面不会运行真实任务。", detail: "任务步骤 · 进度记录" },
    { title: "验证证据", state: "验证", description: "由独立验证环节评估结果，关联必要证据后再判断任务是否完成。", detail: "证据关联 · 复核决策" }
  ]
} as const;

const labels = {
  en: { eyebrow: "ILLUSTRATIVE INTERACTIVE WALKTHROUGH", note: "Conceptual demonstration. No live execution, model inference, external actions or production verification occurs here.", progress: "Stage", previous: "Previous", next: "Next stage", restart: "Restart", complete: "Concept sequence complete", step: "Select stage" },
  zh: { eyebrow: "交互式概念流程", note: "此处为模拟演示，不会触发真实任务、大模型推理、外部操作或生产环境验证。", progress: "阶段", previous: "上一步", next: "下一阶段", restart: "重新开始", complete: "概念演示已完成", step: "选择阶段" }
} as const;

export function WorkflowWalkthrough({ locale }: { locale: Locale }) {
  const [index, setIndex] = useState(0);
  const t = labels[locale];
  const current = steps[locale][index];
  return <div className="v7-workflow" aria-label={t.eyebrow}>
    <div className="v7-workflow-heading"><span><CircleDot size={14} aria-hidden="true" />{t.eyebrow}</span><strong>{t.progress} 0{index + 1} / 04</strong></div>
    <div className="v7-workflow-rail" role="group" aria-label={t.step}>
      {steps[locale].map((item, i) => <button
        key={item.state}
        type="button"
        aria-current={i === index ? "step" : undefined}
        className={"v7-workflow-step" + (i === index ? " is-selected" : "")}
        onClick={() => setIndex(i)}
      ><span>{i < index ? <Check size={15} aria-hidden="true" /> : String(i + 1).padStart(2, "0")}</span><small>{item.state}</small></button>)}
    </div>
    <div className="v7-workflow-body" aria-live="polite" aria-atomic="true">
      <div className="v7-workflow-glyph"><ShieldCheck size={32} strokeWidth={1.1} aria-hidden="true" /></div>
      <h3>{current.title}</h3>
      <p>{current.description}</p>
      <div className="v7-workflow-receipt"><span>ONEAI / PROCESS</span><strong>{current.detail}</strong><span>SIMULATED / NOT LIVE</span></div>
    </div>
    <div className="v7-workflow-controls">
      <button type="button" disabled={index === 0} onClick={() => setIndex(v => Math.max(0, v - 1))}><ArrowLeft size={17} aria-hidden="true" />{t.previous}</button>
      <button type="button" onClick={() => setIndex(v => v === 3 ? 0 : v + 1)}>{index === 3 ? t.restart : t.next}<ArrowRight size={17} aria-hidden="true" /></button>
    </div>
    <p className="v7-workflow-disclaimer">{t.note}</p>
  </div>;
}
