import type { Boss, JobHuntStage } from "../types/diagnosis";

export const bosses: Record<string, Boss> = {
  selfAnalysisWall: {
    id: "selfAnalysisWall",
    name: "自己分析の壁",
    recommended: 40,
    description: "「あなたは何がしたい？」に答えられる状態を作ろう。",
  },
  internSelection: {
    id: "internSelection",
    name: "インターン選考",
    recommended: 55,
  },
  documentSelection: {
    id: "documentSelection",
    name: "書類選考",
    recommended: 60,
  },
  firstInterview: {
    id: "firstInterview",
    name: "一次面接",
    recommended: 70,
  },
  mainInterview: {
    id: "mainInterview",
    name: "本命面接",
    recommended: 80,
  },
  finalInterview: {
    id: "finalInterview",
    name: "最終面接",
    recommended: 85,
  },
  companyChoice: {
    id: "companyChoice",
    name: "会社選び",
    recommended: 85,
  },
};

export function getBossByStage(stage: JobHuntStage): Boss {
  switch (stage) {
    case "not_started":
    case "research":
      return bosses.selfAnalysisWall;
    case "self_analysis":
      return bosses.internSelection;
    case "intern":
      return bosses.documentSelection;
    case "es":
      return bosses.firstInterview;
    case "interview":
      return bosses.mainInterview;
    case "final":
      return bosses.finalInterview;
    case "offer":
      return bosses.companyChoice;
  }
}
