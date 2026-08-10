import { useEffect, useRef, useState } from "react";
import type { DiagnosisResult } from "../types/diagnosis";
import type { Attributes } from "../types/diagnosis";
import { track } from "../lib/analytics";

interface Props {
  result: DiagnosisResult;
  attributes: Attributes;
}

export function LineCTA({ result, attributes }: Props) {
  const [showModal, setShowModal] = useState(false);
  const [viewed, setViewed] = useState(false);
  const [pulse, setPulse] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const lineUrl = import.meta.env.VITE_LINE_URL as string | undefined;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setPulse(true);
          if (!viewed) {
            setViewed(true);
            track("line_cta_viewed", {
              battlePower: result.battlePower,
              rank: result.rank,
            });
          }
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [viewed, result]);

  const handleClick = () => {
    track("line_cta_clicked", {
      battlePower: result.battlePower,
      rank: result.rank,
      type: result.type.name,
      weakestAbility: result.weakest.key,
      grade: attributes.grade,
      stage: attributes.stage,
    });

    if (lineUrl) {
      window.open(lineUrl, "_blank", "noopener,noreferrer");
    } else {
      setShowModal(true);
    }
  };

  return (
    <div ref={ref} className="cta-card">
      <div className="section-label">SPECIAL REPORT</div>
      <h2 className="cta-title">
        ここから戦闘力を
        <br />
        最短で+10する。
      </h2>
      <p style={{ fontSize: 13.5, fontWeight: 700 }}>
        あなたの診断結果をもとに、
      </p>
      <ul className="cta-list">
        <li>今週やるべき就活タスク</li>
        <li>弱点別の攻略方法</li>
        <li>AIで就活を効率化する方法</li>
        <li>ES / 面接の改善テンプレート</li>
      </ul>
      <p style={{ fontSize: 13.5, fontWeight: 800, marginBottom: 16 }}>
        をまとめた「あなた専用 就活攻略レポート」
        <br />
        を無料でLINEに送ります。
      </p>
      <button
        type="button"
        className={`btn-primary${pulse ? " pulse" : ""}`}
        style={{ background: "#06C755" }}
        onClick={handleClick}
      >
        無料で攻略レポートを受け取る →
      </button>
      <p style={{ fontSize: 11, color: "var(--muted)", marginTop: 10 }}>
        無料 / いつでも解除できます
      </p>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div style={{ fontSize: 34, marginBottom: 10 }}>🔧</div>
            <p style={{ fontWeight: 800, marginBottom: 8 }}>デモモード</p>
            <p style={{ fontSize: 13.5, color: "var(--muted)", marginBottom: 18 }}>
              LINE URLを設定するとここから遷移します
            </p>
            <button
              type="button"
              className="btn-primary"
              onClick={() => setShowModal(false)}
            >
              閉じる
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
