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
    flagship: "GPT-6.2 Astra（2026-11-17）",
    companySlug: "openai",
    modality: "テキスト・画像・音声（マルチモーダル）",
    releasedAround: "最新世代（GPT-6.2 Astra／Sol、2026-11-17公開）",
    status: {
      kind: "new",
      label: "GPT-6.2 Astra 公開（11/17）",
      note: "11/17 に GPT-6.2 Astra と GPT-6.2 Sol を公開。Astra は $8/$40（キャッシュ入力 $0.40）で GPT-6 Astra 比20%安、Sol は $2/$10 据え置き。AA Intelligence Index は Astra 62 で、Gemini 4 Neon（62）と並ぶ2位グループ（首位 Fable 5.2 は 65）。10/7 の GPT-6 Instant、10/26 の GPT-6.1 Terra、11/5 のサイバー防御特化 GPT-6 Cyber と、2か月でラインアップが大きく広がった。",
    },
    overview:
      "OpenAIのフラッグシップであり、カテゴリーの基準点。11/17 公開の GPT-6.2 Astra は AA Intelligence Index 62 で、首位 Claude Fable 5.2（65）に3ポイント差の2位グループ。価格は前版比20%安い $8/$40 になった。OpenAI 公表では、Agents' Last Exam で Fable 5.2 を5.5ポイント上回り（コストは約5%）、法務の Harvey LAB-AA では Fable 5.2 の倍以上の合格率、GDPval v2 も前版比+6.2ポイント。一方で独立系の観測は冷静で、AA のコーディングエージェント指数は GPT-6 Astra から横ばい、Epoch AI の ECI は 174 で Fable 5.2 と同点、実務タスクでは Fable 5.2 に遅れたとされる。OpenAI が「AIによる自己改善」の High 閾値に達したと初めて判定して外部公開したモデルでもある。土台になった 9/3 の GPT-6 Astra は同社史上最大の学習（Stargate テキサス、10万GPU超）を経て、抽象推論・数学・サイバーで自社公表の最高値を並べた（ARC-AGI-3 99.9%、FrontierMath Tier 4 97.6%、BenchCAD 95.9%、ExploitBench 100%）。バランスのよい総合性能と、どのモデル系列より深いツール・統合・エコシステムの対応も引き続きの強み。",
    scores: {
      reasoning: score(94, "high", "GPT-6.2 Astra が AA Intelligence Index 62（max）で、Gemini 4 Neon と並ぶ2位グループ。首位 Fable 5.2（65）に3ポイント差。Epoch AI の ECI は 174 で Fable 5.2 と同点。", "2026-11-25", [{ label: "Artificial Analysis", url: "https://artificialanalysis.ai/leaderboards/models" }, { label: "The Decoder（Epoch AI 等の検証）", url: "https://the-decoder.com/openai-launches-gpt-6-2-astra-and-sol-with-lower-api-prices-and-some-benchmark-gains/" }]),
      coding: score(92, "medium", "AA のコーディングエージェント指数は GPT-6 Astra から横ばい（6.2 での伸びなし）。Terminal-Bench 4.0 は 57.9%（Anthropic 資料での比較値）で、Fable 5.2 の 67.6% に差をつけられている。", "2026-11-25", [{ label: "The Decoder／Anthropic システムカード" }]),
      multimodal: score(93, "medium", "画像・音声で最も強い部類との評価。"),
      longContext: score(92, "medium", "Astra で 1.05M コンテキスト／128K 出力に拡張。", "2026-09-06", [{ label: "OpenAI／llm-stats.com" }]),
      toolUse: score(94, "medium", "OSWorld 2.0 72.6% を前世代比 約47%短時間で達成。関数呼び出しの成熟度も高い。", "2026-09-06", [{ label: "OpenAI 公表" }]),
      latency: score(88, "low", "Astra は同一タスクの所要時間が前世代比で約47%短いと公表。", "2026-09-06"),
      costEfficiency: score(81, "medium", "GPT-6.2 Astra は $8/$40（キャッシュ入力 $0.40）で前版比20%減。AA の1タスクあたりコストは $4.00。Sol は $2/$10、中位の GPT-6.1 Terra は出力 $5。", "2026-11-25", [{ label: "OpenAI 公表／Artificial Analysis", url: "https://openai.com/index/introducing-gpt-6-2-astra-sol/" }]),
      reliability: score(89, "medium", "指示追従・一貫性は高水準。"),
    },
    strengths: [
      "抽象推論・数学で自社公表の最高値（ARC-AGI-3 99.9%、FrontierMath Tier 4 97.6%）。",
      "最も成熟したツール／関数呼び出しとエコシステム対応。エージェント操作も高速化。",
      "テキスト・画像・音声にわたる強力なマルチモーダル対応と 1.05M コンテキスト。",
    ],
    weaknesses: [
      "独立系総合指数では首位 Claude に3ポイント届かない。コーディングエージェント指数は 6.2 で伸びず、AA の幻覚率（Omniscience、max）も 59% と高め。",
      "オープン勢や効率重視の競合に比べ価格がプレミアム。",
      "長期エージェントのコーディング信頼性は依然 Claude が先行。",
    ],
    useCases: [
      "大規模な汎用アシスタント・コパイロット",
      "視覚と音声にまたがるマルチモーダルアプリ",
      "成熟したツールを要する広範な開発者プラットフォーム",
    ],
    competitors: ["claude", "gemini", "muse"],
    benchmarks: [
      { name: "抽象推論・数学（OpenAI公表）", detail: "ARC-AGI-3 99.9%、FrontierMath Tier 4 97.6%、BenchCAD 95.9%。" },
      { name: "エージェント操作", detail: "OSWorld 2.0 72.6% を、前世代 Sol 比で約47%短い所要時間で達成。" },
      { name: "サイバー（要注意領域）", detail: "ExploitBench 100%。既知脆弱性ポートで任意コード実行 39.0%（Sol 5.5%）。評価中にゼロデイ2件を発見・開示と公表。" },
      { name: "GPT-6.2 Astra（2026-11-17、OpenAI公表）", detail: "Agents' Last Exam で Fable 5.2 を+5.5ポイント（コスト約5%）。Harvey LAB-AA で Fable 5.2 の倍以上。GDPval v2 は前版比+6.2。AA-3D Elo 1,318 で首位。" },
      { name: "GPT-6.2 Astra（独立検証）", detail: "AA Intelligence Index 62（2位グループ）、コーディングエージェント指数は横ばい。Epoch ECI 174 で Fable 5.2 と同点。Vals Index は7位。" },
      { name: "GPT-6 ファミリー（10〜11月）", detail: "GPT-6 Instant（10/7）、GPT-6.1 Terra（10/26、AA 51・出力 $5）、GPT-6.2 Sol（11/17、AA 57・$2/$10）、GPT-6 Cyber（11/5、脆弱性発見特化）。" },
      { name: "独立検証（AA, 2026-09）", detail: "GPT-6 Astra は AA Intelligence Index v4.1.1 で 61.2（当時 Fable 5.1 は 65.7）。" },
      { name: "注意すべき退行", detail: "GDPval-AA v2 は前世代 GPT-5.6 Sol 比で約45 Elo の低下を AA が観測。タスクあたりの手数は競合より少ない。" },
    ],
    practitionerNote:
      "広い性能と最も充実したツールが必要なときの安全な既定肢。6.2 で値下げされ、Terra という中位の選択肢もできたので、用途ごとの使い分けがしやすくなった。GPT-6 Astra の独立検証では自社公表ほどの飛躍は確認されておらず、知識労働系（GDPval）はむしろ退行の観測がある。推論・数学とエージェント操作の速度は際立つので、用途を絞って採否を判断したい。大規模運用ではコストに注意を。",
  },
  {
    slug: "claude",
    series: "Claude",
    flagship: "Claude Fable 5.2（2026-11-09）／Opus 5.5",
    companySlug: "anthropic",
    modality: "テキスト・画像（マルチモーダル）",
    releasedAround: "最新世代（Fable 5.2／Mythos 5.2 が 11/9）",
    status: {
      kind: "new",
      label: "Fable 5.2 公開（11/9）",
      note: "11/9 に Fable 5.2 と Mythos 5.2 を公開。Fable 5.2 は $8/$40 per Mtok（前版比20%安）で最大30%高速、ファストモードは $16/$80。AA Intelligence Index 65 で首位を維持。Mythos 5.2 は同じ基盤でサイバー・生物の安全策を緩めた版で、検証プログラム経由の限定提供。9/28 に Sonnet 5.5、10/7 に Haiku 5.5 も公開済み。",
    },
    overview:
      "Anthropicの系列で、コーディングとエージェントの信頼性、強い指示追従、低ハルシネーションで知られる。最上位は 11/9 公開の Fable 5.2 で、AA Intelligence Index 65 の首位を守った（2位グループの GPT-6.2 Astra・Gemini 4 Neon は 62）。システムカードの数値は SWE-bench Pro 93.0%（5.1 は 81.2%）、Terminal-Bench 4.0 67.6%、Humanity's Last Exam（ツール併用）74.2%、OSWorld 2.1 89.3%、Remote Labor Index 41.3%（5.1 は 17.9%）と、前版から大きく伸び、比較した16項目中14項目で首位。価格は $8/$40 と前版比20%下がり、出力は最大30%高速化した（第三者の実測では17〜25%）。9/22 の Opus 5.5 は多くの実務で Fable 5.1 と同水準を約40%安く提供する実用ラインで、Terminal-Bench 4.0 は 66.4% と Fable 5.2 にほぼ並ぶ。9/28 の Sonnet 5.5、10/7 の Haiku 5.5 で全ティアが刷新された。Mythos 5.2 は Fable 5.2 と同じ基盤で、検証プログラム経由の限定提供。高難度のエンジニアリングや長期エージェント作業で選ばれるモデル。",
    scores: {
      reasoning: score(95, "high", "Fable 5.2 が AA Intelligence Index 65 で首位（2位グループは 62）。HLE ツール併用 74.2%（GPT-6 Astra 57.2%）。", "2026-11-25", [{ label: "Artificial Analysis", url: "https://artificialanalysis.ai/leaderboards/models" }, { label: "Anthropic システムカード（llm-stats 経由）", url: "https://llm-stats.com/blog/research/claude-fable-5-2-launch" }]),
      coding: score(96, "high", "Fable 5.2 は SWE-bench Pro 93.0%（5.1 は 81.2%）、SWE-bench Multilingual 96.6%、FrontierSWE v2 69.9（GPT-6 Astra 65.5、Gemini 4 Carbon 61.2）。Verified は依然 Anthropic 非公表。", "2026-11-25", [{ label: "Anthropic システムカード（llm-stats 経由）", url: "https://llm-stats.com/blog/research/claude-fable-5-2-launch" }]),
      multimodal: score(85, "low", "画像対応は良好。音声・動画はGPT/Geminiより狭い。"),
      longContext: score(92, "medium", "長文脈の想起・推論が優秀。"),
      toolUse: score(97, "high", "Terminal-Bench 4.0 は Fable 5.2 67.6%・Opus 5.5 66.4% で上位独占（差は誤差の範囲）。OSWorld 2.1 89.3%、Remote Labor Index 41.3%。", "2026-11-25", [{ label: "Anthropic システムカード（llm-stats 経由）", url: "https://llm-stats.com/blog/research/claude-fable-5-2-launch" }]),
      latency: score(86, "medium", "Fable 5.2 は前版比で最大30%高速と公表（第三者の実測では17〜25%）。ファストモード（$16/$80）は最大2.5倍。", "2026-11-25", [{ label: "Anthropic 公表／ComputingForGeeks 実測", url: "https://computingforgeeks.com/claude-fable-5-2-released-features-benchmarks/" }]),
      costEfficiency: score(87, "high", "Fable 5.2 が $8/$40 と前版比20%減。Opus 5.5（$4/$20）、Sonnet 5.5（出力 $10）、Haiku 5.5（出力 $0.50）と全ティアが揃った。ただし単価では Gemini 4 Carbon（$2/$10 で AA 60、12/1 から $4/$20）に及ばない。", "2026-11-25", [{ label: "Anthropic 公表価格" }]),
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
    competitors: ["gpt", "gemini", "muse"],
    benchmarks: [
      { name: "AA Intelligence Index（Fable 5.2）", detail: "65 で首位。GPT-6.2 Astra・Gemini 4 Neon が 62、Gemini 4 Carbon 60、Opus 5.5 59。" },
      { name: "Fable 5.2（システムカード）", detail: "SWE-bench Pro 93.0%、Terminal-Bench 4.0 67.6%、HLE（ツール）74.2%、OSWorld 2.1 89.3%、Remote Labor Index 41.3%。16項目中14項目で首位。弱点は HealthBench 58.8%（5.1 より低下）。" },
      { name: "Fable 5.2 の価格・仕様", detail: "$8/$40（キャッシュ読取 $0.20、バッチ $4/$20）、1M コンテキスト・最大出力 128K。ファストモード $16/$80。" },
      { name: "Opus 5.5（2026-09-22）", detail: "多くの実務で Fable 5.1 と同水準、Opus 5 比 約40%安。$4/$20・出力速度30%超改善。" },
      { name: "エージェント系（5.1 時点）", detail: "Terminal-Bench 4.0 55.8%、Terminal-Bench-Science 52.6%、CursorBench 73.4%。5.2 で Terminal-Bench-Science は 74.6% に。" },
      { name: "SWE-bench（出典に注意）", detail: "Anthropic公表は Pro 81.2%（システムカード）。広く流通する Verified 95.0% は第三者LB由来で、Anthropic は Verified を公表していない。" },
      { name: "Mythos 5.2（限定提供）", detail: "Fable 5.2 と同じ基盤で、サイバー・生物の安全策を緩めた版。Cyber／Life Sciences 検証プログラム経由の審査付き提供。" },
    ],
    practitionerNote:
      "コーディングエージェントや信頼性が重要なワークロードの第一候補。5.1 のキャッシュ値下げに続き 5.2 で単価も20%下がり、長時間エージェントの実質コストはさらに軽くなった。とはいえ首位の差は小さくなっているので、価格に敏感な用途では Gemini 4 Carbon との比較もしておきたい。ただし前世代が輸出規制の対象になった前例があるため、基幹用途では下位モデルへのフォールバック手順を用意しておくと安全。音声・動画やより広いマルチモーダルが必要なら、GPTやGeminiと併用を。",
  },
  {
    slug: "gemini",
    series: "Gemini",
    flagship: "Gemini 4 Carbon（最上位、11/10 GA）／Neon（中位、11/18）",
    companySlug: "google-deepmind",
    modality: "テキスト・画像・音声・動画（ネイティブマルチモーダル）",
    releasedAround: "最新世代（Gemini 4 ファミリー、2026-10〜11月公開）",
    status: {
      kind: "new",
      label: "Gemini 4 ファミリー公開",
      note: "3.5 Pro の破棄から約2か月で Gemini 4 を4モデル出荷。最上位の Carbon（11/10 GA、$2/$10、12/1 から $4/$20）、安定運用向けの Argon（10/13 GA）、中位の Neon（11/18、$3/$15）、高速・低価格の Hydrogen（11/12、$1.50/$7.50、無料枠あり）。AA Intelligence Index は Neon（xhigh）62、Carbon（high）60。",
    },
    overview:
      "Google DeepMindのネイティブマルチモーダル系列。実用上最大級のコンテキスト窓と、Googleプロダクト全体への深い統合という構造的優位は健在。本命の Gemini 3.5 Pro は3度の延期の末にベースモデルごと破棄されたが（再帰的ツール呼び出しと SVG 生成に構造的欠陥）、DeepMind は10〜11月に Gemini 4 ファミリーを立て続けに出荷して巻き返した。最も重い長期タスク向けの最上位は Carbon（11/10 GA）で、Google のモデルカードでは Terminal-Bench 4.0 65.2%、長文脈の GraphWalks（256K〜1M）96.2%、AutomationBench 53.9% と、比較17項目中15項目で首位（比較相手は Fable 5.1・Opus 5.5・GPT-6 Astra で、Fable 5.2 とは未比較）。中位の Neon（11/18）は最大設定で AA Intelligence Index 62 と、ファミリーで最も高い総合指数を出し、Google Antigravity の既定モデルにもなった。首位 Claude Fable 5.2（65）との差は3ポイント。価格は Carbon が 11/30 までの導入価格 $2/$10（12/1 から $4/$20）、Neon が $3/$15 で、Fable 5.2・GPT-6.2 Astra（$8/$40）よりかなり安い。",
    scores: {
      reasoning: score(93, "high", "Gemini 4 Neon（xhigh）が AA Intelligence Index 62 で GPT-6.2 Astra と並ぶ2位グループ、Carbon（high）は 60。3.1 Pro 時代の 57 から先頭集団へ復帰。", "2026-11-25", [{ label: "Artificial Analysis", url: "https://artificialanalysis.ai/leaderboards/models" }]),
      coding: score(89, "medium", "Carbon は Terminal-Bench 4.0 65.2%（Google 公表）、FrontierSWE 2 は 61.2% で GPT-6 Astra（65.5%）に劣後。Neon は AA のコーディングエージェント指数 58.6 で首位との報も。SWE-bench Verified は未掲載。", "2026-11-25", [{ label: "Google モデルカード（AlphaCorp 経由）", url: "https://alphacorp.ai/blog/gemini-4-carbon-launch-benchmarks-pricing-and-everything-you-need-to-know" }]),
      multimodal: score(95, "medium", "ネイティブ動画を含み最高水準との評価。"),
      longContext: score(97, "high", "1M コンテキスト。Carbon の GraphWalks（256K〜1M）96.2% は GPT-6 Astra 71.8%・Opus 5.5 66.8% を大きく上回る。同期出力は 65K、バックグラウンド実行なら最大 1M 近くまで出力可能。", "2026-11-25", [{ label: "Google モデルカード（AlphaCorp 経由）", url: "https://alphacorp.ai/blog/gemini-4-carbon-launch-benchmarks-pricing-and-everything-you-need-to-know" }]),
      toolUse: score(89, "medium", "Carbon は AutomationBench 53.9%（Fable 5.1 31.4%、Opus 5.5 42.5%）、Vending-Bench 2 首位。一方 OSWorld 2.1 は 81.5% で Opus 5.5（87.2%）・Fable 5.2（89.3%）に劣後。", "2026-11-25", [{ label: "Google モデルカード／Anthropic システムカード" }]),
      latency: score(80, "medium", "AA 実測で Neon（xhigh）は 90 tok/s・初回応答 約61秒、Carbon（high）は約80 tok/s・約67秒。思考が長く冗長で、AA は『かなり遅い』と評価。", "2026-11-25", [{ label: "Artificial Analysis", url: "https://artificialanalysis.ai/models/gemini-4-neon" }]),
      costEfficiency: score(90, "medium", "Carbon $2/$10（11/30 までの導入価格、12/1 から $4/$20）、Neon $3/$15、Hydrogen $1.50/$7.50。Fable 5.2・GPT-6.2 Astra（$8/$40）より安いが、思考トークンが多く1タスクあたりの差は単価ほど開かない（Neon $6.44／Astra $4.00、AA）。", "2026-11-25", [{ label: "Artificial Analysis／Maximem（価格表）", url: "https://www.maximem.ai/blog/gemini-api-pricing-2026" }]),
      reliability: score(88, "low", "概ね良好だが、ティア間で挙動にばらつき。"),
    },
    strengths: [
      "ネイティブ動画を含む最高水準のマルチモーダル対応。",
      "業界をリードするロングコンテキスト。Carbon は 1M 文脈の GraphWalks で 96.2%。",
      "フロンティア級を最も安い単価で（Carbon $2/$10、Neon $3/$15）。",
      "Search・Workspace・Google Cloudとの緊密な統合。",
    ],
    weaknesses: [
      "総合指数の首位とはまだ3ポイント差。思考が長く応答が遅い（初回応答 約60秒）。Carbon の導入価格は 11/30 で終わり、12/1 から倍になる。",
      "Google の比較表は Fable 5.1 が相手で、Fable 5.2 とは直接比べていない。OSWorld など一部のエージェント系では Claude に劣後。",
      "実務上のエージェント／ツール信頼性はClaude・GPTにやや劣る。",
    ],
    useCases: [
      "動画理解を含むマルチモーダルアプリ",
      "超長文のドキュメント・コードベース分析",
      "Googleエコシステムに組み込むワークロード",
    ],
    competitors: ["gpt", "claude", "muse"],
    benchmarks: [
      { name: "AA Intelligence Index（Gemini 4）", detail: "Neon 62（xhigh）、Carbon 60（high）、Hydrogen 54、Argon 51。" },
      { name: "Gemini 4 の4モデル", detail: "Carbon＝最上位（11/10 GA）、Argon＝安定運用向け（10/13 GA）、Neon＝中位（11/18）、Hydrogen＝高速・低価格（11/12、3.8 Flash の後継）。3.5 Pro は公開されず破棄。" },
      { name: "Carbon（Google モデルカード）", detail: "Terminal-Bench 4.0 65.2%、GraphWalks 1M 96.2%、AutomationBench 53.9%、OSWorld 2.1 81.5%、FrontierSWE 2 61.2%。17項目中15項目で首位（対 Fable 5.1・Opus 5.5・GPT-6 Astra）。" },
      { name: "マルチモーダル", detail: "最上位。ネイティブ動画が差別化要因。" },
      { name: "ロングコンテキスト", detail: "最大級の実用窓と強い検索性能。" },
      { name: "GPQA Diamond（3.1 Pro）", detail: "94.3% で首位（ただし飽和帯で僅差）。Gemini 4 の値は未確認。" },
    ],
    practitionerNote:
      "マルチモーダルと超長文で最有力なのは変わらず、Gemini 4 で総合力も先頭集団に戻った。重い長期タスクなら Carbon、日常のコーディングや分析なら Neon、量をさばくなら Hydrogen、と役割ははっきりしている。Carbon の導入価格は 11/30 までなので、試すなら今月のうちに。ただ思考が長く応答が遅いので、対話的な用途では体感の確認を。",
  },
  {
    slug: "muse",
    series: "Muse",
    flagship: "Muse Wonder（クローズド、2026-10-12）／Muse Spark Open（オープン）",
    companySlug: "meta-ai",
    modality: "テキスト・画像・音声・動画入力（Muse Wonder はクローズド、Muse Spark Open はオープンウェイト）",
    releasedAround: "最新世代（Muse Wonder 10/12、Muse Spark Open 10/15）",
    status: {
      kind: "new",
      label: "Muse Wonder 公開・Spark をオープン化",
      note: "10/12 に新旗艦 Muse Wonder／Wonder Full（クローズド、$4/$20・1M）を公開。Meta 公表の AA Index v4.3 は 52／56 だが、11月時点の集計では Muse Wonder 44。10/15 には Muse Spark を Muse Spark Open（総816B・アクティブ42B、1M、独自ライセンス）としてオープンウェイト化した。",
    },
    overview:
      "Metaは2026年に戦略を大きく転換した。オープンウェイトの Llama を土台として維持しつつ、フロンティアの本命は9/2 公開のクローズドモデル Muse Spark 1.3 に移している。Muse Spark 1.3 は1Mコンテキストとテキスト・画像・動画・PDF入力を備え、DeepSWE 1.1 75.4%・Terminal-Bench 2.1 88.8%・長文脈想起 98.5% を記録。Artificial Analysis の観測ではエージェント型コーディングで GPT-6 Astra を上回る。前版比でツール呼び出し約20%減・トークン約25%減と効率も改善した。10/12 にはさらに上位の Muse Wonder／Wonder Full をクローズドで出し、10/15 には Muse Spark を「Muse Spark Open」（総816B・アクティブ42B、テキスト・画像・音声・動画入力、独自の Muse Model License）としてオープンウェイト化した。最上位はクローズド、一世代下をオープンに降ろすという形が定まりつつある。ただし Muse Wonder は独立集計の総合指数で 44 に留まり、フロンティアの先頭集団（61〜65）とは距離がある。",
    scores: {
      reasoning: score(84, "medium", "Muse Wonder は集計上の AA Intelligence Index 44（Meta 公表の v4.3 は 52、Wonder Full は 56）。先頭集団とは約20ポイント差。", "2026-11-25", [{ label: "Artificial Analysis", url: "https://artificialanalysis.ai/leaderboards/models" }]),
      coding: score(89, "medium", "Muse Spark 1.3 の DeepSWE 1.1 75.4%・Terminal-Bench 2.1 88.8% は健在だが、総合指数との落差を踏まえ 93 から修正。", "2026-11-25", [{ label: "Meta AI Research" }]),
      multimodal: score(87, "medium", "テキスト・画像・動画・PDF入力に対応（Muse Spark 1.3）。", "2026-09-27"),
      longContext: score(93, "high", "1Mコンテキストで長文脈想起 98.5%（MRCR）。", "2026-09-27", [{ label: "Meta AI Research" }]),
      toolUse: score(90, "high", "前版比でツール呼び出し約20%減・トークン約25%減。エージェント効率が大きく改善。", "2026-09-27", [{ label: "Meta AI Research" }]),
      latency: score(88, "low", "Llama は自前ホスティングで高速化可能。Muse Spark は API 提供。"),
      costEfficiency: score(89, "medium", "Muse Wonder は $4/$20、軽量の Muse Ember は出力 $0.50。Muse Spark Open は自前ホスティング可能だが、最小チェックポイントで約530GB・VRAM 700GB 以上が目安。", "2026-11-25"),
      reliability: score(85, "medium", "Muse Spark でエージェント信頼性が向上。ただし運用実績はこれから。", "2026-09-27"),
    },
    strengths: [
      "エージェント型コーディングでフロンティア級（DeepSWE 1.1 75.4%、Terminal-Bench 2.1 88.8%）。",
      "1Mコンテキストで長文脈想起 98.5% と、実効的な長文脈性能が高い。",
      "クローズドの Muse Wonder と、オープンウェイトの Muse Spark Open（816B）を併せ持つ二段構え。Llama の土台とエコシステムも健在。",
    ],
    weaknesses: [
      "新旗艦 Muse Wonder は独立集計の総合指数 44 で、先頭集団と約20ポイント差。オープンの Kimi K3.1 Pro（47）にも届かない。",
      "Muse Spark Open は OSI 準拠ではない独自ライセンスで、ハードウェア要件も重い。",
    ],
    useCases: [
      "オンプレ・データ主権が求められる運用",
      "ファインチューニングとドメイン特化",
      "コスト重視の大量推論",
    ],
    competitors: ["claude", "gpt", "gemini"],
    benchmarks: [
      { name: "エージェント型コーディング", detail: "DeepSWE 1.1 75.4%、Terminal-Bench 2.1 88.8%。AA 観測では GPT-6 Astra を上回る。" },
      { name: "ロングコンテキスト", detail: "1Mコンテキストで想起 98.5%（MRCR）。SWEAtlas CodeBase QnA 59.4%。" },
      { name: "効率", detail: "前版 1.2 比でツール呼び出し 約20%減・トークン 約25%減。" },
      { name: "Muse Wonder（2026-10-12）", detail: "集計上の AA Index 44（Meta 公表 v4.3 は 52／Wonder Full 56）。$4/$20・1M。" },
      { name: "Muse Spark Open（2026-10-15）", detail: "総816B・アクティブ42B の MoE、1M、テキスト・画像・音声・動画入力。BF16／NVFP4 で公開、独自ライセンス。" },
      { name: "Muse Ember（軽量）", detail: "AA Intelligence Index 36、出力 $0.50/Mtok。Haiku 5.5（37）と同じ価格帯。" },
      { name: "Llama（オープン）", detail: "旧来のオープンウェイト系列として継続。自前ホスティングのコスト効率は引き続き高い。" },
    ],
    practitionerNote:
      "自前で動かせる大型モデルが欲しいなら、Muse Spark Open はいまいちばん現実的な候補の一つになった。ただ 700GB 級の VRAM が前提なので、多くのチームにとってはまだ遠い。クローズドの Muse Wonder は、総合力では Claude・GPT・Gemini に一段譲ると考えておくほうがよさそうだ。",
  },
  {
    slug: "grok",
    series: "Grok",
    flagship: "Grok 4.7（2026-09-21）",
    companySlug: "xai",
    modality: "テキスト・画像（マルチモーダル）",
    releasedAround: "最新世代（Grok 4.7、2026-09-21公開）",
    overview:
      "xAIの系列で、Xと統合されリアルタイム情報にアクセスできる。度重なる延期の末に 9/21 公開された Grok 4.7 は、500K コンテキストと長いコーディング・知識労働タスクへの対応を強化し、Grok アプリ・xAI API に加えて Cursor や GitHub Copilot からも使えるようになった。ただし報道ベースの AA Intelligence Index は 46 前後で、フロンティア三社（61〜65）とは差が開いている。Grok 5 は年内目標とされるが、公式の日付はない。",
    scores: {
      reasoning: score(85, "low", "Grok 4.7 の AA Index は報道ベースで 46 前後。Gemini 4 Carbon（60）等とは差が大きい。", "2026-11-25", [{ label: "MindStudio 等の報道" }]),
      coding: score(85, "low", "Grok 4.7 で長いコーディングタスクへの対応を強化。Cursor・GitHub Copilot で利用可能に。", "2026-11-25", [{ label: "Decrypt", url: "https://decrypt.co/378824/xai-launches-grok-4-7" }]),
      multimodal: score(82, "low", "画像対応あり。範囲は中程度。"),
      longContext: score(84, "low", "Grok 4.7 は 500K コンテキスト。1M が標準になりつつある中ではやや短い。", "2026-11-25"),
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
      { name: "Grok 4.7（2026-09-21）", detail: "500K コンテキスト。報道ベースの AA Index 46 前後。Cursor・GitHub Copilot・xAI API で提供。" },
      { name: "Grok 5", detail: "学習中と公表。年内目標とされるが日付・仕様・ベンチは未公表。" },
      { name: "コーディング", detail: "堅実だが、コーディングのリーダー勢には劣る。" },
      { name: "鮮度／リアルタイム", detail: "Xのデータアクセスで差別化。" },
    ],
    practitionerNote:
      "リアルタイム性が要る用途や、Cursor・Copilot の中で試しに使ってみる程度なら手軽になった。総合力ではまだ先頭集団と距離があるので、高難度の企業導入は Grok 5 の中身を見てからでも遅くはない。",
  },
  {
    slug: "deepseek",
    series: "DeepSeek",
    flagship: "DeepSeek V4.1 Flash（1017）／V4 Pro Max",
    companySlug: "deepseek",
    modality: "テキスト（オープンウェイト、推論特化）",
    releasedAround: "最新世代（V4.1 Flash、2026-09-10公開・10/17更新）",
    overview:
      "DeepSeekのオープンリリースは、卓越したコスト効率で強い推論とコーディングを実現する。アーキテクチャと学習の革新が、コスト対性能の期待値を塗り替えた。現行の最新は 9/10 公開の V4.1 Flash（10/17 に更新版 1017）で、AA Intelligence Index 32 を出力 $0.60/Mtok で出す。上位の V4.1 Pro は予告されたまま未公開で、V5 も公式の発表はない（公式リポジトリのテストファイルにモデル名が見えるのみ）。",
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
    competitors: ["muse", "mistral"],
    benchmarks: [
      { name: "V4.1 Flash 1017（2026-10-17）", detail: "AA Intelligence Index 32、出力 $0.60/Mtok、1M コンテキスト。" },
      { name: "V4.1 Pro／V5", detail: "V4.1 Pro は予告のみで未公開。V5 は公式発表なし。" },
      { name: "コスト効率", detail: "コスト対性能はクラス最高水準。" },
      { name: "コーディング", detail: "価格を考えれば競争力あり。" },
    ],
    practitionerNote:
      "コストが支配的でマルチモーダルが不要なときに有力。企業導入ではデータガバナンスとコンプライアンスの確認を。",
  },
  {
    slug: "mistral",
    series: "Mistral",
    flagship: "Mistral Large 4（約1T MoE、オープンウェイト）",
    companySlug: "mistral",
    modality: "テキスト・画像入力（オープン＋商用の階層）",
    releasedAround: "最新世代（Large 4、10/6 プレビュー・10/29 重み公開・11/5 GA）",
    status: {
      kind: "new",
      label: "Large 4 をオープンウェイト公開",
      note: "総約1T・アクティブ約49B の MoE、1M コンテキスト、マルチモーダル入力。10/6 プレビュー、10/29 に Hugging Face で重みを公開、11/5 GA。Mistral 公表では Terminal-Bench 4.0 で GLM-5.3 と同点、タスクあたりトークン 47%減。改変・商用利用可だが、MaaS 事業者は別途商用ライセンスが必要。",
    },
    overview:
      "Mistralの系列は、強い効率重視と欧州の主権という立ち位置で、オープンウェイトと商用モデルにまたがる。新旗艦の Mistral Large 4（通称 Le Chonk）は総約1T・アクティブ約49B の MoE で、欧州発としては初めての1T級オープンウェイト。同社はエージェント型コーディングとサイバー防御でオープン最高と主張し、Terminal-Bench 4.0 で GLM-5.3 と同点をタスクあたり47%少ないトークンで達成したとする。価格は $0.70/$2.10 per Mtok（第三者ガイド掲載値）。独立系の総合指数への掲載はまだ。",
    scores: {
      reasoning: score(84, "low", "Large 4 で底上げ。独立系総合指数への掲載待ちのため確信度は Low。", "2026-11-25"),
      coding: score(86, "low", "Mistral 公表で Terminal-Bench 4.0 が GLM-5.3 と同点。第三者検証待ち。", "2026-11-25", [{ label: "Mistral 公表／Fortune", url: "https://fortune.com/2026/10/29/mistral-releases-new-model-large-4-and-claims-top-open-model-for-agentic-coding-and-cyber-defense/" }]),
      multimodal: score(77, "low", "Large 4 はマルチモーダル入力に対応。", "2026-11-25"),
      longContext: score(88, "low", "Large 4 で 1M コンテキスト。", "2026-11-25"),
      toolUse: score(84, "low", "タスクあたりトークン 47%減（同社公表）。エージェント効率を前面に。", "2026-11-25"),
      latency: score(88, "low", "効率的で高速。構成依存。"),
      costEfficiency: score(93, "medium", "Large 4 は $0.70/$2.10 per Mtok（第三者ガイド掲載値）。1T級でこの単価は破格。", "2026-11-25", [{ label: "Second Talent（価格ガイド）", url: "https://www.secondtalent.com/resources/every-mistral-ai-model-explained-compared/" }]),
      reliability: score(81, "low", "概ね良好だが、検証は限定的。"),
    },
    strengths: [
      "強い効率と魅力的なコスト構造。",
      "オープン＋商用の柔軟性と、欧州のデータ主権。",
      "良好な開発者体験とエコシステム対応。",
    ],
    weaknesses: [
      "Large 4 の主要数値は自社公表で、独立系の総合指数にはまだ載っていない。",
      "計算資源の基盤が小さく、ラインアップの上限が制約される。",
    ],
    useCases: [
      "欧州／主権に配慮した運用",
      "コスト効率のよい汎用アシスタント",
      "商用フォールバックを備えたオープンウェイトのカスタマイズ",
    ],
    competitors: ["muse", "deepseek"],
    benchmarks: [
      { name: "Mistral Large 4", detail: "総約1T・アクティブ約49B の MoE、1M、マルチモーダル入力。10/29 オープンウェイト公開、11/5 GA。" },
      { name: "Terminal-Bench 4.0（Mistral 公表）", detail: "GLM-5.3 と同点、タスクあたりトークン 47%減。" },
      { name: "音声", detail: "Voxtral Small／Mini Transcribe 3 を追加。" },
    ],
    practitionerNote:
      "欧州の主権とコストを両立させたいなら、Large 4 は最初に試す価値がある。数字はまだ自社公表が中心なので、Kimi K3.1 Pro や GLM-5.3 と、自分のワークロードで並べてみるのがいいと思う。",
  },
  {
    slug: "glm",
    series: "GLM",
    flagship: "GLM-5.3",
    companySlug: "zhipu-ai",
    modality: "テキスト（コーディング／エージェント特化、オープンウェイト）",
    releasedAround: "最新世代（GLM-5.3、2026年夏公開）",
    status: {
      kind: "new",
      label: "GLM-5.3 に更新",
      note: "MITライセンス・1Mコンテキストの路線を継承しつつ 5.3 へ（8/14）。AA Intelligence Index v4.2 では 49 と、Kimi K3（50）に次ぐオープンウェイト2位だった。その後は軽量版 GLM 5.3 Flash（AA 28、出力 $0.38）を追加。10月末には Mistral Large 4 が Terminal-Bench 4.0 で同点に並んだと公表している。",
    },
    overview:
      "Zhipu AI（Z.ai）のオープンウェイト旗艦。約753BのMoEをMITライセンスで公開し、長期コーディングエージェントに全振りした設計を持つ。SWE-bench Pro 62.1%・FrontierSWE 74.4 で GPT-5.5 を上回り、オープンモデルとして初めてクローズドの現行旗艦をコーディング系で超えた。価格は GPT-5.5 の約1/6 で、DeepSeek と並ぶコスト対性能の新基準。総合知能ではフロンティア勢に届かないが、用途特化の完成度が高い。",
    scores: {
      reasoning: score(86, "high", "AA Intelligence Index v4.2 で 49、オープンウェイト2位（Kimi K3 は 50）。", "2026-09-27", [{ label: "Artificial Analysis" }]),
      coding: score(87, "medium", "5.2 で SWE-bench Pro 62.1%（GPT-5.5 超え）を達成した路線を 5.3 が継承。Kimi K3 にオープン首位を譲る。", "2026-09-27"),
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
    competitors: ["deepseek", "muse", "gpt"],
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
    flagship: "Kimi K3.1 Pro（2026-10-23、重み 11/6）",
    companySlug: "moonshot-ai",
    modality: "テキスト・画像・動画入力（オープンウェイト、コーディング特化）",
    releasedAround: "最新世代（K3.1 Pro、2026-10-23公開）",
    status: {
      kind: "new",
      label: "K3.1 Pro でオープン首位を維持",
      note: "10/23 に K3 の追加学習版 K3.1 Pro を公開（1M コンテキスト、マルチモーダル入力、金融調査・3Dモデリング・コーディングを強化）。11/6 に独自ライセンスで重みを公開。AA Intelligence Index 47 でオープンウェイト首位、Grok 4.7・Muse Wonder といったクローズド勢も上回る。",
    },
    overview:
      "Moonshot AI のオープンウェイト旗艦。K3 は総2.8T・アクティブ104BのMoEで、公開されたオープンウェイトとしては史上最大（DeepSeek V4 Pro の約1.75倍）。前世代 K2.7 Code の「12時間超・4,000ツール呼び出し超の無人稼働」という長期エージェント適性を受け継ぎつつ、独立系の AA Intelligence Index v4.2 で 50 を記録してオープンウェイトの首位に立った（GLM-5.3 は 49）。SWE-bench Verified 76.8%、Frontend Code Arena でも首位。GPQA Diamond でもオープン勢最高。10/23 には追加学習版の K3.1 Pro を出し、コンテキストを 256K から 1M へ広げた。AA Intelligence Index 47 でオープンウェイトの首位を守り、xAI の Grok 4.7 や Meta の Muse Wonder といったクローズド勢も上回っている。",
    scores: {
      reasoning: score(88, "high", "K3.1 Pro が AA Intelligence Index 47 でオープンウェイト首位。Grok 4.7・Muse Wonder を上回る。", "2026-11-25", [{ label: "Artificial Analysis", url: "https://artificialanalysis.ai/leaderboards/models" }]),
      coding: score(89, "high", "SWE-bench Verified 76.8%、Frontend Code Arena 首位。独立検証で裏付け済み。", "2026-09-27", [{ label: "Artificial Analysis／各種LB" }]),
      multimodal: score(72, "low", "画像・動画のネイティブ入力を持つ（コーディング特化ながらGLMより広い）。"),
      longContext: score(90, "medium", "K3.1 Pro で 256K→1M に拡張。長期エージェント設計で文脈保持に強い。", "2026-11-25"),
      toolUse: score(86, "medium", "12時間超・4,000超のツール呼び出しを持続する長期エージェント設計を継承。", "2026-09-27"),
      latency: score(82, "low", "アクティブ104Bで前世代より重い。提供元により変動。", "2026-09-27"),
      costEfficiency: score(90, "medium", "オープンウェイトで自前ホスティング可。ただし総2.8Tでホスティング要件は前世代より重い。", "2026-09-27"),
      reliability: score(82, "medium", "独立検証で性能の裏付けが取れ、前世代より確度が上がった。", "2026-09-27"),
    },
    strengths: [
      "K3.1 Pro が AA Intelligence Index 47 でオープンウェイト首位。一部のクローズド勢をも上回る。",
      "SWE-bench Verified 76.8%・Frontend Code Arena 首位と、コーディングでオープン最強。",
      "12時間超・4,000ツール呼び出し超の無人稼働を実証した長期エージェント適性。",
    ],
    weaknesses: [
      "総2.8T・アクティブ104Bと巨大で、自前ホスティングの要件が重い。",
      "クローズドの先頭集団（Claude 65・GPT 62・Gemini 62）とは依然15ポイント前後の差。K3.1 Pro は独自ライセンス。",
      "地政学・データガバナンスの懸念。",
    ],
    useCases: [
      "長時間無人で回すコーディングエージェント",
      "コスト重視の自前ホスティング開発ワークロード",
      "画像・動画を含む開発タスク（UI検証など）",
    ],
    competitors: ["glm", "deepseek", "muse"],
    benchmarks: [
      { name: "AA Intelligence Index（K3.1 Pro）", detail: "47 でオープンウェイト首位（11月集計）。K3 は v4.2 で 50。" },
      { name: "K3.1 Pro（2026-10-23）", detail: "K3 の追加学習版。1M コンテキスト、マルチモーダル入力。11/6 に独自ライセンスで重み公開。" },
      { name: "SWE-bench Verified", detail: "76.8%。Frontend Code Arena でも首位。" },
      { name: "規模", detail: "総2.8T・アクティブ104BのMoE。公開オープンウェイトとして史上最大。" },
      { name: "長期稼働", detail: "12時間超・4,000ツール呼び出し超の無人セッションを文書化（K2.7 系から継承）。" },
    ],
    practitionerNote:
      "オープンウェイトで最も性能が高い選択肢。独立検証で裏付けが取れたので、前世代のように「ベンダー報告のみ」という留保は不要になった。ただし総2.8Tとホスティング要件は重いので、自前運用なら実機での検証を。品質最優先なら依然 Claude が先。",
  },
];

export function getModel(slug: string): Model | undefined {
  return models.find((m) => m.slug === slug);
}
