const LANGUAGE_KEY = "price-is-wrong-language-v1";
const SETTINGS_KEY = "price-is-wrong-settings-v1";

const COPY = {
  fr: {
    games: "Jeux", setupEyebrow: "Objets étranges, prix encore plus étranges", setupTitle: "Combien ça coûte vraiment ?",
    setupSubtitle: "Discutez, validez votre réponse, puis découvrez le vrai prix.", ladderMode: "Du moins cher au plus cher",
    ladderHelp: "Classez cinq offres sans voir leurs prix", guessMode: "Devinez le prix", guessHelp: "Estimez une offre avec le curseur",
    rounds: "Manches", referenceNote: "Prix de référence arrondis en euros, relevés en août 2026.", start: "Commencer", change: "Changer",
    ladderEyebrow: "Construisez votre échelle", ladderTitle: "Cliquez du moins cher au plus cher", yourEstimate: "Votre estimation",
    answerRevealed: "Réponse révélée", undo: "Annuler", finalEyebrow: "Prix final", finalTitle: "Votre sens du marché",
    totalScore: "Score total", settings: "Modifier les réglages", again: "Rejouer", round: "Manche {current} sur {total}",
    points: "{count} points", point: "1 point", placed: "{count} sur 5 placés", yourAnswer: "Votre réponse",
    chooseFirst: "Choisissez la première offre", chooseNext: "Choisissez maintenant la place {position}", validate: "Valider",
    actualOrder: "Ordre réel", exactPlaces: "{count} positions exactes", exactPlace: "1 position exacte", noneExact: "Aucune position exacte",
    perfect: "Prix parfait !", close: "Pas si loin !", far: "Le prix était bien caché", actualPrice: "Prix réel : {price}",
    yourGuess: "Votre estimation : {price}", difference: "Écart : {price}", next: "Manche suivante", results: "Voir les résultats",
    offer: "Offre", product: "Objet", experience: "Expérience", guessedRank: "Votre place : {rank}", correct: "Exact",
    finalSubtitle: "{count} manches terminées", verdictHigh: "Les prix ne vous font pas peur.", verdictMid: "Un bon instinct, avec quelques surprises.",
    verdictLow: "Le marché vous a bien piégé.", ladderRecap: "{count}/5 places exactes", guessRecap: "Estimation {guess} · réel {actual}",
    switchLanguage: "Switch to English"
  },
  en: {
    games: "Games", setupEyebrow: "Strange things, even stranger prices", setupTitle: "What does it really cost?",
    setupSubtitle: "Discuss, lock in your answer, then reveal the real price.", ladderMode: "Cheapest to most expensive",
    ladderHelp: "Rank five offers without seeing prices", guessMode: "Guess the price", guessHelp: "Estimate one offer with the slider",
    rounds: "Rounds", referenceNote: "Rounded reference prices in euros, captured August 2026.", start: "Start game", change: "Change",
    ladderEyebrow: "Build your price ladder", ladderTitle: "Click from cheapest to most expensive", yourEstimate: "Your estimate",
    answerRevealed: "Answer revealed", undo: "Undo", finalEyebrow: "Final price", finalTitle: "Your market instinct",
    totalScore: "Total score", settings: "Edit settings", again: "Play again", round: "Round {current} of {total}",
    points: "{count} points", point: "1 point", placed: "{count} of 5 placed", yourAnswer: "Your answer",
    chooseFirst: "Choose the cheapest offer", chooseNext: "Now choose position {position}", validate: "Lock it in",
    actualOrder: "Actual order", exactPlaces: "{count} exact positions", exactPlace: "1 exact position", noneExact: "No exact positions",
    perfect: "Perfect price!", close: "Not that far!", far: "That price was well hidden", actualPrice: "Actual price: {price}",
    yourGuess: "Your estimate: {price}", difference: "Difference: {price}", next: "Next round", results: "See results",
    offer: "Offer", product: "Product", experience: "Experience", guessedRank: "Your rank: {rank}", correct: "Exact",
    finalSubtitle: "{count} rounds complete", verdictHigh: "Prices do not scare you.", verdictMid: "Good instincts, with a few surprises.",
    verdictLow: "The market fooled you this time.", ladderRecap: "{count}/5 exact positions", guessRecap: "Guessed {guess} · actual {actual}",
    switchLanguage: "Passer en français"
  }
};

