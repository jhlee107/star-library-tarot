import { DECK, SPREADS, TOPICS, TOPIC_SPREADS } from "./tarot-data.mjs";
import { buildReading } from "./reading-engine.mjs";

const state = { topic: "general", spread: "flow3", deck: [], selected: [], reading: null };
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const els = {
  question: $("#question"), charCount: $("#charCount"), topicGrid: $("#topicGrid"), spreadGrid: $("#spreadGrid"), spreadPreview: $("#spreadPreview"),
  questionError: $("#questionError"), wheelCards: $("#wheelCards"), chosenSlots: $("#chosenSlots"), selectedCount: $("#selectedCount"), neededCount: $("#neededCount"),
  positionPrompt: $("#positionPrompt"), selectionFill: $("#selectionFill"), startReading: $("#startReading"), readingResults: $("#readingResults")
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

function showStep(step, { scroll = true } = {}) {
  $$(".step-panel").forEach(p => p.classList.toggle("active", Number(p.dataset.step) === step));
  $$(".progress-step").forEach((p, i) => { p.classList.toggle("active", i + 1 === step); p.classList.toggle("complete", i + 1 < step); });
  $("#progressFill").style.width = step === 1 ? "0%" : step === 2 ? "50%" : "100%";
  if (scroll) window.scrollTo({ top: $(".progress").offsetTop - 28, behavior: "smooth" });
}

function beginDraw() {
  const question = els.question.value.trim();
  if (question.length < 4) { els.questionError.textContent = "조금 더 구체적인 질문을 적어 주세요."; els.question.focus(); return; }
  els.questionError.textContent = "";
  state.deck = randomShuffle(DECK); state.selected = [];
  renderDeck();
  renderSlots();
  updateSelection();
  showStep(2, { scroll: false });
  $("#deckFrame").scrollIntoView({ block: "center", behavior: "smooth" });
}

function wheelPosition(index, count, radius, offset = 0) {
  const turn = (index + offset) * 2 * Math.PI / count;
  return {
    x: 50 + Math.sin(turn) * radius,
    y: 50 - Math.cos(turn) * radius,
    rotation: turn * 180 / Math.PI
  };
}

function renderDeck(shuffleAnimation = false) {
  const outerCount = 44;
  const buttons = state.deck.map((card, index) => {
    const wide = wheelPosition(index, state.deck.length, 41.1);
    const narrow = index < outerCount
      ? wheelPosition(index, outerCount, 42.3)
      : wheelPosition(index - outerCount, state.deck.length - outerCount, 29.4, 0.5);
    const number = String(index + 1).padStart(2, "0");
    const button = document.createElement("button");
    button.type = "button";
    button.className = "tarot-card";
    button.dataset.card = card.id;
    button.setAttribute("aria-label", `섞인 카드 ${index + 1}번`);
    for (const [size, point] of [["wide", wide], ["narrow", narrow]]) {
      button.style.setProperty(`--${size}-x`, `${point.x}%`);
      button.style.setProperty(`--${size}-y`, `${point.y}%`);
      button.style.setProperty(`--${size}-rotation`, `${point.rotation}deg`);
    }
    const back = document.createElement("span");
    back.className = "card-back";
    back.setAttribute("aria-hidden", "true");
    const label = document.createElement("span");
    label.className = "deck-number";
    label.textContent = number;
    back.append(label);
    button.append(back);
    button.addEventListener("click", () => pickCard(card.id));
    const highlight = () => {
      $("#wheelCaption").textContent = `${number}번 카드`;
    };
    const reset = () => {
      $("#wheelCaption").textContent = "78장의 카드";
    };
    button.addEventListener("pointerenter", highlight);
    button.addEventListener("pointerleave", reset);
    button.addEventListener("focus", highlight);
    button.addEventListener("blur", reset);
    return button;
  });
  els.wheelCards.replaceChildren(...buttons);
  $("#wheelCaption").textContent = "78장의 카드";
  if (shuffleAnimation && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    els.wheelCards.animate([{ opacity: 0.25, scale: 0.96 }, { opacity: 1, scale: 1 }], { duration: 400 });
  }
}

function pickCard(id) {
  const spread = SPREADS[state.spread]; if (state.selected.length >= spread.count) return;
  const card = state.deck.find(c => c.id === id); if (!card || state.selected.some(s => s.id === id)) return;
  const buf = new Uint32Array(1); crypto.getRandomValues(buf);
  state.selected.push({ ...card, isReversed: buf[0] % 100 < 28 });
  const button = document.querySelector(`[data-card="${id}"]`);
  button.disabled = true;
  button.classList.add("picked");
  button.setAttribute("aria-label", "선택한 카드");
  $("#wheelCaption").textContent = "78장의 카드";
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
  $("#wheelStatus").textContent = count === 0
    ? `${spread.count}장을 선택하세요`
    : `${count} / ${spread.count}장 선택`;
  $("#drawInstruction").textContent = `원을 이루는 78장 중 ${spread.count}장을 골라 주세요. 고른 순서대로 배열에 놓입니다.`;
  els.startReading.disabled = count !== spread.count; els.startReading.textContent = count === spread.count ? "상세 리딩 보기" : `${spread.count - count}장을 더 선택해 주세요`;
  $("#reshuffle").disabled = count > 0;
}

function reshuffle() {
  if (state.selected.length) return;
  state.deck = randomShuffle(state.deck); renderDeck(true); showToast("새로운 순서로 카드를 섞었어요");
}

function cardArtwork(card) {
  const image = document.createElement("img");
  image.src = `./cards/${card.id}.webp`;
  image.alt = `라이더–웨이트–스미스 ${card.name} ${cardOrientation(card)}`;
  image.className = "card-artwork";
  image.classList.toggle("reversed", card.isReversed);
  image.decoding = "async";
  return image;
}

function cardVisual(card) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "revealed-card";
  button.setAttribute("aria-label", `${card.name} ${cardOrientation(card)} 그림 확대`);
  button.setAttribute("aria-haspopup", "dialog");
  const image = cardArtwork(card);
  image.loading = "lazy";
  button.append(image);
  button.addEventListener("click", () => {
    $("#artworkTitle").textContent = `${card.name} · ${cardOrientation(card)}`;
    $("#enlargedArtwork").replaceChildren(cardArtwork(card));
    $("#artworkDialog").showModal();
  });
  return button;
}

