import type { Metadata } from "next";
import Link from "next/link";
import {
  COMPANY_METRICS,
  COMPANY_WEIGHT_TOTAL,
  MODEL_METRICS,
  EVIDENCE_TYPES,
  CONFIDENCE_LABEL,
  CONFIDENCE_DEFINITION,
} from "@/data/metrics";
import type { Confidence } from "@/data/types";
import { RESEARCH_SOURCES } from "@/data/research";
import { MethodologySection } from "@/components/MethodologySection";
import { Reveal } from "@/components/Reveal";
import { ConfidenceBadge } from "@/components/ConfidenceBadge";
import { SITE, formatDate } from "@/lib/site";

const CONFIDENCE_ORDER: Confidence[] = ["high", "medium", "low"];

export const metadata: Metadata = {
  title: "評価手法",
  description:
    "AI Model Intelligence のスコア設計：思想、各指標の定義、暫定的な位置づけ、将来統合予定のデータソース。",
};

const futureSources = [
  "公開ベンチマーク（推論・コーディング・マルチモーダルのリーダーボード）",
  "論文・技術レポート",
  "API価格",
  "レイテンシ・スループットのテレメトリ",
  "企業導入事例",
  "開発者エコシステムのシグナル",
  "プロダクト利用状況・配布データ",
  "安全性評価・開示情報",
];