const ITEMS = [
  { id:"umbrella-hat", type:"product", icon:"☂", color:"#466b82", fr:"Un chapeau-parapluie", en:"An umbrella hat", detailFr:"Pour garder les deux mains libres sous la pluie.", detailEn:"Keeps both hands free in the rain.", price:12 },
  { id:"self-mug", type:"product", icon:"☕", color:"#8b5d48", fr:"Une tasse auto-mélangeuse", en:"A self-stirring mug", detailFr:"Un petit moteur mélange votre boisson.", detailEn:"A tiny motor stirs your drink.", price:18 },
  { id:"star-name", type:"experience", icon:"★", color:"#435178", fr:"Donner un surnom à une étoile", en:"Give a star a nickname", detailFr:"Un certificat symbolique dans un registre privé.", detailEn:"A symbolic certificate in a private registry.", price:35 },
  { id:"banana-phone", type:"product", icon:"☎", color:"#917b35", fr:"Un téléphone en forme de banane", en:"A banana-shaped phone", detailFr:"Un combiné Bluetooth vraiment courbé.", detailEn:"A genuinely curved Bluetooth handset.", price:40 },
  { id:"goat-yoga", type:"experience", icon:"♑", color:"#55755d", fr:"Une séance de yoga avec des chèvres", en:"A goat yoga session", detailFr:"Une heure de yoga entouré de chèvres.", detailEn:"One hour of yoga surrounded by goats.", price:45 },
  { id:"ostrich-pillow", type:"product", icon:"◉", color:"#78586f", fr:"Un oreiller autruche", en:"An ostrich pillow", detailFr:"Une capuche rembourrée pour dormir partout.", detailEn:"A padded hood for sleeping anywhere.", price:89 },
  { id:"gold-burger", type:"experience", icon:"🍔", color:"#8b643d", fr:"Un burger couvert de feuille d'or", en:"A gold-leaf burger", detailFr:"Un burger servi avec une finition dorée comestible.", detailEn:"A burger finished with edible gold leaf.", price:100 },
  { id:"pet-stroller", type:"product", icon:"♧", color:"#4e6f68", fr:"Une poussette tout-terrain pour chien", en:"An all-terrain dog stroller", detailFr:"Suspensions et cabine panoramique incluses.", detailEn:"Suspension and panoramic cabin included.", price:240 },
  { id:"balloon", type:"experience", icon:"◒", color:"#9a594f", fr:"Un vol en montgolfière", en:"A hot-air balloon flight", detailFr:"Un vol partagé d'environ une heure.", detailEn:"A shared flight lasting about one hour.", price:250 },
  { id:"ice-hotel", type:"experience", icon:"❄", color:"#4d7891", fr:"Une nuit dans un hôtel de glace", en:"A night in an ice hotel", detailFr:"Chambre froide, sac thermique et petit-déjeuner.", detailEn:"Cold room, thermal sleeping bag, and breakfast.", price:450 },
  { id:"dyson-headphones", type:"product", icon:"🎧", color:"#595d68", fr:"Un casque audio Dyson OnTrac", en:"Dyson OnTrac headphones", detailFr:"Casque personnalisable à réduction de bruit.", detailEn:"Customizable noise-cancelling headphones.", price:499 },
  { id:"lego-eiffel", type:"product", icon:"▥", color:"#6b5a83", fr:"La tour Eiffel LEGO de 1,5 m", en:"The 1.5 m LEGO Eiffel Tower", detailFr:"Le set LEGO Icons de 10 001 pièces.", detailEn:"The 10,001-piece LEGO Icons set.", price:630 },
  { id:"shark-dive", type:"experience", icon:"≈", color:"#3d6d78", fr:"Une plongée en cage avec des requins", en:"A shark cage dive", detailFr:"Sortie en mer et observation depuis une cage.", detailEn:"A sea trip and viewing from a cage.", price:650 },
  { id:"motor-suitcase", type:"product", icon:"▣", color:"#7b5848", fr:"Une valise motorisée", en:"A motorized suitcase", detailFr:"Une valise électrique sur laquelle on peut rouler.", detailEn:"An electric suitcase you can ride.", price:1095 },
  { id:"giant-beanbag", type:"product", icon:"●", color:"#7e4d61", fr:"Un pouf géant pour toute la famille", en:"A family-sized giant beanbag", detailFr:"Plus de deux mètres de large.", detailEn:"More than two meters wide.", price:1200 },
  { id:"robot-mower", type:"product", icon:"▰", color:"#47755d", fr:"Un robot tondeuse sans câble", en:"A wire-free robot mower", detailFr:"Cartographie GPS et retour automatique.", detailEn:"GPS mapping and automatic return.", price:2500 },
  { id:"race-car", type:"experience", icon:"🏎", color:"#8c4c45", fr:"Piloter une monoplace sur circuit", en:"Drive a single-seater race car", detailFr:"Briefing et plusieurs tours chronométrés.", detailEn:"Briefing and several timed laps.", price:2900 },
  { id:"gold-brush", type:"product", icon:"♢", color:"#92763e", fr:"Une brosse à dents plaquée or", en:"A gold-plated toothbrush", detailFr:"Manche plaqué or et tête remplaçable.", detailEn:"Gold-plated handle with a replaceable head.", price:3900 },
  { id:"luxury-train", type:"experience", icon:"🚂", color:"#59674c", fr:"Deux nuits dans un train de luxe", en:"Two nights on a luxury train", detailFr:"Cabine, repas gastronomiques et excursions.", detailEn:"Cabin, fine dining, and excursions.", price:4200 },
  { id:"vending-machine", type:"product", icon:"▦", color:"#53647a", fr:"Un distributeur automatique personnel", en:"A personal vending machine", detailFr:"Un vrai distributeur réfrigéré pour la maison.", detailEn:"A full refrigerated vending machine for home.", price:4500 },
  { id:"castle-night", type:"experience", icon:"♜", color:"#665d77", fr:"Privatiser un château pour une nuit", en:"Rent a castle for one night", detailFr:"Un château entier pour un groupe d'amis.", detailEn:"An entire castle for a group of friends.", price:5000 },
  { id:"smart-toilet", type:"product", icon:"♨", color:"#52727a", fr:"Des toilettes japonaises haut de gamme", en:"A premium Japanese smart toilet", detailFr:"Siège chauffant, lavage et ouverture automatique.", detailEn:"Heated seat, washing, and automatic lid.", price:7500 },
  { id:"zero-g", type:"experience", icon:"↝", color:"#405f84", fr:"Un vol en apesanteur", en:"A zero-gravity flight", detailFr:"Plusieurs paraboles pour flotter sans gravité.", detailEn:"Multiple parabolas for weightless floating.", price:8800 },
  { id:"massage-chair", type:"product", icon:"♨", color:"#765449", fr:"Un fauteuil de massage robotisé", en:"A robotic massage chair", detailFr:"Scan du corps et massage intégral automatisé.", detailEn:"Body scanning and automated full-body massage.", price:12000 },
  { id:"antarctica", type:"experience", icon:"▲", color:"#4c7482", fr:"Une croisière en Antarctique", en:"An Antarctic cruise", detailFr:"Une expédition d'une dizaine de jours.", detailEn:"An expedition lasting around ten days.", price:15000 },
  { id:"everest", type:"experience", icon:"△", color:"#596e79", fr:"Une expédition guidée sur l'Everest", en:"A guided Everest expedition", detailFr:"Permis, guides et logistique de haute altitude.", detailEn:"Permit, guides, and high-altitude logistics.", price:75000 },
  { id:"private-jet", type:"experience", icon:"✈", color:"#5e5c75", fr:"Un jet privé Paris–New York", en:"A Paris–New York private jet", detailFr:"Affrètement aller simple d'un appareil long-courrier.", detailEn:"One-way charter of a long-range aircraft.", price:90000 },
  { id:"robot-dog", type:"product", icon:"◆", color:"#6d674e", fr:"Un chien robot industriel", en:"An industrial robot dog", detailFr:"Robot quadrupède programmable pour entreprises.", detailEn:"A programmable quadruped robot for businesses.", price:110000 },
  { id:"submarine", type:"product", icon:"◖", color:"#3f6976", fr:"Un sous-marin personnel biplace", en:"A two-person personal submarine", detailFr:"Un véritable submersible privé avec bras extérieur.", detailEn:"A private submersible with an external arm.", price:2300000 },
  { id:"spaceflight", type:"experience", icon:"🚀", color:"#4f5474", fr:"Un billet pour un vol spatial suborbital", en:"A suborbital spaceflight ticket", detailFr:"Quelques minutes d'apesanteur au-dessus de l'atmosphère.", detailEn:"A few minutes of weightlessness above the atmosphere.", price:450000 }
  ,{ id:"heated-slippers", type:"product", icon:"♨", color:"#8a5f50", fr:"Des chaussons chauffants USB", en:"USB heated slippers", detailFr:"Des chaussons rembourrés alimentés par USB.", detailEn:"Padded slippers powered through USB.", price:55 }
  ,{ id:"indoor-skydive", type:"experience", icon:"↟", color:"#4f7891", fr:"Une session de chute libre en soufflerie", en:"An indoor skydiving session", detailFr:"Deux vols dans un tunnel à vent vertical.", detailEn:"Two flights in a vertical wind tunnel.", price:85 }
  ,{ id:"perfume-workshop", type:"experience", icon:"✿", color:"#8c5f78", fr:"Créer son parfum sur mesure", en:"Create a custom perfume", detailFr:"Un atelier guidé avec un flacon personnalisé.", detailEn:"A guided workshop with a personalized bottle.", price:180 }
  ,{ id:"pocket-projector", type:"product", icon:"▣", color:"#596b80", fr:"Un vidéoprojecteur de poche", en:"A pocket projector", detailFr:"Un projecteur compact sur batterie pour les voyages.", detailEn:"A battery-powered compact projector for travel.", price:320 }
  ,{ id:"treehouse-weekend", type:"experience", icon:"♣", color:"#55704d", fr:"Un week-end dans une cabane perchée", en:"A weekend in a treehouse", detailFr:"Deux nuits dans une cabane avec petit-déjeuner.", detailEn:"Two nights in a treehouse with breakfast.", price:720 }
  ,{ id:"volcano-flight", type:"experience", icon:"▲", color:"#8b5144", fr:"Survoler un volcan en hélicoptère", en:"A helicopter flight over a volcano", detailFr:"Un vol panoramique au-dessus d'un site volcanique.", detailEn:"A scenic flight above a volcanic site.", price:1500 }
  ,{ id:"arcade-cabinet", type:"product", icon:"▤", color:"#675582", fr:"Une borne d'arcade personnalisée", en:"A custom arcade cabinet", detailFr:"Une borne complète décorée selon votre choix.", detailEn:"A full-size cabinet with custom artwork.", price:1800 }
  ,{ id:"large-3d-printer", type:"product", icon:"⬡", color:"#58746f", fr:"Une imprimante 3D grand format", en:"A large-format 3D printer", detailFr:"Une machine semi-professionnelle pour de grandes pièces.", detailEn:"A semi-professional machine for large parts.", price:6000 }
  ,{ id:"deep-sea-expedition", type:"experience", icon:"▼", color:"#3f6278", fr:"Une expédition en submersible profond", en:"A deep-sea submersible expedition", detailFr:"Une plongée accompagnée à plusieurs centaines de mètres.", detailEn:"A guided dive several hundred meters below the surface.", price:35000 }
  ,{ id:"moon-meteorite", type:"product", icon:"☾", color:"#716d77", fr:"Un fragment certifié de météorite lunaire", en:"A certified lunar meteorite fragment", detailFr:"Un fragment rare accompagné d'un certificat scientifique.", detailEn:"A rare fragment supplied with scientific certification.", price:50000 }
];
ITEMS.push(
  { id:"pizza-scissors", type:"product", icon:"✂", color:"#8b5f48", fr:"Des ciseaux à pizza", en:"Pizza scissors", detailFr:"Des ciseaux avec une spatule intégrée pour servir les parts.", detailEn:"Scissors with an integrated spatula for serving slices.", price:15 },
  { id:"mini-waffle", type:"product", icon:"▦", color:"#8a713d", fr:"Un mini gaufrier", en:"A mini waffle maker", detailFr:"Un appareil compact pour une seule petite gaufre.", detailEn:"A compact appliance for one small waffle.", price:30 },
  { id:"alpaca-walk", type:"experience", icon:"♞", color:"#6e7653", fr:"Une promenade avec un alpaga", en:"An alpaca walk", detailFr:"Une balade guidée d'une heure à la campagne.", detailEn:"A one-hour guided countryside walk.", price:60 },
  { id:"rage-room", type:"experience", icon:"✹", color:"#8b4f4a", fr:"Une séance dans une rage room", en:"A rage room session", detailFr:"Quarante-cinq minutes pour casser des objets en sécurité.", detailEn:"Forty-five minutes of safely smashing objects.", price:95 },
  { id:"custom-neon", type:"product", icon:"≈", color:"#8a4f75", fr:"Une enseigne néon personnalisée", en:"A custom neon sign", detailFr:"Un mot ou symbole fabriqué sur mesure.", detailEn:"A custom-made word or symbol.", price:140 },
  { id:"dark-dinner", type:"experience", icon:"◐", color:"#4f586d", fr:"Un dîner gastronomique dans le noir", en:"A fine-dining meal in the dark", detailFr:"Un menu surprise servi dans l'obscurité complète.", detailEn:"A surprise menu served in total darkness.", price:210 },
  { id:"sleep-capsule", type:"product", icon:"◒", color:"#536b78", fr:"Une capsule de sieste de bureau", en:"An office nap capsule", detailFr:"Un fauteuil fermé avec lumière et musique intégrées.", detailEn:"An enclosed chair with built-in light and music.", price:380 },
  { id:"racing-simulator", type:"product", icon:"⌁", color:"#76524d", fr:"Un simulateur de course complet", en:"A full racing simulator", detailFr:"Siège, volant, pédales et écran ultra-large.", detailEn:"Seat, wheel, pedals, and an ultrawide display.", price:950 },
  { id:"aurora-igloo", type:"experience", icon:"✦", color:"#48726f", fr:"Une nuit en igloo sous les aurores boréales", en:"A night in an igloo under the northern lights", detailFr:"Une nuit dans un dôme vitré chauffé avec petit-déjeuner.", detailEn:"One night in a heated glass dome with breakfast.", price:1300 },
  { id:"city-billboard", type:"experience", icon:"▣", color:"#596581", fr:"Votre photo sur un panneau publicitaire", en:"Your photo on a city billboard", detailFr:"Une campagne d'affichage locale pendant vingt-quatre heures.", detailEn:"A local billboard campaign lasting twenty-four hours.", price:2500 }
);

