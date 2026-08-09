const ROSTER_KEY = "most-likely-roster-v1";
const HISTORY_KEY = "most-likely-history-v1";
const MAX_PLAYERS = 12;

const AVATAR_PALETTES = [
  ["#ef776d", "#ffd36f"],
  ["#6faddd", "#a8e1ef"],
  ["#6eb58e", "#c1edcc"],
  ["#b47bc2", "#e8b7e7"],
  ["#e39a5f", "#ffe09a"],
  ["#d8789a", "#ffc0ce"],
  ["#648fca", "#b6cbf2"],
  ["#8fab68", "#d7e6a8"],
  ["#b88b71", "#edc5a9"],
  ["#5db4ad", "#a8e5d8"],
  ["#d16e68", "#f4ada2"],
  ["#8e82c8", "#ccc3f0"],
];

const CATEGORIES = {
  holiday: { label: "Holiday chaos", icon: "\u{2708}\u{FE0F}" },
  social: { label: "Friend-group energy", icon: "\u{1F389}" },
  food: { label: "Food and drink", icon: "\u{1F355}" },
  future: { label: "Future headlines", icon: "\u{1F52E}" },
  everyday: { label: "Everyday life", icon: "\u{1F3E0}" },
  chaos: { label: "Pure chaos", icon: "\u{1F4A5}" },
};

const PROMPTS = [
  { category: "holiday", text: "miss the flight despite arriving early?" },
  { category: "holiday", text: "forget where the hotel is?" },
  { category: "holiday", text: "pack far too many clothes?" },
  { category: "holiday", text: "make friends with a complete stranger?" },
  { category: "holiday", text: "get sunburned on the first day?" },
  { category: "holiday", text: "plan the entire trip in a spreadsheet?" },
  { category: "holiday", text: "lose their passport and find it in their bag?" },
  { category: "holiday", text: "wake everyone up for an early excursion?" },
  { category: "holiday", text: "buy the most unnecessary souvenir?" },
  { category: "holiday", text: "suggest extending the holiday another week?" },
  { category: "social", text: "become the unofficial group leader?" },
  { category: "social", text: "start a dance floor when nobody else is dancing?" },
  { category: "social", text: "reply to the group chat three days late?" },
  { category: "social", text: "remember everyone's birthday?" },
  { category: "social", text: "turn a quiet evening into a party?" },
  { category: "social", text: "laugh at the worst possible moment?" },
  { category: "social", text: "give surprisingly good life advice?" },
  { category: "social", text: "win an argument using completely made-up facts?" },
  { category: "social", text: "be trusted with the group playlist?" },
  { category: "social", text: "organize the next reunion before this one ends?" },
  { category: "food", text: "order dessert before the main course?" },
  { category: "food", text: "eat the same meal every day for a month?" },
  { category: "food", text: "become a famous chef?" },
  { category: "food", text: "steal fries from everyone else's plate?" },
  { category: "food", text: "try the strangest item on the menu?" },
  { category: "food", text: "burn water while cooking?" },
  { category: "food", text: "find the best restaurant without checking reviews?" },
  { category: "food", text: "bring emergency snacks everywhere?" },
  { category: "food", text: "order food at two in the morning?" },
  { category: "food", text: "claim they are not hungry and then eat half your meal?" },
  { category: "future", text: "become famous by accident?" },
  { category: "future", text: "live in another country?" },
  { category: "future", text: "retire before everyone else?" },
  { category: "future", text: "invent something genuinely useful?" },
  { category: "future", text: "appear on a reality television show?" },
  { category: "future", text: "write a bestselling book?" },
  { category: "future", text: "become the mayor of a small town?" },
  { category: "future", text: "buy a house purely for the swimming pool?" },
  { category: "future", text: "still be telling the same stories in forty years?" },
  { category: "future", text: "move to a cabin and disappear from the internet?" },
  { category: "everyday", text: "sleep through five alarms?" },
  { category: "everyday", text: "spend an entire day watching one series?" },
  { category: "everyday", text: "have fifty unread notifications?" },
  { category: "everyday", text: "keep a plant alive for ten years?" },
  { category: "everyday", text: "leave their phone in the refrigerator?" },
  { category: "everyday", text: "clean the house to avoid doing something important?" },
  { category: "everyday", text: "know a shortcut that actually takes longer?" },
  { category: "everyday", text: "have the most organized suitcase?" },
  { category: "everyday", text: "start a new hobby and buy all the equipment immediately?" },
  { category: "everyday", text: "fall asleep during a loud action movie?" },
  { category: "chaos", text: "survive longest in a zombie apocalypse?" },
  { category: "chaos", text: "accidentally join a cult and become its leader?" },
  { category: "chaos", text: "get banned from a theme park?" },
  { category: "chaos", text: "talk their way out of being arrested?" },
  { category: "chaos", text: "adopt an animal without telling anyone?" },
  { category: "chaos", text: "win a competition they did not know they entered?" },
  { category: "chaos", text: "send a message to the wrong group chat?" },
  { category: "chaos", text: "be mistaken for a celebrity?" },
  { category: "chaos", text: "turn a simple task into a three-hour adventure?" },
  { category: "chaos", text: "press the mysterious red button?" },
];

