/**
 * 抽象モチーフ：ゆっくり公転する軌道系と「モデルの星座」。
 * 知性（精緻な同心円）× 未来感（公転・自己描画する弧）× 芸術性（星座線・瞬き）を、
 * クレイ／スレートの暖色で表現する。装飾要素のため aria-hidden。
 * アニメは CSS のみ（JS不要）。prefers-reduced-motion は globals.css で抑制。
 */

// 軌道上の節点（極座標 → 直交座標）。中心(200,200)基準。
const NODES: { a: number; r: number; size: number }[] = [
  { a: -90, r: 160, size: 4.5 },
  { a: -32, r: 130, size: 3 },
  { a: 18, r: 160, size: 5 },
  { a: 74, r: 110, size: 3 },
  { a: 140, r: 160, size: 4 },
  { a: 196, r: 130, size: 3 },
  { a: 232, r: 160, size: 4.5 },
];

function pos(a: number, r: number): [number, number] {
  const rad = (a * Math.PI) / 180;
  return [200 + r * Math.cos(rad), 200 + r * Math.sin(rad)];
}

const PTS = NODES.map((n) => ({ ...n, p: pos(n.a, n.r) }));
// 隣接する節点を結ぶ星座線。
const LINKS = PTS.map((n, i) => [n.p, PTS[(i + 1) % PTS.length].p]);

export function HeroMotif() {
  const spinStyle = { transformBox: "fill-box", transformOrigin: "center" } as const;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <svg
        className="absolute -right-28 -top-32 h-[600px] w-[600px] text-accent animate-drift sm:-right-20"
        viewBox="0 0 400 400"
        fill="none"
      >
        {/* ゆっくり公転する軌道系全体 */}
        <g className="animate-spin-slow" style={spinStyle}>
          {/* 同心の軌道 */}
          {[60, 110, 160, 200].map((r, i) => (
            <circle
              key={r}
              cx="200"
              cy="200"
              r={r}
              stroke="currentColor"
              strokeWidth={i === 1 ? 1.2 : 0.7}
              opacity={0.26 - i * 0.035}
            />
          ))}

          {/* 星座線（節点をつなぐ） */}
          {LINKS.map(([from, to], i) => (
            <line
              key={i}
              x1={from[0]}
              y1={from[1]}
              x2={to[0]}
              y2={to[1]}
              stroke="currentColor"
              strokeWidth="0.6"
              opacity="0.22"
            />
          ))}

          {/* 軌道上の弧（読み込み時に自己描画） */}
          <path
            d="M200 40 A160 160 0 0 1 360 200"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            opacity="0.55"
            pathLength={1}
            className="animate-draw"
            style={{ strokeDasharray: 1 }}
          />
          <path
            d="M40 200 A160 160 0 0 0 120 330"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.4"
            pathLength={1}
            className="animate-draw"
            style={{ strokeDasharray: 1, animationDelay: "0.4s" }}
          />

          {/* モデルを表す節点（位相をずらして瞬く） */}
          {PTS.map((n, i) => (
            <circle
              key={i}
              cx={n.p[0]}
              cy={n.p[1]}
              r={n.size}
              fill="currentColor"
              className="animate-twinkle"
              style={{ animationDelay: `${i * 0.5}s` }}
            />
          ))}
        </g>

        {/* 中心の核と、外側へ広がるパルスリング（公転しない） */}
        <circle cx="200" cy="200" r="6.5" fill="currentColor" />
        <circle
          cx="200"
          cy="200"
          r="13"
          stroke="currentColor"
          strokeWidth="1"
          className="animate-pulse-ring"
          style={spinStyle}
        />
        <circle
          cx="200"
          cy="200"
          r="13"
          stroke="currentColor"
          strokeWidth="1"
          className="animate-pulse-ring"
          style={{ ...spinStyle, animationDelay: "1.8s" }}
        />
      </svg>

      {/* 左下にスレートの薄い軌道（逆回転・冷色の対位法） */}
      <svg
        className="absolute -bottom-36 -left-28 h-[420px] w-[420px] text-slate2"
        viewBox="0 0 300 300"
        fill="none"
      >
        <g className="animate-spin-slower" style={spinStyle}>
          {[80, 130, 180].map((r, i) => (
            <circle
              key={r}
              cx="150"
              cy="150"
              r={r}
              stroke="currentColor"
              strokeWidth="0.7"
              opacity={0.18 - i * 0.035}
            />
          ))}
          <circle cx="150" cy="30" r="3.5" fill="currentColor" opacity="0.5" />
          <circle cx="280" cy="150" r="2.5" fill="currentColor" opacity="0.4" />
        </g>
      </svg>
    </div>
  );
}
