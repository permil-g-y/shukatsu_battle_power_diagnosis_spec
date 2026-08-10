import type { Rank } from "../types/diagnosis";

export function RankBadge({ rank }: { rank: Rank }) {
  return (
    <div className="rank-badge">
      <span className="rank-word">RANK</span>
      <span className="rank-letter">{rank}</span>
    </div>
  );
}