const setupScreen = document.querySelector("#setup-screen");
const playScreen = document.querySelector("#play-screen");
const finalScreen = document.querySelector("#final-screen");
const addPlayerForm = document.querySelector("#add-player-form");
const playerNameInput = document.querySelector("#player-name");
const roster = document.querySelector("#roster");
const playerRequirement = document.querySelector("#player-requirement");
const startButton = document.querySelector("#start-button");
const roundButtons = [...document.querySelectorAll("[data-round-count]")];
const roundCount = document.querySelector("#round-count");
const scoreSummary = document.querySelector("#score-summary");
const skipButton = document.querySelector("#skip-button");
const promptIcon = document.querySelector("#prompt-icon");
const promptCategory = document.querySelector("#prompt-category");
const promptTitle = document.querySelector("#prompt-title");
const playerGrid = document.querySelector("#player-grid");
const choiceCopy = document.querySelector("#choice-copy");
const choiceName = document.querySelector("#choice-name");
const confirmButton = document.querySelector("#confirm-button");
const revealCopy = document.querySelector("#reveal-copy");
const revealLabel = document.querySelector("#reveal-label");
const revealName = document.querySelector("#reveal-name");
const nextButton = document.querySelector("#next-button");
const finalDate = document.querySelector("#final-date");
const winnerBand = document.querySelector("#winner-band");
const finalList = document.querySelector("#final-list");
const editPlayersButton = document.querySelector("#edit-players-button");
const playAgainButton = document.querySelector("#play-again-button");
const historyButton = document.querySelector("#history-button");
const historyDialog = document.querySelector("#history-dialog");
const historyList = document.querySelector("#history-list");
const historyEmpty = document.querySelector("#history-empty");
const closeHistoryButton = document.querySelector("#close-history-button");
const toast = document.querySelector("#toast");

let players = loadRoster();
let selectedRoundCount = 15;
let promptDeck = [];
let gamePrompts = [];
let replacementPromptIndex = 0;
let currentRoundIndex = 0;
let activePlayerIndex = 0;
let votes = [];
let isRevealed = false;
let displayedResult = null;
let toastTimer;

function createId(prefix) {
  if (window.crypto && typeof window.crypto.randomUUID === "function") return prefix + "-" + window.crypto.randomUUID();
  return prefix + "-" + Date.now() + "-" + Math.random().toString(16).slice(2);
}

function shuffle(items) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const target = Math.floor(Math.random() * (index + 1));
    [result[index], result[target]] = [result[target], result[index]];
  }
  return result;
}

