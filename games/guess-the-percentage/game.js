const $ = (s) => document.querySelector(s);
const Q = (icon, categoryFr, categoryEn, fr, en, value) => ({
  icon,
  categoryFr,
  categoryEn,
  fr,
  en,
  value,
});
const QUESTIONS = [
  Q(
    "📱",
    "Habitudes",
    "Habits",
    "Quel pourcentage de personnes dorment avec leur téléphone à portée de main ?",
    "What percentage of people sleep with their phone within arm's reach?",
    74,
  ),
  Q(
    "⏰",
    "Sommeil",
    "Sleep",
    "Quel pourcentage appuient au moins une fois sur le bouton répétition du réveil ?",
    "What percentage hit the snooze button at least once?",
    57,
  ),
  Q(
    "🍕",
    "Nourriture",
    "Food",
    "Quel pourcentage aiment l'ananas sur la pizza ?",
    "What percentage like pineapple on pizza?",
    38,
  ),
  Q(
    "✈️",
    "Voyage",
    "Travel",
    "Quel pourcentage préfèrent le siège côté hublot dans un avion ?",
    "What percentage prefer a window seat on a plane?",
    61,
  ),
  Q(
    "🎬",
    "Divertissement",
    "Entertainment",
    "Quel pourcentage ont déjà regardé une série entière en un week-end ?",
    "What percentage have watched an entire series in one weekend?",
    46,
  ),
  Q(
    "☕",
    "Nourriture",
    "Food",
    "Quel pourcentage boivent du café tous les jours ?",
    "What percentage drink coffee every day?",
    63,
  ),
  Q(
    "🎤",
    "Soirées",
    "Parties",
    "Quel pourcentage accepteraient de chanter au karaoké devant leurs amis ?",
    "What percentage would sing karaoke in front of friends?",
    52,
  ),
  Q(
    "🐶",
    "Animaux",
    "Animals",
    "Quel pourcentage se décrivent plutôt comme une personne à chiens qu'à chats ?",
    "What percentage describe themselves as more of a dog person than a cat person?",
    56,
  ),
  Q(
    "📖",
    "Loisirs",
    "Leisure",
    "Quel pourcentage ont commencé un livre sans jamais le terminer ?",
    "What percentage have started a book and never finished it?",
    82,
  ),
  Q(
    "🍟",
    "Nourriture",
    "Food",
    "Quel pourcentage mangent quelques frites avant d'arriver à table ?",
    "What percentage eat a few fries before reaching the table?",
    68,
  ),
  Q(
    "💬",
    "Téléphone",
    "Phones",
    "Quel pourcentage préfèrent recevoir un texto plutôt qu'un appel inattendu ?",
    "What percentage prefer a text over an unexpected phone call?",
    76,
  ),
  Q(
    "🧳",
    "Voyage",
    "Travel",
    "Quel pourcentage préparent leur valise moins de 24 heures avant le départ ?",
    "What percentage pack less than 24 hours before leaving?",
    48,
  ),
  Q(
    "🎁",
    "Vie sociale",
    "Social life",
    "Quel pourcentage ont déjà prétendu aimer un cadeau ?",
    "What percentage have pretended to like a gift?",
    71,
  ),
  Q(
    "🍿",
    "Cinéma",
    "Movies",
    "Quel pourcentage pensent que le popcorn est indispensable au cinéma ?",
    "What percentage think popcorn is essential at the cinema?",
    59,
  ),
  Q(
    "🌧️",
    "Météo",
    "Weather",
    "Quel pourcentage aiment réellement les jours de pluie quand ils restent chez eux ?",
    "What percentage genuinely enjoy rainy days when staying home?",
    66,
  ),
  Q(
    "🎵",
    "Musique",
    "Music",
    "Quel pourcentage chantent quand ils sont seuls en voiture ou sous la douche ?",
    "What percentage sing when alone in the car or shower?",
    79,
  ),
  Q(
    "🛏️",
    "Maison",
    "Home",
    "Quel pourcentage font leur lit presque tous les matins ?",
    "What percentage make their bed most mornings?",
    44,
  ),
  Q(
    "🍰",
    "Nourriture",
    "Food",
    "Quel pourcentage choisiraient le dessert plutôt que l'entrée ?",
    "What percentage would choose dessert over a starter?",
    64,
  ),
  Q(
    "📸",
    "Voyage",
    "Travel",
    "Quel pourcentage prennent plus de 50 photos pendant une semaine de vacances ?",
    "What percentage take over 50 photos during a one-week holiday?",
    58,
  ),
  Q(
    "👻",
    "Peurs",
    "Fears",
    "Quel pourcentage ont peur de regarder un film d'horreur seuls ?",
    "What percentage are afraid to watch a horror film alone?",
    47,
  ),
  Q(
    "🧦",
    "Habitudes",
    "Habits",
    "Quel pourcentage ont déjà porté deux chaussettes différentes volontairement ?",
    "What percentage have deliberately worn mismatched socks?",
    35,
  ),
  Q(
    "🍝",
    "Cuisine",
    "Cooking",
    "Quel pourcentage goûtent leur plat directement avec la cuillère de cuisson ?",
    "What percentage taste food directly from the cooking spoon?",
    73,
  ),
  Q(
    "🗺️",
    "Voyage",
    "Travel",
    "Quel pourcentage préfèrent des vacances improvisées à un programme détaillé ?",
    "What percentage prefer spontaneous holidays to a detailed schedule?",
    42,
  ),
  Q(
    "🎮",
    "Jeux",
    "Games",
    "Quel pourcentage deviennent plus compétitifs qu'ils ne veulent l'admettre pendant les jeux ?",
    "What percentage get more competitive than they admit during games?",
    62,
  ),
  Q(
    "📺",
    "Divertissement",
    "Entertainment",
    "Quel pourcentage regardent parfois une émission qu'ils disent ne pas aimer ?",
    "What percentage sometimes watch a show they claim not to like?",
    54,
  ),
  Q(
    "🥐",
    "Matin",
    "Mornings",
    "Quel pourcentage préféreraient dormir une heure de plus plutôt que prendre un grand petit-déjeuner ?",
    "What percentage would rather sleep an extra hour than have a large breakfast?",
    67,
  ),
  Q(
    "🛒",
    "Achats",
    "Shopping",
    "Quel pourcentage achètent parfois quelque chose uniquement parce que c'est en promotion ?",
    "What percentage sometimes buy something only because it is on sale?",
    72,
  ),
  Q(
    "🌙",
    "Sommeil",
    "Sleep",
    "Quel pourcentage regardent leur téléphone dans les dix minutes avant de dormir ?",
    "What percentage check their phone within ten minutes of sleeping?",
    81,
  ),
  Q(
    "🏖️",
    "Voyage",
    "Travel",
    "Quel pourcentage choisiraient la mer plutôt que la montagne pour leurs prochaines vacances ?",
    "What percentage would choose the seaside over the mountains for their next holiday?",
    65,
  ),
  Q(
    "🧹",
    "Maison",
    "Home",
    "Quel pourcentage font un grand ménage juste avant de recevoir des invités ?",
    "What percentage do a major clean just before guests arrive?",
    77,
  ),
  Q(
    "🍫",
    "Nourriture",
    "Food",
    "Quel pourcentage préfèrent le chocolat au caramel ?",
    "What percentage prefer chocolate to caramel?",
    69,
  ),
  Q(
    "🗣️",
    "Vie sociale",
    "Social life",
    "Quel pourcentage ont déjà répété une conversation seuls après coup ?",
    "What percentage have replayed a conversation aloud when alone?",
    53,
  ),
  Q(
    "🚆",
    "Transport",
    "Transport",
    "Quel pourcentage préfèrent le train à l'avion pour un trajet de moins de quatre heures ?",
    "What percentage prefer the train to flying for a trip under four hours?",
    71,
  ),
  Q(
    "🔑",
    "Habitudes",
    "Habits",
    "Quel pourcentage ont déjà cherché leurs clés alors qu'elles étaient dans leur main ou leur poche ?",
    "What percentage have searched for keys that were in their hand or pocket?",
    64,
  ),
  Q(
    "🥗",
    "Nourriture",
    "Food",
    "Quel pourcentage commandent souvent le même plat dans leur restaurant préféré ?",
    "What percentage often order the same dish at their favorite restaurant?",
    58,
  ),
  Q(
    "🎉",
    "Soirées",
    "Parties",
    "Quel pourcentage préfèrent une soirée chez des amis à une sortie en boîte ?",
    "What percentage prefer a party at a friend's home to a nightclub?",
    74,
  ),
  Q(
    "💻",
    "Travail",
    "Work",
    "Quel pourcentage ont déjà assisté à une visioconférence en pantalon de pyjama ?",
    "What percentage have joined a video meeting wearing pajama bottoms?",
    41,
  ),
  Q(
    "🧊",
    "Boissons",
    "Drinks",
    "Quel pourcentage mettent des glaçons dans leur boisson même en hiver ?",
    "What percentage put ice in drinks even during winter?",
    49,
  ),
  Q(
    "🎧",
    "Musique",
    "Music",
    "Quel pourcentage écoutent de la musique pour mieux se concentrer ?",
    "What percentage listen to music to concentrate better?",
    61,
  ),
  Q(
    "🕰️",
    "Ponctualité",
    "Punctuality",
    "Quel pourcentage préfèrent arriver quinze minutes trop tôt plutôt que cinq minutes en retard ?",
    "What percentage prefer arriving fifteen minutes early to five minutes late?",
    78,
  ),
  Q(
    "🐱",
    "Animaux",
    "Animals",
    "Quel pourcentage parlent à leur animal comme s'il comprenait chaque mot ?",
    "What percentage talk to their pet as if it understood every word?",
    86,
  ),
  Q(
    "📦",
    "Achats",
    "Shopping",
    "Quel pourcentage gardent les boîtes de leurs appareils électroniques ?",
    "What percentage keep boxes from electronic devices?",
    55,
  ),
  Q(
    "🥶",
    "Météo",
    "Weather",
    "Quel pourcentage préfèrent avoir trop froid plutôt que trop chaud ?",
    "What percentage would rather be too cold than too hot?",
    57,
  ),
  Q(
    "📝",
    "Organisation",
    "Organization",
    "Quel pourcentage écrivent une liste avant de faire les courses ?",
    "What percentage write a list before grocery shopping?",
    62,
  ),
  Q(
    "🚿",
    "Habitudes",
    "Habits",
    "Quel pourcentage ont leurs meilleures idées sous la douche ?",
    "What percentage say their best ideas come in the shower?",
    51,
  ),
  Q(
    "😂",
    "Vie sociale",
    "Social life",
    "Quel pourcentage ont déjà ri sans avoir compris la blague ?",
    "What percentage have laughed without understanding the joke?",
    75,
  ),
  Q(
    "🪴",
    "Maison",
    "Home",
    "Quel pourcentage ont déjà oublié d'arroser une plante pendant plus d'une semaine ?",
    "What percentage have forgotten to water a plant for over a week?",
    68,
  ),
  Q(
    "📅",
    "Organisation",
    "Organization",
    "Quel pourcentage préfèrent planifier leur week-end avant le vendredi ?",
    "What percentage prefer to plan their weekend before Friday?",
    39,
  ),
  Q(
    "🍕",
    "Nourriture",
    "Food",
    "Quel pourcentage mangeraient volontiers une pizza froide au petit-déjeuner ?",
    "What percentage would happily eat cold pizza for breakfast?",
    43,
  ),
  Q(
    "🤳",
    "Téléphone",
    "Phones",
    "Quel pourcentage ont déjà supprimé puis repris une photo plus de cinq fois ?",
    "What percentage have deleted and retaken a photo more than five times?",
    52,
  ),
];

