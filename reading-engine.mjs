import { CARD_MEANINGS } from "./card-meanings.mjs";
import { SPREADS } from "./tarot-data.mjs";

// Each spread defines which parts describe the context, friction, and direction.
const LAYOUTS = {
  flow3: { roles: ["past", "current", "near"], center: 1, opening: 2, friction: 0, direction: 2 },
  compass3: { roles: ["current", "obstacle", "action"], center: 0, opening: 2, friction: 1, direction: 2 },
  heart3: { roles: ["self", "other", "relationship"], center: 0, opening: 2, friction: 1, direction: 2 },
  bond5: { roles: ["self", "other", "link", "action", "relationship"], center: 2, opening: 3, friction: 1, direction: 4 },
  work5: { roles: ["current", "strength", "opportunity", "obstacle", "action"], center: 0, opening: 2, friction: 3, direction: 4 },
  wealth5: { roles: ["current", "inflow", "leak", "opportunity", "outcome"], center: 0, opening: 3, friction: 2, direction: 4 },
  crossroad5: { roles: ["current", "option", "option", "criterion", "action"], center: 0, opening: 3, friction: 0, direction: 4 },
  timing5: { roles: ["current", "trigger", "accelerator", "obstacle", "signal"], center: 0, opening: 2, friction: 3, direction: 4 },
  path7: { roles: ["current", "strength", "obstacle", "outcome", "strength", "obstacle", "outcome"], center: 0, opening: 1, friction: 2, direction: null },
  celtic10: { roles: ["current", "obstacle", "intent", "underlying", "past", "near", "self", "environment", "expectation", "outcome"], center: 0, opening: 5, friction: 1, direction: 9 }
};

const POSITION_LENSES = {
  past: "이 상징은 이미 겪은 일 가운데 지금의 판단에 영향을 주는 방식이나 습관을 돌아보게 합니다.",
  current: "지금 손댈 수 있는 문제가 무엇인지 보여주는 자리입니다. 먼저 확인된 현황에서 이 징후를 찾아보세요.",
  near: "가까운 흐름에서 먼저 관찰할 변화입니다. 작은 움직임이 반복되는지 살펴보면 다음 판단에 도움이 됩니다.",
  obstacle: "이 자리에서는 같은 힘이 부족하거나 지나칠 때 나타나는 비용을 읽습니다. 막힘이 반복되는 장면을 찾아보세요.",
  action: "이번 리딩에서 직접 선택할 수 있는 다음 행동입니다. 작게 실행해 결과를 비교할 수 있게 하세요.",
  self: "내가 이미 느끼는 욕구나 조심스러움을 돌아보는 자리입니다. 원하는 것과 실제로 해 온 행동을 비교해 보세요.",
  other: "상대 쪽에서 변수로 느껴지는 부분입니다. 속마음은 단정할 수 있으니 실제 말과 행동이 일치하는지 살펴보세요.",
  relationship: "둘 사이에서 함께 만들어질 수 있는 방향입니다. 서로가 같은 조건을 받아들이는지가 변수입니다.",
  link: "둘 사이에 이미 작동하는 교류 방식입니다. 서로 다른 기대가 있어도 함께 쓸 수 있는 연결점이 있는지 살펴보세요.",
  strength: "현재 쓸 수 있는 자원이나 강점입니다. 이미 발휘된 사례를 한 가지 찾아 적용 가능성을 확인하세요.",
  opportunity: "요청하거나 준비하면 활용할 수 있는 여지입니다. 상대나 환경 쪽에서 실제로 열려 있는 조건을 확인하세요.",
  inflow: "들어올 수 있는 자원의 통로입니다. 가능성, 제안, 실제로 확보된 자원을 따로 놓고 보세요.",
  leak: "돈뿐 아니라 시간과 노력도 새는 지점을 읽는 자리입니다. 한 번의 지출과 반복되는 부담을 구분하세요.",
  outcome: "현재의 선택과 조건이 이어질 때 읽을 수 있는 결과 방향입니다. 어떤 전제가 바뀌면 달라질지도 함께 확인하세요.",
  option: "이 길을 택할 때 가장 먼저 요구되는 기준입니다. 비교할 다른 길에도 같은 기준을 적용해 보세요.",
  criterion: "둘 중 하나를 고르기 전에 확인해야 할 판단 기준입니다. 두 방식에 모두 똑같이 적용할 수 있어야 합니다.",
  trigger: "흐름이 바뀌는 출발 조건입니다. 느낌보다 눈으로 확인할 수 있는 사건으로 기준을 잡으세요.",
  accelerator: "실행을 앞당길 수 있는 요인입니다. 내 행동으로 바꿀 수 있는 것과 외부의 반응을 나누세요.",
  signal: "변화가 시작됐다는 단서를 읽는 자리입니다. 한 번의 말보다 일정, 역할, 행동에 변화가 생기는지 보세요.",
  intent: "스스로 알고 있는 목표나 의도입니다. 그 목표를 우선할 경우 얼마의 비용까지 감당할 수 있는지 생각해 보세요.",
  underlying: "말로 다 드러나지 않은 동기나 필요를 살피는 자리입니다. 실제 경험에서 맞는 부분만 가져가세요.",
  environment: "내가 정할 수 없는 외부 조건에 해당합니다. 주변의 지원과 상대의 독립적인 결정을 분리해 보세요.",
  expectation: "바라는 일과 피하고 싶은 일이 판단에 미치는 영향을 보여줍니다. 강한 기대를 확인된 정보와 구분하세요."
};

