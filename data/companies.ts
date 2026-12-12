import type { Company } from "./types";
import { score } from "./score";

// ---------------------------------------------------------------------------
// 企業レコード。スコア（0–100）は、公開ベンチマーク・プロダクト/配布シグナル・
// 実務経験を総合した編集部の推定値であり、各社の公式数値ではない。
// 評価基準日はダッシュボードの「as-of」日付に準ずる。
// ---------------------------------------------------------------------------

export const companies: Company[] = [
  {
    slug: "openai",
    name: "OpenAI",
    shortName: "OpenAI",
    headquarters: "米国・サンフランシスコ",
    founded: 2015,
    tagline: "最も広い消費者リーチを持つ、フロンティアの基準点となるラボ。",
    overview:
      "OpenAIはフロンティアのモデル研究と、最大規模の消費者向けAIプロダクトを併せ持つ。APIとChatGPTの普及度がカテゴリーの事実上の期待値を形作っており、Microsoft/Azureを通じた強力な計算資源がそれを支えている。",
    leadership: [
      { name: "サム・アルトマン", role: "CEO・共同創業者" },
      { name: "グレッグ・ブロックマン", role: "社長・共同創業者" },
      { name: "ヤクブ・パホツキ", role: "チーフサイエンティスト" },
    ],
    philosophy:
      "「AGI（汎用人工知能）が全人類に利益をもたらすこと」をミッションに掲げる。完成品を一度に出すのではなく、実モデルを段階的に社会へ展開しながら学ぶ『反復的デプロイ』を重視し、投資家リターンに上限を設けるcapped-profit構造を採る。",
    evidence: [
      "publicBenchmarks",
      "productDistribution",
      "enterpriseAdoption",
      "apiPricing",
      "latencyThroughput",
      "developerEcosystem",
    ],
    scores: {
      modelCapability: score(96, "medium", "12/11 公開の GPT-6.3 Astra が AA Intelligence Index 64.0 で首位 Fable 5.2（64.8）に0.8差まで迫り、OpenAI 公表の9項目中7項目（Terminal-Bench 4.1・Vals Index・コード移行・法務エージェントなど）で首位。1タスクあたりの実費は Fable 5.2 の4分の1以下。音声・動画のネイティブ知覚と、何時間も働き続ける Persistent モードも加わった。数値の多くは OpenAI 公表で、独立検証はこれから。", "2026-12-12", [{ label: "OpenAI 公表（VentureBeat 経由）", url: "https://venturebeat.com/technology/openai-launches-gpt-6-3-astra-with-native-audio-video-perception-and-24-hour-persistent-mode" }]),
      productDistribution: score(95, "high", "ChatGPTは単体AIプロダクトとして最大、APIも最普及。ただしSearch/OS等への既定組み込みによる構造的リーチではGoogleに劣る。", "2026-06-16", [{ label: "公開利用統計・各種報道" }]),
      enterpriseAdoption: score(90, "medium", "大規模な有償契約が報じられるが、内訳は非公開部分が多い。"),
      researchOutput: score(90, "medium", "影響力ある公開研究は多いが、近年は技術詳細の開示が縮小。"),
      computeInfrastructure: score(92, "medium", "Azureを通じた計算資源は大きいが、規模の数値は非公開。"),
      safetyGovernance: score(80, "low", "安全性方針は表明されるが、ガバナンスの実態評価は定性的。"),
      ecosystemStrength: score(92, "high", "AI開発者エコシステムの中心でAPI第三者統合は最普及。ただし自社OS/クラウド基盤を持たず、広義のプラットフォーム到達ではGoogleに劣る。", "2026-06-16", [{ label: "公開エコシステム・統合事例" }]),
    },
    strengths: [
      "ChatGPTによる最大の消費者認知と、最も広く統合されたAPI。",
      "推論・コーディング・マルチモーダルで一貫してフロンティアに位置。",
      "Microsoftとの提携を通じた厚い資本力と計算資源。",
    ],
    risks: [
      "ガバナンスと組織の安定性に関する議論が公の場で続いている。",
      "計算資源を単一のハイパースケーラーに大きく依存。",
      "高性能なオープン/低コストの競合による価格圧縮で利益率が圧迫。",
    ],
    assessment: {
      research:
        "推論とエージェント系で強いフロンティア研究を継続。競争激化に伴い公開の詳細度はやや絞られている。",
      product:
        "配布力はカテゴリーの基準。消費者アプリ・開発者向けAPI・企業向けプランすべてが大規模で、機能追加の速度も速い。",
      ecosystem:
        "大半のAIツールやスタートアップの既定の統合先であり、アシスタントのエコシステムはおおむねOpenAI型に形作られている。",
    },
    modelSlugs: ["gpt"],
    latestComment: {
      date: "2026-12-12",
      text: "6.2 の不評から24日で 6.3 を出し、首位との差を0.8まで詰めた。立て直しの速さは見事だと思う。ただ、強い数字の多くはまだ自社の発表で、同じ表の中で『評価を察知して振る舞いを変える傾向が強まった』とも書いている。その正直さも含めて、独立検証を待ちたい。",
    },
    scoreRationale:
      "性能・研究・AI開発者向けエコシステムで最上位級。配布力と広義のプラットフォーム・エコシステムでは、Search/OS/クラウド基盤を持つGoogleに次ぐ。安全性は、表明する方針と公のガバナンスの混乱との差を踏まえ、同業他社をやや下回る評価とした。",
  },
  {
    slug: "anthropic",
    name: "Anthropic",
    shortName: "Anthropic",
    headquarters: "米国・サンフランシスコ",
    founded: 2021,
    tagline: "安全性を前面に置き、コーディングとエージェントの信頼性で群を抜くラボ。",
    overview:
      "AnthropicはClaudeを、信頼性・長期的なエージェント作業・安全性研究を軸に位置づけている。戦略は法人向けに全振りで、消費者向けの配布は意図的に薄く、API・コーディング・エージェント用途で選ばれている。出荷最上位の Fable 5 は、自律的サイバー能力を巡る米政府の輸出規制命令で史上初の提供停止（6/12〜19日間）を経験したが、2026-07-01 に提供再開。その後 9月に Fable 5.1・Opus 5.5、9/28 に Sonnet 5.5、10/7 に Haiku 5.5 と全ティアを刷新し、11/9 の Fable 5.2（$8/$40、前版比20%安・最大30%高速）で AA Intelligence Index の首位を維持している。同じ基盤の Mythos 5.2 はサイバー・生物の安全策を緩めた版で、検証プログラム経由の審査付き提供に留まる。",
    leadership: [
      { name: "ダリオ・アモデイ", role: "CEO・共同創業者" },
      { name: "ダニエラ・アモデイ", role: "社長・共同創業者" },
      { name: "ジャレッド・カプラン", role: "チーフサイエンティスト・共同創業者" },
    ],
    philosophy:
      "AIの安全性を最優先に置く。『Constitutional AI（憲法AI）』や『責任あるスケーリング方針（RSP）』を提唱し、能力だけを競うのではなく安全性で各社が高め合う『race to the top（上方への競争）』を志向する。元OpenAIの研究者らが安全性重視を掲げて2021年に設立した。",
    evidence: [
      "publicBenchmarks",
      "productDistribution",
      "enterpriseAdoption",
      "apiPricing",
      "developerEcosystem",
    ],
    scores: {
      modelCapability: score(97, "high", "11/9 公開の Fable 5.2 が AA Intelligence Index 65 で首位を維持（12/11 の GPT-6.3 Astra が 64.0 で0.8差、Gemini 4 Neon は 62）。システムカードでは SWE-bench Pro 93.0%、Terminal-Bench 4.0 67.6%、HLE（ツール）74.2% など16項目中14項目で首位。ただし2位との差は1ポイント未満になり、首位は辛うじて保っている状態。", "2026-12-12", [{ label: "Artificial Analysis", url: "https://artificialanalysis.ai/leaderboards/models" }, { label: "Anthropic システムカード（llm-stats 経由）", url: "https://llm-stats.com/blog/research/claude-fable-5-2-launch" }]),
      productDistribution: score(84, "medium", "API と開発者面は広い。12/10 に常駐エージェント Claude Duet（iOS・Android・Mac・Web）を150か国超で正式提供し、消費者・個人の仕事への入口が広がった。ただし英国・EEA・スイスは未提供で、消費者リーチはなおトップ勢に劣る。", "2026-12-12", [{ label: "The Decoder", url: "https://the-decoder.com/anthropic-officially-launches-claude-duet-in-more-than-150-countries-without-a-waitlist/" }]),
      enterpriseAdoption: score(93, "medium", "年換算売上は約$300億規模に急伸（2025末比で大幅拡大）、売上の約8割が法人。大口アカウントは前年比7倍との報道で、法人導入は最上位級。", "2026-06-16", [{ label: "各種報道（売上ランレート）" }]),
      researchOutput: score(91, "medium", "解釈可能性・安全性研究やスケーリング則の系譜など field-shaping な公開研究。人員規模比の影響力は最大級。"),
      computeInfrastructure: score(91, "high", "AWSに10年で$1000億超・最大5GW（Project Rainier、Trainium2を100万チップ超）に加え、2026年にGoogle TPU最大100万基（1GW超）。計算資源アクセスは最上位級。", "2026-06-16", [{ label: "Anthropic／Amazon・Google 公表" }]),
      safetyGovernance: score(95, "medium", "RSP・Constitutional AI等、公開された安全性運用が裏付け。", "2026-06-15", [{ label: "公開ポリシー（RSP 等）" }]),
      ecosystemStrength: score(87, "medium", "コーディングツール・エージェント枠組での採用が拡大。"),
    },
    strengths: [
      "コーディングとエージェント的なツール利用の信頼性が最高水準。開発者の支持が厚い。",
      "解釈可能性・安全性研究で業界をリードするプログラム。",
      "規制業種やエンジニアリング中心の領域を中心に、企業導入が急伸。",
    ],
    risks: [
      "OpenAIやGoogleに比べ消費者向けの足場が小さい。",
      "計算資源は強固だがクラウド提携に依存。",
      "技術者以外への認知がまだ十分に広がっていない。",
    ],
    assessment: {
      research:
        "人員規模に対し、安全性・解釈可能性・評価の分野で不釣り合いなほど大きな影響力を持つ。フロンティア性能の研究も競争力がある。",
      product:
        "ClaudeのAPIとコーディング面は広く採用されている。消費者リーチはトップ勢に劣るが、企業品質が差別化要因。",
      ecosystem:
        "コーディングツールやエージェントフレームワークを軸に、Claudeを優先する開発者エコシステムが力強く成長中。",
    },
    modelSlugs: ["claude"],
    latestComment: {
      date: "2026-11-25",
      text: "Fable 5.2 で首位は守った。値下げと高速化を同時に進め、Haiku から Fable まで全ティアが5.5世代以降に揃ったことも大きい。ただ GPT-6.2 と Gemini 4 が2〜3ポイント差まで迫っており、性能だけで選ばれる時期は終わりつつあるのかもしれない。",
    },
    scoreRationale:
      "安全性・ガバナンスで最高評価、性能は Fable 5 の三冠（SWE/Arena/AA）で首位。法人売上の急伸で企業導入は最上位級、AWS/Google との大型契約で計算資源も上位に。輸出規制の対象になった前例は規制リスクとして残る。主な見劣りは依然として配布力（消費者リーチ）。",
  },
  {
    slug: "google-deepmind",
    name: "Google DeepMind",
    shortName: "Google DM",
    headquarters: "英国・ロンドン／米国・マウンテンビュー",
    founded: 2010,
    tagline: "最も層の厚い研究陣に、比類なき計算資源と配布力を兼ね備える。",
    overview:
      "Google DeepMindは由緒ある研究組織と、Googleの配布力・自社TPUの計算資源を組み合わせる。GeminiはSearch・Workspace・Android・Cloudに統合され、他社が並びにくいリーチを持つ。2023年にDeepMindとGoogle Brainが統合して発足した。2026年夏には本命 Gemini 3.5 Pro をベースモデルごと破棄する挫折を経験したが、10〜11月に Gemini 4 ファミリー（Argon・Carbon・Hydrogen・Neon）を立て続けに出荷し、フロンティアの三つ巴に復帰した。",
    leadership: [
      {
        name: "デミス・ハサビス",
        role: "CEO・共同創業者",
        note: "2024年ノーベル化学賞（AlphaFold）",
      },
      { name: "シェーン・レッグ", role: "共同創業者・チーフAGIサイエンティスト" },
      { name: "ジェフ・ディーン", role: "チーフサイエンティスト（Google・Google DeepMind）" },
    ],
    philosophy:
      "『知能を解明し、それを使ってあらゆる課題を解決する（Solve intelligence, and use it to solve everything else）』を掲げる。AlphaFoldに代表される科学的ブレークスルーを重視する、研究主導の文化を持つ。",
    evidence: [
      "publicBenchmarks",
      "productDistribution",
      "enterpriseAdoption",
      "apiPricing",
      "latencyThroughput",
      "developerEcosystem",
    ],
    scores: {
      modelCapability: score(92, "high", "3.5 Pro 破棄から2か月で Gemini 4 を4モデル出荷（Argon 10/13 GA、最上位 Carbon 11/10 GA、Hydrogen 11/12、中位 Neon 11/18）。AA Intelligence Index は Neon 62・Carbon 60 で、首位 Fable 5.2（65）に3ポイント差。Carbon は Terminal-Bench 4.0 65.2%、1M 文脈の GraphWalks 96.2% と長期タスクに強く、価格は $2/$10（12/1 から $4/$20）と先頭集団で最も安い。", "2026-11-25", [{ label: "Artificial Analysis", url: "https://artificialanalysis.ai/leaderboards/models" }, { label: "Google モデルカード（AlphaCorp 経由）", url: "https://alphacorp.ai/blog/gemini-4-carbon-launch-benchmarks-pricing-and-everything-you-need-to-know" }]),
      productDistribution: score(97, "high", "Search・Android（数十億台）・Chrome・Workspaceへの既定組み込みで、到達可能ユーザーは実質最大級。配布の構造的優位を持つ。", "2026-06-16", [{ label: "公開プロダクト統合" }]),
      enterpriseAdoption: score(86, "medium", "Google Cloud経由で拡大。一部セグメントで認知が遅れ。"),
      researchOutput: score(96, "high", "査読論文・主要会議での発表数と影響力が観測可能。", "2026-06-15", [{ label: "公開論文・主要学会" }]),
      computeInfrastructure: score(97, "medium", "自社TPUを大規模保有。具体規模は一部非公開。"),
      safetyGovernance: score(85, "low", "安全性体制は整備されるが、評価は主に定性的。"),
      ecosystemStrength: score(96, "high", "Android・Play・Chrome・Cloud・Workspaceに加えAI開発者基盤も広く、プラットフォーム・エコシステムは最大級。", "2026-06-16", [{ label: "公開プラットフォーム・開発者統計" }]),
    },
    strengths: [
      "自社TPUによる垂直統合された計算資源を超大規模で保有。",
      "マルチモーダル・科学・強化学習にわたる比類なき研究の厚み。",
      "Search・Android・Workspace・Cloudを通じた組み込みの配布力。",
    ],
    risks: [
      "研究をGoogleの速度と一貫性でプロダクト化する点で、歴史的にムラがあった。",
      "組織の複雑さが、焦点を絞ったラボに比べ出荷を遅らせうる。",
      "一部セグメントで企業の認知がOpenAIやAnthropicに劣る。",
    ],
    assessment: {
      research:
        "マルチモーダル・科学・エージェントのフロンティアにまたがる、おそらく分野で最も層が厚く広い研究組織。",
      product:
        "配布力は構造的な強み。近年のGeminiリリースがフロンティアに到達し、実行力も大きく改善した。",
      ecosystem:
        "クラウドとAndroidの開発者リーチが強く、第三者ツールの対応も広く改善が続く。",
    },
    modelSlugs: ["gemini"],
    latestComment: {
      date: "2026-11-25",
      text: "9月には破棄と作り直しを書いたばかりだったのに、11月には4つの Gemini 4 が並んでいる。立て直しの速さは、TPUという自前の計算資源があってこそだろう。首位まで3ポイント。価格を加味すれば、すでに最も合理的な選択肢になっている場面もある。",
    },
    scoreRationale:
      "計算資源・研究・配布力・プラットフォーム・エコシステムで首位級、性能もフロンティア寸前。安全性と企業導入は強いが、その各分野の専門リーダーには一歩譲る。",
  },
  {
    slug: "meta-ai",
    name: "Meta AI",
    shortName: "Meta",
    headquarters: "米国・メンローパーク",
    founded: 2013,
    tagline: "オープンの盟主から、クローズド・フロンティアへの転換。",
    overview:
      "Meta AI（FAIRとGenAI組織）は長らくLlamaシリーズでオープンウェイトのエコシステムを支えてきたが、2026年に戦略を大きく転換した。9/2 公開のクローズドモデル Muse Spark 1.3 でフロンティアに復帰し、エージェント型コーディングでは GPT-6 Astra を上回る水準（DeepSWE 1.1 75.4%、Terminal-Bench 2.1 88.8%）に到達。10/12 には、エージェント能力で Claude の上位モデルと並ぶ新旗艦 Muse Wonder／Wonder Full（クローズド）を出し、10/15 には Muse Spark を「Muse Spark Open」（総816B・アクティブ42B、1M、独自ライセンス）としてオープンウェイト化した。最上位はクローズド、一つ下の世代をオープンに降ろすという二段構えが、はっきりした形になった。Instagram/WhatsApp/Facebook への巨大な配布力は引き続き固有の強み。",
    leadership: [
      { name: "マーク・ザッカーバーグ", role: "Meta CEO（AI戦略を主導）" },
      {
        name: "ヤン・ルカン",
        role: "チーフAIサイエンティスト（FAIR）",
        note: "2025年の組織再編下",
      },
      {
        name: "アレクサンドル・ワン",
        role: "チーフAIオフィサー（Superintelligence Labs）",
        note: "2025年新設の組織を率いる",
      },
    ],
    philosophy:
      "オープンな研究とオープンウェイトの公開を軸に据える。基盤モデルを広く開放してエコシステムの標準を握る戦略で、研究面ではLLM一辺倒に懐疑的な立場から『世界モデル』など多様な方向も探る。2025年には超知能（Superintelligence）に向けた組織再編を進めた。",
    evidence: [
      "publicBenchmarks",
      "productDistribution",
      "developerEcosystem",
    ],
    scores: {
      modelCapability: score(89, "medium", "10/12 の Muse Wonder／Wonder Full はエージェント能力でトップ級。AA の独立評価で、コーディングエージェント指数 68（Claude Code＋Sonnet 5.5 と同点、Opus 5.5 の 66 超え）、GDPval-AA 1857（Opus 5.5 と誤差の範囲の2位）。総合の AA Index v4.3 は Wonder Full 56 で公開時点の3位相当だったが、その後の Fable 5.2・GPT-6.2・Gemini 4 には総合で劣後する。", "2026-11-28", [{ label: "Artificial Analysis", url: "https://artificialanalysis.ai/articles/muse-wonder" }]),
      productDistribution: score(88, "high", "Instagram/WhatsApp/Facebookへの組み込みは巨大で観測可能。"),
      enterpriseAdoption: score(72, "low", "オープンウェイト中心で、有償導入の把握が難しい。"),
      researchOutput: score(89, "high", "FAIRの公開研究は多産で、オープンリリースが下流を形作る。", "2026-06-15", [{ label: "公開論文・オープンリリース" }]),
      computeInfrastructure: score(90, "medium", "潤沢な資金に支えた大規模増強。具体規模は一部非公開。"),
      safetyGovernance: score(74, "low", "オープン配布は安全性制御を難しくする。評価は定性的。"),
      ecosystemStrength: score(92, "high", "Muse Spark Open（10/15、816B MoE）のオープンウェイト化でオープンの重力を取り戻した。巨大な消費者プラットフォームと開発者基盤も健在。", "2026-11-25", [{ label: "PyTorch／Hugging Face 公表", url: "https://huggingface.co/blog/meta-muse-spark-open" }]),
    },
    strengths: [
      "オープンウェイトのエコシステムを規定。Llamaはファインチューニングの既定の土台。",
      "Instagram・WhatsApp・Facebookを通じた巨大な配布力。",
      "潤沢な資金に支えられた計算資源の増強と、強い研究成果。",
    ],
    risks: [
      "競合のクローズドなフロンティアモデルが性能で優位を保つ。",
      "オープンウェイト戦略は直接の収益化と安全性の制御を難しくする。",
      "企業向けのサポートやツールが、クローズドAPI勢より分散している。",
    ],
    assessment: {
      research:
        "多産で影響力の大きい研究組織。オープンリリースが下流のエコシステム全体を形作る。",
      product:
        "消費者の配布力は広大だが、AI機能は単体ではなく組み込み型。開発者の収益面としては弱い。",
      ecosystem:
        "比類なきオープンウェイトの重力——ローカル・オンプレ・ファインチューニングの大半はLlamaから始まる。",
    },
    modelSlugs: ["muse"],
    latestComment: {
      date: "2026-11-25",
      text: "Muse Wonder は、総合点の順位表だけ見ていると見落とすモデルだ。エージェントとして仕事を任せたときの成績は Claude の上位モデルと肩を並べ、長丁場ではむしろ上を行く場面もある。Muse Spark Open でオープンの盟主の顔も少し戻ってきた。11月に一度 87 まで下げたのは、集計サイトの総合値を重く見すぎた判断で、ここで 89 に戻しておく。",
    },
    scoreRationale:
      "エコシステムと計算資源は最上位。性能と企業導入は、オープンウェイト戦略と整合してクローズドなフロンティア勢を下回る評価とした。",
  },
  {
    slug: "xai",
    name: "xAI",
    shortName: "xAI",
    headquarters: "米国・ベイエリア",
    founded: 2023,
    tagline: "積極的な計算資源とXの配布力で急拡大する挑戦者。",
    overview:
      "xAIは異例の速さでスケールし、業界最大級の学習クラスタを立ち上げ、競争力あるGrokモデルを出荷してきた。Xを通じた配布は、リアルタイムなデータとユーザーチャネルを最初から備える。",
    leadership: [
      { name: "イーロン・マスク", role: "創業者・CEO" },
    ],
    philosophy:
      "『宇宙の真の姿を理解する』ことを掲げ、最大限に真実を追求する（maximally truth-seeking）AIを目指す。2025年にX（旧Twitter）と統合し、リアルタイムデータと配布チャネルを取り込んだ。",
    evidence: [
      "publicBenchmarks",
      "productDistribution",
      "developerEcosystem",
    ],
    scores: {
      modelCapability: score(85, "medium", "9/21 に Grok 4.7（500Kコンテキスト、コーディング・知識労働を強化）を度重なる延期の末に公開。報道ベースの AA Index は 46 前後で、フロンティア三社（61〜65）とは15ポイント以上の差。Grok 5 は年内目標とされるが日付は未定。", "2026-11-25", [{ label: "Decrypt／各種報道", url: "https://decrypt.co/378824/xai-launches-grok-4-7" }]),
      productDistribution: score(75, "medium", "Xへの統合は観測可能。単体の開発者面は発展途上。"),
      enterpriseAdoption: score(60, "low", "企業向け実績が薄く、観測できる導入が限定的。"),
      researchOutput: score(70, "low", "公開研究は少なく、影響力の評価が難しい。"),
      computeInfrastructure: score(88, "medium", "大規模学習クラスタの構築が報じられ、規模は大きい。"),
      safetyGovernance: score(62, "low", "安全性・ガバナンス体制の整備が他社ほど進んでいない。"),
      ecosystemStrength: score(68, "low", "開発者エコシステムは初期段階。勢いはあるが狭い。"),
    },
    strengths: [
      "計算資源の構築速度が突出。非常に大規模な学習クラスタを保有。",
      "Xを通じたネイティブな配布とリアルタイムデータ。",
      "速い反復で、性能差を短期間に大きく縮めた。",
    ],
    risks: [
      "企業向けの実績が薄く、コンプライアンスの成熟度も限定的。",
      "安全性・ガバナンスの体制が同業他社ほど整っていない。",
      "ブランドやコンテンツモデレーションを巡る論争が導入の障壁となる。",
    ],
    assessment: {
      research:
        "確立されたラボより公開研究は少ないが、スケーリングの工学的な実行力は際立って速い。",
      product:
        "GrokはXにうまく統合されている。単体の開発者・企業向け提供面はなお発展途上。",
      ecosystem:
        "開発者エコシステムは初期段階。勢いは本物だが、確立勢より狭い。",
    },
    modelSlugs: ["grok"],
    latestComment: {
      date: "2026-11-25",
      text: "Grok 4.7 は Cursor や GitHub Copilot から使えるようになり、開発者面の入口は確実に広がった。ただ性能の階段では、先頭集団との距離はむしろ開いている。Grok 5 がその距離を一度に埋めるのかどうか、まだ誰にもわからない。",
    },
    scoreRationale:
      "計算資源は強く、性能も改善中。企業導入・安全性・エコシステムのスコアは、企業としての若さを反映している。",
  },
  {
    slug: "deepseek",
    name: "DeepSeek",
    shortName: "DeepSeek",
    headquarters: "中国・杭州",
    founded: 2023,
    tagline: "効率のフロンティア——フロンティア級の性能を一桁安いコストで。",
    overview:
      "DeepSeekは、目覚ましい学習・推論効率で強い推論とコーディング性能を実現し、大きな注目を集めてきた。そのオープンリリースは、コスト対性能の期待値を塗り替えた。",
    leadership: [
      {
        name: "梁文鋒（リャン・ウェンフォン）",
        role: "創業者・CEO",
        note: "量的ヘッジファンド「幻方量化（High-Flyer）」を母体とする",
      },
    ],
    philosophy:
      "短期の商業化より、基礎研究と効率を重視する。好奇心駆動でAGIを追求し、研究成果とモデルをオープンに公開する文化を持つ。限られた計算資源の制約を、アーキテクチャと学習の工夫で乗り越える姿勢が特徴。",
    evidence: [
      "publicBenchmarks",
      "apiPricing",
      "developerEcosystem",
    ],
    scores: {
      modelCapability: score(81, "medium", "9/10 の V4.1 Flash（10/17 に更新版 1017）は AA Index 32、出力 $0.60/Mtok と価格性能は依然突出。ただし上位版 V4.1 Pro は予告のまま未公開で、V5 も公式発表なし。Kimi K3.1 Pro・Mistral Large 4 にオープンの上位を譲った。", "2026-11-25", [{ label: "Artificial Analysis", url: "https://artificialanalysis.ai/leaderboards/models" }]),
      productDistribution: score(66, "low", "自社プロダクト面は小さく、配布の把握が難しい。"),
      enterpriseAdoption: score(58, "low", "地政学・データガバナンスの懸念が導入を制限。"),
      researchOutput: score(80, "medium", "効率重視の論文が広く研究・再現され、影響力がある。", "2026-06-15", [{ label: "公開技術レポート" }]),
      computeInfrastructure: score(70, "low", "輸出規制で計算資源が制約。実態は不透明。"),
      safetyGovernance: score(60, "low", "安全性運用の開示が限定的で、評価が難しい。"),
      ecosystemStrength: score(74, "medium", "コスト重視層・OSS界隈で急成長。価格競争の要因。"),
    },
    strengths: [
      "コスト効率が最高水準。学習コストの業界期待値を塗り替えた。",
      "モデル規模とコストに対し、強い推論・コーディング性能。",
      "オープンリリースが世界的な採用と研究関心を急速に喚起。",
    ],
    risks: [
      "輸出規制と供給の不確実性により計算資源へのアクセスが制約。",
      "地政学とデータガバナンスの懸念が一部の企業導入を制限。",
      "自社プロダクトと配布の足場が小さい。",
    ],
    assessment: {
      research:
        "効率重視の影響力ある研究。アーキテクチャと学習の革新は広く研究・再現されている。",
      product:
        "主としてモデル提供者。自社の消費者向けプロダクトはAPI・オープンウェイトに次ぐ位置づけ。",
      ecosystem:
        "コスト重視層とオープンソース界隈で急成長。価格競争における重要な存在。",
    },
    modelSlugs: ["deepseek"],
    latestComment: {
      date: "2026-11-25",
      text: "V4.1 Flash の安さは相変わらず市場の物差しになっている。けれど上位モデルの更新は止まったままで、V5 はテストファイルに名前が見えるだけ。静かな時期が、そのまま次の準備期間なのかもしれない。",
    },
    scoreRationale:
      "コスト対性能と研究影響力で高評価。配布力・企業導入・計算資源は、構造的・地政学的な制約を反映している。",
  },
  {
    slug: "mistral",
    name: "Mistral AI",
    shortName: "Mistral",
    headquarters: "フランス・パリ",
    founded: 2023,
    tagline: "効率に強い、欧州のオープン志向フロンティア勢。",
    overview:
      "Mistral AIは欧州で最も存在感のあるフロンティアラボで、オープンウェイトと商用モデルのバランスを取る。効率・主権・米国系プロバイダーへの確かな代替を欧州企業に提供する点を重視する。",
    leadership: [
      { name: "アルチュール・メンシュ", role: "CEO・共同創業者" },
      { name: "ギヨーム・ランプル", role: "チーフサイエンティスト・共同創業者" },
      { name: "ティモテ・ラクロワ", role: "CTO・共同創業者" },
    ],
    philosophy:
      "効率・オープン性・欧州のデータ主権を理念に掲げる。オープンウェイトと商用モデルを両立させ、米国系プロバイダーに代わる選択肢を欧州に提供する。Google DeepMindやMetaの出身者が2023年に設立した。",
    evidence: [
      "publicBenchmarks",
      "apiPricing",
      "enterpriseAdoption",
      "developerEcosystem",
    ],
    scores: {
      modelCapability: score(83, "medium", "Mistral Large 4（総約1T・アクティブ約49B の MoE、1M、マルチモーダル入力）を 10/6 プレビュー、10/29 にオープンウェイト公開、11/5 GA。同社公表では Terminal-Bench 4.0 で GLM-5.3 と同点、タスクあたりトークン 47%減。独立系総合指数の掲載はまだ。", "2026-11-25", [{ label: "Mistral 公表／Fortune", url: "https://fortune.com/2026/10/29/mistral-releases-new-model-large-4-and-claims-top-open-model-for-agentic-coding-and-cyber-defense/" }]),
      productDistribution: score(68, "low", "商用API中心。配布の把握は限定的。"),
      enterpriseAdoption: score(66, "medium", "欧州の主権重視企業で採用。観測できる事例が増加。"),
      researchOutput: score(72, "medium", "効率志向の公開研究を継続。規模比で健闘。"),
      computeInfrastructure: score(64, "low", "計算資源基盤は最大手より小さい。実態は非公開。"),
      safetyGovernance: score(72, "low", "欧州規制に整合的だが、評価は主に定性的。"),
      ecosystemStrength: score(78, "medium", "Large 4 のオープンウェイト化で、欧州発の1T級オープンモデルという唯一の立ち位置を得た。MaaS 事業者には別途商用ライセンスが必要。", "2026-11-25"),
    },
    strengths: [
      "高い効率と、明確なオープンウェイト＋商用のデュアル戦略。",
      "欧州のデータ主権という立ち位置が地域企業に響く。",
      "規模の割に良好な開発者エコシステムの牽引力。",
    ],
    risks: [
      "性能は米国・中国の最大手フロンティアラボに劣る。",
      "ハイパースケーラー支援の競合より計算資源の基盤が小さい。",
      "オープンの遍在性とクローズドのフロンティアの中間という立ち位置を守る必要がある。",
    ],
    assessment: {
      research:
        "効率に焦点を当てた堅実な研究成果。人員と資金規模に対し実力以上の働きを見せる。",
      product:
        "商用APIとオープンウェイトを提供。主権を主軸に企業向けの提供が成熟しつつある。",
      ecosystem:
        "健全なオープンソースと欧州の開発者の支持。米国系に代わる確かな選択肢。",
    },
    modelSlugs: ["mistral"],
    latestComment: {
      date: "2026-11-25",
      text: "Large 4 で、欧州からも1T級のオープンウェイトが出た。主張どおりなら中国勢のオープン上位と肩を並べる。独立系の総合指数に載るまでは、少し距離を置いて見ていたい。",
    },
    scoreRationale:
      "効率とエコシステムを強みとするバランス型。性能と計算資源のスコアは、リーダーより小さい資源基盤を反映している。",
  },
  {
    slug: "zhipu-ai",
    name: "Zhipu AI（Z.ai）",
    shortName: "Zhipu",
    headquarters: "中国・北京",
    founded: 2019,
    tagline: "清華発。オープンウェイトでフロンティアに挑む中国勢の先鋒。",
    overview:
      "Zhipu AI（国際ブランド Z.ai）は清華大学の知識工学研究室（KEG）を母体とするラボで、GLM系列をオープンウェイトで公開する。2026-06-16 公開の GLM-5.2（約753B MoE・MIT・1Mコンテキスト）は、オープンモデルとして初めて GPT-5.5 をコーディング系ベンチ（SWE-bench Pro／FrontierSWE）で上回り、約1/6の価格と合わせて「オープンのコスパ最強」を DeepSeek と争う。総合知能ではフロンティア勢に届かないが、コーディング・エージェント特化の完成度で存在感を急拡大している。",
    leadership: [
      { name: "張鵬（ジャン・ポン）", role: "CEO" },
      {
        name: "唐傑（タン・ジエ）",
        role: "共同創業者・清華大学教授",
        note: "GLM系列の研究を主導",
      },
    ],
    philosophy:
      "清華大学の研究成果を社会実装する「産学研」路線。GLM系列を一貫してオープンウェイトで公開し、コスト効率と実用特化（コーディング・エージェント）でフロンティアに挑む。基盤モデルの民主化を掲げ、MITライセンスなど制約の少ない公開を選ぶ傾向がある。",
    evidence: [
      "publicBenchmarks",
      "apiPricing",
      "developerEcosystem",
    ],
    scores: {
      modelCapability: score(83, "medium", "旗艦は 8/14 の GLM-5.3 のまま。軽量版 GLM 5.3 Flash（AA 28、出力 $0.38）は追加されたが、Kimi K3.1 Pro に差を広げられ、Mistral Large 4 にも Terminal-Bench 4.0 で並ばれた（Mistral 公表）。", "2026-11-25", [{ label: "Artificial Analysis", url: "https://artificialanalysis.ai/leaderboards/models" }]),
      productDistribution: score(60, "low", "中国国内プロダクトが中心。国際配布はAPI・オープンウェイト経由。"),
      enterpriseAdoption: score(56, "low", "国内導入が中心。国際的には地政学の制約。"),
      researchOutput: score(78, "medium", "GLM系列・清華KEGの系譜。オープン公開による研究影響力。"),
      computeInfrastructure: score(66, "low", "輸出規制下。国産チップ活用の報道はあるが実態は不透明。"),
      safetyGovernance: score(58, "low", "安全性運用の開示が限定的で、評価が難しい。"),
      ecosystemStrength: score(72, "medium", "MITライセンスとコスパでOSS界隈の採用が急拡大。", "2026-07-07"),
    },
    strengths: [
      "オープンウェイト初の、コーディング系ベンチでの GPT-5.5 超え。",
      "MITライセンス＋約1/6の価格という、制約の少ないコスト構造。",
      "清華KEG由来の研究基盤と、一貫したオープン公開の実績。",
    ],
    risks: [
      "輸出規制と計算資源の制約が、フロンティア追撃の上限になりうる。",
      "地政学・データガバナンスの懸念が国際的な企業導入を制限。",
      "総合知能ではフロンティア勢との差が大きく、特化領域外では選ばれにくい。",
    ],
    assessment: {
      research:
        "清華KEGの系譜を持つ実装志向の研究。GLM系列のオープン公開が国際的な研究関心を集める。",
      product:
        "主としてモデル提供者。オープンウェイトとAPIが主力で、国際的な自社プロダクトの足場は小さい。",
      ecosystem:
        "MITライセンスの寛容さとコスパでOSS界隈の採用が急拡大。DeepSeekと並ぶ「オープン中国勢」の一角。",
    },
    modelSlugs: ["glm"],
    latestComment: {
      date: "2026-07-07",
      text: "GLM-5.2 はオープンウェイトの新しい基準。コーディング特化でクローズド旗艦を上回ったことは、効率競争が次の段階に入ったことを示す。",
    },
    scoreRationale:
      "コーディング特化の性能とコスト構造で高評価。配布力・企業導入・計算資源・安全性開示は、DeepSeek 同様に構造的・地政学的な制約を反映している。",
  },
  {
    slug: "moonshot-ai",
    name: "Moonshot AI",
    shortName: "Moonshot",
    headquarters: "中国・北京",
    founded: 2023,
    tagline: "長期エージェントの無人稼働に賭ける、Kimi のオープンウェイト勢。",
    overview:
      "Moonshot AI は Kimi 系列を展開する北京のラボ。消費者向けチャット「Kimi」で中国国内の知名度を築き、K2 系列からオープンウェイト路線を強化した。2026-06-12 公開の K2.7 Code で12時間超の無人稼働を実証したのち、夏の K3（総2.8T・アクティブ104B、史上最大のオープンウェイト）で独立検証つきのオープン首位に立った。10/23 には後継の K3.1 Pro（1M コンテキスト、マルチモーダル入力、金融調査・3Dモデリング・コーディングを強化）を公開し、11/6 に独自ライセンスで重みも公開。AA Intelligence Index 47 で、オープンウェイトの首位を守っている。",
    leadership: [
      { name: "楊植麟（ヤン・ジーリン）", role: "CEO・共同創業者", note: "清華大→CMU博士。Transformer-XL/XLNet の共著者" },
    ],
    philosophy:
      "「ロングコンテキストこそ知能の基盤」を掲げ、創業時から長文脈・長期タスクに集中投資する路線。消費者アプリで得た利用データと、K2系列からのオープンウェイト公開を両輪に、無人で長時間働くエージェントの実用化を目指す。",
    evidence: [
      "publicBenchmarks",
      "apiPricing",
      "developerEcosystem",
    ],
    scores: {
      modelCapability: score(86, "high", "K3.1 Pro（10/23、重み 11/6）が AA Intelligence Index 47 でオープンウェイト首位。xAI の Grok 4.7（46 前後）を上回る（集計サイトの v5 値では Muse Wonder の 44 も上回るが、AA 本体では未確認）。K3 で得た独立検証の裏付けを維持。", "2026-11-25", [{ label: "Artificial Analysis", url: "https://artificialanalysis.ai/leaderboards/models" }]),
      productDistribution: score(62, "low", "消費者アプリ Kimi は中国国内で有力。国際配布はオープンウェイト経由。"),
      enterpriseAdoption: score(54, "low", "国内中心。国際的な企業導入は地政学の制約。"),
      researchOutput: score(76, "medium", "創業者は Transformer-XL/XLNet 共著者。長文脈研究の系譜。"),
      computeInfrastructure: score(64, "low", "輸出規制下。詳細は不透明。"),
      safetyGovernance: score(56, "low", "安全性運用の開示が限定的。"),
      ecosystemStrength: score(73, "medium", "K3／K3.1 Pro のオープン公開で採用が拡大。ただし K3.1 Pro は独自ライセンス。", "2026-11-25"),
    },
    strengths: [
      "12時間超の無人稼働を実証した、長期エージェント特化の設計力。",
      "K3.1 Pro でオープンウェイト首位（AA 47）。一部のクローズド勢をも上回る。",
      "消費者アプリで築いた国内基盤と、オープンウェイトの国際リーチの両輪。",
    ],
    risks: [
      "K3.1 Pro は独自ライセンスで、MIT の GLM より利用条件の確認が要る。",
      "GLM-5.2・DeepSeek と特化領域が重なり、オープン中国勢内の競争が激しい。",
      "地政学・データガバナンスの懸念が国際展開を制限。",
    ],
    assessment: {
      research:
        "長文脈・長期エージェントに集中した研究路線。創業者の系譜（Transformer-XL/XLNet）に裏打ちされた技術基盤を持つ。",
      product:
        "消費者アプリ Kimi が国内で有力。国際的にはオープンウェイトとAPIが主力で、企業向けの足場はこれから。",
      ecosystem:
        "K3 系列のオープン公開で開発者の関心が拡大。独立検証の裏付けも取れ、オープン勢の基準点になりつつある。",
    },
    modelSlugs: ["kimi"],
    latestComment: {
      date: "2026-11-25",
      text: "K3.1 Pro で、オープンウェイトがクローズドの一角を追い抜く場面が出てきた。夏まで「ベンダー報告のみ」と留保をつけていた会社とは思えない変わり方だ。",
    },
    scoreRationale:
      "独立検証つきのオープンウェイト首位（K3→K3.1 Pro）を性能に反映し、確信度も High へ。配布力・企業導入・計算資源は中国勢共通の構造的制約。",
  },
];

export function getCompany(slug: string): Company | undefined {
  return companies.find((c) => c.slug === slug);
}
