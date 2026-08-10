import { useEffect, useRef, useState } from "react";
import type { DiagnosisResult } from "../types/diagnosis";
import { RankBadge } from "./RankBadge";

/** 0 → 値まで1.2秒カウントアップ */
function useCountUp(target: number, duration = 1200): number {
  const [display, setDisplay] = useState(0);
  const rafRef = useRef(0);

  useEffect(() => {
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

  return display;
}

export function ResultHero({ result }: { result: DiagnosisResult }) {
  const display = useCountUp(result.battlePower);

  return (
    <div className="battle-card">
      <div className="battle-label">SHUKATSU BATTLE POWER</div>
      <div className="battle-number-wrap">
        <div className="battle-number-glow" />
        <div className="battle-number">{display}</div>
      </div>
      <div className="battle-denominator">/ 100</div>
      <div>
        <RankBadge rank={result.rank} />
      </div>
      <div>
        <span className="rank-label-text">{result.rankLabel}</span>
      </div>
    </div>
  );
}