function field(label, facts, dialogue, trial, limit, signal) {
  return { label, facts, dialogue, trial, limit, signal };
}

const CONTEXTS = {
  general: field("지금의 상황", "이미 달라진 일과 아직 예상에 머무는 일", "영향을 받는 사람과 각자가 원하는 변화", "결과를 되돌릴 수 있는 작은 시도", "감당할 시간과 에너지", "구체적인 제안이나 실제 행동이 처음 확인되는지"),
  love: field("관계", "서로 꾸준히 보인 행동과 그때그때의 말", "각자가 원하는 연락·만남의 속도와 경계", "부담 없는 대화나 짧은 만남 제안", "서로에게 편안한 거리와 양보할 범위", "서로 먼저 연락하거나 정한 약속을 실제로 지키는지"),
  career: field("일의 방향", "현재 역할과 원하는 역할 사이의 조건 차이", "결정권자나 동료와 기대하는 역할 및 일정", "작은 업무 실험이나 지원 준비 한 가지", "투입할 시간과 포기할 기회", "역할이나 다음 면담 일정이 구체적으로 정해지는지"),
  money: field("자원의 흐름", "확보된 자원, 예상 비용, 아직 확인되지 않은 조건", "관계자와 각자의 책임 및 비용 분담", "감당 가능한 작은 규모의 비교나 점검", "고정 비용과 예상 밖의 부담을 감당할 범위", "제안, 금액, 일정이 같은 조건 아래 비교 가능한지"),
  decision: field("선택", "각 안에서 이미 확인된 조건과 아직 모르는 조건", "영향을 받는 사람들의 우선순위와 제한", "두 안에 공통으로 적용할 작은 검증", "선택을 되돌리는 비용과 절대 지킬 조건", "한 선택이 다른 선택과 구별되는 근거가 생기는지"),
  timing: field("변화의 시기", "움직이기 전에 충족해야 하는 조건", "실제 일정을 정하는 사람의 계획과 제약", "바로 확인할 수 있는 첫 준비 행동", "얼마나 기다릴지와 판단을 다시 볼 기준", "막혔던 조건이 하나 해소되고 다음 일정이 구체화되는지"),
  home: field("주거 이동", "매매 제안가와 잔금 일정, 새로 살 집의 비용과 입주 가능일", "가족과 합의할 주거 조건과 거래 일정의 우선순위", "같은 기준으로 매수 제안이나 거주 후보를 두세 곳 비교해 보는 일", "거래 사이에 생길 수 있는 비용과 날짜의 여유, 가족이 양보하기 어려운 조건", "실제 제안의 조건이 구체화되고 거주 후보 한두 곳의 비용과 입주일을 확인할 수 있는지"),
  reconnect: field("연락과 관계 회복", "마지막 교류 이후 실제 연락이나 반응이 있었는지", "관계를 다시 시작할 의향과 각자가 바라는 거리", "상대가 거절하거나 답할 여유를 갖는 짧은 연락", "답이 없을 때 추가 연락을 멈출 기준", "양쪽에서 대화 의사가 확인되고 다음 연락이 일방적이지 않은지"),
  job: field("직장 이동과 지원", "채용 공고의 역할, 진행 단계, 실제로 제시된 처우", "채용 담당자와 다음 절차 및 입사 뒤 역할", "조건이 맞는 공고에 지원하거나 면담 질문을 준비해 보는 일", "확정 전 이직에 드는 시간과 최소로 필요한 조건", "담당자에게서 다음 전형 일정이나 역할·보상 조건이 구체적으로 오는지"),
  startup: field("프로젝트의 출발", "사용할 수 있는 자원과 실제로 확인한 수요", "함께할 사람들과 목표, 역할, 완료 기준", "작은 시제품이나 초기 작업물을 한 사람에게 보여주는 일", "실험에 쓸 예산과 시간, 중단해도 되는 범위", "작은 결과물에 구체적인 피드백이나 다음 참여 의사가 나오는지"),
  study: field("학업과 준비", "남은 일정, 실제 준비 수준, 취약한 단원", "도움을 줄 사람에게 물어볼 구체적인 문제", "시간을 정해 풀어 보는 작은 모의 연습", "꾸준히 유지할 수 있는 학습 시간", "유사한 문제를 다시 풀었을 때 설명이나 결과가 안정되는지"),
  wellbeing: field("건강에 대한 걱정", "실제 증상과 시작 시점, 강도나 빈도의 변화", "의료진에게 전달할 증상과 생활 조건", "증상 기록을 정리해 진료나 상담에 활용하는 일", "혼자 판단하지 않고 외부 도움을 구할 기준", "의료진과 확인한 관찰 항목에서 어떤 변화가 있는지")
};

