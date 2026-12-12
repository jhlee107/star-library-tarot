const TOPICS = {
  general: { name: "전체운", icon: "✦", angle: "삶의 전반적인 흐름" },
  love: { name: "연애·관계", icon: "♡", angle: "감정과 관계의 교류" },
  career: { name: "일·커리어", icon: "♙", angle: "성장과 역할의 방향" },
  money: { name: "금전·재물", icon: "◈", angle: "현실적인 자원과 안정" },
  decision: { name: "선택·결정", icon: "⌁", angle: "선택지의 차이와 기준" },
  timing: { name: "시기·흐름", icon: "◷", angle: "변화가 무르익는 속도" }
};

const SPREADS = {
  flow3: { name: "시간의 흐름", count: 3, desc: "과거 · 현재 · 가까운 미래", positions: ["지나온 흐름", "지금의 핵심", "다가오는 흐름"] },
  compass3: { name: "마음의 나침반", count: 3, desc: "상황 · 장애물 · 조언", positions: ["현재 상황", "넘어야 할 것", "가장 필요한 조언"] },
  heart3: { name: "마음의 거울", count: 3, desc: "나 · 상대 · 관계의 흐름", positions: ["나의 마음", "상대의 에너지", "관계의 흐름"] },
  bond5: { name: "관계의 다리", count: 5, desc: "두 마음과 연결점, 변화, 방향", positions: ["나의 진심", "상대의 진심", "둘 사이의 연결점", "변화의 열쇠", "관계의 방향"] },
  work5: { name: "커리어 나침반", count: 5, desc: "현재 · 강점 · 기회 · 위험 · 행동", positions: ["현재 위치", "나의 강점", "열리는 기회", "주의할 위험", "다음 행동"] },
  wealth5: { name: "풍요의 지도", count: 5, desc: "기반 · 유입 · 누수 · 기회 · 결과", positions: ["현재의 기반", "들어오는 흐름", "새는 지점", "키울 기회", "예상되는 결과"] },
  crossroad5: { name: "선택의 문", count: 5, desc: "핵심 · A · B · 기준 · 조언", positions: ["선택의 핵심", "첫 번째 길", "두 번째 길", "판단의 기준", "최선의 조언"] },
  timing5: { name: "시간의 창", count: 5, desc: "현재 · 계기 · 가속 · 지연 · 징후", positions: ["현재의 속도", "변화의 계기", "흐름을 당기는 힘", "지연시키는 힘", "다가옴을 알리는 징후"] },
  path7: { name: "두 갈래 길", count: 7, desc: "두 선택의 과정과 결과를 비교", positions: ["결정의 본질", "A의 장점", "A의 부담", "A의 결과", "B의 장점", "B의 부담", "B의 결과"] },
  celtic10: { name: "켈틱 크로스", count: 10, desc: "복잡한 상황을 가장 깊고 입체적으로", positions: ["현재", "도전", "의식", "무의식", "과거", "가까운 미래", "나의 태도", "주변 환경", "기대와 두려움", "큰 흐름의 결론"] }
};

const TOPIC_SPREADS = {
  general: ["flow3", "compass3", "celtic10"], love: ["heart3", "bond5", "celtic10"],
  career: ["work5", "path7", "celtic10"], money: ["wealth5", "flow3", "celtic10"],
  decision: ["crossroad5", "path7", "celtic10"], timing: ["timing5", "flow3", "celtic10"]
};

