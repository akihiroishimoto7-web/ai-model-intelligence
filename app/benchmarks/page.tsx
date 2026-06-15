import type { Metadata } from "next";
import Link from "next/link";
import { models } from "@/data/models";
import { companies } from "@/data/companies";
import { MODEL_METRICS } from "@/data/metrics";
import { BenchmarkTable } from "@/components/BenchmarkTable";
import { SITE, formatDate } from "@/lib/site";

export const metadata: Metadata = {
  title: "ベンチマーク比較",
  description:
    "フロンティアモデル系列を、推論・コーディング・マルチモーダル・ロングコンテキスト・エージェント・コスト効率の観点で横並び比較。",
};

export default function BenchmarksPage() {
  const companyNames = Object.fromEntries(
    companies.map((c) => [c.slug, c.name])
  );

  return (
    <div className="space-y-10">
      <header>
        <p className="label-eyebrow">ベンチマーク ・ 基準日 {formatDate(SITE.asOf)}</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight2 text-ink sm:text-4xl">
          モデル ベンチマーク比較
        </h1>
        <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-ink-muted">
          フラッグシップのモデル系列を横並びで比較します。各列の見出しをクリックすると並べ替えできます。スコアは、公開ベンチマーク・実務評価・プロダクト展開状況を総合した編集部評価であり、各社の公式数値ではありません。
        </p>
      </header>

      <BenchmarkTable models={models} companyNames={companyNames} />

      <div className="panel p-6">
        <p className="label-eyebrow mb-2">スコアに関する注記</p>
        <p className="text-xs leading-relaxed text-ink-muted">
          これらの列は、モデルを評価する8指標フレームワークの一部を抜粋したものです。総合スコアは全指標の等加重平均です。定量的な公開ベンチマークフィード（推論・コーディング・マルチモーダルのリーダーボード等）、API価格、レイテンシのテレメトリは統合予定で、現在の値は暫定推定です。各指標の定義は
          <Link href="/methodology" className="text-accent hover:underline">
            評価手法
          </Link>
          をご覧ください。
        </p>
      </div>

      {/* metric legend */}
      <div className="panel p-6">
        <p className="label-eyebrow mb-4">指標の定義</p>
        <dl className="grid gap-x-8 gap-y-3.5 sm:grid-cols-2">
          {MODEL_METRICS.map((m) => (
            <div key={m.key} className="flex gap-3">
              <dt className="w-28 shrink-0 text-xs font-semibold text-ink">
                {m.short}
              </dt>
              <dd className="text-xs leading-relaxed text-ink-faint">
                {m.description}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
