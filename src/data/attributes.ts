import type { AcademicType, Grade, JobHuntStage } from "../types/diagnosis";

export const gradeOptions: { value: Grade; label: string }[] = [
  { value: "u1", label: "大学1年" },
  { value: "u2", label: "大学2年" },
  { value: "u3", label: "大学3年" },
  { value: "u4", label: "大学4年" },
  { value: "m1", label: "大学院1年" },
  { value: "m2", label: "大学院2年" },
  { value: "other", label: "その他" },
];

export const academicTypeOptions: { value: AcademicType; label: string }[] = [
  { value: "humanities", label: "文系" },
  { value: "science", label: "理系" },
  { value: "other", label: "その他 / まだ決めていない" },
];

export const industryOptions: string[] = [
  "IT・Web",
  "コンサル",
  "広告・マスコミ",
  "金融",
  "商社",
  "メーカー",
  "不動産・建設",
  "人材",
  "小売・サービス",
  "公務員",
  "医療・福祉",
  "教育",
  "エンタメ",
  "スタートアップ",
  "まだ決まっていない",
  "その他",
];

export const MAX_INDUSTRIES = 3;

export const stageOptions: { value: JobHuntStage; label: string }[] = [
  { value: "not_started", label: "まだ何もしていない" },
  { value: "research", label: "情報収集を始めた" },
  { value: "self_analysis", label: "自己分析・業界研究中" },
  { value: "intern", label: "インターンに応募している" },
  { value: "es", label: "ESを提出している" },
  { value: "interview", label: "面接を受けている" },
  { value: "final", label: "最終面接まで進んでいる" },
  { value: "offer", label: "すでに内定あり" },
];
