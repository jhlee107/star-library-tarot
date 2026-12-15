export const TOPICS = {
  general: { name: "전체운", icon: "✦" },
  love: { name: "연애·관계", icon: "♡" },
  career: { name: "일·커리어", icon: "♙" },
  money: { name: "금전·재물", icon: "◈" },
  decision: { name: "선택·결정", icon: "⌁" },
  timing: { name: "시기·흐름", icon: "◷" }
};

export const SPREADS = {
  flow3: { name: "시간의 흐름", count: 3, desc: "과거 · 현재 · 가까운 미래", positions: ["지나온 흐름", "지금의 핵심", "다가오는 흐름"] },
  compass3: { name: "마음의 나침반", count: 3, desc: "상황 · 장애물 · 조언", positions: ["현재 상황", "넘어야 할 것", "가장 필요한 조언"] },
  heart3: { name: "마음의 거울", count: 3, desc: "나 · 상대 · 관계의 흐름", positions: ["나의 마음", "상대의 에너지", "관계의 흐름"] },
  bond5: { name: "관계의 다리", count: 5, desc: "두 마음과 연결점, 변화, 방향", positions: ["나의 진심", "상대의 진심", "둘 사이의 연결점", "변화의 열쇠", "관계의 방향"] },
  work5: { name: "커리어 나침반", count: 5, desc: "현재 · 강점 · 기회 · 위험 · 행동", positions: ["현재 위치", "나의 강점", "열리는 기회", "주의할 위험", "다음 행동"] },
  wealth5: { name: "풍요의 지도", count: 5, desc: "기반 · 유입 · 누수 · 기회 · 결과", positions: ["현재의 기반", "들어오는 흐름", "새는 지점", "키울 기회", "예상되는 결과"] },
  crossroad5: { name: "선택의 문", count: 5, desc: "핵심 · A · B · 기준 · 조언", positions: ["선택의 핵심", "첫 번째 길", "두 번째 길", "판단의 기준", "최선의 조언"] },
  timing5: { name: "시간의 창", count: 5, desc: "현재 · 계기 · 가속 · 지연 · 징후", positions: ["현재의 속도", "변화의 계기", "흐름을 당기는 힘", "지연시키는 힘", "다가옴을 알리는 징후"] },
  path7: { name: "두 갈래 길", count: 7, desc: "두 선택의 과정과 결과를 비교", positions: ["결정의 본질", "A의 장점", "A의 부담", "A의 결과", "B의 장점", "B의 부담", "B의 결과"] },
  celtic10: { name: "켈틱 크로스", count: 10, desc: "현재 · 도전 · 내면 · 환경 · 결과", positions: ["현재", "도전", "의식", "무의식", "과거", "가까운 미래", "나의 태도", "주변 환경", "기대와 두려움", "큰 흐름의 결론"] }
};

export const TOPIC_SPREADS = {
  general: ["flow3", "compass3", "celtic10"], love: ["heart3", "bond5", "celtic10"],
  career: ["work5", "path7", "celtic10"], money: ["wealth5", "flow3", "celtic10"],
  decision: ["crossroad5", "path7", "celtic10"], timing: ["timing5", "flow3", "celtic10"]
};

const majors = [
  ["바보", "The Fool", "☀"], ["마법사", "The Magician", "✦"], ["여사제", "The High Priestess", "☾"],
  ["여황제", "The Empress", "❀"], ["황제", "The Emperor", "♜"], ["교황", "The Hierophant", "⚜"],
  ["연인", "The Lovers", "♡"], ["전차", "The Chariot", "♞"], ["힘", "Strength", "∞"],
  ["은둔자", "The Hermit", "✧"], ["운명의 수레바퀴", "Wheel of Fortune", "◉"], ["정의", "Justice", "⚖"],
  ["매달린 사람", "The Hanged Man", "◇"], ["죽음", "Death", "♢"], ["절제", "Temperance", "≋"],
  ["악마", "The Devil", "♠"], ["탑", "The Tower", "ϟ"], ["별", "The Star", "☆"],
  ["달", "The Moon", "☽"], ["태양", "The Sun", "☼"], ["심판", "Judgement", "♬"], ["세계", "The World", "◎"]
];
const suits = [
  ["wands", "지팡이", "Wands", "♨"], ["cups", "컵", "Cups", "♧"],
  ["swords", "검", "Swords", "♤"], ["pentacles", "펜타클", "Pentacles", "⬟"]
];
const ranks = [
  ["에이스", "Ace"], ["2", "Two"], ["3", "Three"], ["4", "Four"], ["5", "Five"], ["6", "Six"], ["7", "Seven"],
  ["8", "Eight"], ["9", "Nine"], ["10", "Ten"], ["시종", "Page"], ["기사", "Knight"], ["여왕", "Queen"], ["왕", "King"]
];

export const DECK = [
  ...majors.map(([name, englishName, symbol], number) => ({
    id: `major-${number}`, arcana: "major", number, name, englishName, symbol
  })),
  ...suits.flatMap(([suit, suitName, englishSuit, symbol]) =>
    ranks.map(([rank, englishRank], index) => ({
      id: `${suit}-${index + 1}`, arcana: "minor", number: index + 1,
      name: `${suitName} ${rank}`, englishName: `${englishRank} of ${englishSuit}`, symbol
    }))
  )
];
