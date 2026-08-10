import { useEffect, useState } from "react";
import { AbilityBar } from "../components/AbilityBar";
import { AbilityRadar } from "../components/AbilityRadar";
import { BattlePowerGauge } from "../components/BattlePowerGauge";
import { BossCard } from "../components/BossCard";
import { LineCTA } from "../components/LineCTA";
import { ResultHero } from "../components/ResultHero";
import { ShareCard } from "../components/ShareCard";
import { track } from "../lib/analytics";
import type { Attributes, DiagnosisResult } from "../types/diagnosis";

interface Props {
  result: DiagnosisResult;
  attributes: Attributes;
  onRetry: () => void;
}

export function Result({ result, attributes, onRetry }: Props) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    track("result_viewed", {
      battlePower: result.battlePower,
      rank: result.rank,
      type: result.type.name,
    });
    window.scrollTo({ top: 0 });
    // resultが変わったときのみ送信する
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [result.battlePower]);

  const shareText = `【就活戦闘力診断】\n私の就活戦闘力は ${result.battlePower}/100（RANK ${result.rank}）\nタイプ: ${result.type.name}\n最大の武器: ${result.strongest.label} ${result.strongest.score}\n最大の伸びしろ: ${result.weakest.label} ${result.weakest.score}\n\nあなたも戦闘力を測ってみる？`;

  const handleShare = async () => {
    track("share_clicked", {
      battlePower: result.battlePower,
      rank: result.rank,
    });
    if (navigator.share) {
      try {
        await navigator.share({
          title: "就活戦闘力診断",
          text: shareText,
          url: window.location.href,
        });
        return;
      } catch {
        // キャンセル時などはフォールバックへ
      }
    }
    try {
      await navigator.clipboard.writeText(
        `${shareText}\n${window.location.href}`
      );
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard不可の環境では何もしない
    }
  };

  const handleRetry = () => {
    track("retry_clicked");
    onRetry();
  };

  const [commentTitle, ...commentBody] = result.rankComment.split("\n");

  return (
    <div className="page">
      {/* SECTION 1: HERO */}
      <div className="section-label" style={{ textAlign: "center", marginBottom: 10 }}>
        YOUR BATTLE POWER
      </div>
      <ResultHero result={result} />

      {/* SECTION 2: 戦闘力コア */}
      <div className="result-section" style={{ textAlign: "center" }}>
        <span className="section-label">POWER CORE</span>
        <div style={{ display: "flex", justifyContent: "center", marginTop: 6 }}>
          <BattlePowerGauge value={result.battlePower} size={280} />
        </div>
      </div>

      {/* 総評 */}
      <div className="result-section">
        <div className="card">
          <span className="section-label">OVERALL</span>
          <h3 style={{ fontSize: 18, fontWeight: 800, margin: "8px 0 6px" }}>
            {commentTitle}
          </h3>
          <p style={{ fontSize: 13.5, color: "var(--muted)" }}>
            {commentBody.join("")}
          </p>
        </div>
      </div>

      {/* レーダーチャート */}
      <div className="result-section" style={{ textAlign: "center" }}>
        <span className="section-label">ABILITY RADAR</span>
        <div className="card" style={{ marginTop: 10, padding: "8px 4px" }}>
          <AbilityRadar abilities={result.abilities} size={330} />
        </div>
      </div>

      {/* ステータス一覧 */}
      <div className="result-section">
        <span className="section-label">STATUS</span>
        <div className="card" style={{ marginTop: 10 }}>
          {result.abilities.map((a) => (
            <AbilityBar key={a.key} ability={a} />
          ))}
        </div>
      </div>

      {/* 就活タイプ */}
      <div className="result-section">
        <span className="section-label">YOUR TYPE</span>
        <div className="type-card rise-in">
          <div style={{ fontSize: 34 }}>🎮</div>
          <div className="type-name">{result.type.name}</div>
          <p style={{ fontSize: 13.5, color: "var(--muted)", fontWeight: 700 }}>
            {result.type.description}
          </p>
          <span className="type-catch">{result.type.catchphrase}</span>
        </div>
      </div>

      {/* 強み / 弱み */}
      <div className="result-section">
        <span className="section-label">STRENGTH / WEAKNESS</span>
        <div className="sw-grid" style={{ marginTop: 10 }}>
          <div className="sw-card strong">
            <div className="sw-tag">⚔️ 最大の武器</div>
            <div className="sw-name">{result.strongest.label}</div>
            <div className="sw-score">{result.strongest.score}</div>
          </div>
          <div className="sw-card weak">
            <div className="sw-tag">🌱 最大の伸びしろ</div>
            <div className="sw-name">{result.weakest.label}</div>
            <div className="sw-score">{result.weakest.score}</div>
          </div>
        </div>
      </div>

      {/* 6能力詳細 */}
      <div className="result-section">
        <span className="section-label">ABILITY DETAIL</span>
        <div className="card" style={{ marginTop: 10 }}>
          {result.abilityDescriptions.map((d) => {
            const ability = result.abilities.find((a) => a.key === d.key)!;
            return (
              <div key={d.key} className="detail-block">
                <div className="detail-head">
                  <span className="detail-title">
                    {d.label}「{d.title}」
                  </span>
                  <span className={`ability-grade grade-${ability.grade}`}>
                    {ability.grade}
                  </span>
                </div>
                <p className="detail-body">{d.body}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* NEXT BOSS */}
      <div className="result-section">
        <span className="section-label">NEXT BOSS</span>
        <BossCard boss={result.boss} battlePower={result.battlePower} />
      </div>

      {/* 今やるべき3つ */}
      <div className="result-section">
        <span className="section-label">NEXT ACTIONS</span>
        <h3 style={{ fontSize: 19, fontWeight: 800, margin: "6px 0 14px" }}>
          今やるべき3つ
        </h3>
        {result.nextActions.map((action, i) => (
          <div key={action} className="todo-item">
            <span className="todo-num">{i + 1}</span>
            <span>{action}</span>
          </div>
        ))}
      </div>

      {/* LINE CTA */}
      <div className="result-section">
        <LineCTA result={result} attributes={attributes} />
      </div>

      {/* シェアカード */}
      <div className="result-section">
        <span className="section-label">SHARE</span>
        <div style={{ marginTop: 10 }}>
          <ShareCard result={result} />
        </div>
        <div className="share-actions">
          <button type="button" className="btn-primary btn-yellow" onClick={handleShare}>
            {copied ? "コピーしました！ ✅" : "結果をシェア 📣"}
          </button>
          <button type="button" className="btn-ghost" onClick={handleRetry}>
            🔁 もう一度診断する
          </button>
        </div>
      </div>
    </div>
  );
}
