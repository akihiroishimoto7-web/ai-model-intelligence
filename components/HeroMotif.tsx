/**
 * 抽象モチーフ：軌道アークと「モデルの星座」。
 * 知性（精緻な同心円）× 未来感（漂う点・自己描画する弧）× 芸術性（手描き風の不揃いな弧）を、
 * クレイ／スレートの暖色で表現する。装飾要素のため aria-hidden。
 * アニメは CSS のみ（JS不要）。prefers-reduced-motion は globals.css で抑制。
 */
const NODES: [number, number][] = [
  [200, 40],
  [310, 90],
  [360, 200],
  [248, 354],
  [60, 110],
  [40, 200],
];

export function HeroMotif() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <svg
        className="absolute -right-24 -top-28 h-[520px] w-[520px] text-accent animate-drift sm:-right-16"
        viewBox="0 0 400 400"
        fill="none"
      >
        {/* 同心の軌道 */}
        {[60, 110, 160, 200].map((r, i) => (
          <circle
            key={r}
            cx="200"
            cy="200"
            r={r}
            stroke="currentColor"
            strokeWidth={i === 1 ? 1.2 : 0.7}
            opacity={0.22 - i * 0.03}
          />
        ))}
        {/* 軌道上の弧（読み込み時に自己描画） */}
        <path
          d="M200 40 A160 160 0 0 1 360 200"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.5"
          pathLength={1}
          className="animate-draw"
          style={{ strokeDasharray: 1 }}
        />
        <path
          d="M40 200 A160 160 0 0 0 120 330"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.35"
          pathLength={1}
          className="animate-draw"
          style={{ strokeDasharray: 1, animationDelay: "0.4s" }}
        />
        {/* モデルを表す節点（位相をずらして瞬く） */}
        {NODES.map(([cx, cy], i) => (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r={i % 2 === 0 ? 4.5 : 3}
            fill="currentColor"
            className="animate-twinkle"
            style={{ animationDelay: `${i * 0.55}s` }}
          />
        ))}
        {/* 中心の核と、外側へ広がるパルスリング */}
        <circle cx="200" cy="200" r="6" fill="currentColor" />
        <circle
          cx="200"
          cy="200"
          r="13"
          stroke="currentColor"
          strokeWidth="1"
          className="animate-pulse-ring"
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
        />
        <circle
          cx="200"
          cy="200"
          r="13"
          stroke="currentColor"
          strokeWidth="1"
          className="animate-pulse-ring"
          style={{
            transformBox: "fill-box",
            transformOrigin: "center",
            animationDelay: "1.8s",
          }}
        />
      </svg>

      {/* 左下にスレートの薄い弧（冷色の対位法） */}
      <svg
        className="absolute -bottom-32 -left-24 h-[360px] w-[360px] text-slate2"
        viewBox="0 0 300 300"
        fill="none"
      >
        {[80, 130, 180].map((r, i) => (
          <circle
            key={r}
            cx="150"
            cy="150"
            r={r}
            stroke="currentColor"
            strokeWidth="0.7"
            opacity={0.16 - i * 0.03}
          />
        ))}
      </svg>
    </div>
  );
}
