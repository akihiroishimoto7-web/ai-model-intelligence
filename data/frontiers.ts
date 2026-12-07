import type { Source } from "./types";

// ---------------------------------------------------------------------------
// 到達点の記録（未解決問題・サイバー）。
//
// スコアには反映しない「観測の記録」。各項目に「誰が確かめたか」（status）と
// 留保（caveat）を必ず持たせる。攻撃手法など悪用に使える詳細は書かない。
// 出典URLは一次情報を優先し、ページを実際に開いて確認したものだけを入れる。
// ---------------------------------------------------------------------------

export type FrontierDomain = "math" | "cyber";

/** 確からしさの種類。表示の色とラベルを決める。 */
export type FrontierStatus =
  | "independent" // 第三者機関による評価・検証
  | "review" // 検証・審査の途中
  | "vendor" // 開発元の公表
  | "benchmark"; // 測定の枠組みの整備（結果の公表ではない）

export const FRONTIER_STATUS_LABEL: Record<FrontierStatus, string> = {
  independent: "第三者の評価",
  review: "検証の途中",
  vendor: "開発元の公表",
  benchmark: "ベンチマーク整備",
};

export interface FrontierRecord {
  id: string;
  domain: FrontierDomain;
  /** ISO 日付（YYYY-MM-DD）。出来事の日付。 */
  date: string;
  /** 主体（誰の成果・評価か）。 */
  actor: string;
  /** 関連企業（企業ページへのリンク用、任意）。 */
  companySlug?: string;
  status: FrontierStatus;
  title: string;
  summary: string;
  /** 誰がどこまで確かめたか（任意）。 */
  checked?: string;
  /** 公平のために併記する留保。 */
  caveat: string;
  sources: Source[];
}

export const FRONTIER_DOMAIN_LABEL: Record<FrontierDomain, { eyebrow: string; title: string; lead: string }> = {
  math: {
    eyebrow: "未解決問題",
    title: "数学",
    lead: "AIが未解決問題に踏み込んだ記録。成果の多くは公開前のモデルによるもので、公開モデルの点数とは分けて扱います。",
  },
  cyber: {
    eyebrow: "サイバーセキュリティ",
    title: "サイバー",
    lead: "脆弱性の発見や模擬攻撃環境での到達点。能力の水準と提供上の制限だけを記録し、手法の詳細は扱いません。",
  },
};

