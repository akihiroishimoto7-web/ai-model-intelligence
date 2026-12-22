// ---------------------------------------------------------------------------
// Artificial Analysis Intelligence Index v5.1 の実測値（2026-12-22 取得）。
// score は総合指数、cost は指数の1タスクを解くのにかかった実費（米ドル）。
// 各モデルは最も高いスコアが出た推論設定で並べる。編集部の採点とは別物。
// ---------------------------------------------------------------------------
export const AA_META = {
  version: "v5.1",
  date: "2026-12-22",
  url: "https://artificialanalysis.ai/leaderboards/models",
};

export interface AaRow {
  model: string;
  companySlug: string;
  seriesSlug: string;
  score: number;
  cost: number;
  /** 図の中での名札の位置。 */
  side?: "l" | "r" | "t" | "b";
  /** 狭い画面でも名札を出す主要モデル。 */
  key?: boolean;
}

export const aaRows: AaRow[] = [
  { model: "Opus 5.6", companySlug: "anthropic", seriesSlug: "claude", score: 65, cost: 11.56, side: "t", key: true },
  { model: "Fable 5.2", companySlug: "anthropic", seriesSlug: "claude", score: 62, cost: 32.63, side: "t", key: true },
  { model: "Sonnet 5.6", companySlug: "anthropic", seriesSlug: "claude", score: 59, cost: 7.89, side: "r" },
  { model: "Haiku 5.5", companySlug: "anthropic", seriesSlug: "claude", score: 34, cost: 2.28, side: "b" },
  { model: "GPT-6.3 Astra", companySlug: "openai", seriesSlug: "gpt", score: 61, cost: 8.06, side: "l", key: true },
  { model: "GPT-6.2 Sol", companySlug: "openai", seriesSlug: "gpt", score: 54, cost: 1.14, side: "t", key: true },
  { model: "GPT-6.1 Terra", companySlug: "openai", seriesSlug: "gpt", score: 47, cost: 1.08, side: "r" },
  { model: "Gemini 4 Neon", companySlug: "google-deepmind", seriesSlug: "gemini", score: 59, cost: 7.52, side: "l", key: true },
  { model: "Gemini 4 Carbon", companySlug: "google-deepmind", seriesSlug: "gemini", score: 55, cost: 8.8, side: "r" },
  { model: "Gemini Helium", companySlug: "google-deepmind", seriesSlug: "gemini", score: 55, cost: 3.8, side: "t" },
  { model: "Muse Wonder", companySlug: "meta-ai", seriesSlug: "muse", score: 40, cost: 7.83, side: "r", key: true },
  { model: "Kimi K3.1 Pro", companySlug: "moonshot-ai", seriesSlug: "kimi", score: 43, cost: 4.59, side: "t", key: true },
  { model: "DeepSeek V4.1 Flash", companySlug: "deepseek", seriesSlug: "deepseek", score: 38, cost: 0.97, side: "t" },
  { model: "GLM-5.4", companySlug: "zhipu-ai", seriesSlug: "glm", score: 37, cost: 6.62, side: "b" },
  { model: "Mistral 5 Flash", companySlug: "mistral", seriesSlug: "mistral", score: 37, cost: 0.99, side: "r", key: true },
  { model: "Mistral Large 4", companySlug: "mistral", seriesSlug: "mistral", score: 24, cost: 2.77, side: "r" },
  { model: "Grok 4.7", companySlug: "xai", seriesSlug: "grok", score: 34, cost: 14.89, side: "r", key: true },
];
