interface Props {
  answerKey: string;
  label: string;
  selected: boolean;
  onSelect: () => void;
}

export function AnswerButton({ answerKey, label, selected, onSelect }: Props) {
  return (
    <button
      type="button"
      className={`answer-card${selected ? " selected" : ""}`}
      onClick={onSelect}
    >
      <span className="answer-key">{answerKey}</span>
      <span>{label}</span>
    </button>
  );
}