function contextFor(topic, question) {
  if (/건강(?!한)|진단|증상|치료|수술|병원/.test(question)) return CONTEXTS.wellbeing;
  if (/이사|이주|전세|월세|입주|주택|부동산|집을|거주|집.{0,6}매매/.test(question)) return CONTEXTS.home;
  if (/재회|헤어|소개팅|연락이|연락할|전남친|전여친/.test(question)) return CONTEXTS.reconnect;
  if (/이직|취업|채용|면접|퇴사|입사/.test(question)) return CONTEXTS.job;
  if (/창업|프로젝트|서비스 출시|작품|제작|창작/.test(question)) return CONTEXTS.startup;
  if (/시험|공부|자격증|졸업|진학|수능/.test(question)) return CONTEXTS.study;
  return CONTEXTS[topic] ?? CONTEXTS.general;
}

const ACTIONS = {
  start: (c) => `‘${c.trial}’부터 작게 시험해 보세요.`,
  check: (c) => `‘${c.facts}’을 항목으로 적고, 직접 확인 가능한 사실부터 표시하세요.`,
  connect: (c) => `대화에서 ‘${c.dialogue}’을 한 가지 질문으로 구체화해 보세요.`,
  plan: (c) => `‘${c.limit}’을 정리해 결정 전에 지킬 최소 조건을 정하세요.`,
  rest: (c) => `‘${c.facts}’을 다시 볼 시점을 정해 두고, 그 전에는 결정을 재촉하는 자극을 줄여 보세요.`,
  build: (c) => `‘${c.trial}’에서 관찰할 기준을 하나 정해 다음에도 같은 방법으로 점검해 보세요.`,
  balance: (c) => `‘${c.limit}’ 중 양보 가능한 부분과 반드시 지킬 부분을 나누어 보세요.`,
  release: (c) => `‘${c.limit}’에서 이미 부담이 된 조건 하나를 찾아 줄이거나 끝낼 방법을 정하세요.`,
  finish: (c) => `‘${c.facts}’을 기준으로 완료했다고 말할 수 있는 상태와 남은 확인 절차를 적으세요.`
};

