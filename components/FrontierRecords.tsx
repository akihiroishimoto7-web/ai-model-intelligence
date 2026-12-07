import Link from "next/link";
import {
  FRONTIER_DOMAIN_LABEL,
  FRONTIER_STATUS_LABEL,
  frontierByDomain,
  type FrontierDomain,
  type FrontierRecord,
  type FrontierStatus,
} from "@/data/frontiers";
import { getCompany } from "@/data/companies";
import { formatDate } from "@/lib/site";

function statusTone(s: FrontierStatus): string {
  switch (s) {
    case "independent":
      return "bg-emerald-50 text-emerald-700";
    case "review":
      return "bg-violet-50 text-violet-700";
    case "vendor":
      return "bg-amber-50 text-amber-700";
    default:
      return "bg-canvas-mist text-ink-muted";
  }
}

function Card({ r }: { r: FrontierRecord }) {
  const company = r.companySlug ? getCompany(r.companySlug) : undefined;
  return (
    <article className="panel p-5 sm:p-6">
      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
        <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${statusTone(r.status)}`}>
          {FRONTIER_STATUS_LABEL[r.status]}
        </span>
        <time className="mono-num text-xs text-ink-faint">{formatDate(r.date)}</time>
      </div>

      <h4 className="mt-3 text-[15px] font-semibold leading-snug text-ink">{r.title}</h4>
      <p className="mt-1 text-xs text-ink-faint">
        {company ? (
          <Link href={`/companies/${company.slug}`} className="hover:text-accent hover:underline">
            {r.actor}
          </Link>
        ) : (
          r.actor
        )}
      </p>

      <p className="mt-3 text-sm leading-relaxed text-ink-muted">{r.summary}</p>

      {r.checked && (
        <p className="mt-3 border-l-2 border-line-strong pl-3 text-[13px] leading-relaxed text-ink-muted">
          {r.checked}
        </p>
      )}

      <p className="mt-3 text-[13px] leading-relaxed text-ink-faint">
        <span className="font-medium text-ink-muted">留保　</span>
        {r.caveat}
      </p>

      <p className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-[12px]">
        {r.sources.map((s) =>
          s.url ? (
            <a
              key={s.url}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              {s.label} ↗
            </a>
          ) : (
            <span key={s.label} className="text-ink-faint">
              {s.label}
            </span>
          )
        )}
      </p>
    </article>
  );
}

function Group({ domain }: { domain: FrontierDomain }) {
  const meta = FRONTIER_DOMAIN_LABEL[domain];
  const rows = frontierByDomain(domain);
  return (
    <div>
      <p className="label-eyebrow">{meta.eyebrow}</p>
      <h3 className="mt-2 text-xl font-semibold tracking-tightish text-ink">{meta.title}</h3>
      <p className="mt-2 text-[13px] leading-relaxed text-ink-faint">{meta.lead}</p>
      <div className="mt-5 space-y-4">
        {rows.map((r) => (
          <Card key={r.id} r={r} />
        ))}
      </div>
    </div>
  );
}

/**
 * 未解決問題（数学）とサイバーの到達点の記録。
 * スコアには反映せず、「誰が確かめたか」と留保を各項目に併記する。
 * スマートフォンでは1列、広い画面では2列。
 */
export function FrontierRecords() {
  return (
    <div className="grid gap-12 lg:grid-cols-2 lg:gap-8">
      <Group domain="math" />
      <Group domain="cyber" />
    </div>
  );
}