const LADDER_PACKS = [
  ["umbrella-hat","gold-burger","lego-eiffel","castle-night","private-jet"],
  ["self-mug","goat-yoga","balloon","robot-mower","antarctica"],
  ["star-name","ostrich-pillow","ice-hotel","gold-brush","everest"],
  ["banana-phone","pet-stroller","motor-suitcase","smart-toilet","spaceflight"],
  ["goat-yoga","dyson-headphones","race-car","massage-chair","robot-dog"],
  ["umbrella-hat","shark-dive","giant-beanbag","luxury-train","submarine"],
  ["self-mug","gold-burger","vending-machine","zero-g","private-jet"],
  ["star-name","lego-eiffel","robot-mower","antarctica","spaceflight"],
  ["banana-phone","balloon","gold-brush","massage-chair","everest"],
  ["ostrich-pillow","ice-hotel","castle-night","robot-dog","submarine"]
  ,["heated-slippers","indoor-skydive","pocket-projector","treehouse-weekend","arcade-cabinet"]
  ,["self-mug","perfume-workshop","treehouse-weekend","large-3d-printer","deep-sea-expedition"]
  ,["star-name","indoor-skydive","volcano-flight","large-3d-printer","moon-meteorite"]
  ,["heated-slippers","pocket-projector","arcade-cabinet","deep-sea-expedition","spaceflight"]
  ,["perfume-workshop","treehouse-weekend","volcano-flight","moon-meteorite","submarine"]
];
LADDER_PACKS.push(
  ["pizza-scissors","alpaca-walk","custom-neon","sleep-capsule","aurora-igloo"],
  ["mini-waffle","rage-room","dark-dinner","racing-simulator","city-billboard"],
  ["pizza-scissors","heated-slippers","custom-neon","treehouse-weekend","city-billboard"],
  ["mini-waffle","alpaca-walk","sleep-capsule","racing-simulator","volcano-flight"],
  ["rage-room","dark-dinner","pocket-projector","aurora-igloo","large-3d-printer"]
);

