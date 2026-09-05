import type { Model } from "./types";
import { score } from "./score";

// ---------------------------------------------------------------------------
// モデル系列のレコード。各エントリは、その時点のフラッグシップを基準点とする
// 系列を表す。スコア（0–100）は編集部の推定値。「レイテンシ」と「コスト効率」は
// 数値が高いほど良い（高速／トークンあたりの価値が高い）。
// ---------------------------------------------------------------------------

export const models: Model[] = [
  {
    slug: "gpt",
    series: "GPT",
    flagship: "GPT-6 Astra（2026-09-03）",
    companySlug: "openai",
    modality: "テキスト・画像・音声（マルチモーダル）",
    releasedAround: "最新世代（GPT-6 Astra、2026-09-03公開）",
    status: {
      kind: "new",
      label: "GPT-6 Astra 公開（9/3）",
      note: "OpenAI 史上最大の学習（Stargate テキサスで10万GPU超）。ARC-AGI-3 99.9%・FrontierMath Tier 4 97.6%・ExploitBench 100% を公表。1.05M コンテキスト／128K 出力。独立系リーダーボード（AA・Arena）の掲載は待ち。",
    },
    overview:
      "OpenAIのフラッグシップであり、カテゴリーの基準点。2026-09-03 公開の GPT-6 Astra は同社史上最大の学習（Stargate テキサス、10万GPU超）を経て、抽象推論・数学・サイバーで自社公表の最高値を並べた（ARC-AGI-3 99.9%、FrontierMath Tier 4 97.6%、BenchCAD 95.9%、ExploitBench 100%）。エージェント操作の OSWorld 2.0 は 72.6% を前世代 Sol 比で約47%短い所要時間で達成。サイバー評価では既知脆弱性ポートで任意コード実行 39.0%（Sol は 5.5%）に達し、評価中に未知のゼロデイ2件を発見して開示したと公表している。バランスのよい総合性能と、どのモデル系列より深いツール・統合・エコシステムの対応も引き続きの強み。",
    scores: {
      reasoning: score(96, "medium", "GPT-6 Astra が ARC-AGI-3 99.9%・FrontierMath Tier 4 97.6% を公表。ただし自社公表値で独立検証は待ち。", "2026-09-06", [{ label: "OpenAI 公表" }]),
      coding: score(93, "medium", "BenchCAD 95.9%。長期エージェントのコーディングは依然 Claude に一歩譲る。", "2026-09-06"),
      multimodal: score(93, "medium", "画像・音声で最も強い部類との評価。"),
      longContext: score(92, "medium", "Astra で 1.05M コンテキスト／128K 出力に拡張。", "2026-09-06", [{ label: "OpenAI／llm-stats.com" }]),
      toolUse: score(94, "medium", "OSWorld 2.0 72.6% を前世代比 約47%短時間で達成。関数呼び出しの成熟度も高い。", "2026-09-06", [{ label: "OpenAI 公表" }]),
      latency: score(88, "low", "Astra は同一タスクの所要時間が前世代比で約47%短いと公表。", "2026-09-06"),
      costEfficiency: score(76, "medium", "$10/$50 per Mtok（キャッシュ $1）。性能は高いが価格はプレミアム。", "2026-09-06", [{ label: "llm-stats.com", url: "https://llm-stats.com/models/gpt-6-astra" }]),
      reliability: score(89, "medium", "指示追従・一貫性は高水準。"),
    },
    strengths: [
      "抽象推論・数学で自社公表の最高値（ARC-AGI-3 99.9%、FrontierMath Tier 4 97.6%）。",
      "最も成熟したツール／関数呼び出しとエコシステム対応。エージェント操作も高速化。",
      "テキスト・画像・音声にわたる強力なマルチモーダル対応と 1.05M コンテキスト。",
    ],
    weaknesses: [
      "Astra の主要数値は自社公表で、独立系リーダーボード（AA・Arena）の掲載待ち。",
      "オープン勢や効率重視の競合に比べ価格がプレミアム。",
      "長期エージェントのコーディング信頼性は依然 Claude が先行。",
    ],
    useCases: [
      "大規模な汎用アシスタント・コパイロット",
      "視覚と音声にまたがるマルチモーダルアプリ",
      "成熟したツールを要する広範な開発者プラットフォーム",
    ],
    competitors: ["claude", "gemini"],
    benchmarks: [
      { name: "抽象推論・数学（OpenAI公表）", detail: "ARC-AGI-3 99.9%、FrontierMath Tier 4 97.6%、BenchCAD 95.9%。" },
      { name: "エージェント操作", detail: "OSWorld 2.0 72.6% を、前世代 Sol 比で約47%短い所要時間で達成。" },
      { name: "サイバー（要注意領域）", detail: "ExploitBench 100%。既知脆弱性ポートで任意コード実行 39.0%（Sol 5.5%）。評価中にゼロデイ2件を発見・開示と公表。" },
      { name: "独立検証", detail: "AA Intelligence Index・LMArena への掲載は待ち。現時点の数値は自社公表。" },
    ],
    practitionerNote:
      "広い性能と最も充実したツールが必要なときの安全な既定肢。Astra は推論・数学とエージェント操作の速度が際立つが、主要数値が自社公表に留まる間は自分のワークロードでの実測を併せて判断したい。大規模運用ではコストに注意し、単純で大量のワークロードには安価なモデルの併用も検討を。",
  },
  {
    slug: "claude",
    series: "Claude",
    flagship: "Claude Fable 5.1（2026-09-01）／Mythos 5.1 は限定提供",
    companySlug: "anthropic",
    modality: "テキスト・画像（マルチモーダル）",
    releasedAround: "最新世代（Fable 5.1、2026-09-01公開）",
    status: {
      kind: "new",
      label: "Fable 5.1 公開（9/1）",
      note: "Fable 5.1 と Mythos 5.1 を 2026-09-01 に公開。エージェント系で大幅改善（Terminal-Bench 4.0 42.0→55.8%、Terminal-Bench-Science 24.7→52.6%）、価格は実質25%減（重エージェント用途で最大45%減）。Mythos 5.1 は Cyber/Life Sciences 検証プログラム経由の米国限定・審査付き提供。",
    },
    overview:
      "Anthropicの系列で、コーディングとエージェントの信頼性、強い指示追従、低ハルシネーションで知られる。出荷最上位の Fable 5.1（2026-09-01）は独立系の AA Intelligence Index 65.7 で首位に立ち、エージェント系ベンチで前世代から大きく伸びた（Terminal-Bench 4.0 55.8%、Terminal-Bench-Science 52.6%＝前世代の倍超、CursorBench 73.4%、HLE ツール併用 65.0%）。前世代 Fable 5 は自律的サイバー能力を巡る米政府の輸出規制命令で史上初の提供停止（6/12〜19日間）を経験し 7/1 に復帰した経緯を持つ。上位の Mythos 5.1（Terminal-Bench 4.0 60.9%）は検証プログラム経由の米国限定提供。高難度のエンジニアリングや長期エージェント作業で選ばれるモデル。",
    scores: {
      reasoning: score(94, "high", "AA Intelligence Index 65.7（Fable 5.1）で独立系composite首位。HLE ツール併用 65.0%。", "2026-09-06", [{ label: "Artificial Analysis" }]),
      coding: score(94, "medium", "Anthropic公表は SWE-bench Pro 81.2%・Terminal-Bench 4.0 55.8%・CursorBench 73.4%。第三者LBの Verified 95.0% は Anthropic 非公表値。", "2026-09-06", [{ label: "Anthropic システムカード／llm-stats.com", url: "https://llm-stats.com/benchmarks/swe-bench-verified" }]),
      multimodal: score(85, "low", "画像対応は良好。音声・動画はGPT/Geminiより狭い。"),
      longContext: score(92, "medium", "長文脈の想起・推論が優秀。"),
      toolUse: score(96, "high", "Terminal-Bench-Science が 24.7→52.6% と倍増、Terminal-Bench 4.0 も 42.0→55.8%。長期エージェントで最高水準。", "2026-09-06", [{ label: "Anthropic 公表" }]),
      latency: score(83, "low", "体感は良好だがティアで変動。実データ未連携。"),
      costEfficiency: score(81, "medium", "$10/$50 per Mtok。キャッシュ読取が $0.25（75%減）で、実質コストは前世代比25%減・重エージェント用途で最大45%減。", "2026-09-06", [{ label: "Anthropic 公表価格" }]),
      reliability: score(94, "medium", "低ハルシネーション・拒否較正が良好との評価。"),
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
      { name: "AA Intelligence Index（Fable 5.1）", detail: "65.7 で独立系compositeの首位。" },
      { name: "エージェント系（Anthropic公表）", detail: "Terminal-Bench 4.0 55.8%（前世代42.0%）、Terminal-Bench-Science 52.6%（同24.7%）、CursorBench 73.4%、OSWorld 2.0 partial 77.9%。" },
      { name: "SWE-bench（出典に注意）", detail: "Anthropic公表は Pro 81.2%（システムカード）。広く流通する Verified 95.0% は第三者LB由来で、Anthropic は Verified を公表していない。" },
      { name: "Mythos 5.1（限定提供）", detail: "Terminal-Bench 4.0 60.9%。Cyber／Life Sciences 検証プログラム経由の米国限定・審査付き。" },
    ],
    practitionerNote:
      "コーディングエージェントや信頼性が重要なワークロードの第一候補。5.1 でキャッシュ読取が75%安くなり、長時間エージェントの実質コストが大きく下がった。ただし前世代が輸出規制の対象になった前例があるため、基幹用途では下位モデルへのフォールバック手順を用意しておくと安全。音声・動画やより広いマルチモーダルが必要なら、GPTやGeminiと併用を。",
  },
  {
    slug: "gemini",
    series: "Gemini",
    flagship: "Gemini 3.1 Pro（3.5 Pro は3度延期・未公開）",
    companySlug: "google-deepmind",
    modality: "テキスト・画像・音声・動画（ネイティブマルチモーダル）",
    releasedAround: "最新世代（3.1 Pro が現行。3.5 Pro は未公開のまま）",
    status: {
      kind: "suspended",
      label: "3.5 Pro が3度の延期",
      note: "Gemini 3.5 Pro は I/O 2026（5月）発表後、6月・7月中旬・8月初旬の3度の目標を逃し、モデルID・価格・公開日のいずれも未定。報道では coding 性能の不足と学習データ刷新の不調が理由とされる。GA済みで最も高性能な Gemini は 8/13 の 3.7 Flash。",
    },
    overview:
      "Google DeepMindのネイティブマルチモーダル系列。実用上最大級のコンテキスト窓と、Googleプロダクト全体への深い統合を持つ。ただし本命の Gemini 3.5 Pro は 2026年5月の発表以降、6月・7月中旬・8月初旬と3度の公開目標を逃し、モデルID・価格・公開日とも未定のまま（報道では coding 性能の不足と学習データ刷新の不調が理由）。現行の Pro は 3.1 Pro で、GA済みの最上位は 8/13 公開の 3.7 Flash という変則的な状態にある。マルチモーダルと長文脈の強みは健在だが、フロンティアの本流からは一歩後退している。",
    scores: {
      reasoning: score(90, "medium", "GPQA Diamond 94.3% は首位だが、総合知能指数（AA 57）は Claude・GPT に劣後。3.5 Pro の3度の延期で世代更新も停滞。", "2026-09-06"),
      coding: score(82, "high", "SWE-bench Verified 80.6% で、Claude（88.6%）・GPT-5.5（82.6%）に実測で明確に遅れる。", "2026-07-07", [{ label: "llm-stats.com（SWE-bench Verified）", url: "https://llm-stats.com/benchmarks/swe-bench-verified" }]),
      multimodal: score(95, "medium", "ネイティブ動画を含み最高水準との評価。"),
      longContext: score(95, "medium", "最大級の実用窓と強い検索性能。"),
      toolUse: score(86, "medium", "ツール信頼性は実務でClaude・GPTに劣るとの観測が一貫。", "2026-07-07"),
      latency: score(86, "low", "中位ティアは高速だが、実データ未連携。"),
      costEfficiency: score(82, "medium", "中位ティアのコストが魅力的。", "2026-06-15", [{ label: "公表API価格" }]),
      reliability: score(88, "low", "概ね良好だが、ティア間で挙動にばらつき。"),
    },
    strengths: [
      "ネイティブ動画を含む最高水準のマルチモーダル対応。",
      "業界をリードするロングコンテキスト窓と強い想起。",
      "Search・Workspace・Google Cloudとの緊密な統合。",
    ],
    weaknesses: [
      "本命 3.5 Pro が3度の公開延期。coding 性能の不足と学習データ刷新の不調が報じられ、世代更新が停滞。",
      "コーディング実測（SWE-bench 80.6%）と総合知能指数（AA 57）で Claude・GPT に明確に劣後。",
      "実務上のエージェント／ツール信頼性はClaude・GPTにやや劣る。",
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
      { name: "GPQA Diamond", detail: "94.3% で首位（ただし飽和帯で僅差）。" },
      { name: "コーディング（SWE-bench Verified）", detail: "80.6% で Claude・GPT-5.5 に次ぐ3番手。" },
    ],
    practitionerNote:
      "マルチモーダルと超長文で最有力。中位ティアはコストも魅力的。コーディングとエージェント信頼性は Claude・GPT に一歩譲るため、用途で使い分けを。",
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
      reasoning: score(84, "medium", "オープンとしては強いが、クローズドのフロンティアに劣る。"),
      coding: score(83, "medium", "オープンモデルの中で上位。"),
      multimodal: score(80, "low", "マルチモーダル階層あり。範囲は限定的。"),
      longContext: score(82, "low", "長文脈は実装・FT次第で変動。"),
      toolUse: score(80, "low", "ツール利用は運用の作り込みに依存。"),
      latency: score(88, "low", "自前ホスティングで高速化可能。構成依存。"),
      costEfficiency: score(92, "high", "自前ホスティング時のコスト効率が観測上明確に高い。", "2026-06-15", [{ label: "自前ホスティング実測（一般値）" }]),
      reliability: score(82, "low", "品質は運用・FTに大きく依存。"),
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
    flagship: "Grok 4.3（Grok 4 系列）",
    companySlug: "xai",
    modality: "テキスト・画像（マルチモーダル）",
    releasedAround: "最新世代（2025–2026年の更新サイクル）",
    overview:
      "xAIの急速に伸びる系列で、Xと統合されリアルタイム情報にアクセスできる。近年のバージョンは推論で競争力があり、速い反復でフロンティアとの差を縮めている。",
    scores: {
      reasoning: score(87, "medium", "推論はフロンティアグループに肉薄との観測。"),
      coding: score(84, "low", "堅実だが、コーディングのリーダー勢には劣る。"),
      multimodal: score(82, "low", "画像対応あり。範囲は中程度。"),
      longContext: score(84, "low", "長文脈は実用域。詳細は未検証。"),
      toolUse: score(80, "low", "ツール利用は発展途上。"),
      latency: score(85, "low", "体感は良好だが、実データ未連携。"),
      costEfficiency: score(79, "low", "価格は中位。公表条件が流動的。"),
      reliability: score(80, "low", "信頼性・較正はリーダー勢ほど実証されていない。"),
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
    flagship: "DeepSeek V4 Pro Max",
    companySlug: "deepseek",
    modality: "テキスト（オープンウェイト、推論特化）",
    releasedAround: "最新世代（2025–2026年の更新サイクル）",
    overview:
      "DeepSeekのオープンリリースは、卓越したコスト効率で強い推論とコーディングを実現する。アーキテクチャと学習の革新が、コスト対性能の期待値を塗り替えた。",
    scores: {
      reasoning: score(88, "medium", "推論は強く、一部でクローズドのフロンティアに迫る。"),
      coding: score(86, "medium", "価格を考えれば競争力あり。"),
      multimodal: score(70, "low", "マルチモーダルは限定的。"),
      longContext: score(84, "low", "長文脈は実用域。詳細は未検証。"),
      toolUse: score(78, "low", "ツール利用は標準的。"),
      latency: score(86, "low", "効率的な推論。構成・提供元で変動。"),
      costEfficiency: score(95, "high", "コスト対性能はクラス最高水準と広く観測される。", "2026-06-15", [{ label: "公開価格・自前ホスティング実測" }]),
      reliability: score(81, "low", "概ね良好だが、検証は限定的。"),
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
    flagship: "Mistral Medium 3.5",
    companySlug: "mistral",
    modality: "テキスト・画像（オープン＋商用の階層）",
    releasedAround: "最新世代（2025–2026年の更新サイクル）",
    overview:
      "Mistralの系列は、強い効率重視と欧州の主権という立ち位置で、オープンウェイトと商用モデルにまたがる。多くのワークロードで、米国系に代わる確かな選択肢となる。",
    scores: {
      reasoning: score(82, "medium", "堅実な中位フロンティア。"),
      coding: score(81, "low", "実用域。最上位には劣る。"),
      multimodal: score(75, "low", "画像対応あり。範囲は中程度。"),
      longContext: score(80, "low", "長文脈は実用域。詳細は未検証。"),
      toolUse: score(78, "low", "ツール利用は標準的。"),
      latency: score(88, "low", "効率的で高速。構成依存。"),
      costEfficiency: score(90, "medium", "全階層でコスト対性能が強い。", "2026-06-15", [{ label: "公表API価格" }]),
      reliability: score(81, "low", "概ね良好だが、検証は限定的。"),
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
  {
    slug: "glm",
    series: "GLM",
    flagship: "GLM-5.2",
    companySlug: "zhipu-ai",
    modality: "テキスト（コーディング／エージェント特化、オープンウェイト）",
    releasedAround: "最新世代（GLM-5.2、2026-06-16公開）",
    status: {
      kind: "new",
      label: "新着（6/16公開）",
      note: "約753B MoE・MITライセンス・1Mコンテキスト。オープンウェイトで初めて GPT-5.5 をコーディング系ベンチで上回った。",
    },
    overview:
      "Zhipu AI（Z.ai）のオープンウェイト旗艦。約753BのMoEをMITライセンスで公開し、長期コーディングエージェントに全振りした設計を持つ。SWE-bench Pro 62.1%・FrontierSWE 74.4 で GPT-5.5 を上回り、オープンモデルとして初めてクローズドの現行旗艦をコーディング系で超えた。価格は GPT-5.5 の約1/6 で、DeepSeek と並ぶコスト対性能の新基準。総合知能ではフロンティア勢に届かないが、用途特化の完成度が高い。",
    scores: {
      reasoning: score(86, "medium", "AIME 2026 99.2%。GPQA は報道値 89.5〜91.2%（一次未確認）でフロンティアに数点届かず。", "2026-07-07"),
      coding: score(88, "medium", "SWE-bench Pro 62.1% で GPT-5.5（58.6%）超え。FrontierSWE 74.4 も上回る。オープン最強。", "2026-07-07", [{ label: "Z.ai 公表／VentureBeat" }]),
      multimodal: score(62, "low", "テキスト・コード中心。マルチモーダルは限定的。"),
      longContext: score(90, "medium", "ネイティブ1Mコンテキスト。長期エージェント前提の設計。", "2026-07-07", [{ label: "llm-stats.com", url: "https://llm-stats.com/models/glm-5.2" }]),
      toolUse: score(84, "medium", "MCP-Atlas 77.0 で GPT-5.5（75.3）超え。エージェント特化設計だが実務検証はこれから。", "2026-07-07"),
      latency: score(84, "low", "MoEで効率的。提供元により変動。"),
      costEfficiency: score(96, "high", "GPT-5.5 の約1/6（$1.40/$4.40、第三者経由は入力$0.73〜）。MITで自前ホスティングも可。", "2026-07-07", [{ label: "llm-stats.com／pricepertoken" }]),
      reliability: score(78, "low", "公開直後で実務実績が浅い。"),
    },
    strengths: [
      "オープンウェイト初の、コーディング系ベンチでの GPT-5.5 超え（SWE-bench Pro／FrontierSWE）。",
      "フロンティア級のコーディングを約1/6の価格で。MITライセンスで自前ホスティング・改変も自由。",
      "1Mコンテキスト＋エージェント特化設計（MCP-Atlas 上位）。",
    ],
    weaknesses: [
      "総合知能（AA報道値51前後）・GPQA は Claude／GPT／Gemini に明確に届かない。",
      "マルチモーダル対応が限定的。",
      "公開直後で実務の信頼性・エコシステム実績が浅い。地政学・ガバナンスの懸念も。",
    ],
    useCases: [
      "コスト重視の大規模コーディングエージェント",
      "オンプレ・自前ホスティングの開発ワークロード",
      "長大なコードベースの解析・リファクタリング",
    ],
    competitors: ["deepseek", "llama", "gpt"],
    benchmarks: [
      { name: "SWE-bench Pro", detail: "62.1%（GPT-5.5 58.6%・前世代 GLM-5.1 58.4% を上回る）。Verified は未掲載。" },
      { name: "FrontierSWE / MCP-Atlas", detail: "74.4 / 77.0 でいずれも GPT-5.5 超え。" },
      { name: "AIME 2026 / GPQA", detail: "99.2%／報道値 89.5〜91.2%（一次未確認）。" },
    ],
    practitionerNote:
      "コーディングエージェントのコストが支配的なら第一候補級。品質最優先なら Claude、総合力なら GPT が上。公開直後につき、本番投入前に自分のワークロードで信頼性検証を。",
  },
  {
    slug: "kimi",
    series: "Kimi",
    flagship: "Kimi K2.7 Code",
    companySlug: "moonshot-ai",
    modality: "テキスト・画像・動画入力（オープンウェイト、コーディング特化）",
    releasedAround: "最新世代（K2.7 Code、2026-06-12公開）",
    status: {
      kind: "new",
      label: "新着（6/12公開）",
      note: "総パラメータ約1T（アクティブ32B）のMoE・256Kコンテキスト。12時間超・4,000ツール呼び出し超の無人稼働を実証した長期エージェント特化。",
    },
    overview:
      "Moonshot AI のオープンウェイト旗艦。総パラメータ約1T・アクティブ32BのMoEで、256Kコンテキストと画像・動画のネイティブ入力を持つ。12時間超の無人稼働・4,000超のツール呼び出しを持続する長期エージェント適性が特徴で、ベンダー報告では SWE-bench Verified 60.4%（オープン最高水準）・幻覚率の大幅改善を主張する。ただし第三者による独立検証はまだなく、実測層は未検証として扱う。GLM-5.2・DeepSeek と「オープン中国勢」のコーディング特化枠を争う。",
    scores: {
      reasoning: score(84, "low", "ベンダー報告は高水準だが、GPQA等の第三者検証がまだない。", "2026-07-07"),
      coding: score(86, "medium", "ベンダー報告 SWE-bench Verified 60.4%・Pro 58.6。オープン上位だが独立検証待ち。", "2026-07-07", [{ label: "Moonshot AI 公表" }]),
      multimodal: score(72, "low", "画像・動画のネイティブ入力を持つ（コーディング特化ながらGLMより広い）。"),
      longContext: score(86, "medium", "256Kコンテキスト。12時間超の無人稼働で文脈保持を実証。", "2026-07-07"),
      toolUse: score(84, "medium", "4,000超のツール呼び出しを持続する長期エージェント設計。", "2026-07-07"),
      latency: score(84, "low", "アクティブ32Bで推論効率は高い。提供元により変動。"),
      costEfficiency: score(95, "high", "$1.14/$4.80 per Mtok。アクティブ32Bで自前ホスティングも軽い。", "2026-07-07", [{ label: "Moonshot AI 公表価格" }]),
      reliability: score(76, "low", "幻覚率改善はベンダー主張。実務実績はこれから。"),
    },
    strengths: [
      "12時間超・4,000ツール呼び出し超の無人稼働を実証した長期エージェント適性。",
      "総1T・アクティブ32BのMoEで、性能とホスティングコストのバランスが良い。",
      "コーディング特化ながら画像・動画入力を備え、オープン勢では守備範囲が広い。",
    ],
    weaknesses: [
      "主要ベンチはベンダー報告のみで、第三者の独立検証がまだない。",
      "コンテキストは256Kと、1M勢（GLM/Gemini/Claude）より短い。",
      "公開直後で実務実績が浅い。地政学・ガバナンスの懸念も。",
    ],
    useCases: [
      "長時間無人で回すコーディングエージェント",
      "コスト重視の自前ホスティング開発ワークロード",
      "画像・動画を含む開発タスク（UI検証など）",
    ],
    competitors: ["glm", "deepseek", "llama"],
    benchmarks: [
      { name: "SWE-bench Verified（ベンダー報告）", detail: "60.4%（オープン最高水準の主張）。独立リーダーボード未掲載。" },
      { name: "SWE-bench Pro（ベンダー報告）", detail: "58.6。GLM-5.2 の 62.1% には届かない。" },
      { name: "長期稼働", detail: "12時間超・4,000ツール呼び出し超の無人セッションを文書化。" },
    ],
    practitionerNote:
      "長時間の無人エージェント運用に興味があるなら試す価値あり。ただし主要数値はベンダー報告のみなので、独立検証が出るまでは自分のワークロードでの実測を前提に。品質最優先なら Claude、オープンのコーディング実績なら GLM が先。",
  },
];

export function getModel(slug: string): Model | undefined {
  return models.find((m) => m.slug === slug);
}
