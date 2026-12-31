'use strict';

const prefix = 'longueur-onde-v1-';
const minimum = 2;
const choices = { rounds: [1, 2, 3] };
const defaultRounds = 1;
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
  title: ['Sur la même longueur d’onde', 'In Tune'],
  first: ['Sur la même', 'In'],
  second: ['longueur d’onde', 'Tune'],
  hook: ['Un indice, une cible secrète. À vous de trouver le bon réglage ensemble !', 'One clue, one hidden target. Tune in together to find the right spot!'],
  rounds: ['Tours par joueur', 'Turns per player'],
  total: [' manches en équipe', ' rounds as a team'],
  one: ['Une personne regarde la cible secrète, de 0 à 100. Les autres ferment les yeux. Changez de rôle à chaque manche.', 'One player sees a secret target from 0 to 100. Everyone else closes their eyes. Rotate the clue giver every round.'],
  two: ['Masquez la cible et donnez à voix haute un exemple qui correspond à sa position, sans dire de nombre. Les autres placent le curseur ensemble.', 'Hide the target and give an example that fits that spot, without using numbers. Everyone else agrees where to put the slider.'],
  three: ['Pile sur la cible, 5 points ! À 5 près, 4 points. À 10 près, 3 points. À 15 près, 2 points. À 20 près, 1 point. Au-delà, 0.', 'An exact hit earns 5 points. Within 5 earns 4, within 10 earns 3, within 15 earns 2 and within 20 earns 1. Further out earns 0.'],
  example: ['De « Normal » à « Bizarre », pour une cible à 78, proposez « Se doucher en chaussettes ».', 'From “Normal” to “Weird”, for a target of 78, try “Showering in socks”.'],
  team: ['Équipe', 'Team'],
  role: ['À toi de donner un indice', 'Your turn to give a clue'],
  eyes: ['Les autres, fermez les yeux. Attendez le feu vert pour regarder !', 'Everyone else, close your eyes until you get the all clear!'],
  show: ['Voir ma cible', 'Show my target'],
  secret: ['Cible secrète', 'Secret target'],
  imagine: ['Trouve un exemple à ', 'Think of an example at '],
  detail: ['Mémorise la cible. Masque-la avant de donner ton indice à voix haute.', 'Remember the target. Hide it before saying your clue out loud.'],
  redraw: ['Changer d’échelle', 'New scale'],
  hide: ['Masquer la cible →', 'Hide target →'],
  guess: ['Vous pouvez regarder !', 'Open your eyes!'],
  listen: ['Où placer cet indice ?', 'Where does the clue fit?'],
  debate: ['Donnez l’indice à voix haute, puis laissez le groupe déplacer le curseur.', 'Say the clue out loud, then let the group move the slider.'],
  reveal: ['Révéler la cible', 'Reveal target'],
  dial: ['Estimation du groupe', 'Group estimate'],
  down: ['Diminuer de 1', 'Decrease by 1'],
  up: ['Augmenter de 1', 'Increase by 1'],
  exact: ['Pile dans le mille !', 'Right on target!'],
  close: ['Bien joué !', 'Nice work!'],
  missed: ['Hors fréquence !', 'Off the dial!'],
  target: ['Cible', 'Target'],
  estimate: ['Estimation', 'Guess'],
  gap: ['Écart', 'Gap'],
  history: ['Indice donné par', 'Clue by'],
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
  $('total').textContent = total() + t('total');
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
  for (const id of ['dial', 'down', 'up']) $(id).setAttribute('aria-label', t(id));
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

const total = () => settings.count * settings.rounds;
let target;
let historyRows = [];
const score = () => historyRows.reduce((sum, row) => sum + row.points, 0);

function pointsFor(gap) {
  return Math.max(0, 5 - Math.ceil(gap / 5));
}

function start() {
  turn = 0;
  target = undefined;
  historyRows = [];
  played.clear();
  go('handoff', 'show');
}

function newTarget() {
  draw();
  target = Math.floor(Math.random() * 101);
  go('secret', 'hide');
}

