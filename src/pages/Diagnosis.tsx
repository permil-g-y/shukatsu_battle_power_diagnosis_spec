import { useState } from "react";
import { AnswerButton } from "../components/AnswerButton";
import { ProgressBar } from "../components/ProgressBar";
import { questions } from "../data/questions";
import { abilityLabels } from "../data/abilityTexts";
import { track } from "../lib/analytics";

interface Props {
  initialAnswers: Record<string, string>;
  onComplete: (answers: Record<string, string>) => void;
  onBack: () => void;
}

const categoryStickers: Record<string, string> = {
  selfAnalysis: "var(--mint)",
  companyResearch: "var(--blue)",
  es: "var(--yellow)",
  interview: "var(--pink)",
  action: "var(--primary-light)",
  ai: "var(--primary)",
};

const categoryTextColors: Record<string, string> = {
  selfAnalysis: "var(--text)",
  companyResearch: "#fff",
  es: "var(--text)",
  interview: "#fff",
  action: "#fff",
  ai: "#fff",
};

export function Diagnosis({ initialAnswers, onComplete, onBack }: Props) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>(initialAnswers);
  const [locked, setLocked] = useState(false);

  const question = questions[index];
  const selectedAnswerId = answers[question.id];

  const handleSelect = (answerId: string) => {
    if (locked) return;
    setLocked(true);

    const nextAnswers = { ...answers, [question.id]: answerId };
    setAnswers(nextAnswers);

    const answer = question.answers.find((a) => a.id === answerId);
    track("question_answered", {
      questionId: question.id,
      category: question.category,
      answerId,
      score: answer?.score ?? 0,
    });

    // 0.2秒後に次の質問へ
    window.setTimeout(() => {
      setLocked(false);
      if (index < questions.length - 1) {
        setIndex(index + 1);
        window.scrollTo({ top: 0 });
      } else {
        onComplete(nextAnswers);
      }
    }, 220);
  };

  const handleBack = () => {
    if (index > 0) {
      setIndex(index - 1);
      window.scrollTo({ top: 0 });
    } else {
      onBack();
    }
  };

  return (
    <div className="page" key={question.id}>
      <ProgressBar current={index + 1} total={questions.length} />

      <span
        className="sticker question-category"
        style={{
          background: categoryStickers[question.category],
          color: categoryTextColors[question.category],
          "--rot": "-2deg",
        } as React.CSSProperties}
      >
        {abilityLabels[question.category].en} / {abilityLabels[question.category].ja}
      </span>

      <h2 className="question-text">{question.question}</h2>

      <div className="answer-list">
        {question.answers.map((answer) => (
          <AnswerButton
            key={answer.id}
            answerKey={answer.id}
            label={answer.label}
            selected={selectedAnswerId === answer.id}
            onSelect={() => handleSelect(answer.id)}
          />
        ))}
      </div>

      <div style={{ marginTop: 26 }}>
        <button type="button" className="btn-ghost" onClick={handleBack}>
          ← 前の質問へ
        </button>
      </div>
    </div>
  );
}
