import { ImageResponse } from "next/og";
import { SITE } from "@/lib/site";

// サイト全体の既定 OGP / Twitter カード画像（1200×630）。
// 個別ページで opengraph-image を定義しない限り、これが使われる。
// edge ランタイムでリクエスト時に生成（静的プリレンダーは "Invalid URL" 制約を回避）。
export const runtime = "edge";
export const alt = "AI Model Intelligence — フロンティアAIの定点観測ダッシュボード";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// 追跡対象ラボ（英語表記でフォント欠落を回避）。
const LABS = [
  "OpenAI",
  "Anthropic",
  "Google DeepMind",
  "Meta",
  "xAI",
  "DeepSeek",
  "Mistral",
  "Zhipu AI",
  "Moonshot",
];

const INK = "#181712";
const MUTED = "#56524A";
const FAINT = "#8A8478";
const CLAY = "#BC5A38";
const CANVAS = "#F3EFE6";
const LINE = "#D2C9B5";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: CANVAS,
          padding: "72px 80px",
          position: "relative",
        }}
      >
        {/* 暖色グロー（右上）— satori 対応の単純な radial-gradient */}
        <div
          style={{
            position: "absolute",
            top: -220,
            right: -180,
            width: 760,
            height: 700,
            borderRadius: 760,
            backgroundImage:
              "radial-gradient(circle, rgba(188,90,56,0.20), rgba(188,90,56,0) 70%)",
          }}
        />
        {/* 冷色グロー（左下） */}
        <div
          style={{
            position: "absolute",
            bottom: -240,
            left: -200,
            width: 640,
            height: 620,
            borderRadius: 640,
            backgroundImage:
              "radial-gradient(circle, rgba(60,74,82,0.14), rgba(60,74,82,0) 70%)",
          }}
        />

        {/* 軌道モチーフ（右上） */}
        <div
          style={{
            position: "absolute",
            top: -160,
            right: -120,
            width: 620,
            height: 620,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {[620, 470, 330, 200].map((d, i) => (
            <div
              key={d}
              style={{
                position: "absolute",
                width: d,
                height: d,
                borderRadius: d,
                border: `2px solid rgba(188,90,56,${0.22 - i * 0.03})`,
              }}
            />
          ))}
          <div
            style={{
              position: "absolute",
              width: 20,
              height: 20,
              borderRadius: 20,
              backgroundColor: CLAY,
            }}
          />
          {/* 軌道上の節点 */}
          {[
            [90, 300],
            [520, 250],
            [300, 40],
            [430, 520],
          ].map(([x, y], i) => (
            <div
              key={i}
              style={{
                position: "absolute",
                left: x,
                top: y,
                width: i % 2 === 0 ? 16 : 11,
                height: i % 2 === 0 ? 16 : 11,
                borderRadius: 16,
                backgroundColor: CLAY,
                opacity: 0.7,
              }}
            />
          ))}
        </div>

        {/* 上部：ブランドマーク＋アイブロウ */}
        <div style={{ display: "flex", flexDirection: "column", position: "relative" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 56,
                height: 56,
                borderRadius: 56,
                backgroundColor: CLAY,
                color: CANVAS,
                fontSize: 26,
                fontWeight: 600,
              }}
            >
              ai
            </div>
            <div
              style={{
                fontSize: 20,
                letterSpacing: 6,
                color: MUTED,
                fontWeight: 600,
              }}
            >
              {`INTELLIGENCE DASHBOARD · as of ${SITE.asOf}`}
            </div>
          </div>
        </div>

        {/* 中央：タイトル＋タグライン */}
        <div style={{ display: "flex", flexDirection: "column", position: "relative" }}>
          <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.0 }}>
            <div style={{ fontSize: 120, fontWeight: 700, color: INK, letterSpacing: -3 }}>
              AI Model
            </div>
            <div style={{ fontSize: 120, fontWeight: 700, color: CLAY, letterSpacing: -3 }}>
              Intelligence
            </div>
          </div>
          <div
            style={{
              marginTop: 28,
              fontSize: 30,
              color: MUTED,
              maxWidth: 820,
              lineHeight: 1.4,
            }}
          >
            {SITE.taglineEn}
          </div>
        </div>

        {/* 下部：追跡ラボ */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            position: "relative",
            borderTop: `2px solid ${LINE}`,
            paddingTop: 26,
            flexWrap: "wrap",
          }}
        >
          {LABS.map((lab, i) => (
            <div key={lab} style={{ display: "flex", alignItems: "center", gap: 16 }}>
              {i > 0 && (
                <div
                  style={{ width: 5, height: 5, borderRadius: 5, backgroundColor: FAINT }}
                />
              )}
              <div style={{ fontSize: 24, color: INK, fontWeight: 500 }}>{lab}</div>
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
