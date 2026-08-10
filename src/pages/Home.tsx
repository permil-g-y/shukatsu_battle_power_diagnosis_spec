import { BattlePowerGauge } from "../components/BattlePowerGauge";
import { track } from "../lib/analytics";

interface Props {
  hasSavedResult: boolean;
  onStart: () => void;
  onShowResult: () => void;
}

interface Sticker {
  label: string;
  position: React.CSSProperties;
  rotation: string;
  background: string;
  color?: string;
}

const stickers: Sticker[] = [
  { label: "ES", position: { top: "2%", left: "4%" }, rotation: "-8deg", background: "var(--yellow)" },
  { label: "面接", position: { top: "12%", right: "2%" }, rotation: "6deg", background: "var(--pink)", color: "#fff" },
  { label: "自己分析", position: { bottom: "18%", left: "0%" }, rotation: "-6deg", background: "var(--mint)" },
  { label: "AI", position: { bottom: "4%", right: "8%" }, rotation: "8deg", background: "var(--primary)", color: "#fff" },
  { label: "企業研究", position: { top: "45%", right: "-2%" }, rotation: "4deg", background: "var(--blue)", color: "#fff" },
  { label: "行動力", position: { top: "40%", left: "-2%" }, rotation: "-5deg", background: "#fff" },
];

export function Home({ hasSavedResult, onStart, onShowResult }: Props) {
  const handleStart = () => {
    track("diagnosis_started");
    onStart();
  };

  return (
    <div className="page" style={{ alignItems: "center", textAlign: "center" }}>
      <div style={{ marginTop: 18 }}>
        <span className="badge">⚡ 完全無料・約3分</span>
      </div>

      <h1 className="home-hero-title">
        あなたの
        <br />
        <span className="accent">就活戦闘力</span>、
        <br />
        測ってみる？
      </h1>

      <p className="home-sub">
        24問に答えるだけ。
        <br />
        今の強み・弱み・内定までの攻略ルートを診断します。
      </p>

      <div className="home-core-wrap">
        {stickers.map((s) => (
          <div key={s.label} className="floating-sticker" style={s.position}>
            <span
              className="sticker"
              style={
                {
                  background: s.background,
                  color: s.color,
                  "--rot": s.rotation,
                } as React.CSSProperties
              }
            >
              {s.label}
            </span>
          </div>
        ))}
        <BattlePowerGauge value={null} size={270} />
      </div>

      <div
        className="card"
        style={{ width: "100%", padding: "14px 18px", fontFamily: "var(--font-num)", fontSize: 12, textAlign: "left", color: "var(--muted)", letterSpacing: "0.08em" }}
      >
        <div style={{ color: "var(--primary)", fontWeight: 700, marginBottom: 6 }}>
          SHUKATSU BATTLE POWER&nbsp;&nbsp;Lv.???
        </div>
        {["SELF ANALYSIS", "COMPANY", "ES", "INTERVIEW", "ACTION", "AI"].map(
          (label) => (
            <div
              key={label}
              style={{ display: "flex", justifyContent: "space-between", padding: "2px 0" }}
            >
              <span>{label}</span>
              <span>???</span>
            </div>
          )
        )}
      </div>

      {hasSavedResult && (
        <button
          type="button"
          className="btn-ghost"
          style={{ marginTop: 18 }}
          onClick={onShowResult}
        >
          前回の診断結果を見る →
        </button>
      )}

      <div className="fixed-cta">
        <button type="button" className="btn-primary" onClick={handleStart}>
          無料で戦闘力を測る →
        </button>
        <p className="note">登録不要で診断できます</p>
      </div>
    </div>
  );
}