// The timing label describes a stage in the reading, not a calculated date.
const TIMING = {
  start: ["첫 변화가 드러나는 단계", "작은 시도에 외부 반응이 오는 시점부터 흐름을 판단할 수 있습니다."],
  check: ["불확실한 조건이 확인된 뒤", "지금은 달력의 날짜보다 빈칸 하나가 실제 정보로 채워지는지가 중요합니다."],
  connect: ["양쪽의 의사가 행동으로 이어질 때", "대화에서 나온 말이 실제 일정이나 반복되는 행동으로 연결되는지가 관건입니다."],
  plan: ["실행 조건이 합의된 뒤", "비용, 일정, 책임 가운데 가장 불확실한 조건이 구체화되어야 움직일 수 있습니다."],
  rest: ["회복과 재점검 이후", "잠시 보류해도 됩니다. 정한 점검일에 판단 부담과 상황이 실제로 달라졌는지 확인하세요."],
  build: ["작은 진전이 반복되는 단계", "첫 반응이 한 번으로 끝나는지, 같은 방향의 증거가 다시 모이는지 확인하세요."],
  balance: ["엇갈린 조건이 조정된 뒤", "중요한 두 가지 조건을 동시에 감당할 수 있는 방식이 보일 때 움직임이 쉬워집니다."],
  release: ["이전 부담을 정리한 이후", "끝내기로 한 일의 책임이나 비용이 실제로 줄어든 시점이 변화의 출발점입니다."],
  finish: ["마지막 확인 절차가 끝날 때", "긍정적인 신호가 있어도 정리, 합의, 확인이 남아 있다면 완료 시점은 달라질 수 있습니다."]
};

const orientation = (card) => card.isReversed ? "역방향" : "정방향";
const reference = (card) => `‘${card.position}’의 ${card.name} ${orientation(card)}`;
const fast = new Set(["start", "finish"]);
const deliberate = new Set(["check", "plan", "rest", "build"]);

function relationship(first, second) {
  const pair = `${reference(first)}과 ${reference(second)}`;
  if (first.action === second.action) {
    return `${pair}는 서로 다른 자리에서 비슷한 대응을 권합니다. ${first.theme}에서 확인한 단서를 ${second.theme}에서도 찾을 수 있는지 살펴보세요.`;
  }
  if (fast.has(first.action) && deliberate.has(second.action)) {
    return `${reference(first)}는 ${first.theme}의 가능성을 보여 주지만, ${reference(second)}는 ${second.theme}도 함께 보게 합니다. 지금 할 수 있는 작고 되돌릴 수 있는 행동부터 해 보고 큰 결정은 조건을 확인한 뒤로 두세요.`;
  }
  if (fast.has(second.action) && deliberate.has(first.action)) return relationship(second, first);
  if ([first.action, second.action].includes("release") && [first.action, second.action].includes("build")) {
    return `${pair}를 함께 보면 기존 부담을 덜면서 새 기반을 쌓는 순서가 중요합니다. 두 작업에 같은 시간과 자원을 이중으로 계산하지 마세요.`;
  }
  return `${reference(first)}의 핵심은 ${first.theme}입니다. ${reference(second)}는 여기에 ‘${second.theme}’이라는 별도의 조건을 더합니다. 한 신호가 보일 때 다른 신호도 실제 상황에서 확인되는지 보세요.`;
}

