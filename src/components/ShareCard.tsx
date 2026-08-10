import type { DiagnosisResult } from "../types/diagnosis";

/**
 * SNSシェアを想定した縦長カード（1080×1350相当の4:5比率）。
 * MVPでは画像生成せず、スクショ映えするDOMとして表示する。
 */
export function ShareCard({ result }: { result: DiagnosisResult }) {
  return (
    <div
      className="battle-card"
      style={{ aspectRatio: "4 / 5", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "28px 22px" }}
    >
      <div style={{ fontSize: 15, fontWeight: 800, letterSpacing: "0.08em" }}>
        就活戦闘力診断
      </div>

      <div>
        <div className="battle-label">BATTLE POWER</div>
        <div
          className="battle-number"
          style={{ fontSize: 84, textShadow: "0 0 24px rgba(255,243,107,0.55)" }}
        >
          {result.battlePower}
          <span style={{ fontSize: 22, opacity: 0.75 }}> / 100</span>
        </div>
        <div
          style={{
            display: "inline-block",
            marginTop: 8,
            padding: "6px 20px",
            borderRadius: 999,
            background: "var(--yellow)",
            color: "var(--text)",
            fontFamily: "var(--font-num)",
            fontWeight: 700,
            fontSize: 18,
          }}
        >
          RANK {result.rank}
        </div>
        <div style={{ marginTop: 14, fontSize: 19, fontWeight: 800 }}>
          {result.type.name}
        </div>
      </div>

      <div style={{ display: "flex", gap: 10 }}>
        <div
          className="boss-stat"
          style={{ background: "rgba(255,243,107,0.14)", borderColor: "rgba(255,243,107,0.5)" }}
        >
          <div className="stat-label">最大の武器</div>
          <div style={{ fontSize: 14, fontWeight: 800 }}>
            {result.strongest.label}
          </div>
          <div className="stat-value" style={{ color: "var(--yellow)" }}>
            {result.strongest.score}
          </div>
        </div>
        <div className="boss-stat">
          <div className="stat-label">最大の伸びしろ</div>
          <div style={{ fontSize: 14, fontWeight: 800 }}>
            {result.weakest.label}
          </div>
          <div className="stat-value">{result.weakest.score}</div>
        </div>
      </div>

      <div style={{ fontSize: 12.5, fontWeight: 700, opacity: 0.85, textAlign: "center" }}>
        あなたも戦闘力を測ってみる？
      </div>
    </div>
  );
}
