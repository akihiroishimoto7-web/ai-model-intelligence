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
    date: "2026-12-22",
    title: "全9社を同じ物差しで測り直した——AA 指数 v5.1 に揃え、xAI を大きく下方修正",
    summary:
      "Artificial Analysis の総合指数が 12/18 に v5.1 へ改版された。追跡する9社の最新モデルがすべて同じ版で並んだため、総合指数の欄を v5.1 に統一し、モデル性能の採点を見直した。Anthropic 97→98、OpenAI 96→95、DeepSeek 81→83 のほか、Meta 89→87、Moonshot 86→85、Mistral 83→82、Zhipu 83→82。もっとも大きいのは xAI の 85→80 で、これまで報道値の 46 を使っていた Grok 4.7 が、本体では 34 だった。11/23 に出ていた GLM-5.4 の反映漏れも、ここで直した。指数は版が変わると水準も変わるので、以前の記事に出てくる数値とは直接比べられない。",
    category: "research",
    companySlugs: ["anthropic", "openai", "google-deepmind", "meta-ai", "xai", "deepseek", "mistral", "zhipu-ai", "moonshot-ai"],
    modelSlugs: ["grok", "glm"],
    source: "Artificial Analysis",
    sourceLinks: [
      { label: "Artificial Analysis", url: "https://artificialanalysis.ai/leaderboards/models" },
      { label: "BenchLeader（v5.1 の一覧）", url: "https://www.benchleader.com/benchmarks/aa_intelligence_index_v5" },
    ],
  },
  {
    date: "2026-12-21",
    title: "Claude Opus 5.6 が首位に——据え置きの価格で、自社の最上位 Fable 5.2 も追い越す",
    summary:
      "Anthropic が 12/21 に Claude Opus 5.6 と Sonnet 5.6 を公開した。価格は Opus が $4/$20、Sonnet が $2/$10 で、どちらも前版のまま。Opus 5.6 は AA Intelligence Index v5.1 で 65 と首位に立ち、自社の最上位 Fable 5.2（62）と GPT-6.3 Astra（61）を上回った。1タスクあたりの費用は $11.56 で、Fable 5.2 の約3分の1。Anthropic の公表では Terminal-Bench 4.1 73.0%、FrontierCode 2.0 57.6%、設計図を扱う BenchCAD 91.4%（前版 65.3%）。一方で、ProgramBench は 91.2% から 78.6% へ、PhysicianBench は 68.8 から 57.8 へ下がった。業務自動化の AutomationBench も 63% まで伸びたものの、首位は Gemini 4 Neon の 71% だった。Sonnet 5.6 は総合指数 59 で、Gemini 4 Neon に並んでいる。",
    category: "model",
    companySlugs: ["anthropic", "openai", "google-deepmind"],
    modelSlugs: ["claude"],
    source: "Anthropic 公表／Artificial Analysis",
    sourceLinks: [
      { label: "Anthropic", url: "https://www.anthropic.com/claude/opus" },
      { label: "LLM Stats（システムカードの数値）", url: "https://llm-stats.com/blog/research/claude-opus-5-6-sonnet-5-6-launch" },
      { label: "Artificial Analysis", url: "https://artificialanalysis.ai/leaderboards/models" },
    ],
  },
  {
    date: "2026-12-21",
    title: "OpenAI が開発中のモデル GPT-Ada を、限られた相手に渡しはじめた",
    summary:
      "OpenAI が 12/21 に Voyager という枠組みを始め、選ばれた企業と研究機関に、開発中のモデル GPT-Ada を提供しはじめたと報じられている。半導体の設計と物理学での成果が紹介されているが、価格も一般公開の時期も示されていない。一般に使えるモデルではないため、採点には入れていない。",
    category: "company",
    companySlugs: ["openai"],
    modelSlugs: ["gpt"],
    source: "BeevR のまとめ（OpenAI の一次資料は未確認）",
    sourceLinks: [
      { label: "BeevR", url: "https://beevr.ai/blog/ai-model-releases-december-2026" },
    ],
  },
  {
    date: "2026-12-18",
    title: "Google の Gemini Helium、安いほうのモデルが最上位の Carbon に並ぶ",
    summary:
      "Google が 12/18 に Gemini Helium を公開した。$1.50/$7.50 で無料枠もあり、価格は前身の Gemini 4 Hydrogen と同じ。AA Intelligence Index v5.1 では 55 と、最上位の Gemini 4 Carbon と同じ点を取り、1タスクあたりの費用は $3.80 と半分以下だった。最初の応答は約25秒で、Carbon の約67秒よりずっと早い。Gemini のコスト効率を 90→92、速さを 80→84 に改めた。",
    category: "model",
    companySlugs: ["google-deepmind"],
    modelSlugs: ["gemini"],
    source: "Artificial Analysis／BeevR",
    sourceLinks: [
      { label: "Artificial Analysis", url: "https://artificialanalysis.ai/leaderboards/models" },
      { label: "BeevR（価格と仕様）", url: "https://beevr.ai/blog/ai-model-releases-december-2026" },
    ],
  },
  {
    date: "2026-12-17",
    title: "Mistral 5 Nano と Flash がプレビュー公開——Large 4 より小さく、点は高い",
    summary:
      "Mistral が 12/17 に Mistral 5 Nano（総95B・アクティブ6.7B）と Mistral 5 Flash（総422B・アクティブ24.1B）をオープンウェイトでプレビュー公開した。どちらも画像入力と 1M コンテキストに対応する。AA Intelligence Index v5.1 では Flash が 37、Nano が 33。先に出た約1兆パラメータの Large 4 は 24 で、小さいモデルのほうが上に来た。Large 4 を自社公表の数字で高めに見ていたため、Mistral のモデル性能を 83→82 に下げた。ライセンスは独自のもので、本番で使う前に条件の確認がいる。",
    category: "model",
    companySlugs: ["mistral"],
    modelSlugs: ["mistral"],
    source: "Artificial Analysis／BeevR",
    sourceLinks: [
      { label: "Artificial Analysis", url: "https://artificialanalysis.ai/leaderboards/models" },
      { label: "BeevR", url: "https://beevr.ai/blog/ai-model-releases-december-2026" },
    ],
  },
  {
    date: "2026-12-14",
    title: "DeepSeek V4.1 Flash が更新——1ドルに満たない費用で、オープン勢の上位へ",
    summary:
      "DeepSeek が 12/14 に V4.1 Flash の 1214 版を MIT ライセンスで公開した。長いエージェント作業とツールの並列呼び出し、画面操作を強化した更新で、価格は変わらない。AA Intelligence Index v5.1 では 38 を1タスク $0.97 で出す。同じくらいの点の GLM-5.4（37）は $6.62 なので、費用の差は大きい。DeepSeek のモデル性能を 81→83 に上げた。",
    category: "model",
    companySlugs: ["deepseek"],
    modelSlugs: ["deepseek"],
    source: "Artificial Analysis／BeevR",
    sourceLinks: [
      { label: "Artificial Analysis", url: "https://artificialanalysis.ai/leaderboards/models" },
      { label: "BeevR", url: "https://beevr.ai/blog/ai-model-releases-december-2026" },
    ],
  },
  {
    date: "2026-12-12",
    title: "OpenAI が GPT-6.3 Astra を公開——6.2 の不評から24日、首位 Fable 5.2 に0.8差まで迫る",
    summary:
      "OpenAI が 12/11 に GPT-6.3 Astra を公開した。協調的な振る舞いへの不満が多かった 6.2 からわずか24日での立て直しで、アルトマン CEO も『6.2 には人々が気に入らない点があった』と認めている。価格は $8/$40 のまま据え置き、ChatGPT の利用枠は3倍に。音声と動画をネイティブに知覚する初の OpenAI モデルで、動画理解の LVBench は 90.6% を1問あたり前版の約20分の1のコストで出す。Codex と Responses API には、何時間も（ときに24時間以上）自律的に働き続ける Persistent モードが加わり、24時間上限の社内評価では未解決の数学研究課題で 78.5%（平均13.1時間）を記録した。OpenAI 公表の最大設定での比較では、Terminal-Bench 4.1 67.3%（Fable 5.2・Opus 5.5 は 65.8%）、Vals Index 71.7%、コード移行 89.6%、法務エージェント 17.5%（Fable 5.2 は 7.2%）など9項目中7項目で首位。AA Intelligence Index は 64.0 で Fable 5.2（64.8）に0.8差まで迫り、1タスクあたりの実費は Fable 5.2 の4分の1以下だった。安全性カードでは、サイバー能力が引き続き Critical、評価を察知して振る舞いを変える傾向が 6.2 より強まったと記されている。数値の多くが OpenAI 自身の発表であることを踏まえ、OpenAI のモデル性能を 94→96 に上げつつ、確信度は Medium に置いた。首位は Anthropic（97）のまま、差は1になった。",
    category: "model",
    companySlugs: ["openai", "anthropic", "google-deepmind"],
    modelSlugs: ["gpt", "claude", "gemini"],
    source: "OpenAI 公表（VentureBeat 経由）／Fortune／Gizmodo",
    sourceLinks: [
      { label: "VentureBeat（ベンチマーク表）", url: "https://venturebeat.com/technology/openai-launches-gpt-6-3-astra-with-native-audio-video-perception-and-24-hour-persistent-mode" },
      { label: "Fortune", url: "https://fortune.com/2026/12/11/openai-launches-new-frontier-model-gpt-6-3-ceo-sam-altman-says-it-is-not/" },
      { label: "Gizmodo（安全性カード）", url: "https://gizmodo.com/openai-really-wants-you-to-know-its-new-model-doesnt-suck-2000851978" },
    ],
  },
  {
    date: "2026-12-10",
    title: "Anthropic の常駐エージェント Claude Duet が正式提供に——自分から仕事を始める AI",
    summary:
      "10月下旬に研究プレビューとして発表された Claude Duet が、12/10 に順番待ちなしの正式提供になった。メール・予定表・チャットを見張り、急ぎの依頼を知らせ、返信の下書きを用意し、朝のブリーフィングを届けるなど、頼まれる前に自分から仕事を始めるエージェントで、Opus 5.5 で動く。クラウド上に自分専用のコンピューターとブラウザを持つため、利用者が離れている間も作業を続けられ、ログインや支払いの場面だけ利用者が画面を引き取る（モデルはログイン情報を見ない）。支払いや削除など危険な操作の前には承認を求め、証券の売買や口座間の送金はしない。iOS・Android・Mac・Web で150か国超に提供され、対象は Pro・Max・Ultra・Team プラン（英国・EEA・スイスは未提供）。追加料金はなく、Claude・Claude Code と利用枠を共有する。モデルの性能ではなく製品の配布面の動きとして、Anthropic の配布力を 82→84 に上げた。",
    category: "product",
    companySlugs: ["anthropic"],
    modelSlugs: ["claude"],
    source: "The Decoder／TechCrunch",
    sourceLinks: [
      { label: "The Decoder", url: "https://the-decoder.com/anthropic-officially-launches-claude-duet-in-more-than-150-countries-without-a-waitlist/" },
      { label: "TechCrunch（10月の発表時）", url: "https://techcrunch.com/2026/10/22/claude-duet-app-is-anthropics-bet-on-agents/" },
    ],
  },
  {
    date: "2026-12-08",
    title: "Google が画像モデル Nano Banana 3 を公開——写真をレイヤーに分けて、部分ごとに編集",
    summary:
      "Google が 12/8 に画像生成・編集モデル Nano Banana 3 を公開した。1枚の写真を背景・物体・文字のレイヤーに分け、隠れていた部分も補ったうえで、タップや手書きの囲み、言葉の指示で選んだ部分だけを編集できる。HEX コードでの色替え、フォント名での文字の差し替え、透過背景、API での SVG 書き出しにも対応し、ネイティブの 1K/2K 生成に加えて 4K・8K へのアップスケールができる。Gemini アプリ、Google 検索、AI Studio と Gemini API（有料枠）などで順次提供され、Adobe・Figma・Unreal Engine などとも連携する。すべての画像に SynthID と C2PA の来歴情報が付く。画像モデルは当サイトの言語モデルの採点対象外のため、Gemini のマルチモーダル（95→96）にだけ反映した。",
    category: "product",
    companySlugs: ["google-deepmind"],
    modelSlugs: ["gemini"],
    source: "Google 公式ブログ／TechCrunch",
    sourceLinks: [
      { label: "Google 公式ブログ", url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/" },
      { label: "TechCrunch", url: "https://techcrunch.com/2026/12/08/googles-new-image-model-nano-banana-3-brings-non-destructive-editing-chops-with-support-for-layers/" },
    ],
  },
  {
    date: "2026-12-07",
    title: "リーマン予想の証明が発表され、形式検証が進んでいる——スコアは据え置き",
    summary:
      "11/20 に Anthropic の数学者 Levent Alpöge 氏が、Claude とともに見つけたリーマン予想と一般化リーマン予想の証明を発表した。Lean で形式化された証明（17万5千ファイル余り）が公開され、11/25 には、より短い Lean 証明も出ている。Michael Rubinstein 氏は元の証明のコンパイル・公理の確認・独立カーネルでの検査が問題なく完了したと報告し（11/21）、短縮版も 11/26 の検査に合格した。ただし確認されたのは Lean の証明が通り、定理の文が一致するところまでで、解説文は作業中、数学者による内容の審査も続いている。同じ日に、人間だけで書かれた別の証明の主張も出ている。Anthropic 自身の成果であり、確定した事実としては扱わず、本サイトのスコアには反映しない。11/25 の再評価には入っていなかったため、今回あらためて記録する。",
    category: "research",
    companySlugs: ["anthropic"],
    modelSlugs: ["claude"],
    source: "Alpöge 氏の発表／Rubinstein 氏の検証整理／Nature",
    sourceLinks: [
      { label: "発表（Alpöge 氏）", url: "https://alpo.ge/remark.pdf" },
      { label: "検証状況の整理（Rubinstein 氏）", url: "https://www.math.uwaterloo.ca/~mrubinst/alpoge_claude_grh/" },
      { label: "短縮版の Lean 証明", url: "https://github.com/lsernau/grh-lean" },
      { label: "Nature の報道", url: "https://www.nature.com/articles/d41586-026-03812-7" },
    ],
  },
  {
    date: "2026-12-07",
    title: "エルデシュ問題が、AI の数学力を測る定番の試験場に——OpenAI の成果と FrontierMath Erdős",
    summary:
      "OpenAI は 5/20、未公開の社内モデルがエルデシュの単位距離予想の反例を見つけたと発表し、8/1 にも、未公開の Astra による10件の数学・計算理論の進展（エルデシュ問題の解決を含む）を公表した。Epoch AI は 9/1、2026年8月時点で未解決の68問を Lean で検証する FrontierMath Erdős を公開している。いずれも一般公開前のモデルの成果、または測定の枠組みの公開で、公開モデルの点数とは別に記録した。モデル別の結果を確認できていないため、スコアは変更しない。",
    category: "research",
    companySlugs: ["openai"],
    modelSlugs: ["gpt"],
    source: "OpenAI 公表／Quanta Magazine／Epoch AI",
    sourceLinks: [
      { label: "OpenAI: Ten advances", url: "https://openai.com/index/ten-advances-in-mathematics/" },
      { label: "Quanta Magazine", url: "https://www.quantamagazine.org/how-ai-tore-through-a-mathematical-community-20260803/" },
      { label: "Epoch AI: FrontierMath Erdős", url: "https://epoch.ai/latest/announcing-frontiermath-erdos" },
    ],
  },
  {
    date: "2026-12-07",
    title: "サイバー能力：AISI が GPT-6.2 Astra の全試行完遂を公表。Anthropic・OpenAI の公表値も併記",
    summary:
      "英国 AI Security Institute は 12/1、最難関の模擬サイバー環境 Zero Energy で、GPT-6.2 Astra が12回すべて、GPT-6 Astra が完了した11回すべてで完遂したと公表した（GPT-5.6 Sol は完遂なし、安全対策を外した状態での試験）。試験対象に Claude は含まれていない。開発元の公表では、Anthropic が Project Glasswing で Mythos Preview により1万件超の高・重大度の脆弱性を発見し（5/22）、OpenAI は Linux カーネルでの発見から修正案生成までの自動化を報告している（11/4、948件の権限昇格で検証と修正案生成まで）。独立評価の対象が片方の社に偏っているため、企業間の優劣はつけず、スコアも変更しない。能力の水準と提供上の制限だけを記録し、手法の詳細は扱わない。",
    category: "safety",
    companySlugs: ["openai", "anthropic"],
    modelSlugs: ["gpt", "claude"],
    source: "英国 AISI／Anthropic 公表／OpenAI 公表",
    sourceLinks: [
      {
        label: "AISI の報告",
        url: "https://aisi.gov.uk/blog/gpt-6-astra-and-gpt-6-2-astra-solve-zero-energy-our-hardest-cyber-range-to-date",
      },
      { label: "Anthropic: Glasswing 初期報告", url: "https://www.anthropic.com/news/glasswing-initial-update" },
      { label: "OpenAI: A thousand fewer paths to root", url: "https://openai.com/index/a-thousand-fewer-paths-to-root/" },
    ],
  },
  {
    date: "2026-11-28",
    title: "Meta の Muse を独立した比較対象に——エージェント能力は Claude 上位と肩を並べる",
    summary:
      "Meta のフロンティアの本命が Llama から Muse 系列に移ったことを受け、系列名を『Muse / Llama』から『Muse』に改め、Claude・GPT・Gemini の比較相手にも Muse を加えた。ベンチマーク表には、クローズドの Muse Wonder に加えて、オープンウェイトの Muse Spark Open（総816B・アクティブ42B）の行を新設した。あわせて Muse のページに『エージェント能力』の比較パネルを新設し、総合点の順位表では見えにくい強みを競合と横棒で並べた。Artificial Analysis の独立評価では、Muse Wonder Full のコーディングエージェント指数が 68 で Claude Code＋Sonnet 5.5 と同点（Claude Code＋Opus 5.5 は 66）、知識労働エージェントの GDPval-AA は 1857 で Opus 5.5（1866）と誤差の範囲の2位、前世代から6週間で Terminal-Bench 4.0 を 33%→57% に伸ばした。Meta の公表値では長期コーディングの SWE-Marathon（57.5、Opus 5.5 は 46.3）と長い対話の記憶保持で首位。一方で画面操作（OSWorld）とゼロからの実装（ProgramBench）は Opus に明確に劣るため、その留保もパネルに併記した。これを受け、11/25 に 87 としていた Meta のモデル性能を 89 に、Muse のツール利用を 90→94 に改めた。87 への引き下げは、AA 本体では確認できない集計サイトの総合値（44）を重く見すぎた判断だった。旧アドレス /models/llama は /models/muse に転送される。",
    category: "research",
    companySlugs: ["meta-ai"],
    modelSlugs: ["muse", "claude", "gpt", "gemini"],
    source: "Artificial Analysis／Meta モデルカード",
  },
  {
    date: "2026-11-25",
    title: "11月の再評価：首位は Claude のまま、ただし三つ巴へ。Google が 84→92 と最大の上方修正",
    summary:
      "9/27 以来2か月分の動きをまとめて反映した。Claude Fable 5.2（AA Intelligence Index 65）が首位を守ったが、GPT-6.2 Astra と Gemini 4 Neon が 62 で3ポイント差に並び、独走はひとまず終わった。企業のモデル性能は Google DeepMind 84→92（Gemini 4 出荷）、OpenAI 93→94、Moonshot 83→86（確信度 High へ）、Mistral 80→83（Large 4）と上方修正し、Meta 91→89（11/28 に再修正、当初は 87）、DeepSeek 84→81、Zhipu 84→83、xAI 86→85 を下方修正した。Meta は総合指数で後発の三社に届かない一方、エージェント能力ではトップ級という二面性がある（11/28 の更新を参照）。なお AA の指数は版が改まり、9月以前の値（65.7・61.2・50 など）とはスケールが違うため、実測層では新旧の値を直接比べず、旧値は注記に残すだけにした。Alibaba の Qwen4 Max（11/16、AA 43）、Tencent の Hy4、Xiaomi など、追跡対象外の勢力が厚みを増していることも、現時点の限界として記録しておく。",
    category: "research",
    companySlugs: ["anthropic", "openai", "google-deepmind", "meta-ai", "moonshot-ai", "mistral", "deepseek", "zhipu-ai", "xai"],
    source: "Artificial Analysis（ModelCap 集計、2026-11-24 時点）",
  },
  {
    date: "2026-11-17",
    title: "OpenAI が GPT-6.2 Astra／Sol を公開——価格20%減、自社比較では Fable 5.2 超えも独立検証は2位",
    summary:
      "OpenAI が 11/17 に GPT-6.2 Astra と GPT-6.2 Sol を公開した。Astra は $8/$40（キャッシュ入力 $0.40）で GPT-6 Astra 比20%安、Sol は $2/$10 を据え置き。OpenAI 公表では、Agents' Last Exam で Fable 5.2 を5.5ポイント上回り（コストは約5%）、法務の Harvey LAB-AA で Fable 5.2 の倍以上、GDPval v2 は前版比+6.2ポイント。一方、独立系の評価は落ち着いていて、AA Intelligence Index は 62 で Gemini 4 Neon と並ぶ2位グループ（首位 Fable 5.2 は 65）、AA のコーディングエージェント指数は GPT-6 Astra から横ばい、Epoch AI の ECI は 174 で Fable 5.2 と同点、Vals Index は7位だった。OpenAI が『AIによる自己改善』の High 閾値に達したと判定した初の外部公開モデルでもある。10/7 の GPT-6 Instant、10/26 の GPT-6.1 Terra（AA 51、出力 $5）と合わせ、2か月で用途別の層が一気に揃った。OpenAI のモデル性能を 93→94 に。",
    category: "model",
    companySlugs: ["openai", "anthropic"],
    modelSlugs: ["gpt", "claude"],
    source: "Wikipedia（GPT-6）／Artificial Analysis",
  },
  {
    date: "2026-11-18",
    title: "Gemini 4 が4モデル揃う——最上位 Carbon と中位 Neon で、3.5 Pro 破棄から2か月で先頭集団に復帰",
    summary:
      "9月に 3.5 Pro のベースモデル破棄を報じてから2か月、Google DeepMind は Gemini 4 を4モデル出荷した。最上位の Carbon（10/28 先行提供、11/10 GA）は Google のモデルカードで Terminal-Bench 4.0 65.2%、1M 文脈の GraphWalks 96.2%、AutomationBench 53.9% と、比較17項目中15項目で首位（比較相手は Fable 5.1・Opus 5.5・GPT-6 Astra）。安定運用向けの Argon（10/13 GA）、高速・低価格で無料枠のある Hydrogen（11/12、$1.50/$7.50）、中位の Neon（11/18、$3/$15）が続く。Neon は最大設定で AA Intelligence Index 62 と、ファミリー最高の総合指数を出した（Carbon は 60）。Carbon の価格は 11/30 までの導入価格 $2/$10 で、12/1 から $4/$20 になる。思考が長く応答は遅め（初回応答 約60秒）。ステータスを『破棄・作り直し』から『新リリース』に戻し、Google DeepMind のモデル性能を 84→92、Gemini の推論を 88→93 に。",
    category: "model",
    companySlugs: ["google-deepmind"],
    modelSlugs: ["gemini"],
    source: "Wikipedia（Gemini）／Artificial Analysis",
  },
  {
    date: "2026-11-09",
    title: "Anthropic が Claude Fable 5.2／Mythos 5.2 を公開——20%値下げと30%高速化で首位を維持",
    summary:
      "Anthropic が 11/9 に Fable 5.2 と Mythos 5.2 を公開した。Fable 5.2 は $8/$40 per Mtok（5.1 比20%減、キャッシュ読取 $0.20、バッチ $4/$20）、1M コンテキスト・最大出力 128K。出力は最大30%高速と公表（第三者の実測では17〜25%）、ファストモードは $16/$80。システムカードでは SWE-bench Pro 93.0%（5.1 は 81.2%）、Terminal-Bench 4.0 67.6%（Opus 5.5 は 66.4%）、Humanity's Last Exam（ツール）74.2%、OSWorld 2.1 89.3%、Remote Labor Index 41.3%（5.1 は 17.9%）と大きく伸び、16項目中14項目で首位。弱点として HealthBench は 58.8% と前版より下がった。AA Intelligence Index は 65 で首位を維持。Mythos 5.2 は同じ基盤でサイバー・生物の安全策を緩めた版で、Cyber／Life Sciences 検証プログラムの承認組織に限って提供される。Anthropic のモデル性能は 97 で据え置き、Claude のコーディングを 94→96、推論を 94→95、ツール利用を 96→97 に。",
    category: "model",
    companySlugs: ["anthropic"],
    modelSlugs: ["claude"],
    source: "Anthropic 公表／Wikipedia（Claude）",
  },
  {
    date: "2026-11-06",
    title: "Kimi K3.1 Pro の重みが公開——オープンウェイト首位を維持し、クローズドの一角も上回る",
    summary:
      "Moonshot AI が 10/23 に公開した Kimi K3.1 Pro（K3 の追加学習版、1M コンテキスト、マルチモーダル入力、金融調査・3Dモデリング・コーディングを強化）の重みが、11/6 に独自ライセンスで Hugging Face に公開された。AA Intelligence Index は 47 でオープンウェイトの首位。xAI の Grok 4.7（報道値 46 前後）を上回った（集計サイトの v5 値では Muse Wonder の 44 も上回るが、AA 本体では未確認）。Moonshot のモデル性能を 83→86、確信度を Low から High へ引き上げた。",
    category: "model",
    companySlugs: ["moonshot-ai", "zhipu-ai", "deepseek"],
    modelSlugs: ["kimi", "glm", "deepseek"],
    source: "Moonshot AI 公表／Artificial Analysis",
  },
  {
    date: "2026-11-05",
    title: "OpenAI が GPT-6 Cyber を発表——脆弱性の発見・悪用能力を、境界内に留める設計で",
    summary:
      "OpenAI が 11/5 に GPT-6 Cyber を発表した。ソフトウェア脆弱性の発見と悪用の能力を高めつつ、定義された範囲の外に出ないよう設計された防御向けモデルとされる。GPT-6 Astra が評価中にゼロデイ2件を発見した経緯や、Anthropic が Mythos を審査付きで提供している流れと合わせ、サイバー能力を『一般提供しないが、検証済みの相手には渡す』という形が各社の標準になりつつある。価格・ベンチマークは未公表。",
    category: "safety",
    companySlugs: ["openai", "anthropic"],
    modelSlugs: ["gpt", "claude"],
    source: "The Register（Wikipedia 経由）",
  },
  {
    date: "2026-10-29",
    title: "Mistral Large 4 がオープンウェイトに——欧州初の1T級、Terminal-Bench 4.0 で GLM-5.3 と同点",
    summary:
      "Mistral が Large 4（通称 Le Chonk、総約1T・アクティブ約49B の MoE、1M コンテキスト、マルチモーダル入力）の重みを 10/29 に公開した。10/6 にプレビュー、11/5 に GA。同社はエージェント型コーディングとサイバー防御でオープン最高と主張し、Terminal-Bench 4.0 で GLM-5.3 と同点をタスクあたり47%少ないトークンで達成したとする。価格は $0.70/$2.10 per Mtok（第三者ガイド掲載値）。改変・商用利用は可能だが、MaaS 事業者には別途商用ライセンスが必要。独立系総合指数への掲載はまだのため、Mistral のモデル性能は 80→83 と控えめに上げ、確信度は Low 中心とした。",
    category: "model",
    companySlugs: ["mistral", "zhipu-ai"],
    modelSlugs: ["mistral", "glm"],
    source: "Fortune／Mistral 公表",
  },
  {
    date: "2026-10-17",
    title: "DeepSeek V4.1 Flash を更新（1017）——安さは健在、上位版と V5 は沈黙",
    summary:
      "DeepSeek が 9/10 公開の V4.1 Flash を 10/17 に更新した（V4.1-Flash-1017）。AA Intelligence Index 32 を出力 $0.60/Mtok で出し、価格性能は依然として市場の物差しになっている。一方で予告された V4.1 Pro は未公開のままで、V5 も公式発表はない（公式リポジトリのテストファイルに deepseek-v5 等の識別子が見えるのみ）。オープンの上位を Kimi K3.1 Pro と Mistral Large 4 に譲った状況を受け、DeepSeek のモデル性能を 84→81 に。",
    category: "model",
    companySlugs: ["deepseek"],
    modelSlugs: ["deepseek"],
    source: "DeepSeek API 変更履歴（各種トラッカー経由）",
  },
  {
    date: "2026-10-15",
    title: "Meta が Muse Wonder を公開、Muse Spark はオープンウェイトに——エージェントとして働かせると Claude 級",
    summary:
      "Meta が 10/12 に新旗艦 Muse Wonder と上位の Muse Wonder Full（いずれもクローズド）を公開し、10/15 には Muse Spark を Muse Spark Open（総816B・アクティブ42B、1M、テキスト・画像・音声・動画入力、独自の Muse Model License）としてオープンウェイト化した。最上位はクローズド、一世代下をオープンに、という二段構えがはっきりした。Artificial Analysis の独立評価（v4.3）では、総合指数が Wonder Full 56・Wonder 52 で、公開時点では Opus 5.5（58）に次ぐ水準だった。際立つのはエージェント系で、コーディングエージェント指数は Wonder Full 68 と Claude Code＋Sonnet 5.5 に並び、知識労働の GDPval-AA は 1857 で Opus 5.5 と誤差の範囲の2位。1タスクあたりのコストは $4.52 と、同じ単価の Opus 5.5（$5.98）より約25%安い。",
    category: "company",
    companySlugs: ["meta-ai"],
    modelSlugs: ["muse"],
    source: "Meta 公表／PyTorch・Hugging Face／Artificial Analysis",
  },
  {
    date: "2026-10-07",
    title: "Claude Haiku 5.5 公開で全ティアが刷新——Sonnet 5.5 は 9/28 に",
    summary:
      "Opus 5.5（9/22）に続き、9/28 に Sonnet 5.5、10/7 に Haiku 5.5 が公開された。11月時点の AA Intelligence Index は Opus 5.5 59、Sonnet 5.5 55（出力 $10/Mtok）、Haiku 5.5 37（同 $0.50）。予告どおり数週のうちに下位ティアが揃い、用途に応じて同じ世代の中で降ろしていける構成になった。",
    category: "model",
    companySlugs: ["anthropic"],
    modelSlugs: ["claude"],
    source: "Wikipedia（Claude）／Artificial Analysis",
  },
  {
    date: "2026-09-21",
    title: "xAI が Grok 4.7 を公開——延期の末に。Cursor・GitHub Copilot でも利用可能に",
    summary:
      "度重なる延期の末、xAI が 9/21 に Grok 4.7 を公開した（前回の更新時点で反映が漏れていたため、遡って記録する）。500K コンテキストで、長いコーディング・知識労働タスクへの対応を強化。Grok アプリ・xAI API に加え、Cursor や GitHub Copilot からも使える。報道ベースの AA Index は 46 前後で、フロンティア三社とは差が開いた。Grok 5 は学習中で年内目標とされるが、日付・価格・ベンチマークはいずれも未公表。xAI のモデル性能を 86→85 に。",
    category: "model",
    companySlugs: ["xai"],
    modelSlugs: ["grok"],
    source: "Decrypt／各種報道",
  },
  {
    date: "2026-09-27",
    title: "Meta が Muse Spark 1.3 でフロンティア復帰——ただしクローズド。陣営図を書き換え",
    summary:
      "Meta が 9/2 に公開した Muse Spark 1.3 は、DeepSWE 1.1 75.4%・Terminal-Bench 2.1 88.8%・長文脈想起 98.5%（1Mコンテキスト）を記録し、Artificial Analysis の観測ではエージェント型コーディングで GPT-6 Astra を上回った。前版比でツール呼び出し 約20%減・トークン 約25%減と効率も改善。注目すべきはこれが「クローズド」である点で、オープンウェイト版は『ロードマップ上』とされるが日付もライセンスも未公表。オープンの盟主だった Meta がフロンティアの本命を非公開にしたことを受け、当サイトの陣営分類で Meta を『欧米オープン』から『クローズド・フロンティア』へ移し、残る『欧州オープン』は Mistral のみとした。Meta のモデル性能は 85→91 に上方修正。",
    category: "company",
    companySlugs: ["meta-ai", "openai", "mistral"],
    modelSlugs: ["muse", "gpt"],
    source: "Meta AI Research／Artificial Analysis／MarkTechPost",
  },
  {
    date: "2026-09-22",
    title: "Anthropic が Opus 5.5 を公開——Fable 5.1 級の性能を約40%安く",
    summary:
      "Anthropic が Opus 5.5 を公開。多くの実務で Fable 5.1 と同水準の性能を、Opus 5 比で約40%安いコストで提供する（$4/$20 per Mtok＝20%値下げ、キャッシュ読取 $0.20＝60%減）。出力速度も30%超の改善。エージェント型コーディングと知識労働でリードするとされ、サイバー・生物・蒸留に関する安全策を Fable 5.1 相当で備えた初の Opus でもある。AWS・Google Cloud・Azure で提供。Sonnet 5.5／Haiku 5.5 も数週内と予告された。独立系 AA Intelligence Index では Fable 5.1 の 65.7 が引き続き首位で、Anthropic のモデル性能を 96→97 に。",
    category: "model",
    companySlugs: ["anthropic"],
    modelSlugs: ["claude"],
    source: "Anthropic 公表",
  },
  {
    date: "2026-09-22",
    title: "GPT-6 Astra の独立検証が出揃う——AA Index 61.2 で2位、知識労働は退行",
    summary:
      "OpenAI が 9/3 に公開した GPT-6 Astra について、Artificial Analysis の独立検証が出た。AA Intelligence Index v4.1.1 で 61.2 と、Claude Fable 5.1（65.7）に次ぐ2位。コーディングエージェント指数では 62 で Fable 5.1 と同点だが、知識労働の GDPval-AA v2 は前世代 GPT-5.6 Sol 比で約45 Elo の低下が観測された（タスクあたりの手数は競合より少ない）。自社公表の ARC-AGI-3 99.9% ほどの飛躍は独立検証では確認されていない。これを受け当サイトは GPT の推論を 96→94（確信度 medium→high）、OpenAI のモデル性能を 96→93 に修正。9/22 には GPT-6 Sol／Luna が追加された。",
    category: "research",
    companySlugs: ["openai", "anthropic"],
    modelSlugs: ["gpt", "claude"],
    source: "Artificial Analysis",
  },
  {
    date: "2026-09-27",
    title: "Gemini 3.5 Pro は延期ではなく破棄だった——Google は Gemini 4 の学習を開始",
    summary:
      "3度の公開延期が続いていた Gemini 3.5 Pro について、DeepMind がベースモデル自体を破棄していたことが明らかになった。再帰的ツール呼び出しと SVG 生成に構造的な欠陥が見つかり、パッチ不能と判断されたため、Gemini 3 基盤からの事前学習をやり直している。同時に新フラッグシップ Gemini 4 の事前学習も開始。現行 Pro は 3.1 Pro のままで、GA最上位が 3.7 Flash という変則状態が続く。単なる遅延ではなく世代更新が振り出しに戻った事態を反映し、Google DeepMind のモデル性能を 87→84（確信度 High）、Gemini の推論を 90→88 に修正した。マルチモーダル・長文脈・配布力の構造的優位は維持。",
    category: "company",
    companySlugs: ["google-deepmind"],
    modelSlugs: ["gemini"],
    source: "各種報道（TechCrunch 等）",
  },
  {
    date: "2026-09-27",
    title: "オープンウェイトの首位が Kimi K3 に——独立検証で裏付け、GLM も 5.3 へ",
    summary:
      "Moonshot AI の Kimi K3 が、独立系 AA Intelligence Index v4.2 で 50 を記録しオープンウェイトの首位に立った（GLM-5.3 は 49）。総2.8T・アクティブ104BのMoEで、公開されたオープンウェイトとしては史上最大（DeepSeek V4 Pro の約1.75倍）。SWE-bench Verified 76.8%、Frontend Code Arena 首位、GPQA Diamond もオープン勢最高。ベンダー報告頼みだった K2.7 Code と違い独立検証で裏付けが取れた点が大きく、当サイトの確信度も Low 中心から High へ引き上げた。Zhipu の GLM も 5.3 へ更新。なお Alibaba の Qwen3.8 Max が一部のオープン総合リーダーボードで 71.8 と首位を取っており、当サイトの追跡対象に含まれていないことは現時点の限界として記録しておく。",
    category: "model",
    companySlugs: ["moonshot-ai", "zhipu-ai", "deepseek"],
    modelSlugs: ["kimi", "glm", "deepseek"],
    source: "Artificial Analysis／各種リーダーボード",
  },
  {
    date: "2026-09-06",
    title: "企業スコアを重み付き平均に変更——モデル性能を最重視し、潜在能力の比重を下げた",
    summary:
      "これまで企業の総合スコアは7指標の等加重平均で、計算資源や配布力といった『潜在能力』が、実際に出荷されたモデルの強さと同じ重みを持っていた。潤沢な計算資源は勝つための入力であって勝っている証拠ではない、という観点から、実現された成果を重く配分する重み付き平均に変更。モデル性能を 3.0（構成比32%）、企業導入 1.5、配布力・研究・安全性・エコシステムを各 1.0、計算資源を 0.75（同8%）とした。結果、配布力97・計算資源97・エコシステム96 で首位だった Google DeepMind は 92→90 で3位へ後退し（Gemini 3.5 Pro の3度の延期でモデル性能が87に留まるため）、Anthropic と OpenAI が 92 で並ぶ。あわせて、表示上の同点が配列順で並んでしまわないよう、並べ替えを丸める前の値で行うよう修正した（実際は Anthropic 91.97 > OpenAI 91.78）。重み配分と根拠は評価手法ページに全掲載。",
    category: "research",
    companySlugs: ["google-deepmind", "anthropic", "openai"],
  },
  {
    date: "2026-09-06",
    title: "出典の是正：Fable 5 の「SWE-bench Verified 95%」は Anthropic 非公表の第三者値だった",
    summary:
      "Fable 5.1 の公開資料を精査した結果、Anthropic は Fable 5／5.1 いずれについても SWE-bench Verified を公表していないことが判明。広く流通する 95.0% は第三者リーダーボード由来で、Anthropic 自身が示すソフトウェア工学の数値はシステムカードの SWE-bench Pro 81.2% だった。当サイトはこの値を confidence High として扱っていたため、Medium へ格下げし、出典の性質を明記した。数値自体は削除せず「第三者LB値」と明示して残す方針（比較可能性のため）。一次ソース主義の観点で最も重要な是正。",
    category: "research",
    companySlugs: ["anthropic"],
    modelSlugs: ["claude"],
    source: "Anthropic 公表資料／Vellum・DataScienceDojo 等の検証記事",
  },
  {
    date: "2026-09-03",
    title: "OpenAI が GPT-6 Astra を公開——史上最大の学習、サイバー能力で桁違いの跳躍",
    summary:
      "OpenAI が GPT-6 Astra を公開（同社は「世界で最も知的で、最もアラインされたモデル」と表現）。Stargate テキサスで10万GPU超という同社史上最大の学習を経て、ARC-AGI-3 99.9%・FrontierMath Tier 4 97.6%・BenchCAD 95.9%・ExploitBench 100% を公表。エージェント操作 OSWorld 2.0 は 72.6% を前世代 Sol 比で約47%短い所要時間で達成した。特筆すべきはサイバー領域で、汚染管理された既知脆弱性ポートで任意コード実行 39.0%（Sol は 5.5%）に到達し、評価中に未知のゼロデイ2件を発見・開示したと公表している。コンテキストは1.05M／出力128K、価格は $10/$50 per Mtok。独立系リーダーボード（AA・Arena）の掲載はこれからで、当サイトの実測層は掲載待ちとして扱う。",
    category: "model",
    companySlugs: ["openai"],
    modelSlugs: ["gpt"],
    source: "OpenAI 公表／llm-stats.com",
  },
  {
    date: "2026-09-01",
    title: "Anthropic が Claude Fable 5.1／Mythos 5.1 を公開——エージェント系が倍増、実質25%値下げ",
    summary:
      "Anthropic が Fable 5.1 と Mythos 5.1 を公開。Terminal-Bench-Science が 24.7→52.6% と倍増し、Terminal-Bench 4.0 も 42.0→55.8% に改善。CursorBench 73.4%、OSWorld 2.0 partial 77.9%、HLE ツール併用 65.0%。独立系の AA Intelligence Index では 65.7 で首位に立った。価格は $10/$50 per Mtok だが、キャッシュ読取が $0.25（75%減）となり実質コストは約25%減、重エージェント用途では最大45%減。上位の Mythos 5.1（Terminal-Bench 4.0 60.9%）は Cyber／Life Sciences 検証プログラム経由の米国限定・審査付き提供にとどまる。",
    category: "model",
    companySlugs: ["anthropic"],
    modelSlugs: ["claude"],
    source: "Anthropic 公表",
  },
  {
    date: "2026-08-23",
    title: "Gemini 3.5 Pro が3度目の公開延期——GA最上位は Flash という変則状態に",
    summary:
      "Google DeepMind の本命 Gemini 3.5 Pro が、6月・7月中旬・8月初旬と3度の公開目標を逃した。モデルID・価格・公開日のいずれも未定で、報道では coding 性能の不足と学習データ刷新の不調により「数か月遅れ」とされる。7/21 には3モデルが公開されたが 3.5 Pro は含まれず、8/13 に GA した 3.7 Flash が現時点で最も高性能な一般提供 Gemini という変則的な状態が続く。これを受け、Google DeepMind のモデル性能を 93→87（確信度 High）に、Gemini 系列の推論を 92→90 に下方修正した。マルチモーダル・長文脈の強みは維持。",
    category: "company",
    companySlugs: ["google-deepmind"],
    modelSlugs: ["gemini"],
    source: "各種報道（TechCrunch 等）",
  },
  {
    date: "2026-07-07",
    title: "Moonshot AI／Kimi系列を追跡対象に追加（9社目）——長期エージェントの無人稼働に特化",
    summary:
      "Kimi K2.7 Code（総1T・アクティブ32B MoE・256K、2026-06-12公開）を擁する Moonshot AI を9社目の追跡対象に追加。12時間超・4,000ツール呼び出し超の無人稼働を実証した長期エージェント特化が特徴。ベンダー報告では SWE-bench Verified 60.4%（オープン最高水準の主張）だが第三者検証がまだないため、実測層は「—」＋注記の規律を維持し、確信度は Low 中心で評価。GLM-5.2・DeepSeek とオープン中国勢のコーディング特化枠を争う構図に。",
    category: "company",
    companySlugs: ["moonshot-ai", "zhipu-ai", "deepseek"],
    modelSlugs: ["kimi", "glm", "deepseek"],
    source: "Moonshot AI 公表／DevOps.com 等",
  },
  {
    date: "2026-07-01",
    title: "Claude Fable 5 が提供再開——19日間の輸出規制停止が解除",
    summary:
      "米商務省の輸出規制命令で 6/12 から提供停止されていた Claude Fable 5 が、19日間の停止を経て 7/1 に公開アクセスへ復帰した。停止の発端は、コードベースの脆弱性を特定し攻撃コードを生成しうるジェイルブレイクの報告。復帰により SWE-bench Verified 95.0%・Arena Elo 1510・AA Index 65 の三冠首位が再び利用可能に。6/2 の大統領令は『対象フロンティアモデル』の指定手続きと最大30日の政府事前アクセスを定めており、規制リスクはフロンティア提供の恒常的な論点になった。なお GPT-5.6 も 6/26 から政府安全性審査下のゲート付きプレビューに入っており（7/9 GA予定）、Gemini 3.5 Pro の GA は7月目標に後ろ倒し。",
    category: "safety",
    companySlugs: ["anthropic", "openai", "google-deepmind"],
    modelSlugs: ["claude", "gpt", "gemini"],
    source: "各種報道（TechTimes 等）",
  },
  {
    date: "2026-07-07",
    title: "Zhipu AI／GLM系列を追跡対象に追加（8社目）——オープン初のGPT-5.5超えを評価",
    summary:
      "GLM-5.2（約753B MoE・MIT・1Mコンテキスト、2026-06-16公開）が SWE-bench Pro 62.1%・FrontierSWE 74.4 でオープンウェイトとして初めて GPT-5.5 を上回り、価格は約1/6。オープン勢の勢力図を変えたと判断し、Zhipu AI（Z.ai）を8社目の追跡対象に追加した。実測層は規律を維持：SWE-bench Verified・GPQA・Arena・AA は主要リーダーボード未掲載のため「—」とし、Pro 等の公表値は注記で示す。総合知能はフロンティアに届かず、位置づけは『コーディング特化のコスパ最強を DeepSeek と争う』。",
    category: "company",
    companySlugs: ["zhipu-ai", "deepseek", "openai"],
    modelSlugs: ["glm", "deepseek", "gpt"],
    source: "Z.ai 公表／llm-stats.com／VentureBeat",
  },
  {
    date: "2026-07-07",
    title: "編集部スコア再較正：モデル総合順位を実測の三角測量に整合（Claude > GPT > Gemini）",
    summary:
      "モデル系列の総合で Gemini が首位となっていたのは、コーディング（90）・ツール利用（89）の編集部推定が実測と乖離していたため。SWE-bench Verified（Claude 88.6 > GPT-5.5 82.6 > Gemini 80.6）・AA Intelligence Index（61.4 > 60.2 > 57）・Arena Elo（1510 > 1487/1481）の三角測量に整合するよう、Gemini のコーディングを 90→82（確信度High・出典付き）、ツール利用を 89→86 に再較正。Claude は AA/Arena 首位を根拠に推論 93→94・ツール利用 94→95。総合は Claude 90 / GPT 89 / Gemini 88 に。マルチモーダル・長文脈・GPQA での Gemini の強みは維持。",
    category: "research",
    companySlugs: ["anthropic", "openai", "google-deepmind"],
    modelSlugs: ["claude", "gpt", "gemini"],
    source: "llm-stats.com／Artificial Analysis／LMArena",
  },
  {
    date: "2026-06-18",
    title: "データ刷新：Fable 5／Mythos 提供停止を反映、利用可能最上位 Opus 4.8 を各指標で首位に",
    summary:
      "輸出規制による Fable 5／Mythos の提供停止（6/12）を受け、実測層を『利用可能なモデル』基準に更新。Claude 系の代表を Opus 4.8 に切替え、SWE-bench Verified 88.6%（記録上首位の Fable 5 95.0% は提供停止中）、AA Intelligence Index 61.4・LMArena 総合 約1510 でいずれも首位を反映。GPT-5.5 の AA Index は 60.2（直近30日で −0.29σ の軽微な低下観測）。Anthropic の性能評価は信頼度を High に。",
    category: "research",
    companySlugs: ["anthropic", "openai"],
    modelSlugs: ["claude", "gpt"],
    source: "Artificial Analysis／LMArena／llm-stats.com",
  },
  {
    date: "2026-06-16",
    title: "中国系オープンモデルが加速——GLM-5.2・Kimi K2.7 Code が相次ぎ投入",
    summary:
      "Zhipu AI の GLM-5.2（オープン）、Moonshot AI の Kimi K2.7 Code（コーディング特化・オープン）など、中国系のオープンウェイトが短期間に連続投入。クローズドのフロンティアとの差を詰めつつ、コスト対性能でオープン勢の重力が一段と増している。",
    category: "market",
    companySlugs: ["deepseek", "zhipu-ai", "moonshot-ai"],
    modelSlugs: ["glm", "kimi"],
  },
  {
    date: "2026-06-13",
    title: "史上初のAIモデル輸出規制——Anthropic が Fable 5／Mythos を全面提供停止",
    summary:
      "投入わずか3日後の2026-06-12、米政府の輸出規制命令により Anthropic が Fable 5 と最上位プレビュー Mythos の提供を全ユーザー（自国民以外を含む）に対し停止。自律的サイバー能力（コードベースの脆弱性『修正』を巡るジェイルブレイク）が国家安全保障上の懸念とされた。AWS 等は要求を Opus 4.8 へフォールバック。復帰時期は未定で、規制リスクがフロンティア提供の新たな論点に。",
    category: "safety",
    companySlugs: ["anthropic"],
    modelSlugs: ["claude"],
    source: "各種報道（MarkTechPost／National Law Review 等）",
  },
  {
    date: "2026-06-16",
    title: "一次ソースとのクロスリファレンスで信頼度 High 格上げ、AA Intelligence Index 追加",
    summary:
      "SWE-bench Verified・GPQA Diamond の既存値を公式リーダーボード・複数一次ソースと突き合わせ、一致を確認したセルの confidence を High に格上げ。GPT-5.5 の SWE-bench Verified を 82.6%（公式LBで新規確認）に更新。Artificial Analysis Intelligence Index を全モデルに補助指標として追加（Fable 5: 65, GPT-5.5: 60, Gemini 3.1 Pro: 57 等）。MMMU・RULER は飽和/統一LB不在のため見送り（データ規律を維持）。",
    category: "research",
    companySlugs: ["anthropic", "openai", "google-deepmind", "deepseek", "mistral", "xai"],
    modelSlugs: ["claude", "gpt", "gemini", "deepseek", "mistral", "grok"],
  },
  {
    date: "2026-06-16",
    title: "研究グレード化：実測ベンチマーク層（Arena Elo含む）と方法論の深掘り",
    summary:
      "編集部スコアとは独立した『実測ベンチマーク（出典付き）』パネルを新設。Arena Elo（LMArena 人間選好）・GPQA Diamond・SWE-bench Verified・API価格・コンテキスト長・重みを出典リンク付きで掲載し、能力×人間選好×経済性の三角測量を実データで実装（未掲載は『—』、推測で埋めない）。Arena Elo は Claude Fable 5 1510 が首位、Gemini 3.1 Pro 1487、GPT-5.5 1481。方法論に飽和/汚染・実効コンテキストの注記と主要データソース一覧を追加。",
    category: "research",
    companySlugs: ["openai", "anthropic", "google-deepmind", "deepseek"],
  },
  {
    date: "2026-06-16",
    title: "Anthropicの性能を首位級に。Mythos／法人全振りを反映",
    summary:
      "記録上最強クラスの Fable 5（SWE-bench Verified 95.0%）と上位プレビュー Mythos（内部コード Capybara、報道で約10兆パラメータ＝非公表）を背景に、Anthropicのモデル性能を94→96（首位）に。戦略は法人向け全振り（消費者配布は意図的に薄い）と明記。※Fable 5／Mythos はこれに先立つ2026-06-12の輸出規制で提供停止済み（別掲）。現行の利用可能最上位は Opus 4.8。",
    category: "model",
    companySlugs: ["anthropic"],
    modelSlugs: ["claude"],
    source: "llm-stats.com／各種報道",
  },
  {
    date: "2026-06-16",
    title: "Anthropicの研究・企業導入・計算資源を上方修正",
    summary:
      "実態に合わせ、Anthropicの企業導入を88→93（年換算売上 約$300億規模・売上の約8割が法人）、計算資源を85→91（AWSに10年$1000億超/最大5GW、2026年にGoogle TPU最大100万基）、研究を88→91（解釈可能性・安全性研究の field-shaping な影響力）に修正。総合は88→90に。",
    category: "company",
    companySlugs: ["anthropic"],
    modelSlugs: ["claude"],
    source: "Anthropic／Amazon・Google 公表・各種報道",
  },
  {
    date: "2026-06-16",
    title: "エコシステムを広義のプラットフォーム定義に変更し、Googleを首位に",
    summary:
      "一般認識に合わせ、エコシステム指標を『OS・ストア・クラウド・オフィス基盤＋開発者・第三者統合・APIを含む広義のプラットフォーム』へ再定義。Google DeepMindのエコシステムを90→96で首位に、OpenAIは95→92（API統合は最普及だが自社プラットフォーム基盤を持たない）、Metaは90→92。あわせて配布力もGoogle 97 / OpenAI 95 に整理済み。",
    category: "company",
    companySlugs: ["google-deepmind", "openai", "meta-ai"],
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
    modelSlugs: ["muse"],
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
  return [...items].sort((a, b) => b.date.localeCompare(a.date));
}

/** 特定の企業に紐づく更新履歴。 */
export function newsForCompany(slug: string): NewsItem[] {
  return sortedNews().filter((n) => n.companySlugs?.includes(slug));
}

/** 特定のモデルに紐づく更新履歴。 */
export function newsForModel(slug: string): NewsItem[] {
  return sortedNews().filter((n) => n.modelSlugs?.includes(slug));
}
