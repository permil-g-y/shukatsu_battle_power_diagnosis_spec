import { useEffect, useState } from "react";

interface Props {
  onDone: () => void;
}

const messages = [
  "あなたの回答を分析中...",
  "6つの能力を計算しています",
  "次のBOSSを探索中...",
  "診断完了！",
];

/** 回答完了後、約2.4秒の演出を挟んでから結果へ */
export function Calculating({ onDone }: Props) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timers = [
      window.setTimeout(() => setStep(1), 600),
      window.setTimeout(() => setStep(2), 1200),
      window.setTimeout(() => setStep(3), 1800),
      window.setTimeout(() => onDone(), 2400),
    ];
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [onDone]);

  const percent = [15, 45, 78, 100][step];

  return (
    <div className="calc-page">
      <div style={{ fontSize: 44 }}>{step === 3 ? "🎉" : "⚔️"}</div>
      <div className="calc-message" key={step}>
        {messages[step]}
      </div>
      <div className="calc-track">
        <div className="calc-fill" style={{ width: `${percent}%` }} />
      </div>
      <div
        style={{
          fontFamily: "var(--font-num)",
          fontWeight: 700,
          fontSize: 13,
          letterSpacing: "0.2em",
          color: "var(--primary)",
        }}
      >
        ANALYZING... {percent}%
      </div>
    </div>
  );
}