const MAJORS = [
  ["바보", "☀", "새로운 시작, 자유로운 가능성", "준비 없는 도약, 산만함", 4],
  ["마법사", "✦", "의지, 실행력, 자원 활용", "힘의 분산, 말뿐인 계획", 4],
  ["여사제", "☾", "직관, 내면의 지혜, 기다림", "감정 차단, 숨겨진 정보", 1],
  ["여황제", "❀", "풍요, 성장, 돌봄", "과보호, 창조성의 정체", 2],
  ["황제", "♜", "질서, 책임, 안정", "경직, 통제에 대한 집착", 2],
  ["교황", "⚜", "전통, 배움, 신뢰할 조언", "관습 탈피, 다른 길", 1],
  ["연인", "♡", "연결, 가치의 선택, 조화", "불일치, 선택 회피", 3],
  ["전차", "♞", "전진, 집중, 승리", "방향 상실, 성급한 추진", 5],
  ["힘", "∞", "용기, 부드러운 통제, 인내", "자기 의심, 감정 소진", 2],
  ["은둔자", "✧", "성찰, 독립적 탐색, 지혜", "고립, 지나친 망설임", 1],
  ["운명의 수레바퀴", "◉", "전환점, 기회, 순환", "예상 밖 변수, 지연된 변화", 4],
  ["정의", "⚖", "균형, 사실, 책임 있는 결정", "편견, 결과 회피", 2],
  ["매달린 사람", "◇", "관점 전환, 멈춤의 가치", "헛된 희생, 정체", 1],
  ["죽음", "♢", "종료와 변환, 새 단계", "놓지 못함, 변화 저항", 3],
  ["절제", "≋", "조율, 회복, 적절한 속도", "불균형, 조급함", 2],
  ["악마", "♠", "욕망, 집착의 자각, 물질성", "속박에서 벗어남, 진실 직면", 2],
  ["탑", "ϟ", "갑작스러운 깨달음, 구조 재편", "피할 수 있는 충격, 변화 지연", 5],
  ["별", "☆", "희망, 영감, 치유", "기대 약화, 자신감 회복 필요", 3],
  ["달", "☽", "무의식, 모호함, 깊은 감수성", "혼란 해소, 감춰진 것의 드러남", 1],
  ["태양", "☼", "명료함, 활력, 성취", "잠시 가려진 기쁨, 과신", 5],
  ["심판", "♬", "부름, 재평가, 중요한 결단", "자기 의심, 과거에 머묾", 4],
  ["세계", "◎", "완성, 통합, 다음 주기", "마무리 지연, 작은 미완성", 3]
];

const SUITS = {
  wands: { name: "지팡이", symbol: "♨", element: "불", theme: "열정과 실행", light: "행동력과 창조적 불꽃", shadow: "성급함과 에너지 소진", speed: 5 },
  cups: { name: "컵", symbol: "♧", element: "물", theme: "감정과 관계", light: "마음의 교류와 직관", shadow: "감정의 흔들림과 기대", speed: 3 },
  swords: { name: "검", symbol: "♤", element: "바람", theme: "생각과 소통", light: "명료한 판단과 진실", shadow: "갈등과 과도한 생각", speed: 4 },
  pentacles: { name: "펜타클", symbol: "⬟", element: "흙", theme: "현실과 기반", light: "꾸준함과 물질적 안정", shadow: "정체와 안전에 대한 집착", speed: 1 }
};

const RANKS = [
  ["에이스", "씨앗과 시작", "가능성을 놓침"], ["2", "균형과 선택", "결정의 지연"], ["3", "성장과 협력", "엇갈린 협업"],
  ["4", "안정과 기반", "움직이지 않는 고정"], ["5", "긴장과 변화", "갈등의 완화"], ["6", "회복과 진전", "과거에 머무름"],
  ["7", "시험과 전략", "확신 부족"], ["8", "속도와 숙련", "흐름의 지연"], ["9", "결실 직전의 인내", "소진과 경계심"],
  ["10", "완성과 책임", "짐을 내려놓을 때"], ["시종", "소식과 배움", "미숙한 접근"], ["기사", "추진과 이동", "방향 없는 질주"],
  ["여왕", "성숙한 수용력", "내면의 불균형"], ["왕", "통솔과 완성된 역량", "과도한 통제"]
];

function buildDeck() {
  const majors = MAJORS.map((m, index) => ({ id: `major-${index}`, arcana: "major", number: index, name: m[0], symbol: m[1], upright: m[2], reversed: m[3], speed: m[4], keywords: m[2].split(", ") }));
  const minors = Object.entries(SUITS).flatMap(([key, suit]) => RANKS.map((rank, index) => ({
    id: `${key}-${index + 1}`, arcana: "minor", suit: key, number: index + 1, name: `${suit.name} ${rank[0]}`, symbol: suit.symbol,
    upright: `${suit.light}, ${rank[1]}`, reversed: `${suit.shadow}, ${rank[2]}`, speed: suit.speed,
    keywords: [suit.theme, rank[1], suit.element]
  })));
  return [...majors, ...minors];
}