function loadRoster() {
  try {
    const saved = JSON.parse(localStorage.getItem(ROSTER_KEY));
    if (!Array.isArray(saved)) return [];
    return saved
      .filter((player) => player && typeof player.name === "string" && player.name.trim())
      .slice(0, MAX_PLAYERS)
      .map((player, index) => ({
        id: typeof player.id === "string" ? player.id : createId("player"),
        name: player.name.trim().slice(0, 18),
        colorIndex: Number.isInteger(player.colorIndex) ? player.colorIndex % AVATAR_PALETTES.length : index,
      }));
  } catch {
    return [];
  }
}

function saveRoster() {
  localStorage.setItem(ROSTER_KEY, JSON.stringify(players));
}

function loadHistory() {
  try {
    const saved = JSON.parse(localStorage.getItem(HISTORY_KEY));
    return Array.isArray(saved) ? saved.slice(0, 12) : [];
  } catch {
    return [];
  }
}

function saveResult(result) {
  const history = loadHistory();
  history.unshift(result);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(0, 12)));
}

function getInitials(name) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

function createAvatar(player) {
  const canvas = document.createElement("canvas");
  canvas.width = 320;
  canvas.height = 240;
  const context = canvas.getContext("2d");
  const palette = AVATAR_PALETTES[player.colorIndex % AVATAR_PALETTES.length];

  context.fillStyle = palette[0];
  context.fillRect(0, 0, 320, 240);
  context.globalAlpha = 0.25;
  context.fillStyle = palette[1];
  context.beginPath();
  context.arc(62, 44, 72, 0, Math.PI * 2);
  context.fill();
  context.beginPath();
  context.arc(286, 216, 94, 0, Math.PI * 2);
  context.fill();
  context.globalAlpha = 1;

  context.fillStyle = "rgba(17, 23, 22, 0.82)";
  context.beginPath();
  context.arc(160, 120, 72, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = "#ffffff";
  context.font = '800 64px Inter, "Segoe UI", sans-serif';
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillText(getInitials(player.name), 160, 124);
  return canvas.toDataURL("image/png");
}

function showToast(message) {
  window.clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("is-visible");
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2400);
}

function showScreen(screen) {
  setupScreen.hidden = screen !== setupScreen;
  playScreen.hidden = screen !== playScreen;
  finalScreen.hidden = screen !== finalScreen;
  window.scrollTo({ top: 0, behavior: "auto" });
}

function createRosterPlayer(player) {
  const item = document.createElement("article");
  item.className = "roster-player";
  item.dataset.playerId = player.id;

  const image = document.createElement("img");
  image.src = createAvatar(player);
  image.alt = "";

  const name = document.createElement("strong");
  name.textContent = player.name;

  const removeButton = document.createElement("button");
  removeButton.className = "icon-button";
  removeButton.type = "button";
  removeButton.dataset.removePlayer = player.id;
  removeButton.setAttribute("aria-label", "Remove " + player.name);
  removeButton.title = "Remove " + player.name;
  removeButton.innerHTML = '<span aria-hidden="true">&times;</span>';
  item.append(image, name, removeButton);
  return item;
}

function renderRoster() {
  roster.replaceChildren(...players.map(createRosterPlayer));
  const needed = Math.max(0, 3 - players.length);
  if (needed > 0) {
    playerRequirement.textContent = "Add " + needed + " more " + (needed === 1 ? "friend" : "friends");
  } else {
    playerRequirement.textContent = players.length + " players ready";
  }
  startButton.disabled = players.length < 3;
  playerNameInput.disabled = players.length >= MAX_PLAYERS;
  playerNameInput.placeholder = players.length >= MAX_PLAYERS ? "Group is full" : "Enter a name";
}

function addPlayer(name) {
  const cleanName = name.trim().replace(/\s+/g, " ").slice(0, 18);
  if (!cleanName) return;
  if (players.length >= MAX_PLAYERS) {
    showToast("The group is already full.");
    return;
  }
  if (players.some((player) => player.name.toLowerCase() === cleanName.toLowerCase())) {
    showToast(cleanName + " is already in the group.");
    return;
  }
  players.push({ id: createId("player"), name: cleanName, colorIndex: players.length % AVATAR_PALETTES.length });
  saveRoster();
  renderRoster();
  playerNameInput.value = "";
  playerNameInput.focus();
}

