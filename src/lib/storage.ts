import type { DiagnosisState } from "../types/diagnosis";

const STORAGE_KEY = "shukatsu-battle-diagnosis-v1";

export function saveDiagnosis(state: DiagnosisState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // localStorageが使えない環境（プライベートブラウズ等）では保存しない
  }
}

export function loadDiagnosis(): DiagnosisState | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as DiagnosisState;
  } catch {
    return null;
  }
}

export function clearDiagnosis(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // noop
  }
}
