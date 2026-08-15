const ROSTER_KEY = "hot-take-duel-roster-v1";
const LANGUAGE_KEY = "hot-take-duel-language-v1";
const MAX_PLAYERS = 12;

const COPY = {
  fr: {
    games: "Jeux", setupEyebrow: "Configuration du débat", setupTitle: "Qui va débattre ?", playerName: "Nom du joueur",
    rounds: "Manches", timer: "Chrono", start: "Commencer", skip: "Changer", topicEyebrow: "Sujet du duel", agree: "POUR",
    disagree: "CONTRE", seconds: "secondes", voteEyebrow: "Vote du groupe", chooseWinner: "Qui a gagné le débat ?",
    finalEyebrow: "Résultats finaux", finalTitle: "Champion du débat", finalSubtitle: "Le groupe a tranché",
    editPlayers: "Modifier les joueurs", playAgain: "Rejouer", enterName: "Entrez un nom", full: "Groupe complet",
    empty: "Votre groupe apparaîtra ici", addTwo: "Ajoutez au moins 2 joueurs", readyPlayers: "{count} joueurs prêts",
    round: "Manche {current} sur {total}", point: "{count} point", points: "{count} points", ready: "Prêts à débattre",
    defend: "Défendez votre position", launch: "Lancer le chrono", running: "Débat en cours", makeCase: "Faites valoir vos arguments",
    endDebate: "Terminer le débat", groupVote: "Au groupe de voter", selectWinner: "Sélectionnez un gagnant",
    confirmWinner: "Valider {name}", champion: "Champion", tie: "Égalité", wins: "{count} victoires", addPlayer: "Ajouter le joueur",
    remove: "Retirer {name}", duplicate: "{name} joue déjà.", deleteFull: "Le groupe est complet.", switchLanguage: "Switch to English",
  },
  en: {
    games: "Games", setupEyebrow: "Debate setup", setupTitle: "Who is debating?", playerName: "Player name",
    rounds: "Rounds", timer: "Timer", start: "Start game", skip: "Change", topicEyebrow: "Duel topic", agree: "FOR",
    disagree: "AGAINST", seconds: "seconds", voteEyebrow: "Group vote", chooseWinner: "Who won the debate?",
    finalEyebrow: "Final results", finalTitle: "Debate champion", finalSubtitle: "The group has decided",
    editPlayers: "Edit players", playAgain: "Play again", enterName: "Enter a name", full: "Group is full",
    empty: "Your group will appear here", addTwo: "Add at least 2 players", readyPlayers: "{count} players ready",
    round: "Round {current} of {total}", point: "{count} point", points: "{count} points", ready: "Ready to debate",
    defend: "Defend your position", launch: "Start timer", running: "Debate in progress", makeCase: "Make your case",
    endDebate: "End debate", groupVote: "Time for the group vote", selectWinner: "Select a winner",
    confirmWinner: "Confirm {name}", champion: "Champion", tie: "Tie", wins: "{count} wins", addPlayer: "Add player",
    remove: "Remove {name}", duplicate: "{name} is already playing.", deleteFull: "The group is full.", switchLanguage: "Passer en français",
  },
};

