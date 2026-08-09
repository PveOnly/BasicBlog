const ROSTER_KEY = "caption-roster-v1",
  LANGUAGE_KEY = "caption-language-v1",
  HISTORY_KEY = "caption-winners-v1",
  MAX = 10;
const COPY = {
  fr: {
    games: "Jeux",
    saved: "Gagnants",
    eyebrow: "Une image, aucune bonne explication",
    setupTitle: "Qui écrit ce soir ?",
    playerName: "Nom du joueur",
    rounds: "Images",
    start: "Commencer",
    change: "Changer d'image",
    yourCaption: "Votre légende",
    submit: "Valider",
    sayAloud: "Le joueur peut la dicter à la personne qui tient l'appareil.",
    groupVote: "Vote du groupe",
    pickBest: "Choisissez la meilleure légende",
    winner: "Légende gagnante",
    savedLocally: "Enregistrée avec l'image dans ce navigateur",
    finalEyebrow: "Bataille terminée",
    finalTitle: "Les meilleures légendes",
    settings: "Modifier les joueurs",
    again: "Rejouer",
    savedOnDevice: "Enregistrées sur cet appareil",
    savedWinners: "Légendes gagnantes",
    need: "Ajoutez au moins 3 joueurs",
    ready: "{count} joueurs prêts",
    image: "Image {current} sur {total}",
    caption: "Légende {current} sur {total}",
    writing: "À toi d'écrire",
    max: "80 caractères maximum",
    vote: "Choisissez sans regarder les auteurs",
    next: "Image suivante",
    results: "Voir les résultats",
    summary: "{count} légendes gagnantes",
    placeholder: "Écrivez une légende courte",
  },
  en: {
    games: "Games",
    saved: "Winners",
    eyebrow: "One image, no good explanation",
    setupTitle: "Who is writing tonight?",
    playerName: "Player name",
    rounds: "Images",
    start: "Start",
    change: "Change image",
    yourCaption: "Your caption",
    submit: "Submit",
    sayAloud: "The player can dictate it to whoever holds the device.",
    groupVote: "Group vote",
    pickBest: "Choose the best caption",
    winner: "Winning caption",
    savedLocally: "Saved with the image in this browser",
    finalEyebrow: "Battle complete",
    finalTitle: "The best captions",
    settings: "Edit players",
    again: "Play again",
    savedOnDevice: "Saved on this device",
    savedWinners: "Winning captions",
    need: "Add at least 3 players",
    ready: "{count} players ready",
    image: "Image {current} of {total}",
    caption: "Caption {current} of {total}",
    writing: "Your turn to write",
    max: "80 characters maximum",
    vote: "Choose without checking the authors",
    next: "Next image",
    results: "See results",
    summary: "{count} winning captions",
    placeholder: "Write a short caption",
  },
};
const SCENES = [...Array(8)].map((_, i) => ({
  sheet: i < 4 ? "sheet-1.png" : "sheet-2.png",
  pos: [
    [0, 0],
    [100, 0],
    [0, 100],
    [100, 100],
  ][i % 4],
  altFr: [
    "Des pingouins en réunion",
    "Un chevalier à la caisse",
    "Un astronaute jardinier",
    "Un chien conducteur",
    "Une championne de skateboard",
    "Un chat météo",
    "Un chef et son petit pois",
    "Un dinosaure à l’arrêt de bus",
  ][i],
  altEn: [
    "Penguins in a meeting",
    "A knight at checkout",
    "An astronaut gardening",
    "A dog driving",
    "A skateboard champion",
    "A weather cat",
    "A chef and one pea",
    "A dinosaur at a bus stop",
  ][i],
}));
const COLORS = ["#e9bd5e", "#70c9b4", "#ee806f", "#8eafe0", "#cf94d3"],
  $ = (s) => document.querySelector(s),
  setup = $("#setup-screen"),
  play = $("#play-screen"),
  final = $("#final-screen"),
  roster = $("#roster"),
  input = $("#player-input"),
  status = $("#player-status"),
  start = $("#start-button"),
  langBtn = $("#language-button"),
  scene = $("#scene"),
  next = $("#next-button");