function removePlayer(id) {
  players = players.filter((player) => player.id !== id);
  saveRoster();
  renderRoster();
}

function createPlayerCard(player, index) {
  const card = document.createElement("button");
  card.className = "player-card";
  card.type = "button";
  card.dataset.playerIndex = String(index);
  card.dataset.playerId = player.id;
  card.setAttribute("role", "option");
  card.setAttribute("aria-selected", "false");

  const image = document.createElement("img");
  image.src = createAvatar(player);
  image.alt = player.name;
  const name = document.createElement("strong");
  name.textContent = player.name;
  card.append(image, name);
  return card;
}

function setActivePlayer(index, focusCard = false) {
  const cards = [...playerGrid.querySelectorAll(".player-card")];
  if (!cards.length) return;
  activePlayerIndex = (index + cards.length) % cards.length;
  cards.forEach((card, cardIndex) => {
    const isActive = cardIndex === activePlayerIndex;
    card.classList.toggle("is-active", isActive);
    card.setAttribute("aria-selected", String(isActive));
  });
  choiceName.textContent = players[activePlayerIndex].name;
  confirmButton.disabled = false;
  confirmButton.setAttribute("aria-label", "Confirm " + players[activePlayerIndex].name);
  if (focusCard) {
    const activeCard = cards[activePlayerIndex];
    activeCard.focus({ preventScroll: true });
    activeCard.scrollIntoView({ block: "nearest", inline: "nearest" });
    window.requestAnimationFrame(() => {
      const cardRect = activeCard.getBoundingClientRect();
      const footerTop = document.querySelector(".game-action-bar").getBoundingClientRect().top;
      if (cardRect.bottom > footerTop - 10) {
        window.scrollBy({ top: cardRect.bottom - footerTop + 14, behavior: "smooth" });
      }
    });
  }
}

function renderRound() {
  const prompt = gamePrompts[currentRoundIndex];
  const category = CATEGORIES[prompt.category];
  isRevealed = false;
  roundCount.textContent = "Round " + (currentRoundIndex + 1) + " of " + selectedRoundCount;
  scoreSummary.textContent = votes.length + " " + (votes.length === 1 ? "nomination" : "nominations");
  promptIcon.textContent = category.icon;
  promptCategory.textContent = category.label;
  promptTitle.innerHTML = "";
  const prefix = document.createElement("span");
  prefix.textContent = "Who is most likely to ";
  promptTitle.append(prefix, document.createTextNode(prompt.text));
  playerGrid.replaceChildren(...players.map(createPlayerCard));
  choiceCopy.hidden = false;
  confirmButton.hidden = false;
  revealCopy.hidden = true;
  nextButton.hidden = true;
  skipButton.disabled = false;
  setActivePlayer(0, false);
  window.setTimeout(() => playerGrid.querySelector(".player-card")?.focus({ preventScroll: true }), 0);
}

function startGame() {
  if (players.length < 3) return;
  saveRoster();
  promptDeck = shuffle(PROMPTS);
  gamePrompts = promptDeck.slice(0, selectedRoundCount);
  replacementPromptIndex = selectedRoundCount;
  currentRoundIndex = 0;
  activePlayerIndex = 0;
  votes = [];
  displayedResult = null;
  showScreen(playScreen);
  renderRound();
}

function skipPrompt() {
  if (isRevealed) return;
  if (replacementPromptIndex >= promptDeck.length) promptDeck = shuffle(PROMPTS);
  gamePrompts[currentRoundIndex] = promptDeck[replacementPromptIndex % promptDeck.length];
  replacementPromptIndex += 1;
  renderRound();
}

function getPlayerScore(playerId) {
  return votes.filter((vote) => vote.playerId === playerId).length;
}

