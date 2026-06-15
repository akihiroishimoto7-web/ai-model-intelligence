import type { Metadata } from "next";
import Link from "next/link";
import { COMPANY_METRICS, MODEL_METRICS } from "@/data/metrics";
import { MethodologySection } from "@/components/MethodologySection";
import { SITE, formatDate } from "@/lib/site";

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
          総合スコアは、構成する各指標の等加重平均です。定量的なフィードを統合するにつれ、重み付けは見直し、本ページに記載します。スナップショット日は各ページに表示しています。
        </p>
      </MethodologySection>

      <section className="grid gap-6 lg:grid-cols-2">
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
      </section>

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