const setupScreen = document.querySelector("#setup-screen");
const playScreen = document.querySelector("#play-screen");
const finalScreen = document.querySelector("#final-screen");
const modePicker = document.querySelector("#mode-picker");
const languageButton = document.querySelector("#language-button");
const roundLabel = document.querySelector("#round-label");
const scoreLabel = document.querySelector("#score-label");
const ladderGame = document.querySelector("#ladder-game");
const guessGame = document.querySelector("#guess-game");
const offerGrid = document.querySelector("#offer-grid");
const orderStrip = document.querySelector("#order-strip");
const ladderProgress = document.querySelector("#ladder-progress");
const guessVisual = document.querySelector("#guess-visual");
const guessIcon = document.querySelector("#guess-icon");
const guessType = document.querySelector("#guess-type");
const guessCategory = document.querySelector("#guess-category");
const guessName = document.querySelector("#guess-name");
const guessDetail = document.querySelector("#guess-detail");
const guessOutput = document.querySelector("#guess-output");
const priceSlider = document.querySelector("#price-slider");
const revealPanel = document.querySelector("#reveal-panel");
const revealTitle = document.querySelector("#reveal-title");
const revealDetail = document.querySelector("#reveal-detail");
const undoButton = document.querySelector("#undo-button");
const stateLabel = document.querySelector("#state-label");
const stateDetail = document.querySelector("#state-detail");
const actionButton = document.querySelector("#action-button");
const actionLabel = document.querySelector("#action-label");
const finalSubtitle = document.querySelector("#final-subtitle");
const finalScore = document.querySelector("#final-score");
const finalVerdict = document.querySelector("#final-verdict");
const recapList = document.querySelector("#recap-list");