const I18N = {
  fr: {
    games: "Jeux",
    eyebrow: "Le panel en un nombre",
    setupTitle: "Qui sait estimer la foule ?",
    playerName: "Nom du joueur",
    rounds: "Questions",
    start: "Commencer",
    change: "Changer",
    panelNote: "Panel de jeu · estimation sur 100 personnes",
    yourGuess: "À toi d'estimer",
    lock: "Verrouiller",
    privacy: "Les estimations restent cachées jusqu'au dernier joueur.",
    panelAnswer: "Réponse du panel",
    finalKicker: "Le panel a parlé",
    finalTitle: "Classement des estimateurs",
    settings: "Modifier les joueurs",
    again: "Rejouer",
  },
  en: {
    games: "Games",
    eyebrow: "The panel in one number",
    setupTitle: "Who can estimate the crowd?",
    playerName: "Player name",
    rounds: "Questions",
    start: "Start",
    change: "Change",
    panelNote: "Game panel · estimate out of 100 people",
    yourGuess: "Your turn to estimate",
    lock: "Lock in",
    privacy: "Guesses stay hidden until the final player.",
    panelAnswer: "Panel answer",
    finalKicker: "The panel has spoken",
    finalTitle: "Estimator rankings",
    settings: "Edit players",
    again: "Play again",
  },
};
const state = {
  lang: localStorage.getItem("party-language") === "en" ? "en" : "fr",
  players: JSON.parse(localStorage.getItem("percentage-players") || "[]"),
  rounds: 10,
  deck: [],
  round: 0,
  turn: 0,
  currentGuess: 50,
  guesses: [],
  scores: [],
  roundHistory: [],
  phase: "guess",
  currentResults: [],
};
const text = (fr, en) => (state.lang === "fr" ? fr : en);
const shuffled = (a) => [...a].sort(() => Math.random() - 0.5);
const current = () => state.deck[state.round];
function show(name) {
  $("#setup-screen").hidden = name !== "setup";
  $("#play-screen").hidden = name !== "play";
  $("#final-screen").hidden = name !== "final";
  scrollTo(0, 0);
}
function avatar(player, index) {
  return `<span class="avatar" style="background:hsl(${(index * 67 + 160) % 360} 64% 68%)">${player.trim().charAt(0).toUpperCase()}</span>`;
}
function renderRoster() {
  $("#roster").innerHTML = state.players
    .map(
      (p, i) =>
        `<div class="roster-item">${avatar(p, i)}<strong>${p}</strong><button class="remove" type="button" data-index="${i}" aria-label="Remove ${p}">&times;</button></div>`,
    )
    .join("");
  const enough = state.players.length >= 2;
  $("#start-button").disabled = !enough;
  $("#player-status").textContent = enough
    ? text(
        `${state.players.length} joueurs prêts`,
        `${state.players.length} players ready`,
      )
    : text("Ajoutez au moins 2 joueurs", "Add at least 2 players");
  localStorage.setItem("percentage-players", JSON.stringify(state.players));
}
function applyLanguage() {
  document.documentElement.lang = state.lang;
  $("#language-button").textContent = state.lang === "fr" ? "EN" : "FR";
  document
    .querySelectorAll("[data-i18n]")
    .forEach((el) => (el.textContent = I18N[state.lang][el.dataset.i18n]));
  localStorage.setItem("party-language", state.lang);
  renderRoster();
  if (!$("#play-screen").hidden) {
    if (state.phase === "reveal") renderReveal();
    else renderPlay();
  }
  if (!$("#final-screen").hidden) renderFinal();
}
function begin() {
  state.deck = shuffled(QUESTIONS).slice(0, state.rounds);
  state.round = 0;
  state.turn = 0;
  state.currentGuess = 50;
  state.guesses = [];
  state.scores = state.players.map(() => 0);
  state.roundHistory = [];
  state.phase = "guess";
  state.currentResults = [];
  show("play");
  renderPlay();
}
function renderQuestion() {
  const q = current();
  $("#round-label").textContent = text(
    `Question ${state.round + 1} sur ${state.rounds}`,
    `Question ${state.round + 1} of ${state.rounds}`,
  );
  $("#category-icon").textContent = q.icon;
  $("#category-label").textContent = text(q.categoryFr, q.categoryEn);
  $("#question-text").textContent = text(q.fr, q.en);
}
function renderPlay() {
  renderQuestion();
  $("#guess-stage").hidden = false;
  $("#reveal-stage").hidden = true;
  $("#turn-label").textContent = text(
    `Estimation ${state.turn + 1} sur ${state.players.length}`,
    `Guess ${state.turn + 1} of ${state.players.length}`,
  );
  $("#player-name").textContent = state.players[state.turn];
  $("#change-button").disabled = state.guesses.length > 0;
  setGuess(state.currentGuess);
}
function setGuess(value) {
  state.currentGuess = Math.max(0, Math.min(100, Number(value)));
  $("#guess-range").value = state.currentGuess;
  $("#guess-output").innerHTML = `${state.currentGuess}<span>%</span>`;
}
function pointsFor(gap) {
  if (gap === 0) return 5;
  if (gap <= 5) return 3;
  if (gap <= 10) return 2;
  if (gap <= 15) return 1;
  return 0;
}
function submitGuess() {
  state.guesses.push(state.currentGuess);
  if (++state.turn < state.players.length) {
    state.currentGuess = 50;
    renderPlay();
  } else reveal();
}
function markerLanes(sorted) {
  const ends = [];
  return sorted.map((item) => {
    let lane = ends.findIndex((last) => item.guess - last >= 9);
    if (lane < 0) lane = ends.length;
    ends[lane] = item.guess;
    return { ...item, lane };
  });
}
function reveal() {
  const q = current();
  const results = state.players
    .map((player, i) => ({
      player,
      index: i,
      guess: state.guesses[i],
      gap: Math.abs(state.guesses[i] - q.value),
      points: pointsFor(Math.abs(state.guesses[i] - q.value)),
    }))
    .sort((a, b) => a.gap - b.gap || a.index - b.index);
  results.forEach((x) => (state.scores[x.index] += x.points));
  state.roundHistory.push(results);
  state.currentResults = results;
  state.phase = "reveal";
  renderReveal();
}
function renderReveal() {
  const q = current();
  renderQuestion();
  $("#guess-stage").hidden = true;
  $("#reveal-stage").hidden = false;
  $("#change-button").disabled = true;
  $("#turn-label").textContent = text("Réponse révélée", "Answer revealed");
  $("#answer-value").innerHTML = `${q.value}<span>%</span>`;
  $("#answer-note").textContent = text(
    `${q.value} personnes sur 100`,
    `${q.value} people out of 100`,
  );
  $("#answer-marker").style.left = q.value + "%";
  const results = state.currentResults;
  const markers = markerLanes([...results].sort((a, b) => a.guess - b.guess));
  const maxLane = Math.max(...markers.map((x) => x.lane), 0);
  $(".scale").style.marginTop = `${42 + maxLane * 31}px`;
  $("#guess-markers").innerHTML = markers
    .map(
      (x) =>
        `<span class="guess-marker" style="left:${x.guess}%;top:${-35 - x.lane * 31}px;background:hsl(${(x.index * 67 + 160) % 360} 55% 42%)" title="${x.player}: ${x.guess}%">${x.player.trim().charAt(0).toUpperCase()} ${x.guess}</span>`,
    )
    .join("");
  $("#round-results").innerHTML = results
    .map(
      (x) =>
        `<div class="result-row">${avatar(x.player, x.index)}<strong>${x.player}</strong><span>${x.guess}% · ${text("écart", "off by")} ${x.gap}</span><em>+${x.points} pt${x.points === 1 ? "" : "s"}</em></div>`,
    )
    .join("");
  $("#next-label").textContent =
    state.round === state.rounds - 1
      ? text("Voir le classement", "See rankings")
      : text("Question suivante", "Next question");
  scrollTo(0, 0);
}
function next() {
  if (++state.round >= state.rounds) {
    show("final");
    renderFinal();
  } else {
    state.turn = 0;
    state.currentGuess = 50;
    state.guesses = [];
    state.phase = "guess";
    state.currentResults = [];
    renderPlay();
  }
}
function renderFinal() {
  const ranking = state.players
    .map((player, i) => ({ player, index: i, score: state.scores[i] }))
    .sort((a, b) => b.score - a.score);
  $("#final-summary").textContent = text(
    `${state.rounds} questions jouées`,
    `${state.rounds} questions played`,
  );
  $("#podium").innerHTML = ranking
    .slice(0, 3)
    .map(
      (x, i) =>
        `<div class="podium-item"><span>${["🥇", "🥈", "🥉"][i]}</span>${avatar(x.player, x.index)}<strong>${x.player}</strong><b>${x.score} pts</b></div>`,
    )
    .join("");
  $("#final-results").innerHTML = ranking
    .map(
      (x, i) =>
        `<div class="final-row"><span>${i + 1}</span>${avatar(x.player, x.index)}<strong>${x.player}</strong><b>${x.score} pts</b></div>`,
    )
    .join("");
}
function changeQuestion() {
  const used = new Set(state.deck.map((q) => q.fr)),
    alternatives = QUESTIONS.filter((q) => !used.has(q.fr));
  if (!state.guesses.length && alternatives.length) {
    state.deck[state.round] = shuffled(alternatives)[0];
    renderQuestion();
  }
}

