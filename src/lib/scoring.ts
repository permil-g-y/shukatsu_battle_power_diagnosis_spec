import { questions } from "../data/questions";
import type {
  AbilityGrade,
  AbilityKey,
  AbilityScores,
  Grade,
  JobHuntStage,
  Rank,
} from "../types/diagnosis";
import { rankTable } from "../data/abilityTexts";

export const abilityWeights: Record<AbilityKey, number> = {
  selfAnalysis: 0.15,
  companyResearch: 0.15,
  es: 0.2,
  interview: 0.2,
  action: 0.15,
  ai: 0.15,
};

const gradeMultipliers: Record<Grade, number> = {
  u1: 1.35,
  u2: 1.2,
  u3: 1.0,
  u4: 0.9,
  m1: 1.0,
  m2: 0.9,
  other: 1.0,
};

function average(values: number[]): number {
  if (values.length === 0) return 0;
  return values.reduce((a, b) => a + b, 0) / values.length;
}

function clamp(score: number): number {
  return Math.round(Math.max(0, Math.min(100, score)));
}

/** answers: questionId -> answerId */
export function calculateAbilityScores(
  answers: Record<string, string>,
  grade: Grade,
  stage: JobHuntStage
): AbilityScores {
  const byCategory: Record<AbilityKey, number[]> = {
    selfAnalysis: [],
    companyResearch: [],
    es: [],
    interview: [],
    action: [],
    ai: [],
  };

  for (const q of questions) {
    const answerId = answers[q.id];
    const answer = q.answers.find((a) => a.id === answerId);
    byCategory[q.category].push(answer ? answer.score : 0);
  }

  const baseAction = average(byCategory.action);

  // 行動力の学年補正。選考が進んでいる場合は係数を最大1.0に制限する
  let multiplier = gradeMultipliers[grade];
  if (stage === "interview" || stage === "final" || stage === "offer") {
    multiplier = Math.min(multiplier, 1.0);
  }

  return {
    selfAnalysis: clamp(average(byCategory.selfAnalysis)),
    companyResearch: clamp(average(byCategory.companyResearch)),
    es: clamp(average(byCategory.es)),
    interview: clamp(average(byCategory.interview)),
    action: clamp(Math.min(100, baseAction * multiplier)),
    ai: clamp(average(byCategory.ai)),
  };
}

export function calculateBattlePower(scores: AbilityScores): number {
  const total =
    scores.selfAnalysis * abilityWeights.selfAnalysis +
    scores.companyResearch * abilityWeights.companyResearch +
    scores.es * abilityWeights.es +
    scores.interview * abilityWeights.interview +
    scores.action * abilityWeights.action +
    scores.ai * abilityWeights.ai;
  return Math.round(total);
}

export function getRank(battlePower: number): { rank: Rank; label: string } {
  const row = rankTable.find((r) => battlePower >= r.min) ?? rankTable[rankTable.length - 1];
  return { rank: row.rank, label: row.label };
}

export function getAbilityGrade(score: number): AbilityGrade {
  if (score >= 85) return "S";
  if (score >= 70) return "A";
  if (score >= 55) return "B";
  if (score >= 35) return "C";
  return "D";
}