let language = localStorage.getItem(LANGUAGE_KEY) === "en" ? "en" : "fr";
let mode = "ladder";
let rounds = 5;
let roundIndex = 0;
let deck = [];
let currentItems = [];
let selection = [];
let guess = 0;
let step = 10;
let phase = "answer";
let totalScore = 0;
let results = [];

function t(key, variables = {}) {
  let value = COPY[language][key] || key;
  for (const [name, replacement] of Object.entries(variables)) value = value.replaceAll("{" + name + "}", String(replacement));
  return value;
}

function shuffle(items) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const target = Math.floor(Math.random() * (index + 1));
    [result[index], result[target]] = [result[target], result[index]];
  }
  return result;
}

function formatPrice(value) {
  return new Intl.NumberFormat(language === "fr" ? "fr-FR" : "en-IE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(value);
}

function formatPoints(value) {
  return t(value === 1 ? "point" : "points", { count: value });
}

function getItem(id) {
  return ITEMS.find(item => item.id === id);
}

function itemName(item) {
  return item[language];
}

function itemDetail(item) {
  return item[language === "fr" ? "detailFr" : "detailEn"];
}

function showScreen(screen) {
  setupScreen.hidden = screen !== setupScreen;
  playScreen.hidden = screen !== playScreen;
  finalScreen.hidden = screen !== finalScreen;
  scrollTo(0, 0);
}

function niceRange(price) {
  const raw = price * 2.1;
  const magnitude = 10 ** Math.floor(Math.log10(raw));
  return Math.ceil(raw / magnitude) * magnitude;
}

function getStep(price) {
  if (price <= 100) return 5;
  if (price <= 1000) return 25;
  if (price <= 10000) return 100;
  if (price <= 100000) return 1000;
  return 10000;
}

function createOfferCard(item, index) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "offer-card";
  button.dataset.id = item.id;
  const selectedIndex = selection.indexOf(item.id);
  const actualIndex = [...currentItems].sort((a, b) => a.price - b.price).findIndex(entry => entry.id === item.id);
  if (selectedIndex >= 0) button.classList.add("is-selected");
  if (phase === "reveal") {
    button.disabled = true;
    button.classList.add("is-revealed");
    if (selectedIndex === actualIndex) button.classList.add("is-correct");
  }

  const visual = document.createElement("span");
  visual.className = "offer-visual";
  visual.style.setProperty("--visual", item.color);
  const icon = document.createElement("span");
  icon.textContent = item.icon;
  const type = document.createElement("small");
  type.textContent = t(item.type);
  visual.append(icon, type);

  const copy = document.createElement("span");
  copy.className = "offer-copy";
  const category = document.createElement("small");
  category.textContent = t("offer") + " " + String(index + 1).padStart(2, "0");
  const title = document.createElement("strong");
  title.textContent = itemName(item);
  const detail = document.createElement("span");
  detail.textContent = itemDetail(item);
  copy.append(category, title, detail);

  if (phase === "reveal") {
    const price = document.createElement("span");
    price.className = "actual-price";
    price.textContent = formatPrice(item.price);
    copy.append(price);
    const badge = document.createElement("span");
    badge.className = "selection-badge";
    badge.textContent = selectedIndex === actualIndex ? "✓" : String(selectedIndex + 1);
    badge.title = selectedIndex === actualIndex ? t("correct") : t("guessedRank", { rank: selectedIndex + 1 });
    button.append(visual, copy, badge);
  } else {
    if (selectedIndex >= 0) {
      const badge = document.createElement("span");
      badge.className = "selection-badge";
      badge.textContent = String(selectedIndex + 1);
      button.append(visual, copy, badge);
    } else {
      button.append(visual, copy);
    }
  }
  return button;
}

