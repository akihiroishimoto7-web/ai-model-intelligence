// ---------------------------------------------------------------------------
// 企業「モデル性能」スコアの推移。
//
// 各時点の値は、このサイト自身の更新履歴（news.ts）に記録した変更から
// 再構成している。新しい値を出すたびに末尾へ1時点を追記する。
// null はその時点で追跡対象外だったことを示す（線はそこから始まる）。
// ---------------------------------------------------------------------------

export const HISTORY_DATES = [
  "2026-06-15",
  "2026-07-07",
  "2026-09-06",
  "2026-09-27",
  "2026-11-25",
  "2026-12-12",
  "2026-12-22",
] as const;

export const capabilityHistory: Record<string, (number | null)[]> = {
  anthropic: [94, 96, 96, 97, 97, 97, 98],
  openai: [95, 95, 96, 93, 94, 96, 95],
  "google-deepmind": [93, 93, 87, 84, 92, 92, 92],
  "meta-ai": [85, 85, 85, 91, 89, 89, 87],
  xai: [86, 86, 86, 86, 85, 85, 80],
  deepseek: [84, 84, 84, 84, 81, 81, 83],
  mistral: [80, 80, 80, 80, 83, 83, 82],
  "zhipu-ai": [null, 84, 84, 84, 83, 83, 82],
  "moonshot-ai": [null, 83, 83, 83, 86, 86, 85],
};

/** 推移の節目。チャート上に注記として描く。 */
export interface HistoryEvent {
  date: (typeof HISTORY_DATES)[number];
  slug: string;
  label: string;
}

export const historyEvents: HistoryEvent[] = [
  { date: "2026-07-07", slug: "anthropic", label: "Fable 5 首位" },
  { date: "2026-09-06", slug: "openai", label: "GPT-6 Astra 公開" },
  { date: "2026-09-06", slug: "google-deepmind", label: "3.5 Pro 3度目の延期" },
  { date: "2026-09-27", slug: "google-deepmind", label: "3.5 Pro 破棄" },
  { date: "2026-09-27", slug: "openai", label: "独立検証で修正" },
  { date: "2026-09-27", slug: "meta-ai", label: "Muse Spark 1.3" },
  { date: "2026-11-25", slug: "google-deepmind", label: "Gemini 4 で復帰" },
  { date: "2026-11-25", slug: "anthropic", label: "Fable 5.2 首位維持" },
  { date: "2026-11-25", slug: "mistral", label: "Large 4 公開" },
  { date: "2026-11-25", slug: "meta-ai", label: "Muse Wonder" },
  { date: "2026-12-12", slug: "openai", label: "GPT-6.3 Astra" },
  { date: "2026-12-22", slug: "anthropic", label: "Opus 5.6" },
  { date: "2026-12-22", slug: "xai", label: "第三者の実測で修正" },
];
