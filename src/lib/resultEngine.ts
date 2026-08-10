import {
  abilityLabels,
  getAbilityText,
  nextActionsByWeakest,
  rankComments,
} from "../data/abilityTexts";
import { getBossByStage } from "../data/bosses";
import { jobTypes } from "../data/jobTypes";
import type {
  AbilityKey,
  AbilityScore,
  AbilityScores,
  Attributes,
  DiagnosisResult,
  JobHuntType,
} from "../types/diagnosis";
import {
  calculateAbilityScores,
  calculateBattlePower,
  getAbilityGrade,
  getRank,
} from "./scoring";

// 同点時の優先順位（選考への影響が大きい順）。強み・弱みとも共通
const tieBreakPriority: AbilityKey[] = [
  "interview",
  "es",
  "selfAnalysis",
  "companyResearch",
  "action",
  "ai",
];

function toAbilityScoreList(scores: AbilityScores): AbilityScore[] {
  return (Object.keys(abilityLabels) as AbilityKey[]).map((key) => ({
    key,
    label: abilityLabels[key].ja,
    labelEn: abilityLabels[key].en,
    score: scores[key],
    grade: getAbilityGrade(scores[key]),
  }));
}

function getStrongest(abilities: AbilityScore[]): AbilityScore {
  const max = Math.max(...abilities.map((a) => a.score));
  const candidates = abilities.filter((a) => a.score === max);
  return pickByPriority(candidates);
}

function getWeakest(abilities: AbilityScore[]): AbilityScore {
  const min = Math.min(...abilities.map((a) => a.score));
  const candidates = abilities.filter((a) => a.score === min);
  return pickByPriority(candidates);
}

function pickByPriority(candidates: AbilityScore[]): AbilityScore {
  for (const key of tieBreakPriority) {
    const found = candidates.find((a) => a.key === key);
    if (found) return found;
  }
  return candidates[0];
}

function getJobHuntType(
  scores: AbilityScores,
  battlePower: number,
  strongest: AbilityScore
): JobHuntType {
  const { selfAnalysis, companyResearch, es, interview, action, ai } = scores;

  // TYPE 1 準備万端エリート型
  if (
    selfAnalysis >= 70 &&
    companyResearch >= 70 &&
    es >= 70 &&
    interview >= 70
  ) {
    return jobTypes.elite;
  }

  // TYPE 2 面接特化コミュ強型
  if (strongest.key === "interview" && interview >= 70) {
    return jobTypes.interviewer;
  }

  // TYPE 3 ES職人型
  if (strongest.key === "es" && es >= 70) {
    return jobTypes.esWriter;
  }

  // TYPE 4 頭脳派・準備しすぎ型
  if ((selfAnalysis + companyResearch) / 2 >= 70 && action < 55) {
    return jobTypes.thinker;
  }

  // TYPE 5 とりあえず突撃型
  if (action >= 70 && (selfAnalysis + companyResearch + es) / 3 < 60) {
    return jobTypes.rusher;
  }

  // TYPE 6 AI使いこなし型
  if (strongest.key === "ai" && ai >= 70) {
    return jobTypes.aiMaster;
  }

  // TYPE 7 ポテンシャル未開放型
  if (battlePower >= 45 && battlePower < 65) {
    return jobTypes.potential;
  }

  // TYPE 8 就活迷子型
  return jobTypes.wanderer;
}

export function buildResult(input: {
  attributes: Attributes;
  answers: Record<string, string>;
}): DiagnosisResult {
  const { attributes, answers } = input;

  const scores = calculateAbilityScores(
    answers,
    attributes.grade,
    attributes.stage
  );
  const battlePower = calculateBattlePower(scores);
  const { rank, label: rankLabel } = getRank(battlePower);
  const abilities = toAbilityScoreList(scores);
  const strongest = getStrongest(abilities);
  const weakest = getWeakest(abilities);
  const type = getJobHuntType(scores, battlePower, strongest);
  const boss = getBossByStage(attributes.stage);
  const bossGap = Math.max(0, boss.recommended - battlePower);

  const abilityDescriptions = abilities.map((a) => {
    const text = getAbilityText(a.key, a.score);
    return { key: a.key, label: a.label, title: text.title, body: text.body };
  });

  const nextActions = nextActionsByWeakest[weakest.key];
  const rankComment = rankComments[rank];

  return {
    abilities,
    scores,
    battlePower,
    rank,
    rankLabel,
    rankComment: `${rankComment.title}\n${rankComment.body}`,
    strongest,
    weakest,
    type,
    boss,
    bossGap,
    abilityDescriptions,
    nextActions,
  };
}
