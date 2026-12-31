'use strict';

const prefix = 'telepathie-v1-';
const minimum = 3;
const choices = { rounds: [5, 10, 15], timer: [5, 8, 12] };
const defaultRounds = 10;
const copy = {
  games: ['Jeux', 'Games'],
  rules: ['Règles', 'Rules'],
  players: ['Joueurs', 'Players'],
  player: ['Joueur', 'Player'],
  edit: ['Sélectionnez une place pour la renommer.', 'Select a seat to change its name.'],
  rename: ['Renommer', 'Rename'],
  duplicate: ['Choisissez un prénom différent.', 'Choose a different name.'],
  more: ['Ajouter un joueur', 'Add a player'],
  fewer: ['Retirer un joueur', 'Remove a player'],
  start: ['Lancer la partie', 'Start game'],
  round: ['Manche', 'Round'],
  next: ['Manche suivante →', 'Next round →'],
  finish: ['Voir les résultats →', 'See results →'],
  over: ['Fin de partie', 'Game over'],
  reset: ['Nouvelle partie', 'New game'],
  again: ['Rejouer', 'Play again'],
  ok: ['Compris', 'Got it'],
  cancel: ['Annuler', 'Cancel'],
  save: ['Valider', 'Save'],
  leave: ['Quitter', 'Quit'],
  question: ['Quitter la partie ?', 'Quit this game?'],
  warning: ['Les scores seront effacés. Les prénoms seront conservés.', 'Scores will be lost. Player names will be kept.'],
  stay: ['Continuer', 'Resume'],
  title: ['Télépathie', 'Telepathy'],
  hook: ['Pensez au même mot. Si vous êtes exactement deux, vous marquez !', 'Think of the same word. If exactly two of you match, you score!'],
  rounds: ['Manches', 'Rounds'],
  timer: ['Réflexion', 'Think time'],
  one: ['Lisez le thème en silence. Au signal, tout le monde donne sa réponse à voix haute, en même temps.', 'Read the prompt silently. At the signal, everyone says their answer out loud at the same time.'],
  two: ['Si exactement deux personnes ont donné la même réponse, elles gagnent 2 points chacune. À trois ou plus, personne dans ce groupe ne marque.', 'If exactly two people give the same answer, each earns 2 points. If three or more match, nobody in that group scores.'],
  three: ['Sélectionnez les deux places de chaque duo. Les autres ne marquent pas. Le meilleur score gagne la partie.', 'Select both seats of each matching pair. Everyone else scores zero. Highest score wins.'],
  example: ['Deux chats, trois chiens et un lama ? Seuls les deux chats marquent.', 'Two cats, three dogs and a llama? Only the two cats score.'],
  mute: ['Couper le son', 'Mute'],
  unmute: ['Activer le son', 'Enable sound'],
  redraw: ['Changer de thème', 'New prompt'],
  answer: ['Désigner les duos →', 'Pick the pairs →'],
  think: ['Pensez en silence', 'Think in silence'],
  say: ['Répondez ensemble !', 'Say it together!'],
  choose: ['Sélectionnez les duos. Même réponse à trois ou plus ? Aucun point pour eux.', 'Pick the pairs. Three or more with the same answer? No points for them.'],
  with: ['Qui a répondu comme ', 'Who matched '],
  undo: ['Sélectionnez à nouveau une place pour annuler le duo.', 'Select either seat again to undo a pair.'],
  pair: ['Duo', 'Pair'],
  waiting: ['En attente', 'Waiting'],
  noPair: ['Aucun duo', 'No pairs'],
  winner: [' gagne !', ' wins!'],
  tie: ['Égalité en tête !', 'Tied for first!'],
  nobody: ['Aucun duo cette fois !', 'No pairs this time!'],
};
const $ = id => document.getElementById(id);
const colors = [
  '#c6b0ff', '#ffd776', '#86e4cb', '#ff9eb2', '#a6d9ff', '#c4f57b',
  '#ffad7b', '#eab0ff', '#81e5ff', '#ffdebd', '#8df4ae', '#f8a0d4'
];

