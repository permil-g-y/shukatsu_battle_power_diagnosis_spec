import { useState } from "react";
import {
  academicTypeOptions,
  gradeOptions,
  industryOptions,
  MAX_INDUSTRIES,
  stageOptions,
} from "../data/attributes";
import { track } from "../lib/analytics";
import type {
  AcademicType,
  Attributes as AttributesType,
  Grade,
  JobHuntStage,
} from "../types/diagnosis";
import { ProgressBar } from "../components/ProgressBar";

interface Props {
  onComplete: (attributes: AttributesType) => void;
  onBack: () => void;
}

export function Attributes({ onComplete, onBack }: Props) {
  const [step, setStep] = useState<1 | 2>(1);
  const [grade, setGrade] = useState<Grade | null>(null);
  const [academicType, setAcademicType] = useState<AcademicType | null>(null);
  const [industries, setIndustries] = useState<string[]>([]);
  const [stage, setStage] = useState<JobHuntStage | null>(null);

  const toggleIndustry = (industry: string) => {
    setIndustries((prev) => {
      if (prev.includes(industry)) {
        return prev.filter((i) => i !== industry);
      }
      if (prev.length >= MAX_INDUSTRIES) return prev;
      return [...prev, industry];
    });
  };

  const step1Done = grade !== null && academicType !== null;
  const step2Done = industries.length > 0 && stage !== null;

  const handleNext = () => {
    if (step === 1) {
      setStep(2);
      window.scrollTo({ top: 0 });
      return;
    }
    if (grade && academicType && stage) {
      track("attribute_completed", { grade, academicType, industries, stage });
      onComplete({ grade, academicType, industries, stage });
    }
  };

  return (
    <div className="page">
      <ProgressBar current={step} total={2} label="PROFILE" />

      {step === 1 ? (
        <>
          <div className="result-section">
            <span className="section-label">Q. GRADE</span>
            <h2 className="question-text" style={{ marginBottom: 16, marginTop: 6 }}>
              いまの学年を教えてください
            </h2>
            <div className="chip-grid">
              {gradeOptions.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  className={`chip${grade === opt.value ? " selected" : ""}`}
                  onClick={() => setGrade(opt.value)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="result-section">
            <span className="section-label">Q. TYPE</span>
            <h2 className="question-text" style={{ marginBottom: 16, marginTop: 6 }}>
              文系？理系？
            </h2>
            <div className="chip-grid">
              {academicTypeOptions.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  className={`chip${academicType === opt.value ? " selected" : ""}`}
                  onClick={() => setAcademicType(opt.value)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="result-section">
            <span className="section-label">Q. INDUSTRY</span>
            <h2 className="question-text" style={{ marginBottom: 6, marginTop: 6 }}>
              気になっている業界は？
            </h2>
            <p style={{ fontSize: 12.5, color: "var(--muted)", fontWeight: 700, marginBottom: 14 }}>
              最大{MAX_INDUSTRIES}つまで選べます（{industries.length}/
              {MAX_INDUSTRIES}）
            </p>
            <div className="chip-grid">
              {industryOptions.map((industry) => (
                <button
                  key={industry}
                  type="button"
                  className={`chip${industries.includes(industry) ? " selected" : ""}`}
                  onClick={() => toggleIndustry(industry)}
                >
                  {industry}
                </button>
              ))}
            </div>
          </div>

          <div className="result-section">
            <span className="section-label">Q. STAGE</span>
            <h2 className="question-text" style={{ marginBottom: 16, marginTop: 6 }}>
              今、就活はどこまで進んでる？
            </h2>
            <div className="answer-list">
              {stageOptions.map((opt, i) => (
                <button
                  key={opt.value}
                  type="button"
                  className={`answer-card${stage === opt.value ? " selected" : ""}`}
                  onClick={() => setStage(opt.value)}
                >
                  <span className="answer-key">{i + 1}</span>
                  <span>{opt.label}</span>
                </button>
              ))}
            </div>
          </div>
        </>
      )}

      <div style={{ marginTop: 22 }}>
        <button
          type="button"
          className="btn-ghost"
          onClick={() => {
            if (step === 2) {
              setStep(1);
              window.scrollTo({ top: 0 });
            } else {
              onBack();
            }
          }}
        >
          ← 戻る
        </button>
      </div>

      <div className="fixed-cta">
        <button
          type="button"
          className="btn-primary"
          disabled={step === 1 ? !step1Done : !step2Done}
          onClick={handleNext}
        >
          {step === 1 ? "次へ →" : "診断へ進む →"}
        </button>
      </div>
    </div>
  );
}