function comparison(cards, spread, context) {
  if (spread === "path7") {
    const path = (first, name) => {
      const [strength, burden, outcome] = cards.slice(first, first + 3);
      return `${name}는 ${strength.name}의 ‘${strength.theme}’을 활용할 여지가 있습니다. ${burden.name}의 ‘${burden.theme}’이 부담이 될 수 있고, 현재 조건이 이어지면 ${outcome.name}의 ‘${outcome.theme}’이 결과를 가르는 주제가 됩니다.`;
    };
    return `${path(1, "A")} ${path(4, "B")} ‘${context.limit}’을 두 길에 같은 기준으로 적용해 보세요.`;
  }
  const [, optionA, optionB, criterion] = cards;
  return `첫 번째 길에서 ${optionA.name} ${orientation(optionA)}의 ‘${optionA.theme}’을, 두 번째 길에서 ${optionB.name} ${orientation(optionB)}의 ‘${optionB.theme}’을 살펴보세요. ${reference(criterion)}의 ‘${criterion.theme}’을 두 선택에 동일하게 적용할 수 있습니다.`;
}

export function buildReading({ question, topic, spread, selected }) {
  const layout = LAYOUTS[spread];
  const positions = SPREADS[spread].positions;
  const context = contextFor(topic, question);
  const cards = selected.map((card, i) => {
    const meaning = CARD_MEANINGS[card.id];
    const [theme, detail, action] = card.isReversed ? meaning.reversed : meaning.upright;
    return { ...card, position: positions[i], role: layout.roles[i], theme, detail, action, image: meaning.image };
  });
  const center = cards[layout.center];
  const direction = layout.direction === null ? null : cards[layout.direction];
  const opening = cards[layout.opening];
  const friction = cards[layout.friction];
  const compare = spread === "crossroad5" || spread === "path7";
  const focal = direction ?? center;
  const timingCard = spread === "celtic10" ? opening : focal;
  const [window, stage] = TIMING[timingCard.action];
  const actionCard = focal.role === "action" ? focal : opening;
  const firstStep = ACTIONS[actionCard.action](context);
  const constraint = ACTIONS[friction.action](context);
  const healthNote = context === CONTEXTS.wellbeing
    ? " 건강에 관한 판단이나 시기는 증상 기록과 의료진의 평가를 기준으로 삼으세요."
    : "";

  return {
    title: `${context.label} · ${focal.theme}`,
    lead: `${reference(center)}에서 ‘${center.theme}’을 읽었습니다. ${direction
      ? `${reference(direction)}의 ‘${direction.theme}’까지 이어지는 데 필요한 조건을 살펴보세요.`
      : "두 가지 길의 장점과 부담을 함께 놓고 비교해 보세요."}`,
    cards: cards.map((card) => ({
      symbolism: `그림에서 눈여겨볼 상징은 ‘${card.image}’입니다. ${orientation(card)}의 핵심은 ‘${card.theme}’입니다. ${card.detail}`,
      interpretation: POSITION_LENSES[card.role],
      check: ACTIONS[card.action](context)
    })),
    synthesis: {
      answer: compare ? comparison(cards, spread, context) : `${reference(focal)}가 질문에서 가장 중요하게 짚는 것은 ‘${focal.theme}’입니다. ${focal.detail}`,
      interactions: relationship(opening, friction),
      conditions: `${reference(friction)}에서 드러난 ‘${friction.theme}’을 고려하세요. ${constraint} 그 조건을 확인하면 ‘${focal.theme}’의 방향으로 얼마나 움직일 수 있는지 가늠하기 쉽습니다.${healthNote}`
    },
    timing: {
      window: spread === "path7" ? "각 선택의 조건이 확인된 뒤" : window,
      rationale: `${reference(timingCard)}의 ‘${timingCard.theme}’을 기준으로 읽었습니다. ${stage}${healthNote}`,
      signal: `‘${context.signal}’를 관찰 기준으로 삼으세요.`
    },
    advice: [
      firstStep,
      firstStep === constraint ? `다음 결정을 내리기 전에 ‘${context.limit}’을 별도로 적어 두세요.` : constraint,
      `다음 점검 때 ‘${context.signal}’를 확인하세요. 달라진 사실을 기록하고 그에 맞춰 계획을 다시 보세요.`
    ]
  };
}