const TOPICS = [
  { en: "Breakfast food is better at night.", fr: "Le petit-déjeuner est meilleur le soir." },
  { en: "Holidays are better without internet.", fr: "Les vacances sont meilleures sans internet." },
  { en: "Pineapple belongs on pizza.", fr: "L'ananas a sa place sur une pizza." },
  { en: "Being invisible is better than flying.", fr: "Être invisible est mieux que savoir voler." },
  { en: "The window seat is overrated.", fr: "La place côté fenêtre est surcotée." },
  { en: "Every trip needs a strict schedule.", fr: "Chaque voyage a besoin d'un programme strict." },
  { en: "It is acceptable to wear socks with sandals.", fr: "Porter des chaussettes avec des sandales est acceptable." },
  { en: "Movies are better at home than at the cinema.", fr: "Les films sont meilleurs à la maison qu'au cinéma." },
  { en: "Dessert should be eaten before dinner.", fr: "Le dessert devrait être mangé avant le dîner." },
  { en: "A beach holiday beats a mountain holiday.", fr: "Des vacances à la plage valent mieux qu'à la montagne." },
  { en: "Group chats make planning more difficult.", fr: "Les discussions de groupe compliquent l'organisation." },
  { en: "Board games are better when nobody knows the rules.", fr: "Les jeux de société sont meilleurs quand personne ne connaît les règles." },
  { en: "Taking photos ruins the moment.", fr: "Prendre des photos gâche le moment." },
  { en: "Spicy food is mostly about showing off.", fr: "Manger épicé sert surtout à se faire remarquer." },
  { en: "The person who cooks should never wash up.", fr: "La personne qui cuisine ne devrait jamais faire la vaisselle." },
  { en: "Surprises are more stressful than fun.", fr: "Les surprises sont plus stressantes qu'amusantes." },
  { en: "A long road trip is better than a short flight.", fr: "Un long trajet en voiture vaut mieux qu'un vol court." },
  { en: "Everyone should try karaoke once.", fr: "Tout le monde devrait essayer le karaoké une fois." },
  { en: "Sleeping late is the best holiday activity.", fr: "Faire la grasse matinée est la meilleure activité de vacances." },
  { en: "Sharing food should be mandatory at restaurants.", fr: "Partager les plats devrait être obligatoire au restaurant." },
  { en: "Pets should be allowed everywhere.", fr: "Les animaux devraient être acceptés partout." },
  { en: "A bad ending can ruin an entire series.", fr: "Une mauvaise fin peut gâcher toute une série." },
  { en: "Voice messages are better than text messages.", fr: "Les messages vocaux sont meilleurs que les textos." },
  { en: "It is fine to cancel plans at the last minute.", fr: "Annuler au dernier moment est acceptable." },
  { en: "The best parties have no plan.", fr: "Les meilleures soirées n'ont aucun programme." },
  { en: "Coffee tastes better than it smells.", fr: "Le café est meilleur au goût qu'à l'odeur." },
  { en: "A hotel is always better than camping.", fr: "Un hôtel est toujours mieux que le camping." },
  { en: "Song lyrics matter more than the music.", fr: "Les paroles comptent plus que la musique." },
  { en: "People should clap when a plane lands.", fr: "Il faudrait applaudir quand un avion atterrit." },
  { en: "Rewatching a favorite film beats watching a new one.", fr: "Revoir son film préféré vaut mieux qu'en découvrir un nouveau." },
  { en: "The middle seat deserves both armrests.", fr: "La place du milieu mérite les deux accoudoirs." },
  { en: "Birthdays should last an entire week.", fr: "Les anniversaires devraient durer une semaine entière." },
  { en: "Maps are better than asking for directions.", fr: "Une carte vaut mieux que demander son chemin." },
  { en: "Brunch is just an overpriced late breakfast.", fr: "Le brunch n'est qu'un petit-déjeuner tardif trop cher." },
  { en: "A holiday with friends is better than a romantic trip.", fr: "Des vacances entre amis valent mieux qu'un voyage romantique." },
  { en: "Competitive people make games more fun.", fr: "Les personnes compétitives rendent les jeux plus amusants." },
  { en: "Every meal is improved by cheese.", fr: "Le fromage améliore tous les repas." },
  { en: "The book is not always better than the film.", fr: "Le livre n'est pas toujours meilleur que le film." },
  { en: "Doing nothing is a valid holiday plan.", fr: "Ne rien faire est un programme de vacances valable." },
  { en: "Friends should be brutally honest with each other.", fr: "Les amis devraient toujours être totalement honnêtes entre eux." },
  { en: "Every restaurant should serve breakfast all day.", fr: "Tous les restaurants devraient servir le petit-déjeuner toute la journée." },
  { en: "A phone-free holiday is not a real holiday.", fr: "Des vacances sans téléphone ne sont pas de vraies vacances." },
  { en: "The best seat at a concert is at the very back.", fr: "La meilleure place à un concert se trouve tout au fond." },
  { en: "Cold pizza is better than hot pizza.", fr: "La pizza froide est meilleure que la pizza chaude." },
  { en: "Nobody needs more than three pairs of shoes.", fr: "Personne n'a besoin de plus de trois paires de chaussures." },
  { en: "The group planner deserves a salary.", fr: "La personne qui organise le groupe mérite un salaire." },
  { en: "Rain makes city trips more interesting.", fr: "La pluie rend les escapades en ville plus intéressantes." },
  { en: "It should be acceptable to leave a party after one hour.", fr: "Il devrait être acceptable de quitter une soirée après une heure." },
  { en: "All meetings should be replaced by voice messages.", fr: "Toutes les réunions devraient être remplacées par des messages vocaux." },
  { en: "A meal without bread is incomplete.", fr: "Un repas sans pain est incomplet." },
  { en: "Tourist attractions are popular for a good reason.", fr: "Les attractions touristiques sont populaires pour une bonne raison." },
  { en: "The best gifts are useful rather than surprising.", fr: "Les meilleurs cadeaux sont utiles plutôt que surprenants." },
  { en: "People who arrive early are more annoying than late people.", fr: "Les personnes en avance sont plus agaçantes que celles en retard." },
  { en: "Music should never be played quietly at a party.", fr: "La musique ne devrait jamais être jouée doucement pendant une soirée." },
  { en: "A tiny apartment in the center beats a large house far away.", fr: "Un petit appartement au centre vaut mieux qu'une grande maison éloignée." },
  { en: "Watching sports is more stressful than playing sports.", fr: "Regarder du sport est plus stressant que d'en pratiquer." },
  { en: "Every friend group needs one dramatic person.", fr: "Chaque groupe d'amis a besoin d'une personne dramatique." },
  { en: "The starter is usually better than the main course.", fr: "L'entrée est généralement meilleure que le plat principal." },
  { en: "A handwritten list is better than any planning app.", fr: "Une liste écrite à la main vaut mieux que n'importe quelle application." },
  { en: "It is better to know a spoiler than to fear one.", fr: "Il vaut mieux connaître un spoiler que d'avoir peur d'en recevoir un." },
  { en: "Nobody should answer work messages after dinner.", fr: "Personne ne devrait répondre aux messages professionnels après le dîner." },
  { en: "A holiday should include at least one completely unplanned day.", fr: "Des vacances devraient inclure au moins une journée totalement improvisée." },
  { en: "Homemade food is not always better than takeaway.", fr: "La cuisine maison n'est pas toujours meilleure que les plats à emporter." },
  { en: "The person with the best music taste should control every playlist.", fr: "La personne qui a les meilleurs goûts musicaux devrait contrôler toutes les playlists." },
  { en: "Small talk is an essential social skill.", fr: "Parler de tout et de rien est une compétence sociale essentielle." },
  { en: "A nap is more useful than a second coffee.", fr: "Une sieste est plus utile qu'un deuxième café." },
  { en: "People should dress up for every birthday dinner.", fr: "Tout le monde devrait s'habiller élégamment pour chaque dîner d'anniversaire." },
  { en: "The best travel stories come from things going wrong.", fr: "Les meilleures histoires de voyage viennent des problèmes rencontrés." },
  { en: "It is acceptable to skip the final episode of a bad series.", fr: "Il est acceptable de ne pas regarder le dernier épisode d'une mauvaise série." },
  { en: "Sharing a hotel room tests a friendship better than anything else.", fr: "Partager une chambre d'hôtel teste une amitié mieux que tout le reste." },
];