function renderOrderStrip() {
  orderStrip.replaceChildren(...Array.from({ length: 5 }, (_, index) => {
    const slot = document.createElement("div");
    slot.className = "order-slot";
    const rank = document.createElement("b");
    rank.textContent = String(index + 1);
    const item = selection[index] ? getItem(selection[index]) : null;
    const name = document.createElement("strong");
    name.textContent = item ? itemName(item) : "—";
    slot.append(rank, name);
    return slot;
  }));
}

function renderLadder() {
  const shownItems = phase === "reveal" ? [...currentItems].sort((a, b) => a.price - b.price) : currentItems;
  offerGrid.replaceChildren(...shownItems.map(createOfferCard));
  renderOrderStrip();
  ladderProgress.textContent = t("placed", { count: selection.length });
}

function renderGuess() {
  const item = currentItems[0];
  guessVisual.style.setProperty("--visual", item.color);
  guessIcon.textContent = item.icon;
  guessType.textContent = t(item.type);
  guessCategory.textContent = t("offer") + " " + String(roundIndex + 1).padStart(2, "0");
  guessName.textContent = itemName(item);
  guessDetail.textContent = itemDetail(item);
  guessOutput.textContent = formatPrice(guess);
}

function renderRevealCopy() {
  const result = results[results.length - 1];
  if (!result) return;
  if (result.mode === "ladder") {
    revealTitle.textContent = result.exact === 5 ? t("perfect") : result.exact >= 2 ? t("close") : t("far");
    revealDetail.textContent = t(result.exact === 0 ? "noneExact" : result.exact === 1 ? "exactPlace" : "exactPlaces", { count: result.exact });
    return;
  }
  const difference = Math.abs(result.guess - result.actual);
  revealTitle.textContent = result.earned === 100 ? t("perfect") : result.earned >= 60 ? t("close") : t("far");
  revealDetail.textContent = t("actualPrice", { price: formatPrice(result.actual) }) + " · " + t("difference", { price: formatPrice(difference) });
}