$("#add-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = $("#player-input"),
    name = input.value.trim();
  if (
    name &&
    state.players.length < 12 &&
    !state.players.some((p) => p.toLowerCase() === name.toLowerCase())
  ) {
    state.players.push(name);
    input.value = "";
    renderRoster();
  }
  input.focus();
});
$("#roster").addEventListener("click", (e) => {
  const b = e.target.closest(".remove");
  if (b) {
    state.players.splice(Number(b.dataset.index), 1);
    renderRoster();
  }
});
$("#round-options").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  state.rounds = Number(b.dataset.value);
  $("#round-options")
    .querySelectorAll("button")
    .forEach((x) => x.classList.toggle("is-active", x === b));
});
$("#start-button").addEventListener("click", begin);
$("#minus-button").addEventListener("click", () =>
  setGuess(state.currentGuess - 5),
);
$("#plus-button").addEventListener("click", () =>
  setGuess(state.currentGuess + 5),
);
$("#guess-range").addEventListener("input", (e) => setGuess(e.target.value));
$("#submit-button").addEventListener("click", submitGuess);
$("#change-button").addEventListener("click", changeQuestion);
$("#next-button").addEventListener("click", next);
$("#again-button").addEventListener("click", begin);
$("#settings-button").addEventListener("click", () => show("setup"));
$("#language-button").addEventListener("click", () => {
  state.lang = state.lang === "fr" ? "en" : "fr";
  applyLanguage();
});
applyLanguage();
renderRoster();