const SYNTHESIS_FIELDS = [
  ["answer", "질문에 대한 답"],
  ["interactions", "카드 간 연결"],
  ["conditions", "전개를 가르는 조건"]
];

function cardOrientation(card) {
  return card.isReversed ? "역방향" : "정방향";
}

function createTextElement(tag, value, className) {
  const element = document.createElement(tag);
  element.textContent = value;
  if (className) element.className = className;
  return element;
}

function labeledParagraph(label, value) {
  const paragraph = document.createElement("p");
  paragraph.append(createTextElement("strong", label), " " + value);
  return paragraph;
}

function renderReading(reading) {
  const spread = SPREADS[state.spread];
  $("#resultQuestion").textContent = "“" + els.question.value.trim() + "”";
  $("#resultTitle").textContent = reading.title;
  $("#resultLead").textContent = reading.lead;
  $("#resultTopic").textContent = TOPICS[state.topic].name;
  $("#resultSpread").textContent = spread.name + " · " + spread.count + "장";
  $("#resultDate").textContent = new Intl.DateTimeFormat("ko-KR", {
    year: "numeric", month: "long", day: "numeric"
  }).format(new Date());

  const articles = state.selected.map((card, index) => {
    const interpretation = reading.cards[index];
    const article = document.createElement("article");
    article.className = "reading-item";
    article.append(cardVisual(card));

    const copy = document.createElement("div");
    copy.className = "reading-copy";
    const title = createTextElement("h4", card.name + " ");
    title.append(createTextElement("span", cardOrientation(card)));
    copy.append(
      createTextElement("span", (index + 1) + " · " + spread.positions[index], "position"),
      title,
      labeledParagraph("카드의 상징", interpretation.symbolism),
      labeledParagraph("이 자리의 의미", interpretation.interpretation),
      labeledParagraph("질문에 적용하기", interpretation.check)
    );
    article.append(copy);
    return article;
  });
  $("#cardReadings").replaceChildren(...articles);
  $("#synthesis").replaceChildren(...SYNTHESIS_FIELDS.map(([key, label]) => labeledParagraph(label, reading.synthesis[key])));
  $("#timingWindow").textContent = reading.timing.window;
  $("#timingText").textContent = reading.timing.rationale;
  $("#timingSignal").replaceChildren(labeledParagraph("살펴볼 징후", reading.timing.signal));
  $("#adviceList").replaceChildren(...reading.advice.map((item) => createTextElement("li", item)));
}

