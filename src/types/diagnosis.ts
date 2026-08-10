export type Grade = "u1" | "u2" | "u3" | "u4" | "m1" | "m2" | "other";

export type AcademicType = "humanities" | "science" | "other";

export type JobHuntStage =
  | "not_started"
  | "research"
  | "self_analysis"
  | "intern"
  | "es"
  | "interview"
  | "final"
  | "offer";

export type AbilityKey =
  | "selfAnalysis"
  | "companyResearch"
  | "es"
  | "interview"
  | "action"
  | "ai";

export interface Attributes {
  grade: Grade;
  academicType: AcademicType;
  industries: string[];
  stage: JobHuntStage;
}

export interface Answer {
  id: string;
  label: string;
  score: number;
}

export interface Question {
  id: string;
  category: AbilityKey;
  question: string;
  answers: Answer[];
}

export type AbilityGrade = "S" | "A" | "B" | "C" | "D";

export type Rank = "S" | "A" | "B" | "C" | "D" | "E";

export interface AbilityScore {
  key: AbilityKey;
  label: string;
  labelEn: string;
  score: number;
  grade: AbilityGrade;
}

export interface AbilityScores {
  selfAnalysis: number;
  companyResearch: number;
  es: number;
  interview: number;
  action: number;
  ai: number;
}

export interface JobHuntType {
  id: string;
  name: string;
  description: string;
  catchphrase: string;
}

export interface Boss {
  id: string;
  name: string;
  recommended: number;
  description?: string;
}

export interface AbilityDescription {
  key: AbilityKey;
  label: string;
  title: string;
  body: string;
}

export interface DiagnosisResult {
  abilities: AbilityScore[];
  scores: AbilityScores;
  battlePower: number;
  rank: Rank;
  rankLabel: string;
  rankComment: string;
  strongest: AbilityScore;
  weakest: AbilityScore;
  type: JobHuntType;
  boss: Boss;
  bossGap: number;
  abilityDescriptions: AbilityDescription[];
  nextActions: string[];
}

export interface DiagnosisState {
  attributes: Attributes;
  answers: Record<string, string>;
  scores: AbilityScores & { battlePower: number };
  result: {
    rank: string;
    type: string;
    strongest: string;
    weakest: string;
    boss: string;
  };
}
