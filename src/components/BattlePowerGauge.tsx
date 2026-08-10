import { useEffect, useRef, useState } from "react";

interface Props {
  /** null のときは TOP 用の "???" 表示 */
  value: number | null;
  size?: number;
}

const NODE_LABELS = ["SELF", "COMPANY", "ES", "INTERVIEW", "ACTION", "AI"];

/** 0 → value まで1.2秒でカウントアップ */
function useCountUp(target: number | null, duration = 1200): number {
  const [display, setDisplay] = useState(0);
  const rafRef = useRef(0);

  useEffect(() => {
    if (target === null) return;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(target * eased));
      if (t < 1) rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [target, duration]);

  return target === null ? 0 : display;
}

export function BattlePowerGauge({ value, size = 280 }: Props) {
  const display = useCountUp(value);
  const cx = size / 2;
  const cy = size / 2;
  const rOuter = size * 0.46;
  const rProgress = size * 0.4;
  const rInner = size * 0.31;

  const progress = value === null ? 0 : display / 100;
  const circumference = 2 * Math.PI * rProgress;
  const glowStrong = value !== null && value >= 80;
  const showStars = value !== null && value >= 90;

  const nodes = NODE_LABELS.map((label, i) => {
    const angle = (Math.PI * 2 * i) / 6 - Math.PI / 2;
    return {
      label,
      x: cx + Math.cos(angle) * rOuter,
      y: cy + Math.sin(angle) * rOuter,
      lx: cx + Math.cos(angle) * (rOuter + 16),
      ly: cy + Math.sin(angle) * (rOuter + 16),
      active: value !== null && progress * 6 >= i + 0.5,
    };
  });

  return (
    <svg
      width={size}
      height={size}
      viewBox={`-24 -24 ${size + 48} ${size + 48}`}
      style={{ overflow: "visible", maxWidth: "100%" }}
      role="img"
      aria-label={value === null ? "戦闘力 未測定" : `戦闘力 ${value}`}
    >
      <defs>
        <linearGradient id="core-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#4C3DFF" />
          <stop offset="100%" stopColor="#1D8FFF" />
        </linearGradient>
        <linearGradient id="ring-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF36B" />
          <stop offset="100%" stopColor="#45A5FF" />
        </linearGradient>
        <filter id="soft-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation={glowStrong ? 7 : 4} result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* 外周リング（目盛り） */}
      <circle
        cx={cx}
        cy={cy}
        r={rOuter}
        fill="none"
        stroke="#D9D6FF"
        strokeWidth={3}
        strokeDasharray="2 7"
      />

      {/* 進捗リングの下地 */}
      <circle
        cx={cx}
        cy={cy}
        r={rProgress}
        fill="none"
        stroke="rgba(81,70,255,0.15)"
        strokeWidth={10}
      />

      {/* 進捗リング */}
      <circle
        cx={cx}
        cy={cy}
        r={rProgress}
        fill="none"
        stroke="url(#ring-grad)"
        strokeWidth={10}
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={circumference * (1 - progress)}
        transform={`rotate(-90 ${cx} ${cy})`}
        filter="url(#soft-glow)"
      />

      {/* 内側の3重目リング */}
      <circle
        cx={cx}
        cy={cy}
        r={rInner + 8}
        fill="none"
        stroke="#D9D6FF"
        strokeWidth={1.5}
      />

      {/* コア本体 */}
      <circle
        cx={cx}
        cy={cy}
        r={rInner}
        fill="url(#core-grad)"
        stroke="#24233A"
        strokeWidth={3}
        filter={glowStrong ? "url(#soft-glow)" : undefined}
      />
      <circle
        cx={cx}
        cy={cy - rInner * 0.35}
        r={rInner * 0.55}
        fill="rgba(255,255,255,0.12)"
      />

      {/* 稲妻 */}
      <path
        d={`M ${cx - 8} ${cy - rInner - 20} l 10 0 l -6 10 l 9 0 l -14 16 l 5 -12 l -8 0 z`}
        fill="#FFF36B"
        stroke="#24233A"
        strokeWidth={1.5}
        strokeLinejoin="round"
      />

      {/* 中央の数字 */}
      <text
        x={cx}
        y={cy + 2}
        textAnchor="middle"
        dominantBaseline="middle"
        fontFamily="'Space Grotesk', sans-serif"
        fontWeight={700}
        fontSize={value === null ? size * 0.19 : size * 0.23}
        fill="#FFFFFF"
        style={{ letterSpacing: value === null ? "0.05em" : 0 }}
      >
        {value === null ? "???" : display}
      </text>
      <text
        x={cx}
        y={cy + rInner * 0.52}
        textAnchor="middle"
        fontFamily="'Space Grotesk', sans-serif"
        fontWeight={700}
        fontSize={size * 0.05}
        letterSpacing="0.3em"
        fill="rgba(255,255,255,0.85)"
      >
        POWER
      </text>

      {/* 光る6ノードとラベル */}
      {nodes.map((n) => (
        <g key={n.label}>
          <circle
            cx={n.x}
            cy={n.y}
            r={6}
            fill={n.active ? "#FFF36B" : "#FFFFFF"}
            stroke="#24233A"
            strokeWidth={2}
            filter={n.active ? "url(#soft-glow)" : undefined}
          />
          <text
            x={n.lx}
            y={n.ly}
            textAnchor="middle"
            dominantBaseline="middle"
            fontFamily="'Space Grotesk', sans-serif"
            fontWeight={700}
            fontSize={9}
            letterSpacing="0.1em"
            fill="#77748F"
          >
            {n.label}
          </text>
        </g>
      ))}

      {/* 90以上で星の粒子 */}
      {showStars &&
        [
          { x: cx - rOuter * 0.75, y: cy - rOuter * 0.62, s: 7 },
          { x: cx + rOuter * 0.8, y: cy - rOuter * 0.35, s: 5 },
          { x: cx + rOuter * 0.55, y: cy + rOuter * 0.75, s: 6 },
          { x: cx - rOuter * 0.85, y: cy + rOuter * 0.45, s: 4 },
        ].map((star, i) => (
          <path
            key={i}
            d={`M ${star.x} ${star.y - star.s} L ${star.x + star.s * 0.3} ${
              star.y - star.s * 0.3
            } L ${star.x + star.s} ${star.y} L ${star.x + star.s * 0.3} ${
              star.y + star.s * 0.3
            } L ${star.x} ${star.y + star.s} L ${star.x - star.s * 0.3} ${
              star.y + star.s * 0.3
            } L ${star.x - star.s} ${star.y} L ${star.x - star.s * 0.3} ${
              star.y - star.s * 0.3
            } Z`}
            fill="#FFF36B"
            stroke="#24233A"
            strokeWidth={1}
          >
            <animate
              attributeName="opacity"
              values="1;0.2;1"
              dur={`${1.2 + i * 0.4}s`}
              repeatCount="indefinite"
            />
          </path>
        ))}
    </svg>
  );
}
