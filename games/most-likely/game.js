const ROSTER_KEY = "most-likely-roster-v1";
const HISTORY_KEY = "most-likely-history-v1";
const LANGUAGE_KEY = "most-likely-language-v1";
const MAX_PLAYERS = 12;

const TRANSLATIONS = {
  en: {
    pageTitle: "Most Likely To",
    pageDescription: "A TV-friendly party game for finding out who is most likely to do almost anything.",
    games: "Games",
    gameName: "Most Likely To",
    pastGames: "Past games",
    partySetup: "Party setup",
    whoIsPlaying: "Who is playing?",
    playerName: "Player name",
    addPlayer: "Add player",
    numberOfPrompts: "Number of prompts",
    startGame: "Start game",
    skip: "Skip",
    currentChoice: "Current choice",
    chooseSomeone: "Choose someone",
    confirmChoice: "Confirm choice",
    finalResults: "Final results",
    holidaySuperlatives: "Holiday superlatives",
    gameComplete: "Game complete",
    editPlayers: "Edit players",
    playAgain: "Play again",
    savedOnDevice: "Saved on this device",
    noCompletedGames: "No completed games yet.",
    enterName: "Enter a name",
    groupFull: "Group is full",
    groupAppears: "Your group will appear here",
    addOneFriend: "Add 1 more friend",
    addFriends: "Add {count} more friends",
    playersReady: "{count} players ready",
    removePlayer: "Remove {name}",
    alreadyInGroup: "{name} is already in the group.",
    groupAlreadyFull: "The group is already full.",
    roundCount: "Round {current} of {total}",
    nomination: "{count} nomination",
    nominations: "{count} nominations",
    mostLikelyPrefix: "Who is most likely to ",
    confirmPlayer: "Confirm {name}",
    firstNomination: "First nomination",
    nominationsTonight: "{count} nominations tonight",
    nextPrompt: "Next prompt",
    seeResults: "See results",
    tieAtTop: "Tie at the top",
    mostNominated: "Most nominated",
    mostLikelyMoment: "Most likely to {prompt}",
    escapedNominations: "Escaped every nomination",
    completedGame: "Completed game",
    prompts: "{count} prompts",
    view: "View",
    deleteSavedGame: "Delete saved game",
    deleteConfirmation: "Delete this saved game?",
    savedGameDeleted: "Saved game deleted.",
    backToGames: "Back to all games",
    closePastGames: "Close past games",
    switchLanguage: "Passer en français",
    playersLabel: "Players",
  },
  fr: {
    pageTitle: "Qui serait le plus...",
    pageDescription: "Un jeu de soirée convivial sur TV pour découvrir qui serait le plus susceptible de tout faire.",
    games: "Jeux",
    gameName: "Qui serait...",
    pastGames: "Parties passées",
    partySetup: "Configuration",
    whoIsPlaying: "Qui joue ?",
    playerName: "Nom du joueur",
    addPlayer: "Ajouter le joueur",
    numberOfPrompts: "Nombre de questions",
    startGame: "Commencer",
    skip: "Passer",
    currentChoice: "Choix actuel",
    chooseSomeone: "Choisissez quelqu'un",
    confirmChoice: "Confirmer",
    finalResults: "Résultats finaux",
    holidaySuperlatives: "Palmarès des vacances",
    gameComplete: "Partie terminée",
    editPlayers: "Modifier les joueurs",
    playAgain: "Rejouer",
    savedOnDevice: "Enregistrées sur cet appareil",
    noCompletedGames: "Aucune partie terminée.",
    enterName: "Entrez un nom",
    groupFull: "Le groupe est complet",
    groupAppears: "Votre groupe apparaîtra ici",
    addOneFriend: "Ajoutez encore 1 ami",
    addFriends: "Ajoutez encore {count} amis",
    playersReady: "{count} joueurs prêts",
    removePlayer: "Retirer {name}",
    alreadyInGroup: "{name} est déjà dans le groupe.",
    groupAlreadyFull: "Le groupe est déjà complet.",
    roundCount: "Question {current} sur {total}",
    nomination: "{count} vote",
    nominations: "{count} votes",
    mostLikelyPrefix: "Qui serait le plus susceptible de ",
    confirmPlayer: "Confirmer {name}",
    firstNomination: "Premier vote",
    nominationsTonight: "{count} votes ce soir",
    nextPrompt: "Question suivante",
    seeResults: "Voir les résultats",
    tieAtTop: "Égalité en tête",
    mostNominated: "Plus désigné(e)",
    mostLikelyMoment: "Le plus susceptible de {prompt}",
    escapedNominations: "Aucun vote reçu",
    completedGame: "Partie terminée",
    prompts: "{count} questions",
    view: "Voir",
    deleteSavedGame: "Supprimer la partie",
    deleteConfirmation: "Supprimer cette partie enregistrée ?",
    savedGameDeleted: "Partie enregistrée supprimée.",
    backToGames: "Retour à tous les jeux",
    closePastGames: "Fermer les parties passées",
    switchLanguage: "Switch to English",
    playersLabel: "Joueurs",
  },
};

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
  holiday: { en: "Holiday chaos", fr: "Chaos en vacances", icon: "\u{2708}\u{FE0F}" },
  social: { en: "Friend-group energy", fr: "Entre amis", icon: "\u{1F389}" },
  food: { en: "Food and drink", fr: "À boire et à manger", icon: "\u{1F355}" },
  future: { en: "Future headlines", fr: "À la une demain", icon: "\u{1F52E}" },
  everyday: { en: "Everyday life", fr: "Vie quotidienne", icon: "\u{1F3E0}" },
  chaos: { en: "Pure chaos", fr: "Chaos total", icon: "\u{1F4A5}" },
};