export default function MethodologyPage() {
  return (
    <div className="space-y-10">
      <header>
        <p className="label-eyebrow">評価手法 ・ 基準日 {formatDate(SITE.asOf)}</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight2 text-ink sm:text-4xl">
          スコアの算出方法
        </h1>
        <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-ink-muted">
          AI Model Intelligence は、リーダーボードではなく定点観測のダッシュボードです。目的は、単一のベンチマーク順位ではなく、モデルや企業が実務でどう機能するかを反映する形で、フロンティアAIの競争状況を捉えることにあります。
        </p>
      </header>

      <MethodologySection eyebrow="思想" title="ベンチマーク順位の先へ">
        <p>
          生のベンチマークスコアは、モデルや企業の実世界での立ち位置を決める要素の、狭い一断面を測るに過ぎません。推論のリーダーボードで首位でも、高価で、遅く、エージェントループで信頼できず、配布が弱いモデルは——安価で、速く、頼れて、どこにでもある、わずかに性能の劣るモデルに負けます。
        </p>
        <p>
          そのため本サイトのスコアは、見出しの性能と並べて、実務上の有用性・配布力とリーチ・信頼性・エコシステムを重み付けします。研究者・エンジニア・事業開発担当・投資家が、安定した参照点として何度も立ち返れる視点を目指しています。
        </p>
      </MethodologySection>

      <MethodologySection eyebrow="位置づけ" title="暫定的な編集部の推定値">
        <p>
          すべてのスコアは現時点で、公開情報と実務経験を総合した
          <span className="text-ink">暫定的な編集部の推定値</span>
          （0–100スケール）です。各社提供の数値ではなく、単一の自動パイプラインから導出したものでもありません。
        </p>
        <p>
          企業の総合スコアは、各指標の
          <span className="text-ink">重み付き平均</span>
          です（重みは下表）。モデルの総合スコアは8指標の等加重平均です。スナップショット日は各ページに表示しています。
        </p>
      </MethodologySection>

      {/* company metric weights */}
      <Reveal as="section" className="panel p-7">
        <p className="label-eyebrow mb-3">企業スコアの重み配分</p>
        <p className="mb-5 text-sm leading-relaxed text-ink-muted">
          かつては7指標の等加重平均でしたが、それでは
          <span className="text-ink">
            計算資源や配布力といった「潜在能力」が、実際に出荷されたモデルの強さと同じ重みを持ってしまいます
          </span>
          。潤沢な計算資源は勝つための入力であって、勝っている証拠ではありません。そこで
          <span className="text-ink">「いま実現できている成果」を重く、「いずれ効くかもしれない潜在能力」を軽く</span>
          配分しています。
        </p>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px] text-sm">
            <thead>
              <tr className="border-b border-line bg-canvas-mist/60 text-left">
                <th className="px-4 py-3 font-medium text-ink-muted">指標</th>
                <th className="px-3 py-3 text-right font-medium text-ink-faint">重み</th>
                <th className="px-3 py-3 text-right font-medium text-ink-faint">構成比</th>
                <th className="px-4 py-3 font-medium text-ink-faint">配分の根拠</th>
              </tr>
            </thead>
            <tbody>
              {[...COMPANY_METRICS]
                .sort((a, b) => (b.weight ?? 1) - (a.weight ?? 1))
                .map((m) => {
                  const w = m.weight ?? 1;
                  return (
                    <tr key={m.key} className="border-b border-line/70 last:border-0">
                      <td className="px-4 py-3 font-medium text-ink">{m.label}</td>
                      <td className="mono-num px-3 py-3 text-right text-ink">
                        {w.toFixed(2).replace(/\.?0+$/, "")}
                      </td>
                      <td className="mono-num px-3 py-3 text-right text-ink-muted">
                        {Math.round((w / COMPANY_WEIGHT_TOTAL) * 100)}%
                      </td>
                      <td className="px-4 py-3 text-xs leading-relaxed text-ink-faint">
                        {m.weightNote}
                      </td>
                    </tr>
                  );
                })}
            </tbody>
          </table>
        </div>
        <p className="mt-4 border-t border-line pt-3.5 text-xs leading-relaxed text-ink-faint">
          重みの合計は {COMPANY_WEIGHT_TOTAL} で、総合スコアはこの重み付き平均です。
          並べ替えは丸める前の値で行うため、表示上は同点でも順位が付くことがあります。
        </p>
      </Reveal>

      {/* score structure */}
      <MethodologySection
        eyebrow="データ構造"
        title="1つのスコアが持つ情報"
      >
        <p>
          各スコアは単なる数値ではなく、根拠・信頼度・出典・更新日を伴うオブジェクトとして保持しています。これにより、どのスコアが実データに裏付けられ、どれが編集部の判断かを利用者が区別できます。実データが入った際は、同じ構造のまま値を差し替えるだけで反映されます。
        </p>
        <pre className="mt-2 overflow-x-auto rounded-xl border border-line bg-canvas-mist p-4 font-mono text-[11px] leading-relaxed text-ink-muted">
{`{
  value: 92,                       // 0–100
  confidence: "medium",            // high | medium | low
  evidenceSummary: "公開ベンチで上位、配布も広い。",
  sources: [],                     // 空 = 実データ未連携（編集部評価）
  lastUpdated: "2026-06-15"
}`}
        </pre>
      </MethodologySection>

      {/* confidence definitions */}
      <Reveal as="section" className="panel p-7">
        <p className="label-eyebrow mb-5">信頼度（Confidence）の定義</p>
        <dl className="space-y-4">
          {CONFIDENCE_ORDER.map((c) => (
            <div key={c} className="flex flex-col gap-1.5 sm:flex-row sm:gap-4">
              <dt className="sm:w-28 sm:shrink-0">
                <ConfidenceBadge confidence={c} size="sm" />
              </dt>
              <dd className="text-sm leading-relaxed text-ink-muted">
                <span className="font-medium text-ink">{CONFIDENCE_LABEL[c]}</span>
                {" — "}
                {CONFIDENCE_DEFINITION[c]}
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>

      {/* evidence taxonomy */}
      <Reveal as="section" className="panel p-7">
        <p className="label-eyebrow mb-3">根拠カテゴリー（Evidence）</p>
        <p className="mb-4 text-sm leading-relaxed text-ink-muted">
          企業評価は、次の根拠カテゴリーに依拠します。各企業ページのカードに、その企業の評価が現在どのカテゴリーに基づくかをバッジで示しています。
        </p>
        <div className="flex flex-wrap gap-2">
          {EVIDENCE_TYPES.map((e) => (
            <span
              key={e.key}
              className="rounded-md border border-line bg-canvas-mist px-2.5 py-1 text-xs font-medium text-ink-muted"
            >
              {e.label}
            </span>
          ))}
        </div>
      </Reveal>

      <Reveal as="section" className="grid gap-6 lg:grid-cols-2">
        <div className="panel p-7">
          <p className="label-eyebrow mb-5">企業の評価指標（7項目）</p>
          <dl className="space-y-4">
            {COMPANY_METRICS.map((m) => (
              <div key={m.key}>
                <dt className="text-sm font-semibold text-ink">{m.label}</dt>
                <dd className="mt-1 text-xs leading-relaxed text-ink-faint">
                  {m.description}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="panel p-7">
          <p className="label-eyebrow mb-5">モデルの評価指標（8項目）</p>
          <dl className="space-y-4">
            {MODEL_METRICS.map((m) => (
              <div key={m.key}>
                <dt className="text-sm font-semibold text-ink">{m.label}</dt>
                <dd className="mt-1 text-xs leading-relaxed text-ink-faint">
                  {m.description}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Reveal>

      <MethodologySection
        eyebrow="ベンチマーク"
        title="指標の選定と三角測量"
      >
        <p>
          単一のベンチマークは特定タスクの一断面に過ぎず、しばしば飽和（上位が頭打ち）や汚染（テスト混入）の問題を抱えます。そこで本サイトは、性質の異なる指標を
          <span className="text-ink">三角測量</span>
          する方針を採ります。
        </p>
        <ul className="mt-1 space-y-2">
          {[
            ["能力（capability）", "GPQA Diamond（PhD級科学QA）、SWE-bench Verified（実コーディング）など、検証可能な公開ベンチマーク。"],
            ["人間選好（preference）", "LMArena（Chatbot Arena）の Elo。実利用に近いブラインド比較。"],
            ["経済性（economics）", "API価格（$/Mトークン）とコンテキスト長。実運用コストの実測値。"],
            ["総合知能指数（composite）", "Artificial Analysis Intelligence Index。複数ベンチを重み付き集計した第三者指標。補助参考値として掲載。"],
          ].map(([k, v]) => (
            <li key={k} className="flex gap-3 text-sm">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              <span>
                <span className="font-medium text-ink">{k}</span> — {v}
              </span>
            </li>
          ))}
        </ul>
        <p className="pt-1">
          実測値は
          <Link href="/benchmarks" className="text-accent hover:underline">
            ベンチマーク
          </Link>
          ページに出典・取得日つきで掲載し、編集部の合成スコアとは明確に分離しています。GPQA Diamond は上位が93–95%帯に達し飽和が進むため、僅差の順位は過大解釈しません。フロンティアモデルにはベンチマーク汚染の指摘があり、公称コンテキスト長と実効的な想起性能（例: RULER 系評価）が一致しない点にも留意します。
        </p>
      </MethodologySection>

      <Reveal as="section" className="panel p-7">
        <p className="label-eyebrow mb-4">主要データソース</p>
        <ul className="space-y-2.5">
          {RESEARCH_SOURCES.map((s) => (
            <li key={s.url} className="flex flex-col gap-0.5 text-sm sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
              <a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-accent hover:underline"
              >
                {s.source}
              </a>
              <span className="text-xs text-ink-faint">
                {s.label}（{s.date}）
              </span>
            </li>
          ))}
        </ul>
      </Reveal>

      <MethodologySection eyebrow="ロードマップ" title="将来統合予定のデータソース">
        <p>
          現在の静的データセットは、指標ごとに、構造化されたフィードへ段階的に置き換えられる設計です。統合を予定しているソースは次のとおりです。
        </p>
        <ul className="mt-2 grid gap-2.5 sm:grid-cols-2">
          {futureSources.map((s) => (
            <li key={s} className="flex gap-3 text-sm text-ink-muted">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              {s}
            </li>
          ))}
        </ul>
        <p className="pt-2">
          データ層（
          <code className="rounded bg-canvas-mist px-1.5 py-0.5 font-mono text-xs text-ink-muted">
            data/companies.ts
          </code>
          ・
          <code className="rounded bg-canvas-mist px-1.5 py-0.5 font-mono text-xs text-ink-muted">
            data/models.ts
          </code>
          ）は、UIを作り直さずにこれらのフィードを接続できるよう、型付けと正規化を行っています。
        </p>
      </MethodologySection>

      <MethodologySection eyebrow="限界" title="このスコアの限界（Limitations）">
        <ul className="space-y-2.5">
          {[
            "現時点のスコアは暫定であり、定量的な公開ベンチマークや価格・レイテンシの実測データに直接ひも付いていない項目が多く含まれます。",
            "「企業導入」「安全性・ガバナンス」など観測が難しい指標は信頼度 Low が中心で、実態と乖離する可能性があります。",
            "公開ベンチマークは特定タスクの一断面に過ぎず、実務性能や運用上の信頼性を完全には代表しません。",
            "リーダーボードの数値が、必ずしも開発元の公表値とは限りません（例: 広く流通する Claude Fable 5 の SWE-bench Verified 95.0% は第三者リーダーボード由来で、Anthropic 自身は Verified を公表せず SWE-bench Pro 81.2% を示しています）。当サイトでは値の出所を区別し、開発元非公表のものは確信度を下げて明記します。",
            "各社のモデルは更新が速く、本サイトはスナップショットです。最新リリース直後は反映が遅れることがあります。",
            "企業スコアの重み配分（モデル性能を最重視）は編集部の価値判断です。用途によって各指標の重要度は大きく異なり、たとえば「どのプラットフォームに乗るか」を選ぶ立場なら配布力やエコシステムの比重はもっと高くなります。",
            "編集部の判断が残るため、選定や表現にバイアスが含まれうる点は明示しておきます。",
          ].map((t) => (
            <li key={t} className="flex gap-3 text-sm text-ink-muted">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-signal-warn" />
              {t}
            </li>
          ))}
        </ul>
      </MethodologySection>

      <div className="panel bg-canvas-mist p-6 text-xs leading-relaxed text-ink-faint">
        スコアや訂正に関するご意見はありますか。これは独立したプロジェクトであり、評価手法はデータセットの成熟に合わせてバージョン管理していきます。
        <Link href="/" className="text-accent hover:underline">
          概要
        </Link>
        または
        <Link href="/benchmarks" className="text-accent hover:underline">
          ベンチマーク比較
        </Link>
        へ戻る。
      </div>
    </div>
  );
}