$('show').onclick = () => {
  if (target === undefined) newTarget();
  else go('secret', 'hide');
};
$('redraw').onclick = newTarget;
$('hide').onclick = () => {
  $('dial').value = 50;
  go('guess', 'dial');
};

// Hide private information before handing the device back or switching tabs.
function coverSecret() {
  if (stage === 'secret') go('handoff', 'show');
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden) coverSecret();
});
window.addEventListener('pagehide', coverSecret);
$('rules').addEventListener('click', coverSecret, true);
$('leave').addEventListener('click', coverSecret, true);

function pin(id, value) {
  const marker = $(id);
  marker.hidden = value === undefined;
  if (marker.hidden) {
    marker.removeAttribute('style');
    delete marker.dataset.mark;
    return;
  }
  marker.style.left = value + '%';
  marker.dataset.mark = value;
}

function adjust() {
  const value = $('dial').valueAsNumber;
  $('value').textContent = value;
  pin('guess', value);
}

$('dial').oninput = adjust;
$('down').onclick = () => { $('dial').stepDown(); adjust(); };
$('up').onclick = () => { $('dial').stepUp(); adjust(); };
$('reveal').onclick = () => {
  if (stage !== 'guess') return;
  const guess = $('dial').valueAsNumber;
  const gap = Math.abs(guess - target);
  historyRows.push({ playerIndex: turn % settings.count, target, guess, gap, points: pointsFor(gap) });
  go('reveal', 'next');
};
$('next').onclick = () => {
  if (stage !== 'reveal') return;
  target = undefined;
  turn++;
  if (turn === total()) go('final', 'again');
  else go('handoff', 'show');
};

function renderRound() {
  const handoff = stage === 'handoff';
  const secret = stage === 'secret';
  const reveal = stage === 'reveal';
  const guess = stage === 'guess';
  const reader = player(turn % settings.count);
  $('handoff').hidden = !handoff;
  $('radio').hidden = handoff;
  $('status').textContent = t('team') + ' · ' + score() + ' pts';
  $('reader').textContent = reader;
  $('hide').hidden = $('redraw').hidden = !secret;
  $('reveal').hidden = $('dial').hidden = $('adjust').hidden = !guess;
  $('next').hidden = $('zone').hidden = !reveal;
  $('rail').classList.toggle('both', reveal);
  $('zone').removeAttribute('style');
  pin('target', secret || reveal ? target : undefined);
  pin('guess', reveal ? $('dial').valueAsNumber : undefined);
  $('message').textContent = $('detail').textContent = $('mode').textContent = '';
  if (handoff) return;

  const offset = settings.lang === 'fr' ? 0 : 2;
  $('low').textContent = card[offset];
  $('high').textContent = card[offset + 1];
  if (secret) {
    $('mode').textContent = t('secret') + ' · ' + reader;
    $('message').textContent = t('imagine') + target + ' / 100';
    $('detail').textContent = t('detail');
  } else if (guess) {
    adjust();
    $('mode').textContent = t('guess');
    $('message').textContent = t('listen');
    $('detail').textContent = t('debate');
  } else {
    const row = historyRows[turn];
    $('mode').textContent = t(row.gap === 0 ? 'exact' : row.points ? 'close' : 'missed');
    $('message').textContent = '+' + row.points + (row.points === 1 ? ' point' : ' points');
    $('detail').textContent = t('target') + ' ' + target + '  ·  ' + t('estimate') + ' ' + row.guess + '  ·  ' + t('gap') + ' ' + row.gap;
    $('zone').style.left = Math.min(row.guess, target) + '%';
    $('zone').style.width = row.gap + '%';
  }
}

function renderFinal() {
  $('result').textContent = score() + ' / ' + total() * 5 + ' pts';
  $('results').replaceChildren();
  const heading = label('div', '', 'row');
  heading.append(label('span', t('history'), 'name'), label('strong', t('target') + ' / ' + t('estimate')));
  $('results').append(heading);
  for (const entry of historyRows) {
    const row = label('div', '', 'row');
    row.append(label('span', player(entry.playerIndex), 'name'), label('strong', '+' + entry.points), label('span', entry.target + ' / ' + entry.guess));
    $('results').append(row);
  }
}

localize();
