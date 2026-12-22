import { FRONTIER_DOMAIN_LABEL, FRONTIER_STATUS_LABEL, frontierByDomain, type FrontierDomain } from "@/data/frontiers";
import { formatDate } from "@/lib/site";

function Group({ domain }: { domain: FrontierDomain }) {
  return (
    <div>
      <h3 className="text-[19px] font-bold">{FRONTIER_DOMAIN_LABEL[domain].title}</h3>
      <div className="mt-3 border-t border-ink">
        {frontierByDomain(domain).map((r) => (
          <details key={r.id} className="group border-b border-line-strong">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-4 [&::-webkit-details-marker]:hidden">
              <span>
                <span className="block text-[16px] font-bold leading-relaxed underline-offset-4 group-hover:underline">{r.title}</span>
                <span className="mt-1 block text-[13px] text-ink-faint">{FRONTIER_STATUS_LABEL[r.status]}・{r.actor}・{formatDate(r.date)}</span>
              </span>
              <span aria-hidden className="mt-1 text-[22px] leading-none text-ink-faint transition-transform group-open:rotate-45">＋</span>
            </summary>
            <div className="space-y-3 pb-6 text-[15px] leading-[1.95] text-ink-muted">
              <p>{r.summary}</p>
              {r.checked && <p>{r.checked}</p>}
              <p className="text-[14px]"><span className="font-bold text-ink">留保</span>　{r.caveat}</p>
              <p className="flex flex-wrap gap-x-5 gap-y-1 text-[14px]">
                {r.sources.map((s) => s.url
                  ? <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer" className="link">{s.label}</a>
                  : <span key={s.label}>{s.label}</span>)}
              </p>
            </div>
          </details>
        ))}
      </div>
    </div>
  );
}

/** 未解決問題とサイバーの到達点。見出しと確認者だけを並べ、中身は開いて読む。 */
export function FrontierRecords() {
  return (
    <div className="grid gap-x-14 gap-y-14 lg:grid-cols-2">
      <Group domain="math" />
      <Group domain="cyber" />
    </div>
  );
}
