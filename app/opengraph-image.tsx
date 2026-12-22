import { ImageResponse } from "next/og";
import { companies } from "@/data/companies";
import { companyOverall, companyOverallRaw } from "@/data/metrics";
import { companyColorNight } from "@/lib/colors";
import { SITE } from "@/lib/site";

// サイト全体の既定 OGP / Twitter カード画像（1200×630）。
// 個別ページで opengraph-image を定義しない限り、これが使われる。
// edge ランタイムでリクエスト時に生成（静的プリレンダーは "Invalid URL" 制約を回避）。
export const runtime = "edge";
export const alt = "AI Model Intelligence — フロンティアAIの定点観測ダッシュボード";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// 企業色の丸を総合点の位置に並べた、番付の縮図。文字は既定フォントで出せる英数字だけ。
export default function OpengraphImage() {
  const rows = [...companies].sort((a, b) => companyOverallRaw(b.scores) - companyOverallRaw(a.scores));
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", backgroundColor: "#121B48", color: "#fff", padding: "54px 72px 50px" }}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 800, letterSpacing: -3, lineHeight: 1 }}>AI Model Intelligence</div>
          <div style={{ marginTop: 14, fontSize: 28, color: "#AEB9DE" }}>{`Nine labs, one scale. ${SITE.asOf}`}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
          {rows.map((c) => {
            const v = companyOverall(c.scores);
            return (
              <div key={c.slug} style={{ display: "flex", alignItems: "center", height: 34 }}>
                <div style={{ width: 200, fontSize: 24, color: "#fff" }}>{c.shortName}</div>
                <div style={{ display: "flex", position: "relative", flexGrow: 1, height: 34, alignItems: "center" }}>
                  <div style={{ position: "absolute", left: 0, right: 0, height: 1, backgroundColor: "#33407A" }} />
                  <div style={{ position: "absolute", left: `${((v - 60) / 40) * 100}%`, width: 50, height: 32, borderRadius: 16, backgroundColor: companyColorNight(c.slug), color: "#121B48", fontSize: 23, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>{v}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    ),
    size
  );
}
