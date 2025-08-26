type Point = { x: number; y: number };

function pathFrom(points: Point[]) {
  if (!points.length) return "";
  return points.map((p, i) => `${i ? "L" : "M"} ${p.x},${p.y}`).join(" ");
}

type Series = { label: string; color: string; values: number[] };

type LineChartProps = {
  labels: string[];
  series: Series[];
  height?: number;
};

export default function LineChart({ labels, series, height = 220 }: LineChartProps) {
  const width = 680;
  const padding = 28;

  const max = Math.max(1, ...series.flatMap((s) => s.values));
  const colW = (width - padding * 2) / Math.max(1, labels.length - 1);

  const toPts = (values: number[]) =>
    values.map((v, idx) => ({
      x: padding + idx * colW,
      y: padding + (height - padding * 2) * (1 - v / max),
    }));

  return (
    <div className="rounded-xl bg-[#0b1220] ring-1 ring-white/10 p-4">
      <div className="text-sm font-medium mb-3">Reservation Statistics</div>
      <svg width="100%" viewBox={`0 0 ${width} ${height}`} className="overflow-visible">
        {/* grid */}
        <g stroke="rgba(255,255,255,0.08)">
          {[0, 0.25, 0.5, 0.75, 1].map((t) => (
            <line
              key={t}
              x1={padding}
              x2={width - padding}
              y1={padding + (height - padding * 2) * t}
              y2={padding + (height - padding * 2) * t}
            />
          ))}
        </g>

        {/* series */}
        {series.map((s) => {
          const pts = toPts(s.values);
          return (
            <g key={s.label}>
              <path d={pathFrom(pts)} fill="none" stroke={s.color} strokeWidth={2} />
              {pts.map((p, i) => (
                <circle key={i} cx={p.x} cy={p.y} r={3} fill={s.color} />
              ))}
            </g>
          );
        })}

        {/* x labels */}
        {labels.map((l, i) => (
          <text
            key={l + i}
            x={padding + i * colW}
            y={height - 2}
            textAnchor="middle"
            className="fill-gray-400 text-[10px]"
          >
            {l}
          </text>
        ))}
      </svg>

      {/* legend */}
      <div className="mt-3 flex items-center gap-6 text-xs text-gray-300">
        {series.map((s) => (
          <div key={s.label} className="flex items-center gap-2">
            <span className="inline-block h-2 w-4 rounded-sm" style={{ background: s.color }} />
            {s.label}
          </div>
        ))}
      </div>
    </div>
  );
}