function recordVote() {
  if (isRevealed || !players[activePlayerIndex]) return;
  const player = players[activePlayerIndex];
  const prompt = gamePrompts[currentRoundIndex];
  votes.push({
    playerId: player.id,
    prompt: prompt.text,
    category: prompt.category,
  });
  isRevealed = true;
  scoreSummary.textContent = votes.length + " " + (votes.length === 1 ? "nomination" : "nominations");
  skipButton.disabled = true;

  const cards = [...playerGrid.querySelectorAll(".player-card")];
  cards.forEach((card, index) => {
    card.disabled = true;
    card.classList.toggle("is-winner", index === activePlayerIndex);
    card.classList.toggle("is-dimmed", index !== activePlayerIndex);
  });

  choiceCopy.hidden = true;
  confirmButton.hidden = true;
  revealCopy.hidden = false;
  revealLabel.textContent = getPlayerScore(player.id) === 1 ? "First nomination" : getPlayerScore(player.id) + " nominations tonight";
  revealName.textContent = player.name;
  nextButton.hidden = false;
  nextButton.firstChild.textContent = currentRoundIndex === selectedRoundCount - 1 ? "See results " : "Next prompt ";
  nextButton.focus({ preventScroll: true });
}

function nextRound() {
  if (!isRevealed) return;
  if (currentRoundIndex >= selectedRoundCount - 1) {
    finishGame();
    return;
  }
  currentRoundIndex += 1;
  renderRound();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function buildResult() {
  return {
    id: createId("game"),
    completedAt: Date.now(),
    rounds: votes.length,
    players: players.map((player) => ({ ...player })),
    votes: votes.map((vote) => ({ ...vote })),
  };
}

function getResultRows(result) {
  return result.players
    .map((player) => {
      const nominations = result.votes.filter((vote) => vote.playerId === player.id);
      return { ...player, score: nominations.length, nominations };
    })
    .sort((left, right) => right.score - left.score || left.name.localeCompare(right.name));
}

function createFinalPlayer(row) {
  const item = document.createElement("article");
  item.className = "final-player";
  const image = document.createElement("img");
  image.src = createAvatar(row);
  image.alt = "";
  const name = document.createElement("strong");
  name.textContent = row.name;
  const moment = document.createElement("p");
  moment.textContent = row.nominations.length ? "Most likely to " + row.nominations[row.nominations.length - 1].prompt : "Escaped every nomination";
  const score = document.createElement("span");
  score.className = "nomination-count";
  score.textContent = String(row.score);
  score.title = row.score + " nominations";
  item.append(image, name, moment, score);
  return item;
}

function renderFinal(result) {
  displayedResult = result;
  const rows = getResultRows(result);
  const highestScore = rows[0]?.score || 0;
  const winners = rows.filter((row) => row.score === highestScore);
  const lead = winners[0];
  const winnerNames = winners.map((winner) => winner.name).join(" & ");
  finalDate.textContent = new Intl.DateTimeFormat(undefined, { dateStyle: "long", timeStyle: "short" }).format(result.completedAt);

  winnerBand.replaceChildren();
  if (lead) {
    const image = document.createElement("img");
    image.src = createAvatar(lead);
    image.alt = winnerNames;
    const copy = document.createElement("div");
    const label = document.createElement("p");
    label.textContent = winners.length > 1 ? "Tie at the top" : "Most nominated";
    const title = document.createElement("h2");
    title.textContent = winnerNames;
    const detail = document.createElement("span");
    detail.textContent = highestScore + " " + (highestScore === 1 ? "nomination" : "nominations");
    copy.append(label, title, detail);
    winnerBand.append(image, copy);
  }
  finalList.replaceChildren(...rows.map(createFinalPlayer));
  showScreen(finalScreen);
}

function finishGame() {
  const result = buildResult();
  saveResult(result);
  renderHistory();
  renderFinal(result);
}

function createHistoryItem(result) {
  const rows = getResultRows(result);
  const highestScore = rows[0]?.score || 0;
  const leaders = rows.filter((row) => row.score === highestScore).map((row) => row.name).join(" & ");
  const item = document.createElement("article");
  item.className = "history-item";
  item.dataset.resultId = result.id;
  const copy = document.createElement("div");
  const title = document.createElement("h3");
  title.textContent = leaders || "Completed game";
  const details = document.createElement("p");
  details.textContent = new Intl.DateTimeFormat(undefined, { dateStyle: "medium", timeStyle: "short" }).format(result.completedAt) + " - " + result.rounds + " prompts";
  copy.append(title, details);
  const actions = document.createElement("div");
  actions.className = "history-actions";
  const viewButton = document.createElement("button");
  viewButton.className = "history-view-button";
  viewButton.type = "button";
  viewButton.dataset.historyAction = "view";
  viewButton.textContent = "View";
  const deleteButton = document.createElement("button");
  deleteButton.className = "icon-button";
  deleteButton.type = "button";
  deleteButton.dataset.historyAction = "delete";
  deleteButton.setAttribute("aria-label", "Delete saved game");
  deleteButton.title = "Delete saved game";
  deleteButton.innerHTML = '<span aria-hidden="true">&times;</span>';
  actions.append(viewButton, deleteButton);
  item.append(copy, actions);
  return item;
}

function renderHistory() {
  const history = loadHistory();
  historyList.replaceChildren(...history.map(createHistoryItem));
  historyEmpty.hidden = history.length > 0;
}

function deleteHistoryResult(id) {
  const history = loadHistory();
  const result = history.find((entry) => entry.id === id);
  if (!result || !window.confirm("Delete this saved game?")) return;
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history.filter((entry) => entry.id !== id)));
  renderHistory();
  showToast("Saved game deleted.");
}

