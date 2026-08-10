interface Props {
  current: number;
  total: number;
  label?: string;
}

export function ProgressBar({ current, total, label = "QUESTION" }: Props) {
  const percent = Math.round((current / total) * 100);
  return (
    <div>
      <div className="progress-head">
        <span className="progress-count">
          {label} {String(current).padStart(2, "0")} / {total}
        </span>
        <span className="progress-count">{percent}%</span>
      </div>
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}