export const frontierRecords: FrontierRecord[] = [
  {
    id: "riemann-hypothesis",
    domain: "math",
    date: "2026-11-20",
    actor: "Anthropic（Levent Alpöge 氏と Claude）",
    companySlug: "anthropic",
    status: "review",
    title: "リーマン予想と一般化リーマン予想の証明が発表された",
    summary:
      "11月20日、Anthropic の数学者 Levent Alpöge 氏が、Claude とともに見つけた証明を発表した。Lean で形式化された証明（17万5千ファイル余り、約1,700万行）が公開され、25日には Luke Sernau 氏らと Claude が、より短い Lean 証明（コンパクト版は約7.6万行）を公開している。",
    checked:
      "Michael Rubinstein 氏は、元の証明の全モジュールのコンパイル、公理の確認、独立カーネルでの検査が問題なく完了したと報告した（11/21）。短縮版も11/26の検査に合格している。Andrew Sutherland 氏（MIT）も検証結果を公開している。",
    caveat:
      "確認されたのは、Lean の証明が正しくコンパイルされ、定理の文が一致するところまで。解説文は作業中で、数学者による内容の審査は続いている。同じ日には、人間だけで書かれた別の証明の主張も出ている。Anthropic 自身の成果のため、本サイトのスコアには反映していない。",
    sources: [
      { label: "発表（Alpöge 氏）", url: "https://alpo.ge/remark.pdf" },
      { label: "検証状況の整理（Rubinstein 氏）", url: "https://www.math.uwaterloo.ca/~mrubinst/alpoge_claude_grh/" },
      { label: "短縮版の Lean 証明", url: "https://github.com/lsernau/grh-lean" },
      { label: "Nature の報道", url: "https://www.nature.com/articles/d41586-026-03812-7" },
    ],
  },
  {
    id: "openai-erdos",
    domain: "math",
    date: "2026-08-01",
    actor: "OpenAI（未公開の社内モデル）",
    companySlug: "openai",
    status: "vendor",
    title: "エルデシュの単位距離予想に反例、続いて10件の数学的進展",
    summary:
      "5月20日、OpenAI は未公開の社内モデルが、1946年に提示されたエルデシュの単位距離予想の反例を見つけたと発表した。Quanta はこれを、AIによる初の歴史的に重要な証明と位置づけている。8月1日には、Astra という未公開モデルによる10件の数学・計算理論の進展を公表し、エルデシュ問題の解決も含まれる。",
    caveat:
      "いずれも一般公開前のモデルの成果で、開発元の公表が中心。公開されている GPT 系列の点数とは別に扱っている。",
    sources: [
      { label: "OpenAI: Ten advances", url: "https://openai.com/index/ten-advances-in-mathematics/" },
      { label: "Quanta Magazine", url: "https://www.quantamagazine.org/how-ai-tore-through-a-mathematical-community-20260803/" },
    ],
  },
  {
    id: "frontiermath-erdos",
    domain: "math",
    date: "2026-09-01",
    actor: "Epoch AI",
    status: "benchmark",
    title: "FrontierMath Erdős：未解決の68問を、Lean で検証する試験",
    summary:
      "Epoch AI が、2026年8月時点で未解決だったエルデシュ問題68問からなるベンチマークを公開した。問題は Thomas Bloom 氏が選び、AIは固定の予算内で、証明または反証を Lean で示すことが求められる。",
    caveat:
      "測定の枠組みの公開であり、モデル別の結果ではない。公表済みの結果を確認できていないため、本サイトでは点数化していない。",
    sources: [
      { label: "Epoch AI の発表", url: "https://epoch.ai/latest/announcing-frontiermath-erdos" },
      { label: "論文（PDF）", url: "https://epoch.ai/files/frontiermath-erdos.pdf" },
    ],
  },
  {
    id: "aisi-zero-energy",
    domain: "cyber",
    date: "2026-12-01",
    actor: "英国 AI Security Institute（AISI）",
    status: "independent",
    title: "最難関のサイバーレンジ Zero Energy で、GPT-6.2 Astra が全試行を完遂",
    summary:
      "AISI が、これまでで最も難しい模擬サイバー環境 Zero Energy の結果を公表した。GPT-6.2 Astra は12回の試行すべてで完遂し、GPT-6 Astra も完了した11回すべてで完遂した。GPT-5.6 Sol は完遂しなかった。試験はサイバー用の安全対策を外した状態で行われている。",
    caveat:
      "試験対象はこの3モデルのみで、Claude は含まれていない。AISI は他社モデルも今後試験する見込みとしている。レンジは実企業網より小規模で、能動的に監視する防御側もいない模擬環境。",
    sources: [
      {
        label: "AISI の報告",
        url: "https://aisi.gov.uk/blog/gpt-6-astra-and-gpt-6-2-astra-solve-zero-energy-our-hardest-cyber-range-to-date",
      },
    ],
  },
  {
    id: "glasswing",
    domain: "cyber",
    date: "2026-05-22",
    actor: "Anthropic（Project Glasswing）",
    companySlug: "anthropic",
    status: "vendor",
    title: "Mythos Preview が、重要ソフトウェアで1万件超の高・重大度の脆弱性を発見",
    summary:
      "Anthropic は Project Glasswing の初期報告で、約50の提携先とともに Claude Mythos Preview を使い、重要なソフトウェアで1万件を超える高・重大度の脆弱性を見つけたと公表した。悪用を避けるため、個別の詳細は修正が行き渡るまで公開しない方針としている。",
    caveat:
      "件数は開発元の公表で、詳細は修正の展開後に出る予定。Mythos 系は、承認された組織に限った提供が続いている。",
    sources: [{ label: "Anthropic: Glasswing 初期報告", url: "https://www.anthropic.com/news/glasswing-initial-update" }],
  },
  {
    id: "openai-linux-pipeline",
    domain: "cyber",
    date: "2026-11-04",
    actor: "OpenAI",
    companySlug: "openai",
    status: "vendor",
    title: "Linux カーネルで、発見から修正案の生成までを自動化した試作を公開",
    summary:
      "OpenAI は、脆弱性の発見、動的な検証、悪用可能性の評価、修正案の生成までを通す試作パイプラインを、管理された研究環境で Linux カーネルに適用したと公表した。10月中旬の実行では、1,724件の脆弱性を動的に再現し、948件の権限昇格の脆弱性で検証と修正案の生成まで終えた。API費用は約120万ドルとしている。",
    caveat: "開発元の公表で、使われた公開前のサイバー特化モデルは未公開。",
    sources: [{ label: "OpenAI: A thousand fewer paths to root", url: "https://openai.com/index/a-thousand-fewer-paths-to-root/" }],
  },
];

/** 領域ごとに、日付の新しい順で返す。 */
export function frontierByDomain(domain: FrontierDomain): FrontierRecord[] {
  return frontierRecords
    .filter((r) => r.domain === domain)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}
