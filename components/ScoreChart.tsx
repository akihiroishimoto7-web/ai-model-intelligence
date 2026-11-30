interface Axis {
  label: string;
  value: number; // 0–100
}

interface ScoreChartProps {
  axes: Axis[];
  size?: number;
  /** 0–100 scale max. */
  max?: number;
}

const PAD_X = 52;

// Pure-SVG radar chart. No external dependencies, no animation —
// deterministic server-rendered output suitable for a research dashboard.
export function ScoreChart({ axes, size = 320, max = 100 }: ScoreChartProps) {
  const cx = size / 2;
  const cy = size / 2;
  const radius = size / 2 - 46;
  const n = axes.length;
  const rings = [0.25, 0.5, 0.75, 1];

  const angleFor = (i: number) => (Math.PI * 2 * i) / n - Math.PI / 2;

  const point = (i: number, r: number) => {
    const a = angleFor(i);
    return [cx + Math.cos(a) * r, cy + Math.sin(a) * r] as const;
  };

  const dataPoints = axes.map((ax, i) =>
    point(i, (Math.max(0, Math.min(max, ax.value)) / max) * radius)
  );
  const dataPath =
    dataPoints.map((p, i) => `${i === 0 ? "M" : "L"}${p[0]},${p[1]}`).join(" ") +
    " Z";

  return (
    <svg
      // 左右の項目名（「コスト効率」など）が端で切れないよう、横に余白を足す。
      viewBox={`${-PAD_X} 0 ${size + PAD_X * 2} ${size}`}
      width="100%"
      className="mx-auto block max-w-[360px]"
      role="img"
      aria-label="Score radar chart"
    >
      {/* concentric grid rings */}
      {rings.map((ring) => (
        <polygon
          key={ring}
          points={axes
            .map((_, i) => point(i, radius * ring).join(","))
            .join(" ")}
          fill="none"
          stroke="#e8e8ed"
          strokeWidth={1}
        />
      ))}

      {/* spokes */}
      {axes.map((_, i) => {
        const [x, y] = point(i, radius);
        return (
          <line
            key={i}
            x1={cx}
            y1={cy}
            x2={x}
            y2={y}
            stroke="#e8e8ed"
            strokeWidth={1}
          />
        );
      })}

      {/* data polygon */}
      <path
        d={dataPath}
        fill="rgba(188,90,56,0.14)"
        stroke="#BC5A38"
        strokeWidth={1.75}
        strokeLinejoin="round"
      />
      {dataPoints.map((p, i) => (
        <circle key={i} cx={p[0]} cy={p[1]} r={2.5} fill="#BC5A38" />
      ))}

      {/* axis labels */}
      {axes.map((ax, i) => {
        const [x, y] = point(i, radius + 18);
        const a = angleFor(i);
        const anchor =
          Math.abs(Math.cos(a)) < 0.3
            ? "middle"
            : Math.cos(a) > 0
            ? "start"
            : "end";
        return (
          <text
            key={i}
            x={x}
            y={y}
            textAnchor={anchor}
            dominantBaseline="middle"
            fontSize={10}
            fill="#6e6e73"
            className="font-sans"
          >
            {ax.label}
          </text>
        );
      })}
    </svg>
  );
}