TOPICS.push(
  { en:"Every group holiday needs one official leader.", fr:"Chaque voyage en groupe a besoin d'un chef officiel." },
  { en:"A restaurant with a huge menu is always suspicious.", fr:"Un restaurant avec un menu immense est toujours suspect." },
  { en:"Voice messages should never last longer than one minute.", fr:"Les messages vocaux ne devraient jamais dépasser une minute." },
  { en:"Board games are better when nobody fully understands the rules.", fr:"Les jeux de société sont meilleurs quand personne ne comprend complètement les règles." },
  { en:"The aisle seat is better than the window seat on long flights.", fr:"La place côté couloir est meilleure que le hublot sur les longs vols." },
  { en:"Breakfast buffets are the main reason to choose a hotel.", fr:"Le buffet du petit-déjeuner est la principale raison de choisir un hôtel." },
  { en:"Every friend group should have a shared dress code for parties.", fr:"Chaque groupe d'amis devrait avoir un code vestimentaire commun pour les soirées." },
  { en:"A movie over two hours needs an intermission.", fr:"Un film de plus de deux heures a besoin d'un entracte." },
  { en:"It is better to arrive too early than exactly on time.", fr:"Il vaut mieux arriver trop tôt qu'exactement à l'heure." },
  { en:"Restaurants should offer a small tasting portion of every dessert.", fr:"Les restaurants devraient proposer une petite portion de dégustation de chaque dessert." },
  { en:"People should be allowed to vote songs off a party playlist.", fr:"Les invités devraient pouvoir éliminer des chansons d'une playlist de soirée." },
  { en:"A rainy holiday is more memorable than a perfect sunny one.", fr:"Des vacances pluvieuses sont plus mémorables que des vacances parfaitement ensoleillées." },
  { en:"The best seat at a concert is near the back.", fr:"La meilleure place à un concert se trouve près du fond." },
  { en:"Everyone should try living without social media for one month.", fr:"Tout le monde devrait essayer de vivre un mois sans réseaux sociaux." },
  { en:"A shared starter causes more problems than it solves.", fr:"Une entrée à partager crée plus de problèmes qu'elle n'en résout." },
  { en:"A guided tour is better than exploring a city alone.", fr:"Une visite guidée est meilleure que découvrir une ville seul." },
  { en:"The person who chooses the restaurant should make the reservation.", fr:"La personne qui choisit le restaurant devrait faire la réservation." },
  { en:"Rewatching a favorite series is better than starting an average new one.", fr:"Revoir sa série préférée est mieux que commencer une nouvelle série moyenne." },
  { en:"Pets should be welcome in every office.", fr:"Les animaux devraient être acceptés dans tous les bureaux." },
  { en:"Surprise parties are more stressful than fun.", fr:"Les fêtes surprises sont plus stressantes qu'amusantes." },
  { en:"A phone-free dinner should be the default with friends.", fr:"Un dîner sans téléphone devrait être la règle entre amis." },
  { en:"Cold pizza is a legitimate breakfast.", fr:"La pizza froide est un petit-déjeuner tout à fait valable." },
  { en:"People should stop pretending to enjoy very spicy food.", fr:"Les gens devraient arrêter de prétendre aimer les plats très épicés." },
  { en:"The last day of a holiday should contain no planned activities.", fr:"Le dernier jour des vacances ne devrait contenir aucune activité planifiée." },
  { en:"Karaoke is better when the singers are terrible.", fr:"Le karaoké est meilleur quand les chanteurs sont mauvais." }
);