function renderRound() {
  roundLabel.textContent = t("round", { current: roundIndex + 1, total: rounds });
  scoreLabel.textContent = formatPoints(totalScore);
  ladderGame.hidden = mode !== "ladder";
  guessGame.hidden = mode !== "guess";
  revealPanel.hidden = phase !== "reveal";
  undoButton.hidden = mode !== "ladder" || phase === "reveal";
  document.querySelector("#change-button").disabled = phase === "reveal" || (mode === "ladder" && selection.length > 0);

  if (mode === "ladder") {
    renderLadder();
    stateLabel.textContent = phase === "reveal" ? t("answerRevealed") : t("yourAnswer");
    stateDetail.textContent = phase === "reveal"
      ? t("actualOrder")
      : selection.length ? t("chooseNext", { position: selection.length + 1 }) : t("chooseFirst");
    actionButton.disabled = selection.length !== 5 && phase !== "reveal";
  } else {
    renderGuess();
    stateLabel.textContent = phase === "reveal" ? t("answerRevealed") : t("yourEstimate");
    stateDetail.textContent = phase === "reveal" ? t("actualPrice", { price: formatPrice(currentItems[0].price) }) : formatPrice(guess);
    actionButton.disabled = false;
  }

  if (phase === "reveal") renderRevealCopy();

  actionLabel.textContent = phase === "reveal" ? (roundIndex === rounds - 1 ? t("results") : t("next")) : t("validate");
}

function prepareRound() {
  phase = "answer";
  selection = [];
  if (mode === "ladder") {
    currentItems = shuffle(deck[roundIndex].map(getItem));
  } else {
    currentItems = [deck[roundIndex]];
    step = getStep(currentItems[0].price);
    const maximum = niceRange(currentItems[0].price);
    guess = Math.round((maximum * .35) / step) * step;
    priceSlider.max = String(maximum);
    priceSlider.step = String(step);
    priceSlider.value = String(guess);
  }
  renderRound();
}

function startGame() {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify({ mode, rounds }));
  roundIndex = 0;
  totalScore = 0;
  results = [];
  deck = mode === "ladder"
    ? shuffle(LADDER_PACKS).slice(0, rounds)
    : shuffle(ITEMS).slice(0, rounds);
  showScreen(playScreen);
  prepareRound();
}

function selectOffer(id) {
  if (mode !== "ladder" || phase !== "answer" || selection.includes(id)) return;
  selection.push(id);
  renderRound();
  if (selection.length === 5) actionButton.focus({ preventScroll: true });
}

function undoSelection() {
  if (mode !== "ladder" || phase !== "answer" || !selection.length) return;
  selection.pop();
  renderRound();
}

function scoreLadder() {
  const actual = [...currentItems].sort((a, b) => a.price - b.price);
  const exact = actual.filter((item, index) => selection[index] === item.id).length;
  const earned = exact * 20;
  totalScore += earned;
  results.push({ mode, icon: "1—5", titleFr: "Classement de cinq offres", titleEn: "Five-offer ranking", exact, earned });
}

function scoreGuess() {
  const item = currentItems[0];
  const difference = Math.abs(guess - item.price);
  const earned = Math.max(0, Math.round(100 - difference / item.price * 100));
  totalScore += earned;
  results.push({ mode, icon: item.icon, item, guess, actual: item.price, earned });
}

function revealAnswer() {
  if (phase !== "answer") return;
  if (mode === "ladder" && selection.length !== 5) return;
  if (mode === "ladder") scoreLadder(); else scoreGuess();
  phase = "reveal";
  renderRound();
  actionButton.focus({ preventScroll: true });
}

function advanceRound() {
  if (phase !== "reveal") return;
  if (roundIndex >= rounds - 1) {
    renderFinal();
    showScreen(finalScreen);
    return;
  }
  roundIndex++;
  prepareRound();
  scrollTo(0, 0);
}

function changeRound() {
  if (phase !== "answer" || (mode === "ladder" && selection.length)) return;
  if (mode === "ladder") {
    const used = new Set(deck.map(pack => pack.join("|")));
    const replacement = shuffle(LADDER_PACKS.filter(pack => !used.has(pack.join("|"))))[0];
    if (replacement) deck[roundIndex] = replacement;
  } else {
    const used = new Set(deck.map(item => item.id));
    const replacement = shuffle(ITEMS.filter(item => !used.has(item.id)))[0];
    if (replacement) deck[roundIndex] = replacement;
  }
  prepareRound();
}