const state = { step: 1, topic: "general", spread: "flow3", deck: [], selected: [], reading: null };
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const els = {
  question: $("#question"), charCount: $("#charCount"), topicGrid: $("#topicGrid"), spreadGrid: $("#spreadGrid"), spreadPreview: $("#spreadPreview"),
  questionError: $("#questionError"), deckRow: $("#deckRow"), chosenSlots: $("#chosenSlots"), selectedCount: $("#selectedCount"), neededCount: $("#neededCount"),
  positionPrompt: $("#positionPrompt"), selectionFill: $("#selectionFill"), startReading: $("#startReading"), readingLoading: $("#readingLoading"), readingResults: $("#readingResults")
};

function randomShuffle(array) {
  const out = [...array];
  for (let i = out.length - 1; i > 0; i--) {
    const buf = new Uint32Array(1); crypto.getRandomValues(buf); const j = buf[0] % (i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function renderTopics() {
  els.topicGrid.innerHTML = Object.entries(TOPICS).map(([key, t]) => `<button type="button" class="topic-chip ${key === state.topic ? "selected" : ""}" data-topic="${key}" aria-pressed="${key === state.topic}"><i>${t.icon}</i><span>${t.name}</span></button>`).join("");
  $$("[data-topic]").forEach(btn => btn.addEventListener("click", () => { state.topic = btn.dataset.topic; state.spread = TOPIC_SPREADS[state.topic][0]; renderTopics(); renderSpreads(); }));
}

function renderSpreads() {
  const options = TOPIC_SPREADS[state.topic];
  els.spreadGrid.innerHTML = options.map((key, i) => { const s = SPREADS[key]; return `<button type="button" class="spread-option ${key === state.spread ? "selected" : ""}" data-spread="${key}" aria-pressed="${key === state.spread}">${i === 0 ? '<span class="badge">추천</span>' : ""}<strong>${s.name} · ${s.count}장</strong><p>${s.desc}</p></button>`; }).join("");
  $$("[data-spread]").forEach(btn => btn.addEventListener("click", () => { state.spread = btn.dataset.spread; renderSpreads(); }));
  const s = SPREADS[state.spread];
  els.spreadPreview.innerHTML = `<div class="spread-preview-visual">${Array.from({length: s.count}, () => '<i class="mini-card"></i>').join("")}</div><div><strong>${s.name} 배열</strong><p>${s.positions.join(" · ")}</p></div>`;
}

function showStep(step) {
  state.step = step;
  $$(".step-panel").forEach(p => p.classList.toggle("active", Number(p.dataset.step) === step));
  $$(".progress-step").forEach((p, i) => { p.classList.toggle("active", i + 1 === step); p.classList.toggle("complete", i + 1 < step); });
  $("#progressFill").style.width = step === 1 ? "0%" : step === 2 ? "50%" : "100%";
  window.scrollTo({ top: $(".progress").offsetTop - 28, behavior: "smooth" });
}

function beginDraw() {
  const question = els.question.value.trim();
  if (question.length < 4) { els.questionError.textContent = "조금 더 구체적인 질문을 적어 주세요."; els.question.focus(); return; }
  els.questionError.textContent = "";
  state.deck = randomShuffle(buildDeck()); state.selected = [];
  renderDeck(); renderSlots(); updateSelection(); showStep(2);
}

function renderDeck(shuffleAnimation = false) {
  els.deckRow.innerHTML = state.deck.map((card, i) => `<button type="button" class="tarot-card ${shuffleAnimation ? "shuffling" : ""}" style="--i:${i}" data-card="${card.id}" aria-label="섞인 카드 ${i + 1}번"><span class="card-back"></span><span class="deck-number">${String(i + 1).padStart(2,"0")}</span></button>`).join("");
  $$("[data-card]").forEach(btn => btn.addEventListener("click", () => pickCard(btn.dataset.card)));
}

function pickCard(id) {
  const spread = SPREADS[state.spread]; if (state.selected.length >= spread.count) return;
  const card = state.deck.find(c => c.id === id); if (!card || state.selected.some(s => s.id === id)) return;
  const buf = new Uint32Array(1); crypto.getRandomValues(buf);
  state.selected.push({ ...card, isReversed: buf[0] % 100 < 28 });
  const button = document.querySelector(`[data-card="${id}"]`); button.disabled = true; button.setAttribute("aria-label", "선택한 카드");
  renderSlots(); updateSelection();
}

function renderSlots() {
  const spread = SPREADS[state.spread];
  els.chosenSlots.innerHTML = spread.positions.map((pos, i) => `<div class="chosen-slot ${state.selected[i] ? "filled" : ""}"><div class="slot-card">${state.selected[i] ? "" : `<span>${i + 1}</span>`}</div><small><b>${i + 1}번째</b>${pos}</small></div>`).join("");
}

function updateSelection() {
  const spread = SPREADS[state.spread], count = state.selected.length;
  els.selectedCount.textContent = count; els.neededCount.textContent = spread.count; els.selectionFill.style.width = `${count / spread.count * 100}%`;
  els.positionPrompt.textContent = count < spread.count ? `${count + 1}번째 카드 · ${spread.positions[count]}` : "모든 카드를 선택했어요";
  $("#drawInstruction").textContent = `${SPREADS[state.spread].name}에 필요한 ${spread.count}장을 나열된 카드에서 순서대로 골라 주세요.`;
  els.startReading.disabled = count !== spread.count; els.startReading.textContent = count === spread.count ? "AI 리딩 시작하기" : `${spread.count - count}장을 더 선택해 주세요`;
  $("#reshuffle").disabled = count > 0;
}

function reshuffle() {
  if (state.selected.length) return;
  state.deck = randomShuffle(state.deck); renderDeck(true); showToast("새로운 순서로 카드를 섞었어요");
}

function relevancePhrase(topic, reversed) {
  const phrases = {
    general: "삶의 여러 영역이 하나의 방향으로 모이는 과정",
    love: "감정을 숨기기보다 관계 안에서 확인해야 할 신호",
    career: "역할과 성장 가능성을 현실적인 행동으로 옮기는 문제",
    money: "수입보다 자원의 흐름과 지속 가능성을 살피는 문제",
    decision: "무엇을 선택할지보다 어떤 기준으로 선택할지의 문제",
    timing: "억지로 당기기보다 조건이 무르익는 징후를 읽는 문제"
  };
  return reversed ? `${phrases[topic]}에서 막힘의 원인을 먼저 보라는 뜻입니다.` : `${phrases[topic]}가 지금 질문의 중심에 있음을 보여줍니다.`;
}

function hasFinalConsonant(text) {
  const chars = [...String(text)].reverse();
  const last = chars.find(char => /[가-힣0-9]/.test(char));
  if (!last) return false;
  if (/\d/.test(last)) return ["0", "1", "3", "6", "7", "8"].includes(last);
  return (last.charCodeAt(0) - 0xac00) % 28 !== 0;
}

function particle(text, withFinal, withoutFinal) {
  return hasFinalConsonant(text) ? withFinal : withoutFinal;
}

function cardInterpretation(card, position, index) {
  const meaning = card.isReversed ? card.reversed : card.upright;
  const entry = index === 0 ? "첫 카드는 질문의 바탕을 비춥니다." : index === state.selected.length - 1 ? "마지막 카드는 이 흐름이 향하는 출구를 보여줍니다." : "앞뒤 카드 사이에서 이 카드는 흐름을 이어 주는 연결점입니다.";
  const displayedName = `${card.name}${card.isReversed ? " 역방향" : ""}`;
  return { meaning, text: `${entry} ‘${position}’ 자리에 놓인 ${displayedName}${particle(displayedName, "은", "는")} ${meaning}${particle(meaning, "을", "를")} 강조합니다. ${relevancePhrase(state.topic, card.isReversed)}` };
}

function dominantSuit(cards) {
  const counts = cards.filter(c => c.suit).reduce((a,c) => (a[c.suit] = (a[c.suit] || 0) + 1, a), {});
  return Object.keys(counts).sort((a,b) => counts[b] - counts[a])[0] || null;
}

function buildReading() {
  const cards = state.selected, spread = SPREADS[state.spread], topic = TOPICS[state.topic];
  const reversed = cards.filter(c => c.isReversed).length, majors = cards.filter(c => c.arcana === "major").length, dom = dominantSuit(cards);
  const avgSpeed = cards.reduce((sum,c) => sum + c.speed, 0) / cards.length - (reversed / cards.length * .8);
  let windowText = avgSpeed >= 4.2 ? "1–4주 안팎" : avgSpeed >= 3.2 ? "1–3개월 사이" : avgSpeed >= 2.1 ? "3–6개월 사이" : "6개월 이상의 호흡";
  if (state.topic === "timing" && avgSpeed >= 4.5) windowText = "2–3주 전후";
  const suitCopy = dom ? `${SUITS[dom].name}의 기운이 두드러져 ${SUITS[dom].theme}${particle(SUITS[dom].theme, "이", "가")} 핵심 열쇠입니다.` : "메이저 아르카나의 비중이 높아 작은 조정보다 삶의 큰 관점 전환이 중요합니다.";
  const reverseCopy = reversed >= Math.ceil(cards.length / 2) ? "역방향 카드가 많아 속도를 내기 전에 내부의 망설임과 누락된 조건을 정리해야 합니다." : "정방향의 흐름이 우세해 방향을 정했다면 작은 행동부터 현실로 옮기기 좋습니다.";
  const majorCopy = majors >= Math.max(2, Math.floor(cards.length / 3)) ? `메이저 아르카나가 ${majors}장 등장한 것은 이 질문이 단기적인 사건보다 가치관과 선택의 큰 전환에 닿아 있다는 신호입니다.` : "이번 흐름은 거대한 운명보다 반복되는 선택과 습관을 바꾸는 데서 움직이기 시작합니다.";
  const timingReason = avgSpeed >= 3.2 ? "움직임이 빠른 카드가 흐름을 주도합니다. 다만 달력의 날짜보다 실제 대화, 제안, 결정 같은 ‘첫 움직임’을 시기의 시작점으로 보세요." : "천천히 굳어지는 카드가 많습니다. 결과를 재촉하기보다 기반이 안정되는 징후를 확인할수록 정확한 타이밍을 잡을 수 있어요.";
  const advice = [
    dom ? `${SUITS[dom].theme}${particle(SUITS[dom].theme, "과", "와")} 관련된 행동을 한 가지로 좁혀 7일 안에 시작하세요.` : "이 질문에서 끝내야 할 것과 새로 시작할 것을 한 문장씩 적어 보세요.",
    reversed ? "마음에 걸리는 조건을 낙관으로 덮지 말고, 확인 가능한 사실 하나를 직접 점검하세요." : "완벽한 확신을 기다리지 말고 되돌릴 수 있는 작은 선택으로 흐름을 시험하세요.",
    majors >= 2 ? "타인의 기대보다 앞으로도 지키고 싶은 나의 기준을 먼저 선택하세요." : "결과보다 반복 가능한 리듬을 만드는 것이 이번 리딩의 핵심입니다."
  ];
  return { topic, spread, reversed, majors, dom, windowText, timingReason, advice, suitCopy, reverseCopy, majorCopy,
    title: topic.name === "선택·결정" ? "답은 선택지보다 기준에 있어요." : topic.name === "연애·관계" ? "마음의 온도차가 방향을 말해 줍니다." : topic.name === "시기·흐름" ? "변화는 이미 작은 징후로 시작됐어요." : "지금의 선택이 다음 흐름을 만들고 있어요.",
    lead: `${topic.angle}${particle(topic.angle, "을", "를")} 중심으로 카드를 읽었습니다. 가장 강한 메시지는 서두르기보다 지금 통제할 수 있는 선택을 분명히 하는 것입니다.`
  };
}

function cardVisual(card, index) {
  return `<div class="revealed-card ${card.isReversed ? "reversed" : ""}" aria-label="${card.name} ${card.isReversed ? "역방향" : "정방향"}"><span class="card-roman">${card.arcana === "major" ? String(card.number).padStart(2,"0") : String(index + 1).padStart(2,"0")}</span><span class="card-symbol">${card.symbol}</span><strong class="card-name">${card.name}</strong></div>`;
}

function renderReading() {
  const reading = state.reading = buildReading(), spread = reading.spread;
  $("#resultQuestion").textContent = `“${els.question.value.trim()}”`;
  $("#resultTitle").textContent = reading.title; $("#resultLead").textContent = reading.lead;
  $("#resultTopic").textContent = reading.topic.name; $("#resultSpread").textContent = `${reading.spread.name} · ${reading.spread.count}장`;
  $("#resultDate").textContent = new Intl.DateTimeFormat("ko-KR", { year: "numeric", month: "long", day: "numeric" }).format(new Date());
  $("#cardReadings").innerHTML = state.selected.map((card, i) => { const interp = cardInterpretation(card, spread.positions[i], i); return `<article class="reading-item">${cardVisual(card, i)}<div class="reading-copy"><span class="position">${String(i + 1).padStart(2,"0")} · ${spread.positions[i]}</span><h4>${card.name} <span>${card.isReversed ? "역방향" : "정방향"}</span></h4><p>${interp.text}</p><div class="keyword-row">${[...(card.keywords || []), card.isReversed ? "내면 점검" : "흐름 활용"].map(k => `<span>${k}</span>`).join("")}</div></div></article>`; }).join("");
  $("#synthesis").innerHTML = `<p><strong>전체 흐름.</strong> ${reading.suitCopy} ${reading.reverseCopy}</p><p><strong>질문과의 연결.</strong> ${reading.majorCopy} 카드들이 말하는 핵심은 미래를 맞히는 데 있지 않고, 지금 반복되는 패턴을 알아차린 뒤 선택의 주도권을 되찾는 데 있습니다.</p><p class="synthesis-pull">“${state.selected[0].name}에서 시작해 ${state.selected.at(-1).name}로 향하는 이 리딩은, 마음속 기준을 행동으로 옮길 때 흐름이 선명해진다고 말합니다.”</p>`;
  $("#timingWindow").textContent = reading.windowText; $("#timingText").textContent = reading.timingReason;
  $("#adviceList").innerHTML = reading.advice.map(a => `<li>${a}</li>`).join("");
}

function startReading() {
  if (state.selected.length !== SPREADS[state.spread].count) return;
  els.readingResults.hidden = true; els.readingLoading.hidden = false; showStep(3);
  const copies = ["질문의 맥락을 카드의 상징과 연결하고 있어요.", "정방향과 역방향의 균형을 살펴보는 중이에요.", "마지막으로 시기와 조언을 정리하고 있어요."];
  let i = 0; $("#loadingCopy").textContent = copies[0];
  const interval = setInterval(() => { i = (i + 1) % copies.length; $("#loadingCopy").textContent = copies[i]; }, 600);
  setTimeout(() => { clearInterval(interval); renderReading(); els.readingLoading.hidden = true; els.readingResults.hidden = false; }, 1850);
}

function resetAll() {
  state.step = 1; state.topic = "general"; state.spread = "flow3"; state.deck = []; state.selected = []; state.reading = null;
  els.question.value = ""; els.charCount.textContent = "0"; renderTopics(); renderSpreads(); showStep(1); els.question.focus();
}

async function copyReading() {
  if (!state.reading) return;
  const lines = [`별의 서재 타로`, `질문: ${els.question.value.trim()}`, `배열: ${state.reading.spread.name}`, "", ...state.selected.flatMap((c,i) => [`${i+1}. ${state.reading.spread.positions[i]} — ${c.name} ${c.isReversed ? "역방향" : "정방향"}`, cardInterpretation(c, state.reading.spread.positions[i], i).text, ""]), `실현 시기: ${state.reading.windowText}`, ...state.reading.advice.map(a => `• ${a}`)];
  try { await navigator.clipboard.writeText(lines.join("\n")); showToast("리딩 내용을 복사했어요"); } catch { showToast("브라우저에서 복사를 허용해 주세요"); }
}

let toastTimer;
function showToast(text) { const toast = $("#toast"); toast.textContent = text; toast.classList.add("show"); clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove("show"), 2200); }

els.question.addEventListener("input", () => { els.charCount.textContent = els.question.value.length; els.questionError.textContent = ""; });
$("#goDraw").addEventListener("click", beginDraw); $("#reshuffle").addEventListener("click", reshuffle); $("#startReading").addEventListener("click", startReading);
$("#backToQuestion").addEventListener("click", () => showStep(1)); $("#resetTop").addEventListener("click", resetAll); $("#newReading").addEventListener("click", resetAll); $("#copyReading").addEventListener("click", copyReading);
$("#spreadHelp").addEventListener("click", () => $("#helpDialog").showModal()); $("#closeHelp").addEventListener("click", () => $("#helpDialog").close()); $("#confirmHelp").addEventListener("click", () => $("#helpDialog").close());
renderTopics(); renderSpreads();
