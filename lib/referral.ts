export type ReferralSource = { name: string; type: "ai" | "search" };

const services: readonly [RegExp, ReferralSource][] = [
  [/(^|\.)(chatgpt\.com|chat\.openai\.com)$/, { name: "chatgpt", type: "ai" }],
  [/(^|\.)perplexity\.ai$/, { name: "perplexity", type: "ai" }],
  [/^(claude\.ai)$/, { name: "claude", type: "ai" }],
  [/^gemini\.google\.com$/, { name: "gemini", type: "ai" }],
  [/^copilot\.microsoft\.com$/, { name: "copilot", type: "ai" }],
  [/(^|\.)(deepseek\.com|kimi\.com|doubao\.com)$/, { name: "other-ai", type: "ai" }],
  [/^(www\.)?google\.[a-z]{2,3}(\.[a-z]{2})?$/, { name: "google", type: "search" }],
  [/(^|\.)bing\.com$/, { name: "bing", type: "search" }],
  [/(^|\.)baidu\.com$/, { name: "baidu", type: "search" }],
  [/(^|\.)duckduckgo\.com$/, { name: "duckduckgo", type: "search" }]
];

/** The service a visit came from, by host name alone. ChatGPT also marks its links with utm_source. */
export function referralSource(referrer: string, query = ""): ReferralSource | null {
  let host = "";
  try { host = new URL(referrer).hostname; } catch { /* no usable referrer */ }
  const found = services.find(([pattern]) => pattern.test(host));
  if (found) return found[1];
  const tagged = new URLSearchParams(query).get("utm_source") ?? "";
  return services.find(([pattern, source]) => source.type === "ai" && pattern.test(tagged))?.[1] ?? null;
}