const setupScreen=document.querySelector("#setup-screen"),playScreen=document.querySelector("#play-screen"),finalScreen=document.querySelector("#final-screen");
const addForm=document.querySelector("#add-form"),playerInput=document.querySelector("#player-input"),roster=document.querySelector("#roster"),playerStatus=document.querySelector("#player-status"),startButton=document.querySelector("#start-button");
const roundLabel=document.querySelector("#round-label"),scoreLabel=document.querySelector("#score-label"),skipButton=document.querySelector("#skip-button"),topicText=document.querySelector("#topic-text"),leftDuelist=document.querySelector("#left-duelist"),rightDuelist=document.querySelector("#right-duelist"),timerValue=document.querySelector("#timer-value"),voteHeading=document.querySelector("#vote-heading"),stateLabel=document.querySelector("#state-label"),actionDetail=document.querySelector("#action-detail"),actionButton=document.querySelector("#action-button"),actionLabel=document.querySelector("#action-label"),winner=document.querySelector("#winner"),leaderboard=document.querySelector("#leaderboard"),languageButton=document.querySelector("#language-button"),toast=document.querySelector("#toast");

let language=localStorage.getItem(LANGUAGE_KEY)==="en"?"en":"fr",players=loadPlayers(),rounds=10,seconds=45,currentRound=0,scores={},topicDeck=[],pairDeck=[],leftPlayer=null,rightPlayer=null,state="ready",remaining=45,selectedWinner=null,timerId=null,toastId;
const PALETTES=[["#ef7469","#ffc06e"],["#6faee0","#a5dce8"],["#72b891","#bfe7c8"],["#b47bc5","#e4b8e4"],["#e79b5e","#ffe095"],["#d8789a","#ffc1cf"]];
function t(key,vars={}){let value=COPY[language][key]||key;for(const [name,replacement]of Object.entries(vars))value=value.replaceAll("{"+name+"}",replacement);return value}
function shuffle(items){const value=[...items];for(let i=value.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[value[i],value[j]]=[value[j],value[i]]}return value}
function loadPlayers(){try{return(JSON.parse(localStorage.getItem(ROSTER_KEY))||[]).slice(0,MAX_PLAYERS)}catch{return[]}}
function savePlayers(){localStorage.setItem(ROSTER_KEY,JSON.stringify(players))}
function avatar(player){const canvas=document.createElement("canvas"),ctx=canvas.getContext("2d"),colors=PALETTES[player.color%PALETTES.length];canvas.width=320;canvas.height=240;ctx.fillStyle=colors[0];ctx.fillRect(0,0,320,240);ctx.globalAlpha=.3;ctx.fillStyle=colors[1];ctx.beginPath();ctx.arc(50,40,80,0,Math.PI*2);ctx.fill();ctx.beginPath();ctx.arc(285,215,95,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1;ctx.fillStyle="#17201d";ctx.beginPath();ctx.arc(160,120,72,0,Math.PI*2);ctx.fill();ctx.fillStyle="#fff";ctx.font='800 62px "Segoe UI",sans-serif';ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText(player.name.split(/\s+/).slice(0,2).map(x=>x[0]).join("").toUpperCase(),160,124);return canvas.toDataURL("image/png")}
function showToast(message){clearTimeout(toastId);toast.textContent=message;toast.classList.add("is-visible");toastId=setTimeout(()=>toast.classList.remove("is-visible"),2200)}
function renderRoster(){roster.replaceChildren(...players.map(player=>{const item=document.createElement("article");item.className="roster-item";const image=new Image();image.src=avatar(player);image.alt="";const name=document.createElement("strong");name.textContent=player.name;const remove=document.createElement("button");remove.className="icon-button";remove.type="button";remove.dataset.remove=player.id;remove.title=t("remove",{name:player.name});remove.setAttribute("aria-label",remove.title);remove.textContent="×";item.append(image,name,remove);return item}));roster.dataset.empty=t("empty");playerStatus.textContent=players.length<2?t("addTwo"):t("readyPlayers",{count:players.length});startButton.disabled=players.length<2;playerInput.disabled=players.length>=MAX_PLAYERS;playerInput.placeholder=players.length>=MAX_PLAYERS?t("full"):t("enterName")}
function addPlayer(){const name=playerInput.value.trim().replace(/\s+/g," ").slice(0,18);if(!name)return;if(players.length>=MAX_PLAYERS)return showToast(t("deleteFull"));if(players.some(p=>p.name.toLowerCase()===name.toLowerCase()))return showToast(t("duplicate",{name}));players.push({id:"p-"+Date.now()+Math.random(),name,color:players.length%PALETTES.length});savePlayers();playerInput.value="";renderRoster();playerInput.focus()}
function buildPairs(){const pairs=[];for(let i=0;i<players.length;i++)for(let j=i+1;j<players.length;j++)pairs.push(Math.random()<.5?[players[i],players[j]]:[players[j],players[i]]);return shuffle(pairs)}
function showScreen(screen){setupScreen.hidden=screen!==setupScreen;playScreen.hidden=screen!==playScreen;finalScreen.hidden=screen!==finalScreen;scrollTo(0,0)}
function scoreText(count){return t(count===1?"point":"points",{count})}
function applyLanguage(){document.documentElement.lang=language;document.querySelectorAll("[data-i18n]").forEach(el=>el.textContent=t(el.dataset.i18n));languageButton.textContent=language==="fr"?"EN":"FR";languageButton.title=t("switchLanguage");playerInput.setAttribute("aria-label",t("playerName"));document.querySelector(".add-button").setAttribute("aria-label",t("addPlayer"));renderRoster();if(!playScreen.hidden)renderPlayCopy();if(!finalScreen.hidden)renderFinal()}
function renderPlayCopy(){roundLabel.textContent=t("round",{current:currentRound+1,total:rounds});scoreLabel.textContent=scoreText(Object.values(scores).reduce((a,b)=>a+b,0));topicText.textContent=topicDeck[currentRound][language];leftDuelist.querySelector(".side-badge").textContent=t("agree");rightDuelist.querySelector(".side-badge").textContent=t("disagree");if(state==="ready"){stateLabel.textContent=t("ready");actionDetail.textContent=t("defend");actionLabel.textContent=t("launch")}else if(state==="running"){stateLabel.textContent=t("running");actionDetail.textContent=t("makeCase");actionLabel.textContent=t("endDebate")}else{stateLabel.textContent=t("groupVote");actionDetail.textContent=selectedWinner?selectedWinner.name:t("selectWinner");actionLabel.textContent=selectedWinner?t("confirmWinner",{name:selectedWinner.name}):t("selectWinner")}}
function renderDuelists(){for(const [element,player]of [[leftDuelist,leftPlayer],[rightDuelist,rightPlayer]]){const image=element.querySelector("img");image.src=avatar(player);image.alt=player.name;element.querySelector("strong").textContent=player.name;element.classList.remove("is-selected")}}
function prepareRound(){clearInterval(timerId);state="ready";selectedWinner=null;remaining=seconds;if(currentRound>=pairDeck.length)pairDeck.push(...buildPairs());[leftPlayer,rightPlayer]=pairDeck[currentRound];timerValue.textContent=remaining;playScreen.className="screen play-screen";voteHeading.hidden=true;skipButton.disabled=false;actionButton.disabled=false;renderDuelists();renderPlayCopy();setTimeout(()=>actionButton.focus({preventScroll:true}),0)}
function startGame(){if(players.length<2)return;scores=Object.fromEntries(players.map(p=>[p.id,0]));topicDeck=shuffle(TOPICS).slice(0,rounds);pairDeck=buildPairs();while(pairDeck.length<rounds)pairDeck.push(...buildPairs());currentRound=0;showScreen(playScreen);prepareRound()}
function startTimer(){state="running";skipButton.disabled=true;playScreen.classList.add("is-running");renderPlayCopy();timerId=setInterval(()=>{remaining--;timerValue.textContent=remaining;if(remaining<=0)beginVote()},1000)}
function beginVote(){clearInterval(timerId);state="voting";remaining=Math.max(0,remaining);timerValue.textContent=remaining;playScreen.classList.remove("is-running");playScreen.classList.add("is-voting");voteHeading.hidden=false;skipButton.disabled=true;actionButton.disabled=true;renderPlayCopy();leftDuelist.focus({preventScroll:true})}
function selectWinner(player){if(state!=="voting")return;selectedWinner=player;leftDuelist.classList.toggle("is-selected",player===leftPlayer);rightDuelist.classList.toggle("is-selected",player===rightPlayer);actionButton.disabled=false;renderPlayCopy();actionButton.focus({preventScroll:true})}
function confirmWinner(){if(!selectedWinner)return;scores[selectedWinner.id]++;currentRound++;if(currentRound>=rounds){showScreen(finalScreen);renderFinal()}else prepareRound()}
function renderFinal(){const rows=[...players].sort((a,b)=>scores[b.id]-scores[a.id]||a.name.localeCompare(b.name)),top=rows[0]?scores[rows[0].id]:0,leaders=rows.filter(p=>scores[p.id]===top);winner.replaceChildren();if(rows[0]){const image=new Image();image.src=avatar(rows[0]);image.alt="";const copy=document.createElement("div"),eyebrow=document.createElement("p"),title=document.createElement("h2"),detail=document.createElement("span");eyebrow.textContent=leaders.length>1?t("tie"):t("champion");title.textContent=leaders.map(p=>p.name).join(" & ");detail.textContent=t("wins",{count:top});copy.append(eyebrow,title,detail);winner.append(image,copy)}leaderboard.replaceChildren(...rows.map((player,index)=>{const row=document.createElement("article");row.className="leader-row";const rank=document.createElement("span");rank.textContent=index+1;const image=new Image();image.src=avatar(player);image.alt="";const name=document.createElement("strong");name.textContent=player.name;const score=document.createElement("span");score.className="score-pill";score.textContent=scores[player.id];row.append(rank,image,name,score);return row}))}

addForm.addEventListener("submit",event=>{event.preventDefault();addPlayer()});roster.addEventListener("click",event=>{const button=event.target.closest("[data-remove]");if(!button)return;players=players.filter(p=>p.id!==button.dataset.remove);savePlayers();renderRoster()});document.querySelectorAll(".segments").forEach(group=>group.addEventListener("click",event=>{const button=event.target.closest("button");if(!button)return;group.querySelectorAll("button").forEach(x=>x.classList.toggle("is-active",x===button));if(group.dataset.setting==="rounds")rounds=Number(button.dataset.value);else seconds=Number(button.dataset.value)}));
startButton.addEventListener("click",startGame);skipButton.addEventListener("click",()=>{if(state!=="ready")return;const replacement=shuffle(TOPICS.filter(topic=>!topicDeck.includes(topic)))[0];if(replacement)topicDeck[currentRound]=replacement;prepareRound()});actionButton.addEventListener("click",()=>{if(state==="ready")startTimer();else if(state==="running")beginVote();else confirmWinner()});leftDuelist.addEventListener("click",()=>selectWinner(leftPlayer));rightDuelist.addEventListener("click",()=>selectWinner(rightPlayer));document.querySelector("#edit-button").addEventListener("click",()=>showScreen(setupScreen));document.querySelector("#again-button").addEventListener("click",startGame);languageButton.addEventListener("click",()=>{language=language==="fr"?"en":"fr";localStorage.setItem(LANGUAGE_KEY,language);applyLanguage()});
document.addEventListener("keydown",event=>{if(playScreen.hidden||event.target.closest("input"))return;if(state==="voting"&&(event.key==="ArrowLeft"||event.key==="ArrowRight")){event.preventDefault();selectWinner(event.key==="ArrowLeft"?leftPlayer:rightPlayer);return}if(state==="voting"&&(event.key==="Enter"||event.key===" ")&&event.target.closest(".duelist")){event.preventDefault();selectWinner(event.target.closest(".duelist")===leftDuelist?leftPlayer:rightPlayer);return}if((event.key==="Enter"||event.key===" ")&&!event.target.closest(".language-button")){event.preventDefault();if(state==="ready")startTimer();else if(state==="running")beginVote();else if(selectedWinner)confirmWinner()}});
applyLanguage();