const PROMPTS = [
  { category: "holiday", text: "miss the flight despite arriving early?", fr: "rater le vol malgré une arrivée en avance ?" },
  { category: "holiday", text: "forget where the hotel is?", fr: "oublier où se trouve l'hôtel ?" },
  { category: "holiday", text: "pack far too many clothes?", fr: "emporter beaucoup trop de vêtements ?" },
  { category: "holiday", text: "make friends with a complete stranger?", fr: "se lier d'amitié avec un parfait inconnu ?" },
  { category: "holiday", text: "get sunburned on the first day?", fr: "prendre un coup de soleil dès le premier jour ?" },
  { category: "holiday", text: "plan the entire trip in a spreadsheet?", fr: "planifier tout le voyage dans un tableur ?" },
  { category: "holiday", text: "lose their passport and find it in their bag?", fr: "perdre son passeport puis le retrouver dans son sac ?" },
  { category: "holiday", text: "wake everyone up for an early excursion?", fr: "réveiller tout le monde pour une excursion matinale ?" },
  { category: "holiday", text: "buy the most unnecessary souvenir?", fr: "acheter le souvenir le plus inutile ?" },
  { category: "holiday", text: "suggest extending the holiday another week?", fr: "proposer de prolonger les vacances d'une semaine ?" },
  { category: "social", text: "become the unofficial group leader?", fr: "devenir le chef officieux du groupe ?" },
  { category: "social", text: "start a dance floor when nobody else is dancing?", fr: "lancer la piste de danse alors que personne ne danse ?" },
  { category: "social", text: "reply to the group chat three days late?", fr: "répondre au groupe de discussion trois jours plus tard ?" },
  { category: "social", text: "remember everyone's birthday?", fr: "se souvenir de l'anniversaire de tout le monde ?" },
  { category: "social", text: "turn a quiet evening into a party?", fr: "transformer une soirée tranquille en fête ?" },
  { category: "social", text: "laugh at the worst possible moment?", fr: "rire au pire moment possible ?" },
  { category: "social", text: "give surprisingly good life advice?", fr: "donner des conseils de vie étonnamment bons ?" },
  { category: "social", text: "win an argument using completely made-up facts?", fr: "gagner un débat avec des faits complètement inventés ?" },
  { category: "social", text: "be trusted with the group playlist?", fr: "mériter qu'on lui confie la playlist du groupe ?" },
  { category: "social", text: "organize the next reunion before this one ends?", fr: "organiser les prochaines retrouvailles avant la fin de celles-ci ?" },
  { category: "food", text: "order dessert before the main course?", fr: "commander le dessert avant le plat principal ?" },
  { category: "food", text: "eat the same meal every day for a month?", fr: "manger le même repas tous les jours pendant un mois ?" },
  { category: "food", text: "become a famous chef?", fr: "devenir un chef célèbre ?" },
  { category: "food", text: "steal fries from everyone else's plate?", fr: "voler les frites dans l'assiette des autres ?" },
  { category: "food", text: "try the strangest item on the menu?", fr: "goûter le plat le plus étrange du menu ?" },
  { category: "food", text: "burn water while cooking?", fr: "réussir à faire brûler de l'eau en cuisine ?" },
  { category: "food", text: "find the best restaurant without checking reviews?", fr: "trouver le meilleur restaurant sans regarder les avis ?" },
  { category: "food", text: "bring emergency snacks everywhere?", fr: "emporter partout des snacks de secours ?" },
  { category: "food", text: "order food at two in the morning?", fr: "commander à manger à deux heures du matin ?" },
  { category: "food", text: "claim they are not hungry and then eat half your meal?", fr: "dire ne pas avoir faim puis manger la moitié de votre assiette ?" },
  { category: "future", text: "become famous by accident?", fr: "devenir célèbre par accident ?" },
  { category: "future", text: "live in another country?", fr: "vivre dans un autre pays ?" },
  { category: "future", text: "retire before everyone else?", fr: "prendre sa retraite avant tout le monde ?" },
  { category: "future", text: "invent something genuinely useful?", fr: "inventer quelque chose de vraiment utile ?" },
  { category: "future", text: "appear on a reality television show?", fr: "participer à une émission de téléréalité ?" },
  { category: "future", text: "write a bestselling book?", fr: "écrire un best-seller ?" },
  { category: "future", text: "become the mayor of a small town?", fr: "devenir maire d'une petite ville ?" },
  { category: "future", text: "buy a house purely for the swimming pool?", fr: "acheter une maison uniquement pour sa piscine ?" },
  { category: "future", text: "still be telling the same stories in forty years?", fr: "raconter encore les mêmes histoires dans quarante ans ?" },
  { category: "future", text: "move to a cabin and disappear from the internet?", fr: "partir vivre dans une cabane et disparaître d'internet ?" },
  { category: "everyday", text: "sleep through five alarms?", fr: "dormir malgré cinq réveils ?" },
  { category: "everyday", text: "spend an entire day watching one series?", fr: "passer une journée entière à regarder une seule série ?" },
  { category: "everyday", text: "have fifty unread notifications?", fr: "avoir cinquante notifications non lues ?" },
  { category: "everyday", text: "keep a plant alive for ten years?", fr: "garder une plante en vie pendant dix ans ?" },
  { category: "everyday", text: "leave their phone in the refrigerator?", fr: "laisser son téléphone dans le réfrigérateur ?" },
  { category: "everyday", text: "clean the house to avoid doing something important?", fr: "nettoyer la maison pour éviter une tâche importante ?" },
  { category: "everyday", text: "know a shortcut that actually takes longer?", fr: "connaître un raccourci qui prend en fait plus de temps ?" },
  { category: "everyday", text: "have the most organized suitcase?", fr: "avoir la valise la mieux organisée ?" },
  { category: "everyday", text: "start a new hobby and buy all the equipment immediately?", fr: "commencer un nouveau loisir et acheter immédiatement tout le matériel ?" },
  { category: "everyday", text: "fall asleep during a loud action movie?", fr: "s'endormir pendant un film d'action bruyant ?" },
  { category: "chaos", text: "survive longest in a zombie apocalypse?", fr: "survivre le plus longtemps à une apocalypse zombie ?" },
  { category: "chaos", text: "accidentally join a cult and become its leader?", fr: "rejoindre accidentellement une secte et en devenir le chef ?" },
  { category: "chaos", text: "get banned from a theme park?", fr: "se faire interdire l'entrée d'un parc d'attractions ?" },
  { category: "chaos", text: "talk their way out of being arrested?", fr: "réussir à éviter une arrestation en parlant ?" },
  { category: "chaos", text: "adopt an animal without telling anyone?", fr: "adopter un animal sans prévenir personne ?" },
  { category: "chaos", text: "win a competition they did not know they entered?", fr: "gagner un concours sans savoir y avoir participé ?" },
  { category: "chaos", text: "send a message to the wrong group chat?", fr: "envoyer un message au mauvais groupe de discussion ?" },
  { category: "chaos", text: "be mistaken for a celebrity?", fr: "être pris pour une célébrité ?" },
  { category: "chaos", text: "turn a simple task into a three-hour adventure?", fr: "transformer une tâche simple en aventure de trois heures ?" },
  { category: "chaos", text: "press the mysterious red button?", fr: "appuyer sur le mystérieux bouton rouge ?" },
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
const nextButtonLabel = document.querySelector("#next-button-label");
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
const languageButton = document.querySelector("#language-button");
const pageDescription = document.querySelector("#page-description");

let players = loadRoster();
let language = loadLanguage();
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

function loadLanguage() {
  const saved = localStorage.getItem(LANGUAGE_KEY);
  return saved === "fr" ? "fr" : "en";
}

function t(key, replacements = {}) {
  let value = TRANSLATIONS[language][key] || TRANSLATIONS.en[key] || key;
  for (const [name, replacement] of Object.entries(replacements)) {
    value = value.replaceAll("{" + name + "}", String(replacement));
  }
  return value;
}

function getLocale() {
  return language === "fr" ? "fr-FR" : "en-US";
}

function formatNominations(count) {
  return t(count === 1 ? "nomination" : "nominations", { count });
}

function getPromptText(prompt) {
  return language === "fr" ? prompt.fr : prompt.text;
}

function getSavedPromptText(vote) {
  if (language !== "fr") return vote.prompt;
  if (vote.promptFr) return vote.promptFr;
  return PROMPTS.find((prompt) => prompt.text === vote.prompt)?.fr || vote.prompt;
}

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

function applyLanguage() {
  document.documentElement.lang = language;
  document.title = t("pageTitle");
  pageDescription.content = t("pageDescription");
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });

  languageButton.textContent = language === "en" ? "FR" : "EN";
  languageButton.title = t("switchLanguage");
  languageButton.setAttribute("aria-label", t("switchLanguage"));
  document.querySelector(".back-link").setAttribute("aria-label", t("backToGames"));
  historyButton.setAttribute("aria-label", t("pastGames"));
  closeHistoryButton.title = t("closePastGames");
  closeHistoryButton.setAttribute("aria-label", t("closePastGames"));
  document.querySelector(".icon-button--add").title = t("addPlayer");
  document.querySelector(".icon-button--add").setAttribute("aria-label", t("addPlayer"));
  document.querySelector(".segment-control").setAttribute("aria-label", t("numberOfPrompts"));
  playerGrid.setAttribute("aria-label", t("playersLabel"));
  roster.dataset.empty = t("groupAppears");

  renderRoster();
  renderHistory();
  if (!playScreen.hidden && gamePrompts.length) refreshPlayCopy();
  if (!finalScreen.hidden && displayedResult) renderFinal(displayedResult);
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
  removeButton.setAttribute("aria-label", t("removePlayer", { name: player.name }));
  removeButton.title = t("removePlayer", { name: player.name });
  removeButton.innerHTML = '<span aria-hidden="true">&times;</span>';
  item.append(image, name, removeButton);
  return item;
}

