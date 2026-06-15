import type { Model } from "./types";

// ---------------------------------------------------------------------------
// モデル系列のレコード。各エントリは、その時点のフラッグシップを基準点とする
// 系列を表す。スコア（0–100）は編集部の推定値。「レイテンシ」と「コスト効率」は
// 数値が高いほど良い（高速／トークンあたりの価値が高い）。
// ---------------------------------------------------------------------------

export const models: Model[] = [
  {
    slug: "gpt",
    series: "GPT",
    flagship: "GPT-5 系列",
    companySlug: "openai",
    modality: "テキスト・画像・音声（マルチモーダル）",
    releasedAround: "最新世代（2025–2026年の更新サイクル）",
    overview:
      "OpenAIのフラッグシップであり、カテゴリーの基準点。バランスのよい総合性能と、どのモデル系列より深いツール・統合・エコシステムの対応を備える。",
    scores: {
      reasoning: 94,
      coding: 92,
      multimodal: 93,
      longContext: 88,
      toolUse: 92,
      latency: 84,
      costEfficiency: 76,
      reliability: 89,
    },
    strengths: [
      "目立った弱点のない、優れた総合性能。",
      "最も成熟したツール／関数呼び出しとエコシステム対応。",
      "テキスト・画像・音声にわたる強力なマルチモーダル対応。",
    ],
    weaknesses: [
      "オープン勢や効率重視の競合に比べ価格がプレミアム。",
      "最上位のコーディングはClaudeに肉薄されている。",
    ],
    useCases: [
      "大規模な汎用アシスタント・コパイロット",
      "視覚と音声にまたがるマルチモーダルアプリ",
      "成熟したツールを要する広範な開発者プラットフォーム",
    ],
    competitors: ["claude", "gemini"],
    benchmarks: [
      { name: "推論系ベンチマーク", detail: "フロンティア級。一貫して上位グループ。" },
      { name: "コーディング（エージェント）", detail: "優秀。長期タスクでClaudeにわずかに劣る。" },
      { name: "マルチモーダル", detail: "画像・音声で最も強い部類。" },
    ],
    practitionerNote:
      "広い性能と最も充実したツールが必要なときの安全な既定肢。大規模運用ではコストに注意し、単純で大量のワークロードには安価なモデルの併用も検討を。",
  },
  {
    slug: "claude",
    series: "Claude",
    flagship: "Claude Opus 4.x / Sonnet 4.x",
    companySlug: "anthropic",
    modality: "テキスト・画像（マルチモーダル）",
    releasedAround: "最新世代（2025–2026年の更新サイクル）",
    overview:
      "Anthropicの系列で、コーディングとエージェントの信頼性、強い指示追従、低ハルシネーションで知られる。高難度のエンジニアリングや長期エージェント作業で選ばれるモデル。",
    scores: {
      reasoning: 93,
      coding: 95,
      multimodal: 85,
      longContext: 92,
      toolUse: 94,
      latency: 83,
      costEfficiency: 78,
      reliability: 94,
    },
    strengths: [
      "コーディングと多段のエージェント的ツール利用が最高水準。",
      "高い信頼性——強い指示追従と低ハルシネーション。",
      "ロングコンテキストの想起と推論が優秀。",
    ],
    weaknesses: [
      "マルチモーダルの対応範囲がGPT・Geminiより狭い（音声・動画は同等ではない）。",
      "消費者向けの足場が競合より小さい。",
    ],
    useCases: [
      "エージェント的なコーディング・ソフトウェア開発ワークフロー",
      "信頼性が要求される高難度の企業タスク",
      "長文ドキュメントの分析と構造化された推論",
    ],
    competitors: ["gpt", "gemini"],
    benchmarks: [
      { name: "コーディング（エージェント）", detail: "長期のソフトウェアタスクでカテゴリーをリード。" },
      { name: "推論系ベンチマーク", detail: "フロンティア級。非常に強い。" },
      { name: "信頼性／拒否の適切さ", detail: "よく較正され、ハルシネーションが少ない。" },
    ],
    practitionerNote:
      "コーディングエージェントや信頼性が重要なワークロードの第一候補。音声・動画やより広いマルチモーダルが必要なら、GPTやGeminiと併用を。",
  },
  {
    slug: "gemini",
    series: "Gemini",
    flagship: "Gemini 2.x / 3 系列",
    companySlug: "google-deepmind",
    modality: "テキスト・画像・音声・動画（ネイティブマルチモーダル）",
    releasedAround: "最新世代（2025–2026年の更新サイクル）",
    overview:
      "Google DeepMindのネイティブマルチモーダル系列。実用上最大級のコンテキスト窓と、Googleプロダクト全体への深い統合を持つ。近年のリリースは性能のフロンティアに到達している。",
    scores: {
      reasoning: 92,
      coding: 90,
      multimodal: 95,
      longContext: 95,
      toolUse: 89,
      latency: 86,
      costEfficiency: 82,
      reliability: 88,
    },
    strengths: [
      "ネイティブ動画を含む最高水準のマルチモーダル対応。",
      "業界をリードするロングコンテキスト窓と強い想起。",
      "Search・Workspace・Google Cloudとの緊密な統合。",
    ],
    weaknesses: [
      "実務上のエージェント／ツール信頼性はClaudeにやや劣る。",
      "幅広いモデル階層で挙動にばらつきが出ることがある。",
    ],
    useCases: [
      "動画理解を含むマルチモーダルアプリ",
      "超長文のドキュメント・コードベース分析",
      "Googleエコシステムに組み込むワークロード",
    ],
    competitors: ["gpt", "claude"],
    benchmarks: [
      { name: "マルチモーダル", detail: "最上位。ネイティブ動画が差別化要因。" },
      { name: "ロングコンテキスト", detail: "最大級の実用窓と強い検索性能。" },
      { name: "推論系ベンチマーク", detail: "フロンティア級。" },
    ],
    practitionerNote:
      "マルチモーダルと超長文で最有力。中位ティアはコストも魅力的。自分のツール構成でのエージェント信頼性は検証を。",
  },
  {
    slug: "llama",
    series: "Llama",
    flagship: "Llama 4 系列（オープンウェイト）",
    companySlug: "meta-ai",
    modality: "テキスト・画像（オープンウェイト、マルチモーダル階層）",
    releasedAround: "最新世代（2025–2026年の更新サイクル）",
    overview:
      "Metaのオープンウェイト系列で、ファインチューニング・ローカル運用・研究の既定の土台。オープンモデルとしては強い性能を持ち、比類なきエコシステム対応を誇る。",
    scores: {
      reasoning: 84,
      coding: 83,
      multimodal: 80,
      longContext: 82,
      toolUse: 80,
      latency: 88,
      costEfficiency: 92,
      reliability: 82,
    },
    strengths: [
      "オープンウェイトでローカル・オンプレ・カスタム運用が可能。",
      "自前ホスティング時のコスト効率が優秀。",
      "最大のオープンモデルエコシステムとツール対応。",
    ],
    weaknesses: [
      "フロンティア性能は最良のクローズドモデルに劣る。",
      "品質が運用とファインチューニングの作り込みに大きく依存。",
    ],
    useCases: [
      "オンプレ・データ主権が求められる運用",
      "ファインチューニングとドメイン特化",
      "コスト重視の大量推論",
    ],
    competitors: ["deepseek", "mistral"],
    benchmarks: [
      { name: "オープンモデルのリーダーボード", detail: "オープンウェイトでは最強の部類。" },
      { name: "コスト効率", detail: "大規模な自前ホスティングで優秀。" },
      { name: "推論系ベンチマーク", detail: "オープンとしては強いが、クローズドのフロンティアには劣る。" },
    ],
    practitionerNote:
      "制御・カスタマイズ・自前ホスティングが必要なときの定番。本番品質を引き出すための実装工数は見込んでおくこと。",
  },
  {
    slug: "grok",
    series: "Grok",
    flagship: "Grok 4 系列",
    companySlug: "xai",
    modality: "テキスト・画像（マルチモーダル）",
    releasedAround: "最新世代（2025–2026年の更新サイクル）",
    overview:
      "xAIの急速に伸びる系列で、Xと統合されリアルタイム情報にアクセスできる。近年のバージョンは推論で競争力があり、速い反復でフロンティアとの差を縮めている。",
    scores: {
      reasoning: 87,
      coding: 84,
      multimodal: 82,
      longContext: 84,
      toolUse: 80,
      latency: 85,
      costEfficiency: 79,
      reliability: 80,
    },
    strengths: [
      "強く、急速に改善する推論。",
      "Xとの統合によるリアルタイム情報へのアクセス。",
      "大規模な計算資源に支えられた積極的なリリースペース。",
    ],
    weaknesses: [
      "企業向けのツールと実績が成熟していない。",
      "信頼性と安全性の較正が、リーダー勢ほど実証されていない。",
    ],
    useCases: [
      "リアルタイム・時事性を意識したアシスタント",
      "Xエコシステム内の消費者体験",
      "鮮度が重要な推論中心のタスク",
    ],
    competitors: ["gpt", "gemini"],
    benchmarks: [
      { name: "推論系ベンチマーク", detail: "競争力あり。フロンティアグループに肉薄。" },
      { name: "コーディング", detail: "堅実だが、コーディングのリーダー勢には劣る。" },
      { name: "鮮度／リアルタイム", detail: "Xのデータアクセスで差別化。" },
    ],
    practitionerNote:
      "推論やリアルタイム用途で評価する価値あり。高難度の企業導入前には、信頼性とコンプライアンスの検証を。",
  },
  {
    slug: "deepseek",
    series: "DeepSeek",
    flagship: "DeepSeek V3 / R1 系列",
    companySlug: "deepseek",
    modality: "テキスト（オープンウェイト、推論特化）",
    releasedAround: "最新世代（2025–2026年の更新サイクル）",
    overview:
      "DeepSeekのオープンリリースは、卓越したコスト効率で強い推論とコーディングを実現する。アーキテクチャと学習の革新が、コスト対性能の期待値を塗り替えた。",
    scores: {
      reasoning: 88,
      coding: 86,
      multimodal: 70,
      longContext: 84,
      toolUse: 78,
      latency: 86,
      costEfficiency: 95,
      reliability: 81,
    },
    strengths: [
      "卓越したコスト効率。コスト対性能が非常に高い。",
      "価格を考えれば特に競争力ある推論とコーディング。",
      "活発な研究とコミュニティに支えられたオープンウェイト。",
    ],
    weaknesses: [
      "マルチモーダル能力が限定的。",
      "一部の利用者にとって地政学・データガバナンスの懸念がある。",
    ],
    useCases: [
      "コスト重視で大規模な推論・コーディング",
      "自前ホスティングの推論ワークロード",
      "効率的なアーキテクチャの研究・実験",
    ],
    competitors: ["llama", "mistral"],
    benchmarks: [
      { name: "推論系ベンチマーク", detail: "強い。一部タスクでクローズドのフロンティアに迫る。" },
      { name: "コスト効率", detail: "コスト対性能はクラス最高水準。" },
      { name: "コーディング", detail: "価格を考えれば競争力あり。" },
    ],
    practitionerNote:
      "コストが支配的でマルチモーダルが不要なときに有力。企業導入ではデータガバナンスとコンプライアンスの確認を。",
  },
  {
    slug: "mistral",
    series: "Mistral",
    flagship: "Mistral Large / Mixtral 系列",
    companySlug: "mistral",
    modality: "テキスト・画像（オープン＋商用の階層）",
    releasedAround: "最新世代（2025–2026年の更新サイクル）",
    overview:
      "Mistralの系列は、強い効率重視と欧州の主権という立ち位置で、オープンウェイトと商用モデルにまたがる。多くのワークロードで、米国系に代わる確かな選択肢となる。",
    scores: {
      reasoning: 82,
      coding: 81,
      multimodal: 75,
      longContext: 80,
      toolUse: 78,
      latency: 88,
      costEfficiency: 90,
      reliability: 81,
    },
    strengths: [
      "強い効率と魅力的なコスト構造。",
      "オープン＋商用の柔軟性と、欧州のデータ主権。",
      "良好な開発者体験とエコシステム対応。",
    ],
    weaknesses: [
      "フロンティア性能は最大手ラボに劣る。",
      "計算資源の基盤が小さく、ラインアップの上限が制約される。",
    ],
    useCases: [
      "欧州／主権に配慮した運用",
      "コスト効率のよい汎用アシスタント",
      "商用フォールバックを備えたオープンウェイトのカスタマイズ",
    ],
    competitors: ["llama", "deepseek"],
    benchmarks: [
      { name: "効率", detail: "全階層でコスト対性能が強い。" },
      { name: "推論系ベンチマーク", detail: "堅実な中位フロンティア。" },
      { name: "オープンモデルのリーダーボード", detail: "オープンウェイトの中で競争力あり。" },
    ],
    practitionerNote:
      "欧州の主権とコストバランスに実用的な選択肢。自分のワークロードでLlamaやDeepSeekと比較検証を。",
  },
];

export function getModel(slug: string): Model | undefined {
  return models.find((m) => m.slug === slug);
}
