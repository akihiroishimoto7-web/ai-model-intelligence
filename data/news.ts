import type { NewsItem, NewsCategory } from "./types";

// ---------------------------------------------------------------------------
// 更新履歴 / ニュース。
//
// ★ 毎日の更新はこの配列の先頭に1件ずつ追記してください。
//   - date は新しいものほど上（降順）。表示側で自動ソートするので順不同でも可。
//   - companySlugs / modelSlugs を付けると該当ページにも自動表示されます。
//   - 内容は編集部の観測・要約であり、各社の公式発表そのものではありません。
//
// 下記は初期サンプル。実際のニュースが出たら置き換え・追記してください。
// ---------------------------------------------------------------------------

export const news: NewsItem[] = [
  {
    date: "2026-06-16",
    title: "配布力・エコシステムの定義を整理し、Googleの配布力を上方修正",
    summary:
      "『配布力＝Search/OS/オフィス等への既定組み込みを含む構造的リーチ』『エコシステム＝AI開発者の勢い』と切り分けを明確化。これに伴いGoogle DeepMindの配布力を95→97（OpenAIは97→95）、エコシステムを88→90に修正。Searchとモバイルの既定配布で実質最大級という実態を反映した。",
    category: "company",
    companySlugs: ["google-deepmind", "openai"],
  },
  {
    date: "2026-06-16",
    title: "ベンチマークに SWE-bench Verified の実測値を反映（コーディング軸）",
    summary:
      "Model View のコーディング列を、SWE-bench Verified の公開実測値（出典: llm-stats.com, 2026-06-15）に置き換え。Claude Fable 5 が95.0%で首位、Gemini 3.1 Pro・DeepSeek V4 Pro Max が80.6%、前世代 GPT-5.2 が80.0%。現行の GPT-5.5 は Verified 未掲載のため推定表示（公表値は SWE-bench Pro 58.6% 等）。指標ヒートマップも追加した。",
    category: "research",
    companySlugs: ["anthropic", "google-deepmind", "openai", "deepseek", "mistral"],
    modelSlugs: ["claude", "gemini", "gpt", "deepseek", "mistral"],
    source: "llm-stats.com（SWE-bench Verified）",
  },
  {
    date: "2026-06-12",
    title: "効率路線の価格圧力が市場全体に波及",
    summary:
      "DeepSeekに代表されるコスト対性能の改善が、上位モデルの価格設定にも影響。各社が中位ティアの値下げと効率改善で対応する動きが続いている。",
    category: "market",
    companySlugs: ["deepseek", "openai", "google-deepmind"],
    modelSlugs: ["deepseek"],
  },
  {
    date: "2026-06-08",
    title: "コーディング・エージェント用途でClaudeの採用が拡大",
    summary:
      "長期的なソフトウェア開発タスクでの信頼性を背景に、開発ツール側のClaude優先採用が広がる。エージェントの実務信頼性が選定の主因に。",
    category: "product",
    companySlugs: ["anthropic"],
    modelSlugs: ["claude"],
  },
  {
    date: "2026-06-05",
    title: "Geminiの最新世代がフロンティア級に到達",
    summary:
      "マルチモーダルと超長文脈の強みに加え、推論・コーディングでも上位グループ入り。TPUの経済性とSearch配布力が長期の構造的優位として再評価。",
    category: "model",
    companySlugs: ["google-deepmind"],
    modelSlugs: ["gemini"],
  },
  {
    date: "2026-05-30",
    title: "フロンティアの性能差が縮小傾向",
    summary:
      "OpenAIが配布力で首位を保つ一方、推論・コーディングではAnthropic・Googleが肉薄。トップ集団の性能差はわずかな水準に。",
    category: "market",
    companySlugs: ["openai", "anthropic", "google-deepmind"],
  },
  {
    date: "2026-05-20",
    title: "Llamaがオープンウェイトの標準的土台として定着",
    summary:
      "ローカル・オンプレ・ファインチューニングの起点としてLlamaの存在感が一段と拡大。クローズドとの性能差は残るが、エコシステムの重力は増している。",
    category: "model",
    companySlugs: ["meta-ai"],
    modelSlugs: ["llama"],
  },
  {
    date: "2026-05-18",
    title: "xAIが計算資源と反復速度で急伸",
    summary:
      "大規模学習クラスタを背景にGrokの性能差が縮小。次の論点は企業向けの信頼性とガバナンス体制の整備。",
    category: "company",
    companySlugs: ["xai"],
    modelSlugs: ["grok"],
  },
  {
    date: "2026-05-08",
    title: "Mistralが欧州データ主権の選択肢として存在感",
    summary:
      "オープンウェイトと商用モデルの両立、効率重視の路線で、米国系に代わる選択肢として欧州企業の関心を集める。",
    category: "company",
    companySlugs: ["mistral"],
    modelSlugs: ["mistral"],
  },
];

/** カテゴリーの日本語ラベル。 */
export const NEWS_CATEGORY_LABEL: Record<NewsCategory, string> = {
  model: "モデル",
  product: "プロダクト",
  research: "研究",
  safety: "安全性",
  market: "市場",
  company: "企業",
};

/** 日付の新しい順にソートして返す。 */
export function sortedNews(items: NewsItem[] = news): NewsItem[] {
  return [...items].sort((a, b) => (a.date < b.date ? 1 : -1));
}

/** 特定の企業に紐づく更新履歴。 */
export function newsForCompany(slug: string): NewsItem[] {
  return sortedNews().filter((n) => n.companySlugs?.includes(slug));
}

/** 特定のモデルに紐づく更新履歴。 */
export function newsForModel(slug: string): NewsItem[] {
  return sortedNews().filter((n) => n.modelSlugs?.includes(slug));
}
