import type { Boss } from "../types/diagnosis";

interface Props {
  boss: Boss;
  battlePower: number;
}

export function BossCard({ boss, battlePower }: Props) {
  const gap = boss.recommended - battlePower;

  return (
    <div className="boss-card rise-in">
      <div
        className="battle-label"
        style={{ color: "var(--pink)", letterSpacing: "0.3em", fontFamily: "var(--font-num)", fontSize: 12, fontWeight: 700 }}
      >
        NEXT BOSS
      </div>
      <div style={{ fontSize: 28, fontWeight: 800, margin: "6px 0 2px" }}>
        {boss.name}
      </div>
      {boss.description && (
        <div style={{ fontSize: 13, opacity: 0.85 }}>{boss.description}</div>
      )}

      <div className="boss-vs-row">
        <div className="boss-stat">
          <div className="stat-label">推奨戦闘力</div>
          <div className="stat-value">{boss.recommended}</div>
        </div>
        <div className="boss-stat">
          <div className="stat-label">あなた</div>
          <div className="stat-value" style={{ color: "var(--yellow)" }}>
            {battlePower}
          </div>
        </div>
      </div>

      {gap > 0 ? (
        <div className="boss-gap">
          あと {gap} POWER。
          <br />
          弱点を1つ改善すれば十分射程圏。
        </div>
      ) : (
        <div className="boss-gap">
          推奨戦闘力クリア。
          <br />
          あとは企業ごとの攻略精度を上げよう。
        </div>
      )}
    </div>
  );
}