function read(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(prefix + key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function store(key, value) {
  try {
    localStorage.setItem(prefix + key, JSON.stringify(value));
  } catch {
    // All rounds also work in memory when browser storage is disabled.
  }
}

const saved = read('settings', {});
const settings = {
  lang: saved.lang === 'en' ? 'en' : 'fr',
  count: Number.isInteger(saved.count) && saved.count >= minimum && saved.count <= 12 ? saved.count : 6,
  names: Array.isArray(saved.names) ? saved.names.slice(0, 12).map(n => typeof n === 'string' ? n.slice(0, 16) : '') : [],
  rounds: choices.rounds.includes(saved.rounds) ? saved.rounds : defaultRounds,
  timer: choices.timer.includes(saved.timer) ? saved.timer : 5,
  sound: saved.sound !== false,
};
const t = key => copy[key][settings.lang === 'fr' ? 0 : 1];
const player = i => settings.names[i] || t('player') + ' ' + (i + 1);
const persist = () => store('settings', settings);
let stage = 'setup';
let turn = 0;
let card;
let editing;
let seen = read('seen', []);
if (!Array.isArray(seen)) seen = [];
const played = new Set();

// On crossing the end of the deck, still avoid repeats in this match.
function draw() {
  let pool = cards.filter(entry => !seen.includes(entry[0]));
  if (!pool.length) {
    if (played.size === cards.length) played.clear();
    seen = Array.from(played);
    pool = cards.filter(entry => !played.has(entry[0]));
  }
  card = pool[Math.floor(Math.random() * pool.length)];
  played.add(card[0]);
  seen.push(card[0]);
  store('seen', seen);
}

function label(tag, text, className = '') {
  const node = document.createElement(tag);
  node.className = className;
  node.textContent = text;
  return node;
}

function seat(i) {
  const button = document.createElement('button');
  button.style.setProperty('--seat', colors[i]);
  button.append(label('span', i + 1, 'badge'), label('span', player(i), 'name'));
  button.title = player(i);
  return button;
}

function renderSettings() {
  $('count').textContent = settings.count;
  $('minus').disabled = settings.count === minimum;
  $('plus').disabled = settings.count === 12;
  $('seats').replaceChildren();
  for (let i = 0; i < settings.count; i++) {
    const button = seat(i);
    button.setAttribute('aria-label', t('rename') + ' ' + player(i));
    button.onclick = () => {
      editing = i;
      $('edit-title').textContent = t('player') + ' ' + (i + 1);
      $('name').value = settings.names[i] || '';
      $('name').placeholder = $('edit-title').textContent;
      $('error').textContent = '';
      $('rename').showModal();
      $('name').focus();
      $('name').select();
    };
    $('seats').append(button);
  }
  for (const key of Object.keys(choices)) {
    for (const button of $(key).children) {
      button.setAttribute('aria-pressed', Number(button.value) === settings[key]);
    }
  }
}

for (const [key, values] of Object.entries(choices)) {
  for (const value of values) {
    const button = label('button', value + (key === 'timer' ? ' s' : ''));
    button.value = value;
    button.onclick = () => {
      settings[key] = value;
      persist();
      renderSettings();
    };
    $(key).append(button);
  }
}

$('minus').onclick = () => changeCount(-1);
$('plus').onclick = () => changeCount(1);

function changeCount(delta) {
  settings.count += delta;
  persist();
  renderSettings();
  if ($('minus').disabled) $('plus').focus();
  if ($('plus').disabled) $('minus').focus();
}

$('cancel').onclick = () => $('rename').close();
$('edit').onsubmit = event => {
  event.preventDefault();
  const name = $('name').value.trim().replace(/\s+/g, ' ');
  const duplicate = settings.names.some((other, i) => i !== editing && other?.toLowerCase() === name.toLowerCase());
  if (name && (duplicate || /^(joueur|player)\s+\d+$/i.test(name))) {
    $('error').textContent = t('duplicate');
    return;
  }
  settings.names[editing] = name;
  persist();
  $('rename').close();
  renderSettings();
  $('seats').children[editing].focus();
};

function render() {
  const setup = stage === 'setup';
  const final = stage === 'final';
  $('setup').hidden = !setup;
  $('final').hidden = !final;
  $('play').hidden = setup || final;
  $('back').hidden = !setup && !final;
  $('leave').hidden = setup || final;
  if (setup) return renderSettings();
  if (final) {
    renderFinal();
    $('results').tabIndex = $('results').scrollHeight > $('results').clientHeight ? 0 : -1;
    return;
  }
  $('round').textContent = t('round') + ' ' + (turn + 1) + ' / ' + total();
  $('progress').style.width = 100 * (turn + 1) / total() + '%';
  $('next').textContent = turn + 1 === total() ? t('finish') : t('next');
  renderRound();
}

function go(next, focus) {
  stage = next;
  render();
  window.scrollTo(0, 0);
  if (next === 'final') $('results').scrollTop = 0;
  $(focus).focus({preventScroll: true});
  if ($(focus).getBoundingClientRect().bottom > innerHeight) $(focus).scrollIntoView({block: 'nearest'});
}

function localize() {
  document.documentElement.lang = settings.lang;
  document.title = t('title');
  $('lang').textContent = settings.lang === 'fr' ? 'EN' : 'FR';
  $('lang').setAttribute('aria-label', settings.lang === 'fr' ? 'English' : 'Français');
  $('minus').setAttribute('aria-label', t('fewer'));
  $('plus').setAttribute('aria-label', t('more'));
  document.querySelectorAll('[data-copy]').forEach(node => node.textContent = t(node.dataset.copy));
  soundLabel();
  render();
}

$('lang').onclick = () => {
  settings.lang = settings.lang === 'fr' ? 'en' : 'fr';
  persist();
  localize();
};
$('rules').onclick = () => $('help').showModal();
$('leave').onclick = () => $('quit').showModal();
$('stay').onclick = () => $('quit').close();
$('stop').onclick = () => {
  $('quit').close();
  go('setup', 'start');
};
$('reset').onclick = () => go('setup', 'start');
$('start').onclick = $('again').onclick = start;

// Navigate by geometry so a remote still works when the number of columns changes.
document.addEventListener('keydown', event => {
  const key = event.key;
  const active = document.activeElement;
  if (key === 'Enter' && event.repeat) return event.preventDefault();
  if (!key.startsWith('Arrow') || active.type === 'text') return;
  const horizontal = key === 'ArrowLeft' || key === 'ArrowRight';
  if (active.type === 'range' && horizontal) return;
  if (active === $('results') && !horizontal) {
    const limit = active.scrollHeight - active.clientHeight;
    if ((key === 'ArrowDown' && active.scrollTop < limit - 1) ||
        (key === 'ArrowUp' && active.scrollTop > 1)) return;
  }
  event.preventDefault();
  const root = document.querySelector('dialog[open]') || document;
  const nodes = [...root.querySelectorAll('button:enabled, a[href], input, [tabindex="0"]')].filter(n => n.getClientRects().length);
  if (!nodes.includes(active)) {
    const preferred = stage === 'setup' ? $('start') : stage === 'final' ? $('again') : null;
    return (nodes.includes(preferred) ? preferred : nodes[0])?.focus();
  }
  const center = node => {
    const r = node.getBoundingClientRect();
    return [r.left + r.width / 2, r.top + r.height / 2];
  };
  const [x, y] = center(active);
  const direction = key === 'ArrowLeft' || key === 'ArrowUp' ? -1 : 1;
  let best = Infinity;
  let target;
  for (const node of nodes) {
    const [nx, ny] = center(node);
    const along = direction * (horizontal ? nx - x : ny - y);
    const across = Math.abs(horizontal ? ny - y : nx - x);
    const distance = along + 2 * across;
    if (along > 3 && distance < best) {
      best = distance;
      target = node;
    }
  }
  target?.focus();
});

const total = () => settings.rounds;
let scores = [];
let pairs = [];
let pending = null;
let audio;
let frame;
let remaining;
let deadline;
let lastSecond;

function soundLabel() {
  $('sound').setAttribute('aria-pressed', settings.sound);
  $('sound').setAttribute('aria-label', t(settings.sound ? 'mute' : 'unmute'));
}

function enableAudio() {
  if (!settings.sound || !window.AudioContext) return;
  try {
    audio ??= new AudioContext();
    audio.resume().catch(() => {});
  } catch {
    // The visual countdown is always available.
  }
}

function tick(done) {
  if (!settings.sound || audio?.state !== 'running') return;
  const tone = audio.createOscillator();
  const gain = audio.createGain();
  const time = audio.currentTime;
  tone.frequency.value = done ? 880 : 460;
  gain.gain.setValueAtTime(.12, time);
  gain.gain.exponentialRampToValueAtTime(.0001, time + (done ? .5 : .12));
  tone.connect(gain).connect(audio.destination);
  tone.start(time);
  tone.stop(time + .52);
}

$('sound').onclick = () => {
  settings.sound = !settings.sound;
  persist();
  soundLabel();
  enableAudio();
  if (settings.sound) tick(false);
};

function start() {
  enableAudio();
  scores = Array(settings.count).fill(0);
  turn = 0;
  played.clear();
  startTimer();
}

function startTimer() {
  cancelAnimationFrame(frame);
  draw();
  pairs = [];
  pending = null;
  remaining = settings.timer * 1000;
  lastSecond = settings.timer;
  $('clock').classList.remove('done');
  $('clock').textContent = settings.timer;
  $('clock').style.setProperty('--remaining', '100%');
  go('think', 'redraw');
  resumeTimer();
}

function updateTimer(now) {
  if (stage !== 'think') return;
  remaining = Math.max(0, Math.min(remaining, deadline - now));
  const seconds = Math.ceil(remaining / 1000);
  $('clock').style.setProperty('--remaining', Math.min(100, remaining / (settings.timer * 10)) + '%');
  if (seconds !== lastSecond) {
    lastSecond = seconds;
    $('clock').textContent = seconds;
    if (seconds <= 3) tick(seconds === 0);
  }
  if (remaining > 0) {
    frame = requestAnimationFrame(updateTimer);
  } else {
    $('clock').classList.add('done');
    $('clock').textContent = 'GO';
    go('say', 'answer');
  }
}

function resumeTimer() {
  cancelAnimationFrame(frame);
  if (stage !== 'think' || document.hidden || document.querySelector('dialog[open]')) return;
  deadline = performance.now() + remaining;
  frame = requestAnimationFrame(updateTimer);
}

for (const id of ['rules', 'leave']) {
  $(id).addEventListener('click', () => cancelAnimationFrame(frame));
}
for (const id of ['help', 'quit']) $(id).onclose = resumeTimer;
document.addEventListener('visibilitychange', resumeTimer);

$('redraw').onclick = startTimer;
$('answer').onclick = () => {
  stage = 'match';
  render();
  $('board').firstElementChild.focus();
};

function renderRound() {
  const match = stage === 'match';
  $('face').hidden = match;
  $('match').hidden = !match;
  $('answer').hidden = stage !== 'say';
  $('status').textContent = match ? '+2 pts / ' + t('player').toLowerCase() : t('title');
  const prompt = card[settings.lang === 'fr' ? 0 : 1];
  if (!match) {
    $('prompt').textContent = prompt;
    $('call').textContent = t(stage);
    return;
  }
  $('recap').textContent = prompt;
  $('instructions').textContent = pending === null ? t('choose') : t('with') + player(pending) + (settings.lang === 'fr' ? ' ?' : '?');
  $('next').disabled = pending !== null;
  if (!pairs.length) $('next').textContent = t('noPair') + ' · ' + $('next').textContent;
  $('board').replaceChildren();
  scores.forEach((score, i) => {
    const button = seat(i);
    const pair = pairs.findIndex(members => members.includes(i));
    const selected = pending === i;
    button.setAttribute('aria-pressed', selected || pair >= 0);
    let status = selected ? t('waiting') : score + ' pts';
    if (pair >= 0) {
      button.classList.add('paired');
      button.style.setProperty('--pair', colors[pair]);
      status = t('pair') + ' ' + (pair + 1) + ' · +2';
    }
    button.append(label('small', status));
    button.onclick = () => {
      if (pair >= 0) pairs.splice(pair, 1);
      else if (pending === null) pending = i;
      else {
        if (pending !== i) pairs.push([pending, i]);
        pending = null;
      }
      render();
      $('board').children[i].focus({preventScroll: true});
    };
    $('board').append(button);
  });
}

// Commit only on validation, so a correction never needs a compensating score.
$('next').onclick = () => {
  if (stage !== 'match' || pending !== null) return;
  for (const pair of pairs) for (const i of pair) scores[i] += 2;
  turn++;
  if (turn === total()) go('final', 'again');
  else startTimer();
};

function renderFinal() {
  const order = scores.map((_, i) => i).sort((a, b) => scores[b] - scores[a]);
  const top = scores[order[0]];
  $('result').textContent = !top ? t('nobody') : top === scores[order[1]] ? t('tie') : player(order[0]) + t('winner');
  $('results').replaceChildren();
  for (const i of order) {
    const row = label('div', '', 'row');
    row.style.setProperty('--seat', colors[i]);
    row.append(label('span', i + 1, 'badge'), label('span', player(i), 'name'), label('strong', scores[i] + ' pts'));
    $('results').append(row);
  }
}

localize();