function startReading() {
  if (state.selected.length !== SPREADS[state.spread].count) return;
  const reading = buildReading({
    question: els.question.value.trim(),
    topic: state.topic,
    spread: state.spread,
    selected: state.selected
  });
  state.reading = reading;
  renderReading(reading);
  els.readingResults.hidden = false;
  showStep(3);
}

function resetAll() {
  state.topic = "general";
  state.spread = "flow3";
  state.deck = [];
  state.selected = [];
  state.reading = null;
  els.readingResults.hidden = true;
  els.question.value = "";
  els.charCount.textContent = "0";
  els.questionError.textContent = "";
  renderTopics();
  renderSpreads();
  showStep(1);
  els.question.focus();
}

async function copyReading() {
  const reading = state.reading;
  if (!reading) return;
  const spread = SPREADS[state.spread];
  const lines = [
    "별의 서재 타로 · 상세 리딩", els.question.value.trim(), spread.name, "",
    reading.title, reading.lead, "", "카드별 해석",
    ...state.selected.flatMap((card, index) => [
      (index + 1) + ". " + spread.positions[index] + " · " + card.name + " " + cardOrientation(card),
      "카드의 상징: " + reading.cards[index].symbolism,
      "이 자리의 의미: " + reading.cards[index].interpretation,
      "질문에 적용하기: " + reading.cards[index].check, ""
    ]),
    "종합 해석",
    ...SYNTHESIS_FIELDS.map(([key, label]) => label + ": " + reading.synthesis[key]),
    "", "시기와 변화의 징후", reading.timing.window, reading.timing.rationale, reading.timing.signal,
    "", "카드의 조언", ...reading.advice.map((item) => "• " + item)
  ];
  try {
    await navigator.clipboard.writeText(lines.join("\n"));
    showToast("리딩 내용을 복사했어요");
  } catch {
    showToast("브라우저에서 복사를 허용해 주세요");
  }
}

let toastTimer;
function showToast(text) { const toast = $("#toast"); toast.textContent = text; toast.classList.add("show"); clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove("show"), 2200); }

els.question.addEventListener("input", () => { els.charCount.textContent = els.question.value.length; els.questionError.textContent = ""; });
$("#goDraw").addEventListener("click", beginDraw); $("#reshuffle").addEventListener("click", reshuffle); $("#startReading").addEventListener("click", startReading);
$("#backToQuestion").addEventListener("click", () => showStep(1)); $("#resetTop").addEventListener("click", resetAll); $("#newReading").addEventListener("click", resetAll); $("#copyReading").addEventListener("click", copyReading);
$("#spreadHelp").addEventListener("click", () => $("#helpDialog").showModal()); $("#closeHelp").addEventListener("click", () => $("#helpDialog").close()); $("#confirmHelp").addEventListener("click", () => $("#helpDialog").close());
$("#closeArtwork").addEventListener("click", () => $("#artworkDialog").close());
renderTopics(); renderSpreads();
