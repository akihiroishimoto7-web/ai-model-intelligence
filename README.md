# AI Model Intelligence

A research-grade dashboard tracking the competitive state of frontier AI models
and the companies behind them. Built as a calm, terminal-style intelligence view
for researchers, engineers, business-development leads, and investors — not a news
site and not a leaderboard.

> **Frontier AI models, companies, and ecosystem signals in one research-grade dashboard.**

## Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- Fully static data (no external APIs, auth, or CMS)
- Deploys cleanly to **Vercel**

## Getting started

```bash
npm install
npm run dev
```

Then open <http://localhost:3000>.

Other scripts:

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint    # lint
```

## Pages

| Route                 | Description                                                        |
| --------------------- | ------------------------------------------------------------------ |
| `/`                   | Overview: hero, latest updates, company ranking, model comparison  |
| `/updates`            | Full update timeline (daily editorial entries)                     |
| `/companies/[slug]`   | Company profile: leadership, philosophy, scores, radar, updates    |
| `/models/[slug]`      | Model series profile: scores, radar, use cases, competitors        |
| `/benchmarks`         | Sortable side-by-side model benchmark comparison                   |
| `/methodology`        | Scoring philosophy, dimension definitions, planned data sources    |

## 毎日の更新フロー（運用）

ニュースが出るたびに更新するのは、基本的に **[`data/news.ts`](data/news.ts) の `news` 配列に1件追記する**だけです。

```ts
{
  date: "2026-06-15",            // 新しいものが自動で上に並ぶ
  title: "見出し（短く）",
  summary: "編集部としての観測・要約。",
  category: "model",             // model | product | research | safety | market | company
  companySlugs: ["openai"],      // 任意。付けると企業ページにも表示
  modelSlugs: ["gpt"],           // 任意。付けるとモデルページにも表示
},
```

- スコアの見直しが必要なときだけ [`data/companies.ts`](data/companies.ts) / [`data/models.ts`](data/models.ts) を編集します。各スコアは `score(value, confidence, evidenceSummary, lastUpdated?, sources?)`（[`data/score.ts`](data/score.ts)）の形で、根拠・信頼度・更新日・出典を保持します。実ベンチマークが入ったら `value`/`sources`/`lastUpdated` を差し替えるだけで反映されます。
- ベンチマークの具体モデル行（Model View）は [`data/benchmarks.ts`](data/benchmarks.ts)。現状はプレースホルダで、`scores`/`source`/`confidence`/`lastUpdated` を行単位で実データに差し替え可能。
- 基準日は更新履歴の最新日から自動で決まります。
- トップの大きな一文は [`data/headline.ts`](data/headline.ts)、「賢さは、いくらするか」の図は [`data/aa.ts`](data/aa.ts)（第三者の実測値）、軌跡は [`data/history.ts`](data/history.ts) を書き換えます。
- 画面の色は藍一色で、ほかの色は企業を表すときだけ使います（[`lib/colors.ts`](lib/colors.ts)）。
- **GitHub と Vercel を連携済みなら、`main` への push で約30秒後に自動公開**されます（下記）。

```bash
git add data/news.ts
git commit -m "news: 2026-06-15 の更新"
git push        # → Vercel が自動でビルド & 本番反映
```

## Project structure

```
app/
  layout.tsx              # Root layout, metadata, Header/Footer
  page.tsx                # Overview
  companies/[slug]/       # Company detail (static params)
  models/[slug]/          # Model detail (static params)
  benchmarks/             # Benchmark comparison
  methodology/            # Methodology
components/
  TrendChart              # トップの軌跡（濃紺の面）
  Lanes                   # 9社の番付。指標で並べ替わる
  CostChart               # 実測の賢さ × 実費
  PositioningMap          # 任意の2指標の散布図
  ProfileBand, Section    # 企業・モデルページの帯と節
  ScoreBar, UpdatesTimeline, FrontierRecords, CapabilityShowcase
  BenchmarkExplorer, ResearchPanel, ScoreHeatmap
  useWidth                # 図を実寸で描くための幅の計測
data/
  types.ts                # Domain types
  metrics.ts              # Metric definitions + composite helpers
  companies.ts            # Company records
  models.ts               # Model-series records
lib/
  site.ts                 # Site constants + the data "as-of" date
```

## Scores & data

All scores are **provisional editorial estimates** on a 0–100 scale,
synthesizing public benchmarks, practitioner evaluation, and product-deployment
status. They are **not** vendor figures. The "as-of" date lives in
[`lib/site.ts`](lib/site.ts) and is shown on every page.

### Extending the data

The data layer is typed and normalized so new signals can attach without UI
rework:

- Add or edit companies in [`data/companies.ts`](data/companies.ts) and models
  in [`data/models.ts`](data/models.ts).
- Score dimensions are defined in [`data/metrics.ts`](data/metrics.ts).
- Static routes are generated via `generateStaticParams`, so new records appear
  automatically after a rebuild.

Planned future integrations (see `/methodology`): public-benchmark feeds, API
pricing, latency telemetry, adoption signals, and ecosystem metrics.

## Vercel の Hobby プランについて（運用メモ）

Vercel の Hobby プランでは、**非公開リポジトリの場合、アカウント所有者以外（Claude などの GitHub App を含む）が `main` に入れた変更は本番デプロイが「Blocked」になります**。画面の Redeploy でも解除できません。このリポジトリは 2026-11-28 に公開へ切り替え、この制限を外しています。再び非公開に戻す場合は、所有者自身が `main` に push するか、Pro プランが必要です。

## Deploy to Vercel

Import the repository in Vercel; the framework preset (Next.js) requires no extra
configuration. The site is fully static and has no environment variables.

---

Independent project. Scores are estimates and subject to revision.
