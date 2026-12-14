import { DECK, SPREADS, TOPICS, TOPIC_SPREADS } from "./tarot-data.mjs";

const state = { topic: "general", spread: "flow3", deck: [], selected: [], reading: null };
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
  $$(".step-panel").forEach(p => p.classList.toggle("active", Number(p.dataset.step) === step));
  $$(".progress-step").forEach((p, i) => { p.classList.toggle("active", i + 1 === step); p.classList.toggle("complete", i + 1 < step); });
  $("#progressFill").style.width = step === 1 ? "0%" : step === 2 ? "50%" : "100%";
  window.scrollTo({ top: $(".progress").offsetTop - 28, behavior: "smooth" });
}

function beginDraw() {
  const question = els.question.value.trim();
  if (question.length < 4) { els.questionError.textContent = "조금 더 구체적인 질문을 적어 주세요."; els.question.focus(); return; }
  els.questionError.textContent = "";
  state.deck = randomShuffle(DECK); state.selected = [];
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
  els.startReading.disabled = count !== spread.count; els.startReading.textContent = count === spread.count ? "Gemini 리딩 요청하기" : `${spread.count - count}장을 더 선택해 주세요`;
  $("#reshuffle").disabled = count > 0;
}

function reshuffle() {
  if (state.selected.length) return;
  state.deck = randomShuffle(state.deck); renderDeck(true); showToast("새로운 순서로 카드를 섞었어요");
}

function cardVisual(card, index) {
  return `<div class="revealed-card ${card.isReversed ? "reversed" : ""}" aria-label="${card.name} ${card.isReversed ? "역방향" : "정방향"}"><span class="card-roman">${card.arcana === "major" ? String(card.number).padStart(2,"0") : String(index + 1).padStart(2,"0")}</span><span class="card-symbol">${card.symbol}</span><strong class="card-name">${card.name}</strong></div>`;
}

const ERROR_MESSAGES = {
  SIGN_IN: "리딩을 받으려면 사이트에 다시 로그인해 주세요.",
  BAD_REQUEST: "질문과 선택한 카드 정보를 다시 확인해 주세요.",
  GEMINI_ACCESS: "Gemini가 요청을 승인하지 않았어요. API 키와 프로젝트의 Gemini API 접근 권한을 확인해 주세요.",
  GEMINI_LIMIT: "Gemini 사용량 한도에 도달했어요. 잠시 후 다시 시도하거나 AI Studio에서 프로젝트의 사용량을 확인해 주세요.",
  GEMINI_MODEL: "Gemini 모델에 연결할 수 없어요. 프로젝트의 모델 사용 권한을 확인해 주세요.",
  GEMINI_BLOCKED: "Gemini가 이 질문의 해석을 제공하지 못했어요. 질문을 다시 작성해 주세요.",
  GEMINI_INCOMPLETE: "Gemini가 카드별 해석을 모두 보내지 못했어요. 같은 카드로 다시 요청할 수 있어요.",
  GEMINI_TIMEOUT: "Gemini의 답변이 지연되고 있어요. 같은 카드로 다시 요청할 수 있어요.",
  GEMINI_UNAVAILABLE: "Gemini 연결에 문제가 생겼어요. 잠시 후 같은 카드로 다시 요청해 주세요."
};

const SYNTHESIS_FIELDS = [
  ["answer", "질문에 대한 답"],
  ["interactions", "카드 간 연결"],
  ["conditions", "전개를 가르는 조건"]
];

