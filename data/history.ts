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
] as const;

export const capabilityHistory: Record<string, (number | null)[]> = {
  anthropic: [94, 96, 96, 97],
  openai: [95, 95, 96, 93],
  "google-deepmind": [93, 93, 87, 84],
  "meta-ai": [85, 85, 85, 91],
  xai: [86, 86, 86, 86],
  deepseek: [84, 84, 84, 84],
  mistral: [80, 80, 80, 80],
  "zhipu-ai": [null, 84, 84, 84],
  "moonshot-ai": [null, 83, 83, 83],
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
];
