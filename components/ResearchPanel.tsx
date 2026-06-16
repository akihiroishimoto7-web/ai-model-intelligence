import Link from "next/link";
import { researchModels, RESEARCH_SOURCES, type MetricRef } from "@/data/research";
import { getCompany } from "@/data/companies";

const WEIGHTS_LABEL: Record<string, string> = {
  open: "オープン",
  closed: "クローズド",
  hybrid: "ハイブリッド",
};

function MetricCell({ metric: r }: { metric: MetricRef }) {
  if (r.value === null) {
    return (
      <td
        className="px-3 py-3.5 text-right text-ink-faint"
        title={r.note ?? "主要リーダーボード未掲載"}
      >
        —
      </td>
    );
  }
  return (
    <td className="px-3 py-3.5 text-right" title={r.note ?? undefined}>
      <a
        href={r.url}
        target="_blank"
        rel="noopener noreferrer"
        className="mono-num font-semibold text-ink hover:text-accent hover:underline"
      >
        {r.value}
      </a>
      {r.model && (
        <span className="ml-1 block text-[10px] text-ink-faint">{r.model}</span>
      )}
    </td>
  );
}

/**
 * 出典つきの実測ベンチマーク表（研究グレード）。
 * 編集部スコアとは別建てで、公開ソースの実値のみを扱う。
 */
export function ResearchPanel() {
  return (
    <div className="space-y-3">
      <div className="panel overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1080px] text-sm">
            <thead>
              <tr className="border-b border-line bg-canvas-mist/60 text-left">
                <th className="px-5 py-3.5 font-medium text-ink-muted">モデル（代表）</th>
                <th className="px-3 py-3.5 font-medium text-ink-faint">重み</th>
                <th className="px-3 py-3.5 text-right font-medium text-ink-faint">
                  コンテキスト
                </th>
                <th className="px-3 py-3.5 text-right font-medium text-ink-faint">
                  価格 $/Mtok<span className="font-normal"> (in/out)</span>
                </th>
                <th
                  className="px-3 py-3.5 text-right font-medium text-ink-faint"
                  title="LMArena（人間選好・ブラインド対戦）の Elo"
                >
                  Arena Elo
                </th>
                <th className="px-3 py-3.5 text-right font-medium text-ink-faint">
                  GPQA Diamond
                </th>
                <th className="px-3 py-3.5 text-right font-medium text-ink-faint">
                  SWE-bench Verified
                </th>
                <th
                  className="px-3 py-3.5 text-right font-medium text-ink-faint"
                  title="Artificial Analysis Intelligence Index（総合知能指数）"
                >
                  AA Index
                </th>
              </tr>
            </thead>
            <tbody>
              {researchModels.map((m) => {
                const company = getCompany(m.companySlug);
                return (
                  <tr
                    key={m.seriesSlug}
                    className="border-b border-line/70 transition-colors last:border-0 hover:bg-canvas-mist/50"
                  >
                    <td className="px-5 py-3.5">
                      <Link
                        href={`/models/${m.seriesSlug}`}
                        className="font-semibold text-ink hover:text-accent"
                      >
                        {m.flagship}
                      </Link>
                      <div className="text-xs text-ink-faint">{company?.name}</div>
                    </td>
                    <td className="px-3 py-3.5 text-xs text-ink-muted">
                      {WEIGHTS_LABEL[m.weights]}
                    </td>
                    <td className="mono-num px-3 py-3.5 text-right text-ink-muted">
                      {m.contextWindow}
                    </td>
                    <td className="mono-num px-3 py-3.5 text-right text-ink-muted">
                      {m.priceIn !== null && m.priceOut !== null ? (
                        <span title={m.priceNote ?? undefined}>
                          {m.priceIn} / {m.priceOut}
                        </span>
                      ) : (
                        <span className="text-ink-faint" title={m.priceNote ?? undefined}>
                          —
                        </span>
                      )}
                    </td>
                    <MetricCell metric={m.arenaElo} />
                    <MetricCell metric={m.gpqaDiamond} />
                    <MetricCell metric={m.sweBenchVerified} />
                    <MetricCell metric={m.aaIndex} />
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <p className="text-xs leading-relaxed text-ink-faint">
        実測値（数値をクリックで出典へ）。代表モデル名は系列内でその指標を測定した版を示す。
        「—」は主要リーダーボード未掲載で、推測では埋めていない。GPQA Diamond は飽和が進み
        （上位は93–95%帯）、フロンティアモデルには汚染の指摘もあるため、単一指標の順位は過大解釈しない。
        出典:{" "}
        {RESEARCH_SOURCES.map((s, i) => (
          <span key={s.url}>
            {i > 0 && "／"}
            <a
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              {s.source}
            </a>
            （{s.label}, {s.date}）
          </span>
        ))}
      </p>
    </div>
  );
}