function renderRoster() {
  roster.replaceChildren(...players.map(createRosterPlayer));
  const needed = Math.max(0, 3 - players.length);
  if (needed > 0) {
    playerRequirement.textContent = t(needed === 1 ? "addOneFriend" : "addFriends", { count: needed });
  } else {
    playerRequirement.textContent = t("playersReady", { count: players.length });
  }
  startButton.disabled = players.length < 3;
  playerNameInput.disabled = players.length >= MAX_PLAYERS;
  playerNameInput.placeholder = players.length >= MAX_PLAYERS ? t("groupFull") : t("enterName");
}

function addPlayer(name) {
  const cleanName = name.trim().replace(/\s+/g, " ").slice(0, 18);
  if (!cleanName) return;
  if (players.length >= MAX_PLAYERS) {
    showToast(t("groupAlreadyFull"));
    return;
  }
  if (players.some((player) => player.name.toLowerCase() === cleanName.toLowerCase())) {
    showToast(t("alreadyInGroup", { name: cleanName }));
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
  confirmButton.setAttribute("aria-label", t("confirmPlayer", { name: players[activePlayerIndex].name }));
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

function refreshPlayCopy() {
  const prompt = gamePrompts[currentRoundIndex];
  const category = CATEGORIES[prompt.category];
  roundCount.textContent = t("roundCount", { current: currentRoundIndex + 1, total: selectedRoundCount });
  scoreSummary.textContent = formatNominations(votes.length);
  promptIcon.textContent = category.icon;
  promptCategory.textContent = category[language];
  promptTitle.innerHTML = "";
  const prefix = document.createElement("span");
  prefix.textContent = t("mostLikelyPrefix");
  promptTitle.append(prefix, document.createTextNode(getPromptText(prompt)));

  if (isRevealed) {
    const player = players[activePlayerIndex];
    const score = getPlayerScore(player.id);
    revealLabel.textContent = score === 1 ? t("firstNomination") : t("nominationsTonight", { count: score });
    nextButtonLabel.textContent = currentRoundIndex === selectedRoundCount - 1 ? t("seeResults") : t("nextPrompt");
  } else if (players[activePlayerIndex]) {
    choiceName.textContent = players[activePlayerIndex].name;
    confirmButton.setAttribute("aria-label", t("confirmPlayer", { name: players[activePlayerIndex].name }));
  }
}

function renderRound() {
  isRevealed = false;
  refreshPlayCopy();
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
    promptFr: prompt.fr,
    category: prompt.category,
  });
  isRevealed = true;
  scoreSummary.textContent = formatNominations(votes.length);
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
  revealLabel.textContent = getPlayerScore(player.id) === 1 ? t("firstNomination") : t("nominationsTonight", { count: getPlayerScore(player.id) });
  revealName.textContent = player.name;
  nextButton.hidden = false;
  nextButtonLabel.textContent = currentRoundIndex === selectedRoundCount - 1 ? t("seeResults") : t("nextPrompt");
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
  moment.textContent = row.nominations.length
    ? t("mostLikelyMoment", { prompt: getSavedPromptText(row.nominations[row.nominations.length - 1]) })
    : t("escapedNominations");
  const score = document.createElement("span");
  score.className = "nomination-count";
  score.textContent = String(row.score);
  score.title = formatNominations(row.score);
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
  finalDate.textContent = new Intl.DateTimeFormat(getLocale(), { dateStyle: "long", timeStyle: "short" }).format(result.completedAt);

  winnerBand.replaceChildren();
  if (lead) {
    const image = document.createElement("img");
    image.src = createAvatar(lead);
    image.alt = winnerNames;
    const copy = document.createElement("div");
    const label = document.createElement("p");
    label.textContent = winners.length > 1 ? t("tieAtTop") : t("mostNominated");
    const title = document.createElement("h2");
    title.textContent = winnerNames;
    const detail = document.createElement("span");
    detail.textContent = formatNominations(highestScore);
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
  title.textContent = leaders || t("completedGame");
  const details = document.createElement("p");
  details.textContent =
    new Intl.DateTimeFormat(getLocale(), { dateStyle: "medium", timeStyle: "short" }).format(result.completedAt) +
    " - " +
    t("prompts", { count: result.rounds });
  copy.append(title, details);
  const actions = document.createElement("div");
  actions.className = "history-actions";
  const viewButton = document.createElement("button");
  viewButton.className = "history-view-button";
  viewButton.type = "button";
  viewButton.dataset.historyAction = "view";
  viewButton.textContent = t("view");
  const deleteButton = document.createElement("button");
  deleteButton.className = "icon-button";
  deleteButton.type = "button";
  deleteButton.dataset.historyAction = "delete";
  deleteButton.setAttribute("aria-label", t("deleteSavedGame"));
  deleteButton.title = t("deleteSavedGame");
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
  if (!result || !window.confirm(t("deleteConfirmation"))) return;
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history.filter((entry) => entry.id !== id)));
  renderHistory();
  showToast(t("savedGameDeleted"));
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
  const focusedControl = event.target.closest("button, input, select, textarea");
  if (focusedControl && !focusedControl.classList.contains("player-card")) return;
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
languageButton.addEventListener("click", () => {
  language = language === "en" ? "fr" : "en";
  localStorage.setItem(LANGUAGE_KEY, language);
  applyLanguage();
});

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

applyLanguage();