addPlayerForm.addEventListener("submit", (event) => {
  event.preventDefault();
  addPlayer(playerNameInput.value);
});

roster.addEventListener("click", (event) => {
  const button = event.target.closest("[data-remove-player]");
  if (button) removePlayer(button.dataset.removePlayer);
});

for (const button of roundButtons) {
  button.addEventListener("click", () => {
    selectedRoundCount = Number(button.dataset.roundCount);
    roundButtons.forEach((candidate) => candidate.classList.toggle("is-active", candidate === button));
  });
}

playerGrid.addEventListener("click", (event) => {
  const card = event.target.closest(".player-card");
  if (!card || isRevealed) return;
  setActivePlayer(Number(card.dataset.playerIndex), true);
});

document.addEventListener("keydown", (event) => {
  if (historyDialog.open || playScreen.hidden) return;
  if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Enter", " "].includes(event.key)) return;
  event.preventDefault();
  if (isRevealed) {
    if (event.key === "Enter" || event.key === " ") nextRound();
    return;
  }
  if (event.key === "Enter" || event.key === " ") {
    recordVote();
    return;
  }
  const direction = event.key === "ArrowLeft" || event.key === "ArrowUp" ? -1 : 1;
  setActivePlayer(activePlayerIndex + direction, true);
});

startButton.addEventListener("click", startGame);
skipButton.addEventListener("click", skipPrompt);
confirmButton.addEventListener("click", recordVote);
nextButton.addEventListener("click", nextRound);
editPlayersButton.addEventListener("click", () => {
  showScreen(setupScreen);
  renderRoster();
});
playAgainButton.addEventListener("click", () => {
  if (displayedResult?.players?.length) {
    players = displayedResult.players.map((player) => ({ ...player }));
    saveRoster();
    renderRoster();
  }
  startGame();
});
historyButton.addEventListener("click", () => {
  renderHistory();
  historyDialog.showModal();
});
closeHistoryButton.addEventListener("click", () => historyDialog.close());

historyList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-history-action]");
  if (!button) return;
  const id = button.closest(".history-item").dataset.resultId;
  if (button.dataset.historyAction === "delete") deleteHistoryResult(id);
  if (button.dataset.historyAction === "view") {
    const result = loadHistory().find((entry) => entry.id === id);
    if (!result) return;
    historyDialog.close();
    renderFinal(result);
  }
});

renderRoster();
renderHistory();