let readingRequest;
let tabKey = "";
const keyDialog = $("#geminiKeyDialog");
const keyInput = $("#geminiKey");
const keyError = $("#geminiKeyError");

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
    // The card visual only uses the trusted local deck, never model or user text.
    article.innerHTML = cardVisual(card, index);

    const copy = document.createElement("div");
    copy.className = "reading-copy";
    const title = createTextElement("h4", card.name + " ");
    title.append(createTextElement("span", cardOrientation(card)));
    copy.append(
      createTextElement("span", (index + 1) + " · " + spread.positions[index], "position"),
      title,
      labeledParagraph("카드의 상징", interpretation.symbolism),
      labeledParagraph("이 자리의 의미", interpretation.interpretation)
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

function openKeyDialog(message = "") {
  keyError.textContent = message;
  if (!keyDialog.open) keyDialog.showModal();
  keyInput.focus();
}

async function startReading() {
  if (readingRequest || state.selected.length !== SPREADS[state.spread].count) return;
  const controller = new AbortController();
  readingRequest = controller;
  const usedTabKey = Boolean(tabKey);
  const headers = { "Content-Type": "application/json" };
  if (usedTabKey) headers["X-Tarot-Gemini-Key"] = tabKey;

  state.reading = null;
  $("#readingError").hidden = true;
  els.readingResults.hidden = true;
  els.readingLoading.hidden = false;
  showStep(3);

  try {
    const response = await fetch("/api/reading", {
      method: "POST",
      headers,
      signal: controller.signal,
      body: JSON.stringify({
        question: els.question.value.trim(),
        topic: state.topic,
        spread: state.spread,
        cards: state.selected.map(({ id, isReversed }) => ({ id, isReversed }))
      })
    });

    if (controller.signal.aborted) return;
    if (response.redirected) throw new Error("SIGN_IN");
    const data = await response.json();
    if (controller.signal.aborted) return;
    if (!response.ok) throw new Error(data.code || "GEMINI_UNAVAILABLE");
    renderReading(data.reading);
    state.reading = data.reading;
    els.readingResults.hidden = false;
  } catch (error) {
    if (controller.signal.aborted) return;
    if (error.message === "KEY_REQUIRED" || (error.message === "GEMINI_ACCESS" && usedTabKey)) {
      tabKey = "";
      showStep(2);
      const message = error.message === "GEMINI_ACCESS" ? ERROR_MESSAGES.GEMINI_ACCESS : "";
      openKeyDialog(message);
      return;
    }
    const message = ERROR_MESSAGES[error.message] || ERROR_MESSAGES.GEMINI_UNAVAILABLE;
    $("#readingErrorMessage").textContent = message;
    $("#readingError").hidden = false;
    $("#retryReading").focus();
  } finally {
    if (readingRequest === controller) {
      readingRequest = undefined;
      els.readingLoading.hidden = true;
    }
  }
}

function resetAll() {
  readingRequest?.abort();
  readingRequest = undefined;
  keyDialog.close();
  state.topic = "general";
  state.spread = "flow3";
  state.deck = [];
  state.selected = [];
  state.reading = null;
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
    "별의 서재 타로 · Gemini 리딩", els.question.value.trim(), spread.name, "",
    reading.title, reading.lead, "", "카드별 해석",
    ...state.selected.flatMap((card, index) => [
      (index + 1) + ". " + spread.positions[index] + " · " + card.name + " " + cardOrientation(card),
      "카드의 상징: " + reading.cards[index].symbolism,
      "이 자리의 의미: " + reading.cards[index].interpretation, ""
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

$("#geminiKeyForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const value = keyInput.value.trim();
  if (!value || !/^[!-~]+$/.test(value)) {
    keyError.textContent = "Google AI Studio에서 발급한 API 키를 확인해 주세요.";
    return;
  }
  tabKey = value;
  keyDialog.close();
  startReading();
});
keyDialog.addEventListener("close", () => {
  keyInput.value = "";
  keyError.textContent = "";
});
$("#cancelGeminiKey").addEventListener("click", () => keyDialog.close());
$("#retryReading").addEventListener("click", startReading);
$("#backToCards").addEventListener("click", () => showStep(2));

let toastTimer;
function showToast(text) { const toast = $("#toast"); toast.textContent = text; toast.classList.add("show"); clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove("show"), 2200); }

els.question.addEventListener("input", () => { els.charCount.textContent = els.question.value.length; els.questionError.textContent = ""; });
$("#goDraw").addEventListener("click", beginDraw); $("#reshuffle").addEventListener("click", reshuffle); $("#startReading").addEventListener("click", startReading);
$("#backToQuestion").addEventListener("click", () => showStep(1)); $("#resetTop").addEventListener("click", resetAll); $("#newReading").addEventListener("click", resetAll); $("#copyReading").addEventListener("click", copyReading);
$("#spreadHelp").addEventListener("click", () => $("#helpDialog").showModal()); $("#closeHelp").addEventListener("click", () => $("#helpDialog").close()); $("#confirmHelp").addEventListener("click", () => $("#helpDialog").close());
renderTopics(); renderSpreads();
