import type { JobHuntType } from "../types/diagnosis";

export const jobTypes: Record<string, JobHuntType> = {
  elite: {
    id: "elite",
    name: "準備万端エリート型",
    description:
      "大きな弱点が少なく、就活の基本能力が高水準。ここからは「全部を頑張る」より志望企業ごとの対策精度を上げるフェーズです。",
    catchphrase: "穴が少ない。あとは本命攻略。",
  },
  interviewer: {
    id: "interviewer",
    name: "面接特化コミュ強型",
    description:
      "話す力と実戦対応力が武器。一方、企業研究やESが弱いと面接まで到達できないので、入口対策も忘れずに。",
    catchphrase: "会えば強い。会うまでが勝負。",
  },
  esWriter: {
    id: "esWriter",
    name: "ES職人型",
    description:
      "文章で自分を伝える力が強いタイプ。書類通過後に評価を落とさないよう、書いた内容を自分の言葉で話す練習を。",
    catchphrase: "文章は強い。次は声にする。",
  },
  thinker: {
    id: "thinker",
    name: "頭脳派・準備しすぎ型",
    description:
      "考える力・調べる力は高いのに、行動量が追いついていません。就活は準備100点になる前に動いた人が強いゲームです。",
    catchphrase: "調べるのは得意。エントリーボタンを押そう。",
  },
  rusher: {
    id: "rusher",
    name: "とりあえず突撃型",
    description:
      "行動力は大きな武器。ただし数をこなすだけでは改善が止まります。1社ごとの振り返りを入れると一気に伸びるタイプです。",
    catchphrase: "行動力S。作戦会議が足りない。",
  },
  aiMaster: {
    id: "aiMaster",
    name: "AI使いこなし型",
    description:
      "他の学生より速く情報収集・改善を回せるタイプです。AIに任せすぎず、自分の経験や考えを磨けば大きな武器になります。",
    catchphrase: "装備は最新。最後に戦うのは自分。",
  },
  potential: {
    id: "potential",
    name: "ポテンシャル未開放型",
    description:
      "いくつか強みはあるものの、まだ能力がバラバラ。弱点を1つずつ改善すれば戦闘力が伸びやすい状態です。",
    catchphrase: "伸びしろ、かなり残ってます。",
  },
  wanderer: {
    id: "wanderer",
    name: "就活迷子型",
    description:
      "まだ就活の全体像を掴んでいる途中。今の段階で弱点が多いことは問題ではありません。優先順位を決めて順番に攻略しましょう。",
    catchphrase: "地図を手に入れれば、ここから強い。",
  },
};