function adjustGuess(multiplier) {
  if (mode !== "guess" || phase !== "answer") return;
  guess = Math.max(0, Math.min(Number(priceSlider.max), guess + step * multiplier));
  priceSlider.value = String(guess);
  renderGuess();
  stateDetail.textContent = formatPrice(guess);
}

function renderFinal() {
  finalSubtitle.textContent = t("finalSubtitle", { count: rounds });
  finalScore.textContent = String(totalScore);
  const maximum = rounds * 100;
  const ratio = totalScore / maximum;
  finalVerdict.textContent = t(ratio >= .7 ? "verdictHigh" : ratio >= .35 ? "verdictMid" : "verdictLow");
  recapList.replaceChildren(...results.map((result, index) => {
    const row = document.createElement("article");
    row.className = "recap-row";
    const icon = document.createElement("span");
    icon.textContent = result.icon;
    const copy = document.createElement("div");
    const title = document.createElement("strong");
    const detail = document.createElement("small");
    if (result.mode === "ladder") {
      title.textContent = language === "fr" ? result.titleFr : result.titleEn;
      detail.textContent = t("ladderRecap", { count: result.exact });
    } else {
      title.textContent = itemName(result.item);
      detail.textContent = t("guessRecap", { guess: formatPrice(result.guess), actual: formatPrice(result.actual) });
    }
    copy.append(title, detail);
    const points = document.createElement("b");
    points.textContent = "+" + result.earned;
    row.append(icon, copy, points);
    return row;
  }));
}

function applyLanguage() {
  document.documentElement.lang = language;
  document.querySelectorAll("[data-i18n]").forEach(element => element.textContent = t(element.dataset.i18n));
  languageButton.textContent = language === "fr" ? "EN" : "FR";
  languageButton.title = t("switchLanguage");
  if (!playScreen.hidden && currentItems.length) renderRound();
  if (!finalScreen.hidden) renderFinal();
}

modePicker.addEventListener("click", event => {
  const button = event.target.closest("button[data-mode]");
  if (!button) return;
  mode = button.dataset.mode;
  modePicker.querySelectorAll("button").forEach(item => item.classList.toggle("is-active", item === button));
});

document.querySelector("#round-options").addEventListener("click", event => {
  const button = event.target.closest("button[data-value]");
  if (!button) return;
  rounds = Number(button.dataset.value);
  document.querySelectorAll("#round-options button").forEach(item => item.classList.toggle("is-active", item === button));
});

offerGrid.addEventListener("click", event => {
  const card = event.target.closest(".offer-card");
  if (card) selectOffer(card.dataset.id);
});

priceSlider.addEventListener("input", () => {
  guess = Number(priceSlider.value);
  renderGuess();
  stateDetail.textContent = formatPrice(guess);
});

document.querySelector(".stepper").addEventListener("click", event => {
  const button = event.target.closest("button[data-step]");
  if (button) adjustGuess(Number(button.dataset.step));
});

document.querySelector("#start-button").addEventListener("click", startGame);
document.querySelector("#change-button").addEventListener("click", changeRound);
undoButton.addEventListener("click", undoSelection);
actionButton.addEventListener("click", () => phase === "answer" ? revealAnswer() : advanceRound());
document.querySelector("#settings-button").addEventListener("click", () => showScreen(setupScreen));
document.querySelector("#again-button").addEventListener("click", startGame);
languageButton.addEventListener("click", () => {
  language = language === "fr" ? "en" : "fr";
  localStorage.setItem(LANGUAGE_KEY, language);
  applyLanguage();
});

document.addEventListener("keydown", event => {
  if (playScreen.hidden) return;
  if (mode === "guess" && phase === "answer" && ["ArrowLeft", "ArrowRight"].includes(event.key)) {
    event.preventDefault();
    adjustGuess(event.key === "ArrowLeft" ? -1 : 1);
  } else if ((event.key === "Enter" || event.key === " ") && !actionButton.disabled) {
    event.preventDefault();
    actionButton.click();
  } else if (event.key === "Backspace" && mode === "ladder") {
    event.preventDefault();
    undoSelection();
  }
});

try {
  const saved = JSON.parse(localStorage.getItem(SETTINGS_KEY));
  if (["ladder", "guess"].includes(saved?.mode)) mode = saved.mode;
  if ([3, 5, 8].includes(saved?.rounds)) rounds = saved.rounds;
} catch {}

modePicker.querySelectorAll("button").forEach(button => button.classList.toggle("is-active", button.dataset.mode === mode));
document.querySelectorAll("#round-options button").forEach(button => button.classList.toggle("is-active", Number(button.dataset.value) === rounds));
applyLanguage();
