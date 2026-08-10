interface Props {
  onStart: () => void;
  onBack: () => void;
}

const abilities = [
  { icon: "🔍", label: "自己分析力" },
  { icon: "🏢", label: "企業攻略力" },
  { icon: "✍️", label: "ES力" },
  { icon: "🎤", label: "面接力" },
  { icon: "🔥", label: "行動力" },
  { icon: "🤖", label: "AI就活力" },
];

export function Guide({ onStart, onBack }: Props) {
  return (
    <div className="page" style={{ textAlign: "center", alignItems: "center" }}>
      <div style={{ marginTop: 24 }}>
        <span className="badge">📋 診断のルール</span>
      </div>

      <h1 style={{ fontSize: 27, fontWeight: 800, lineHeight: 1.45, margin: "18px 0 10px" }}>
        ここから24問。
        <br />
        直感で答えてOK！
      </h1>

      <p className="home-sub" style={{ marginBottom: 24 }}>
        「盛らずに」今の状態で答えるほど、
        <br />
        診断の精度が上がります。
      </p>

      <div className="card" style={{ width: "100%", textAlign: "left" }}>
        <span className="section-label">6 ABILITIES</span>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 10,
            marginTop: 12,
          }}
        >
          {abilities.map((a) => (
            <div
              key={a.label}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                padding: "10px 12px",
                borderRadius: 14,
                background: "var(--bg)",
                border: "2px solid var(--line)",
                fontSize: 13.5,
                fontWeight: 800,
              }}
            >
              <span style={{ fontSize: 18 }}>{a.icon}</span>
              {a.label}
            </div>
          ))}
        </div>
        <p style={{ fontSize: 12.5, color: "var(--muted)", fontWeight: 700, marginTop: 14 }}>
          この6能力を測って、総合「就活戦闘力」を100点満点で算出します。
        </p>
      </div>

      <div style={{ marginTop: 22 }}>
        <button type="button" className="btn-ghost" onClick={onBack}>
          ← 戻る
        </button>
      </div>

      <div className="fixed-cta">
        <button type="button" className="btn-primary" onClick={onStart}>
          診断スタート ⚔️
        </button>
        <p className="note">所要時間 約3分</p>
      </div>
    </div>
  );
}
