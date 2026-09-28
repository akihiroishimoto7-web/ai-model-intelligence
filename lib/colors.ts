// 企業ごとの識別色。散布図・勢力図など複数のビジュアルで共有する。
// 暖色アイボリー背景で判別でき、かつ彩度を抑えたトーンに揃える。
export const COMPANY_COLOR: Record<string, string> = {
  openai: "#0e8a6e",
  anthropic: "#cc6a3e",
  "google-deepmind": "#2f6df0",
  // #7a5cf0 は Google の青と色覚特性によって区別不能（ΔE 1.2）だったため変更。
  "meta-ai": "#6b3fa0",
  xai: "#1f2937",
  deepseek: "#b3308f",
  mistral: "#e08a1e",
  "zhipu-ai": "#0e7490",
  "moonshot-ai": "#4d7c0f",
};

/** 既定色（未登録の企業）。クレイのアクセント。 */
export const FALLBACK_COLOR = "#BC5A38";

export const companyColor = (slug: string): string =>
  COMPANY_COLOR[slug] ?? FALLBACK_COLOR;

// ---------------------------------------------------------------------------
// 陣営（camp）。勢力図の扇形グループに使う。
// 「重みの公開方針 × 地理」という、実務上いちばん効く軸で切っている。
// ---------------------------------------------------------------------------

export type CampKey = "frontier-closed" | "open-west" | "open-china";

export interface Camp {
  key: CampKey;
  label: string;
  companySlugs: string[];
}

/**
 * 陣営。配列の順に、円周上を上（-90°）から時計回りに配置する。
 * 扇の開きは所属企業数に比例して動的に決まるため、企業を足しても構図が崩れない。
 */
export const CAMPS: Camp[] = [
  {
    key: "frontier-closed",
    label: "クローズド・フロンティア",
    // Meta は 2026-09 の Muse Spark 1.3（クローズド）でこの陣営へ移動。
    // Llama のオープン路線は土台として継続するが、フロンティアの本命は非公開。
    companySlugs: ["openai", "anthropic", "google-deepmind", "meta-ai", "xai"],
  },
  {
    key: "open-china",
    label: "中国オープン",
    companySlugs: ["deepseek", "zhipu-ai", "moonshot-ai"],
  },
  {
    key: "open-west",
    label: "欧州オープン",
    companySlugs: ["mistral"],
  },
];

/** 陣営ごとの扇（開始角・終了角・中心角）を、実在する所属企業数に比例して算出する。 */
export function campArcs(
  countOf: (camp: Camp) => number,
  opts: { startAngle?: number; gap?: number } = {}
): { camp: Camp; start: number; end: number; center: number }[] {
  const startAngle = opts.startAngle ?? -160;
  const gap = opts.gap ?? 18;
  const active = CAMPS.filter((c) => countOf(c) > 0);
  const total = active.reduce((a, c) => a + countOf(c), 0) || 1;
  const usable = 360 - gap * active.length;

  let cursor = startAngle;
  return active.map((camp) => {
    const span = (countOf(camp) / total) * usable;
    const start = cursor;
    const end = cursor + span;
    cursor = end + gap;
    return { camp, start, end, center: (start + end) / 2 };
  });
}

export const campOf = (slug: string): Camp | undefined =>
  CAMPS.find((c) => c.companySlugs.includes(slug));