let language = localStorage.getItem(LANGUAGE_KEY) === "en" ? "en" : "fr",
  players = load(),
  rounds = 5,
  round = 0,
  deck = [],
  writer = 0,
  captions = [],
  winners = [],
  phase = "write";
function t(k, v = {}) {
  let s = COPY[language][k] || k;
  for (const [n, x] of Object.entries(v)) s = s.replaceAll("{" + n + "}", x);
  return s;
}
function load() {
  try {
    return (JSON.parse(localStorage.getItem(ROSTER_KEY)) || []).slice(0, MAX);
  } catch {
    return [];
  }
}
function save() {
  localStorage.setItem(ROSTER_KEY, JSON.stringify(players));
}
function history() {
  try {
    return JSON.parse(localStorage.getItem(HISTORY_KEY)) || [];
  } catch {
    return [];
  }
}
function shuffle(a) {
  a = [...a];
  for (let i = a.length - 1; i; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function initials(n) {
  return n
    .split(/\s+/)
    .map((x) => x[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}
function avatar(p) {
  const s = document.createElement("span");
  s.className = "avatar";
  s.style.background = COLORS[players.indexOf(p) % COLORS.length];
  s.textContent = initials(p.name);
  return s;
}
function show(s) {
  setup.hidden = s !== setup;
  play.hidden = s !== play;
  final.hidden = s !== final;
  scrollTo(0, 0);
}
function setScene(el, s) {
  el.style.backgroundImage = `url(${s.sheet})`;
  el.style.backgroundPosition = `${s.pos[0]}% ${s.pos[1]}%`;
  el.setAttribute("aria-label", language === "fr" ? s.altFr : s.altEn);
}
function renderRoster() {
  roster.replaceChildren(
    ...players.map((p) => {
      const a = document.createElement("article");
      a.className = "roster-item";
      const n = document.createElement("strong");
      n.textContent = p.name;
      const x = document.createElement("button");
      x.className = "remove";
      x.dataset.id = p.id;
      x.textContent = "×";
      a.append(avatar(p), n, x);
      return a;
    }),
  );
  status.textContent =
    players.length < 3 ? t("need") : t("ready", { count: players.length });
  start.disabled = players.length < 3;
  input.placeholder = language === "fr" ? "Entrez un nom" : "Enter a name";
}
function current() {
  return deck[round];
}
function render() {
  setScene(scene, current());
  $("#round-label").textContent = t("image", {
    current: round + 1,
    total: rounds,
  });
  $("#write-stage").hidden = phase !== "write";
  $("#vote-stage").hidden = phase !== "vote";
  $("#result-stage").hidden = phase !== "result";
  $("#change-button").disabled =
    phase !== "write" || captions.length > 0 || deck.length === SCENES.length;
  next.hidden = phase !== "result";
  if (phase === "write") {
    $("#phase-label").textContent = t("caption", {
      current: writer + 1,
      total: players.length,
    });
    $("#writer-name").textContent = players[writer].name;
    $("#caption-input").placeholder = t("placeholder");
    $("#state-label").textContent = t("writing");
    $("#state-detail").textContent = players[writer].name;
    setTimeout(() => $("#caption-input").focus(), 0);
  } else if (phase === "vote") {
    $("#phase-label").textContent = t("groupVote");
    $("#caption-list").replaceChildren(
      ...shuffle(captions).map((c) => {
        const b = document.createElement("button");
        b.className = "caption-option";
        b.dataset.id = c.id;
        b.textContent = c.text;
        return b;
      }),
    );
    $("#state-label").textContent = t("vote");
    $("#state-detail").textContent =
      `${captions.length} ${language === "fr" ? "propositions" : "entries"}`;
  } else {
    const w = winners.at(-1);
    $("#phase-label").textContent = t("winner");
    $("#winning-caption").textContent = "“" + w.caption + "”";
    $("#winning-author").textContent = w.author;
    $("#state-label").textContent = t("winner");
    $("#state-detail").textContent = w.author;
    $("#next-label").textContent =
      round === rounds - 1 ? t("results") : t("next");
  }
}
function begin() {
  save();
  deck = shuffle(SCENES).slice(0, rounds);
  round = 0;
  winners = [];
  show(play);
  prepare();
}
function prepare() {
  writer = 0;
  captions = [];
  phase = "write";
  render();
}
function submit(text) {
  captions.push({
    id: crypto.randomUUID(),
    playerId: players[writer].id,
    text,
  });
  if (++writer === players.length) phase = "vote";
  render();
}
function choose(id) {
  if (phase !== "vote") return;
  const c = captions.find((x) => x.id === id),
    p = players.find((x) => x.id === c.playerId),
    win = { scene: current(), caption: c.text, author: p.name, at: Date.now() };
  winners.push(win);
  localStorage.setItem(
    HISTORY_KEY,
    JSON.stringify([win, ...history()].slice(0, 24)),
  );
  phase = "result";
  render();
}
function advance() {
  if (round === rounds - 1) {
    renderFinal();
    show(final);
  } else {
    round++;
    prepare();
  }
}
function card(w) {
  const a = document.createElement("article");
  a.className = "winner-card";
  const pic = document.createElement("div");
  pic.className = "history-scene";
  setScene(pic, w.scene);
  const copy = document.createElement("div"),
    q = document.createElement("strong"),
    n = document.createElement("span");
  q.textContent = "“" + w.caption + "”";
  n.textContent = w.author;
  copy.append(q, n);
  a.append(pic, copy);
  return a;
}
function renderFinal() {
  $("#final-summary").textContent = t("summary", { count: winners.length });
  $("#final-list").replaceChildren(...winners.map(card));
}
function renderHistory() {
  $("#history-list").replaceChildren(
    ...history().map((w) => {
      const a = card(w);
      a.className = "history-item";
      return a;
    }),
  );
}
function apply() {
  document.documentElement.lang = language;
  document
    .querySelectorAll("[data-i18n]")
    .forEach((e) => (e.textContent = t(e.dataset.i18n)));
  langBtn.textContent = language === "fr" ? "EN" : "FR";
  $("#history-button").title =
    language === "fr" ? "Gagnants sauvegardés" : "Saved winners";
  renderRoster();
  if (!play.hidden && deck.length) render();
  if (!final.hidden) renderFinal();
  renderHistory();
}
$("#add-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = input.value.trim();
  if (
    !name ||
    players.length >= MAX ||
    players.some((p) => p.name.toLowerCase() === name.toLowerCase())
  )
    return;
  players.push({ id: crypto.randomUUID(), name });
  input.value = "";
  save();
  renderRoster();
});
roster.addEventListener("click", (e) => {
  const b = e.target.closest("[data-id]");
  if (b) {
    players = players.filter((p) => p.id !== b.dataset.id);
    save();
    renderRoster();
  }
});
$("#round-options").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  rounds = Number(b.dataset.value);
  document
    .querySelectorAll("#round-options button")
    .forEach((x) => x.classList.toggle("is-active", x === b));
});
start.addEventListener("click", begin);
$("#caption-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const text = $("#caption-input").value.trim();
  if (text) {
    $("#caption-input").value = "";
    submit(text);
  }
});
$("#caption-list").addEventListener("click", (e) => {
  const b = e.target.closest("[data-id]");
  if (b) choose(b.dataset.id);
});
next.addEventListener("click", advance);
$("#change-button").addEventListener("click", () => {
  const alternatives = SCENES.filter((scene) => !deck.includes(scene));
  if (phase === "write" && !captions.length && alternatives.length) {
    deck[round] = shuffle(alternatives)[0];
    render();
  }
});
$("#settings-button").addEventListener("click", () => show(setup));
$("#again-button").addEventListener("click", begin);
$("#history-button").addEventListener("click", () => {
  $("#history-dialog").showModal();
  renderHistory();
});
$("#close-history").addEventListener("click", () =>
  $("#history-dialog").close(),
);
langBtn.addEventListener("click", () => {
  language = language === "fr" ? "en" : "fr";
  localStorage.setItem(LANGUAGE_KEY, language);
  apply();
});
apply();
