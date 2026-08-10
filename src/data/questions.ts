import type { Question } from "../types/diagnosis";

export const questions: Question[] = [
  // ===== SELF ANALYSIS / 自己分析力 =====
  {
    id: "q1",
    category: "selfAnalysis",
    question: "自分の強みを、具体的な経験とセットで説明できる？",
    answers: [
      { id: "a", label: "具体例や成果まで含めて説明できる", score: 100 },
      { id: "b", label: "ある程度説明できる", score: 70 },
      { id: "c", label: "強みはわかるけど、エピソードが弱い", score: 35 },
      { id: "d", label: "そもそも自分の強みがよくわからない", score: 0 },
    ],
  },
  {
    id: "q2",
    category: "selfAnalysis",
    question: "就活で大事にしたい「企業選びの軸」を3つ以上言える？",
    answers: [
      { id: "a", label: "優先順位まで説明できる", score: 100 },
      { id: "b", label: "3つ程度は言える", score: 70 },
      { id: "c", label: "1〜2個ならなんとなくある", score: 35 },
      { id: "d", label: "まだ決まっていない", score: 0 },
    ],
  },
  {
    id: "q3",
    category: "selfAnalysis",
    question:
      "学生時代に頑張ったことについて「なぜその行動をしたか」まで説明できる？",
    answers: [
      { id: "a", label: "意思決定の理由まで明確に説明できる", score: 100 },
      { id: "b", label: "ある程度説明できる", score: 70 },
      { id: "c", label: "行動内容は言えるが理由が曖昧", score: 35 },
      { id: "d", label: "ガクチカ自体がまだ整理できていない", score: 0 },
    ],
  },
  {
    id: "q4",
    category: "selfAnalysis",
    question:
      "友人・家族・先輩など第三者から、自分の強みや弱みを聞いたことがある？",
    answers: [
      { id: "a", label: "複数人に聞き、自分なりに整理している", score: 100 },
      { id: "b", label: "1〜2人には聞いた", score: 70 },
      { id: "c", label: "雑談レベルではある", score: 35 },
      { id: "d", label: "聞いたことがない", score: 0 },
    ],
  },

  // ===== COMPANY RESEARCH / 企業攻略力 =====
  {
    id: "q5",
    category: "companyResearch",
    question: "志望業界が「どうやって利益を出しているか」を説明できる？",
    answers: [
      { id: "a", label: "顧客・提供価値・収益構造まで説明できる", score: 100 },
      { id: "b", label: "大まかには説明できる", score: 70 },
      { id: "c", label: "仕事内容は知っているがビジネス構造は曖昧", score: 35 },
      { id: "d", label: "よくわからない", score: 0 },
    ],
  },
  {
    id: "q6",
    category: "companyResearch",
    question: "同じ業界の企業3社以上について「何が違うか」を説明できる？",
    answers: [
      {
        id: "a",
        label: "強み・顧客・事業・社風など複数軸で比較できる",
        score: 100,
      },
      { id: "b", label: "ある程度比較できる", score: 70 },
      { id: "c", label: "会社名は知っているが違いは曖昧", score: 35 },
      { id: "d", label: "比較したことがない", score: 0 },
    ],
  },
  {
    id: "q7",
    category: "companyResearch",
    question:
      "志望企業について「なぜ競合ではなくこの会社なのか」を説明できる？",
    answers: [
      {
        id: "a",
        label: "具体的な事業・文化・戦略まで踏まえて説明できる",
        score: 100,
      },
      { id: "b", label: "自分なりの理由はある", score: 70 },
      { id: "c", label: "有名だから / 雰囲気が良さそう程度", score: 35 },
      { id: "d", label: "説明できない", score: 0 },
    ],
  },
  {
    id: "q8",
    category: "companyResearch",
    question:
      "営業・企画・マーケ・エンジニアなど、職種ごとの仕事内容の違いを理解している？",
    answers: [
      { id: "a", label: "必要能力やキャリアまで説明できる", score: 100 },
      { id: "b", label: "大まかに理解している", score: 70 },
      { id: "c", label: "名前は知っている", score: 35 },
      { id: "d", label: "あまりわからない", score: 0 },
    ],
  },

  // ===== ES / ES力 =====
  {
    id: "q9",
    category: "es",
    question: "ガクチカを400文字程度で書いたことがある？",
    answers: [
      { id: "a", label: "完成版があり、何度も改善している", score: 100 },
      { id: "b", label: "一度は完成させた", score: 70 },
      { id: "c", label: "書きかけ / メモ程度", score: 35 },
      { id: "d", label: "まだ書いていない", score: 0 },
    ],
  },
  {
    id: "q10",
    category: "es",
    question: "自己PRやガクチカを第三者に添削してもらった？",
    answers: [
      { id: "a", label: "複数回添削を受けて改善している", score: 100 },
      { id: "b", label: "1回以上添削してもらった", score: 70 },
      { id: "c", label: "友達に軽く見てもらった程度", score: 35 },
      { id: "d", label: "添削してもらったことがない", score: 0 },
    ],
  },
  {
    id: "q11",
    category: "es",
    question: "志望動機を企業ごとに変えている？",
    answers: [
      { id: "a", label: "企業研究をもとに毎社変えている", score: 100 },
      { id: "b", label: "基本形を企業ごとに調整している", score: 70 },
      { id: "c", label: "ほぼ同じ内容を使っている", score: 35 },
      { id: "d", label: "志望動機を書いたことがない", score: 0 },
    ],
  },
  {
    id: "q12",
    category: "es",
    question: "自分の経験を「数字」や「具体的な変化」で説明できる？",
    answers: [
      { id: "a", label: "数値・Before/Afterを使って説明できる", score: 100 },
      { id: "b", label: "一部は具体的に説明できる", score: 70 },
      { id: "c", label: "エピソードはあるが抽象的", score: 35 },
      { id: "d", label: "具体的な成果を説明できない", score: 0 },
    ],
  },

  // ===== INTERVIEW / 面接力 =====
  {
    id: "q13",
    category: "interview",
    question:
      "「1分で自己紹介してください」と言われたら、その場で答えられる？",
    answers: [
      { id: "a", label: "ほぼ迷わず1分程度で答えられる", score: 100 },
      { id: "b", label: "少し考えれば答えられる", score: 70 },
      { id: "c", label: "長くなったり、まとまらない", score: 35 },
      { id: "d", label: "何を話せばいいかわからない", score: 0 },
    ],
  },
  {
    id: "q14",
    category: "interview",
    question: "ガクチカを「なぜ？」と3回以上深掘りされても答えられる？",
    answers: [
      { id: "a", label: "かなり深掘りされても答えられる", score: 100 },
      { id: "b", label: "ある程度なら答えられる", score: 70 },
      { id: "c", label: "2〜3回聞かれると詰まりそう", score: 35 },
      { id: "d", label: "ほぼ準備していない", score: 0 },
    ],
  },
  {
    id: "q15",
    category: "interview",
    question: "模擬面接を何回やったことがある？",
    answers: [
      { id: "a", label: "5回以上", score: 100 },
      { id: "b", label: "2〜4回", score: 70 },
      { id: "c", label: "1回", score: 35 },
      { id: "d", label: "0回", score: 0 },
    ],
  },
  {
    id: "q16",
    category: "interview",
    question: "面接後に「何が良くて、何を改善するか」を振り返っている？",
    answers: [
      { id: "a", label: "毎回メモし、次の面接で改善している", score: 100 },
      { id: "b", label: "だいたい振り返っている", score: 70 },
      { id: "c", label: "なんとなく反省する程度", score: 35 },
      { id: "d", label: "振り返っていない / 面接未経験", score: 0 },
    ],
  },

  // ===== ACTION / 行動力 =====
  {
    id: "q17",
    category: "action",
    question: "これまでに応募・エントリーした企業数は？",
    answers: [
      { id: "a", label: "20社以上", score: 100 },
      { id: "b", label: "10〜19社", score: 75 },
      { id: "c", label: "3〜9社", score: 40 },
      { id: "d", label: "0〜2社", score: 0 },
    ],
  },
  {
    id: "q18",
    category: "action",
    question:
      "企業説明会・就活イベント・インターン説明会などに参加した回数は？",
    answers: [
      { id: "a", label: "10回以上", score: 100 },
      { id: "b", label: "5〜9回", score: 75 },
      { id: "c", label: "1〜4回", score: 40 },
      { id: "d", label: "0回", score: 0 },
    ],
  },
  {
    id: "q19",
    category: "action",
    question: "就活について、社会人やOB・OGに直接話を聞いたことがある？",
    answers: [
      { id: "a", label: "5人以上", score: 100 },
      { id: "b", label: "2〜4人", score: 75 },
      { id: "c", label: "1人", score: 40 },
      { id: "d", label: "0人", score: 0 },
    ],
  },
  {
    id: "q20",
    category: "action",
    question: "実際の面接・面談を何回経験した？",
    answers: [
      { id: "a", label: "10回以上", score: 100 },
      { id: "b", label: "5〜9回", score: 75 },
      { id: "c", label: "1〜4回", score: 40 },
      { id: "d", label: "0回", score: 0 },
    ],
  },

  // ===== AI / AI就活力 =====
  {
    id: "q21",
    category: "ai",
    question:
      "ChatGPT / Claude / Geminiなど生成AIを就活で使ったことがある？",
    answers: [
      { id: "a", label: "日常的に使っている", score: 100 },
      { id: "b", label: "何度か使った", score: 70 },
      { id: "c", label: "1〜2回試した程度", score: 35 },
      { id: "d", label: "使ったことがない", score: 0 },
    ],
  },
  {
    id: "q22",
    category: "ai",
    question: "AIを使って企業・業界研究をしたことがある？",
    answers: [
      { id: "a", label: "企業比較やニュース整理までしている", score: 100 },
      { id: "b", label: "企業情報の整理に使った", score: 70 },
      { id: "c", label: "少し質問した程度", score: 35 },
      { id: "d", label: "使ったことがない", score: 0 },
    ],
  },
  {
    id: "q23",
    category: "ai",
    question: "ESをAIに「丸投げ」ではなく、添削・改善に使えている？",
    answers: [
      { id: "a", label: "自分で書く→AI評価→改善までしている", score: 100 },
      { id: "b", label: "添削には使っている", score: 70 },
      { id: "c", label: "AIに文章を作らせることが中心", score: 35 },
      { id: "d", label: "使ったことがない", score: 0 },
    ],
  },
  {
    id: "q24",
    category: "ai",
    question:
      "AIに面接官役をさせて、模擬面接や深掘り質問をしたことがある？",
    answers: [
      { id: "a", label: "何度もやって回答改善までしている", score: 100 },
      { id: "b", label: "1回以上やった", score: 70 },
      { id: "c", label: "存在は知っているが試していない", score: 35 },
      { id: "d", label: "そんな使い方を知らなかった", score: 0 },
    ],
  },
];
