import { useEffect, useState } from "react";
import type { AbilityScore } from "../types/diagnosis";

export function AbilityBar({ ability }: { ability: AbilityScore }) {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const timer = requestAnimationFrame(() => setWidth(ability.score));
    return () => cancelAnimationFrame(timer);
  }, [ability.score]);

  return (
    <div className="ability-row">
      <span className="ability-name">
        {ability.labelEn}
        <span className="ja">{ability.label}</span>
      </span>
      <div className="ability-track">
        <div className="ability-fill" style={{ width: `${width}%` }} />
      </div>
      <span className="ability-score">{ability.score}</span>
      <span className={`ability-grade grade-${ability.grade}`}>
        {ability.grade}
      </span>
    </div>
  );
}
