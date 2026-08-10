import type { AbilityScore } from "../types/diagnosis";
import { abilityLabels } from "../data/abilityTexts";

interface Props {
  abilities: AbilityScore[];
  size?: number;
}

/** 6角形レーダーチャート（SVG自作） */
export function AbilityRadar({ abilities, size = 320 }: Props) {
  const cx = size / 2;
  const cy = size / 2;
  const radius = size * 0.32;
  const levels = 5;

  const point = (index: number, ratio: number) => {
    const angle = (Math.PI * 2 * index) / 6 - Math.PI / 2;
    return {
      x: cx + Math.cos(angle) * radius * ratio,
      y: cy + Math.sin(angle) * radius * ratio,
    };
  };

  const gridPolygons = Array.from({ length: levels }, (_, level) => {
    const ratio = (level + 1) / levels;
    return Array.from({ length: 6 }, (_, i) => {
      const p = point(i, ratio);
      return `${p.x},${p.y}`;
    }).join(" ");
  });

  const valuePolygon = abilities
    .map((a, i) => {
      const p = point(i, Math.max(0.04, a.score / 100));
      return `${p.x},${p.y}`;
    })
    .join(" ");

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      style={{ maxWidth: "100%" }}
      role="img"
      aria-label="6能力レーダーチャート"
      className="radar-in"
    >
      <defs>
        <linearGradient id="radar-fill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="rgba(81,70,255,0.55)" />
          <stop offset="100%" stopColor="rgba(69,165,255,0.55)" />
        </linearGradient>
      </defs>

      {/* 5段階グリッド */}
      {gridPolygons.map((points, i) => (
        <polygon
          key={i}
          points={points}
          fill={i === levels - 1 ? "rgba(255,255,255,0.7)" : "none"}
          stroke="#D9D6FF"
          strokeWidth={i === levels - 1 ? 2 : 1.2}
        />
      ))}

      {/* 軸線 */}
      {Array.from({ length: 6 }, (_, i) => {
        const p = point(i, 1);
        return (
          <line
            key={i}
            x1={cx}
            y1={cy}
            x2={p.x}
            y2={p.y}
            stroke="#D9D6FF"
            strokeWidth={1.2}
          />
        );
      })}

      {/* 値ポリゴン */}
      <polygon
        points={valuePolygon}
        fill="url(#radar-fill)"
        stroke="#5146FF"
        strokeWidth={2.5}
        strokeLinejoin="round"
      />

      {/* 頂点マーカーとラベル */}
      {abilities.map((a, i) => {
        const p = point(i, Math.max(0.04, a.score / 100));
        const labelPos = point(i, 1.32);
        return (
          <g key={a.key}>
            <circle
              cx={p.x}
              cy={p.y}
              r={4.5}
              fill="#FFF36B"
              stroke="#24233A"
              strokeWidth={2}
            />
            <text
              x={labelPos.x}
              y={labelPos.y - 7}
              textAnchor="middle"
              fontFamily="'M PLUS Rounded 1c', sans-serif"
              fontWeight={800}
              fontSize={12}
              fill="#24233A"
            >
              {abilityLabels[a.key].short}
            </text>
            <text
              x={labelPos.x}
              y={labelPos.y + 9}
              textAnchor="middle"
              fontFamily="'Space Grotesk', sans-serif"
              fontWeight={700}
              fontSize={15}
              fill="#5146FF"
            >
              {a.score}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
