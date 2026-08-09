const $=s=>document.querySelector(s);
const O=(icon,fr,en,frDetail,enDetail)=>({icon,fr,en,frDetail,enDetail,category:"objects"});
const F=(icon,fr,en,frDetail,enDetail)=>({icon,fr,en,frDetail,enDetail,category:"characters"});
const CARDS=[
  O("🍟","Une friteuse à air","An air fryer","Toujours prête en moins de 15 minutes.","Always ready in under 15 minutes."),
  O("🪑","Une chaise pliante","A folding chair","Fiable, légère, jamais dramatique.","Reliable, light, never dramatic."),
  O("🚦","Un feu tricolore","A traffic light","Il sait poser des limites très claires.","It sets very clear boundaries."),
  O("🎤","Une machine à karaoké","A karaoke machine","Elle connaît toutes vos chansons honteuses.","It knows all your embarrassing songs."),
  O("🧇","Un gaufrier","A waffle maker","Carré, chaleureux et excellent au petit-déjeuner.","Square, warm and great at breakfast."),
  O("🧹","Un aspirateur robot","A robot vacuum","Indépendant, discret et tourne parfois en rond.","Independent, quiet and sometimes goes in circles."),
  O("🗿","Une statue de jardin","A garden statue","Mystérieuse et toujours disponible.","Mysterious and always available."),
  O("🛒","Un caddie de supermarché","A shopping cart","Vous emmène partout sauf en ligne droite.","Takes you anywhere except in a straight line."),
  O("🧊","Un distributeur de glaçons","An ice dispenser","Froid au premier abord, utile en soirée.","Cold at first, useful at parties."),
  O("🔦","Une lampe torche","A flashlight","Brille surtout quand tout va mal.","Shines brightest when everything goes wrong."),
  O("🛋️","Un canapé convertible","A sofa bed","Confortable, flexible, un peu compliqué à ouvrir.","Comfortable, flexible, slightly hard to open."),
  O("📠","Un vieux fax","An old fax machine","Communique lentement mais avec conviction.","Communicates slowly but with conviction."),
  O("🧴","Un flacon de shampoing d'hôtel","A hotel shampoo bottle","Petit format, grandes promesses.","Travel size, big promises."),
  O("🌂","Un parapluie transparent","A clear umbrella","Protecteur sans cacher la vue.","Protective without blocking the view."),
  O("🪜","Un escabeau","A step ladder","Stable et vous aide à viser plus haut.","Stable and helps you aim higher."),
  O("🧲","Un aimant de frigo","A fridge magnet","Très attachant, mais seulement en cuisine.","Very attached, but only in the kitchen."),
  O("⏰","Un réveil lumineux","A sunrise alarm clock","Vous réveille doucement mais tous les jours.","Wakes you gently, but every single day."),
  O("🪭","Un ventilateur de bureau","A desk fan","Rafraîchissant, avec trois niveaux d'engagement.","Refreshing, with three commitment levels."),
  O("📦","Une boîte en carton","A cardboard box","Simple dehors, pleine de possibilités dedans.","Simple outside, full of possibilities inside."),
  O("🪥","Une brosse à dents électrique","An electric toothbrush","Organisée, énergique, très matinale.","Organized, energetic, very much a morning type."),
  O("🛴","Une trottinette électrique","An electric scooter","Rapide, pratique, disparaît souvent sans prévenir.","Fast, practical, often vanishes without warning."),
  O("🍞","Un grille-pain rétro","A retro toaster","Beau style, conversation un peu grillée.","Great style, slightly toasted conversation."),
  O("🧳","Une valise à roulettes","A rolling suitcase","Aime voyager et traîne son passé derrière elle.","Loves travel and drags its baggage behind."),
  O("☎️","Un téléphone à cadran","A rotary phone","Élégant, fidèle, prend son temps pour appeler.","Elegant, loyal, takes its time to call."),
  O("🧯","Un extincteur","A fire extinguisher","Toujours prêt quand la situation devient brûlante.","Always ready when things get heated."),
  O("🧺","Un panier à linge","A laundry basket","Supporte vos affaires sales sans juger.","Holds your dirty laundry without judging."),
  O("🪴","Une plante artificielle","An artificial plant","Zéro entretien, émotions difficiles à lire.","Zero maintenance, emotions hard to read."),
  O("🍿","Une machine à popcorn","A popcorn machine","Ramène toujours quelque chose à regarder.","Always brings something worth watching."),
  O("🛎️","Une sonnette d'hôtel","A hotel bell","Un seul geste et elle répond présente.","One tap and it shows up."),
  O("🧦","Une chaussette chauffante","A heated sock","Chaleureuse, confortable, cherche encore sa moitié.","Warm, comfortable, still looking for its other half."),
  F("🧛","Le bibliothécaire vampire","The vampire librarian","Immortel, cultivé, rend toujours les livres en retard.","Immortal, cultured, always returns books late."),
  F("🏴‍☠️","La pirate de l'espace","The space pirate","A un vaisseau, aucun plan et beaucoup de panache.","Has a ship, no plan and plenty of flair."),
  F("🐉","Le cavalier de dragon","The dragon rider","Arrive en retard, mais l'entrée est spectaculaire.","Runs late, but makes a spectacular entrance."),
  F("🧙","La magicienne maladroite","The clumsy wizard","Puissante, charmante, transforme parfois le dîner.","Powerful, charming, occasionally transforms dinner."),
  F("🦸","Le justicier masqué","The masked vigilante","Disponible uniquement après le coucher du soleil.","Only available after sunset."),
  F("⌛","La voyageuse du temps","The time traveler","Connaît votre futur mais oublie votre anniversaire.","Knows your future but forgets your birthday."),
  F("🧜","Le prince des abysses","The prince of the deep","Un palais sous-marin, très mauvais réseau.","An underwater palace, terrible reception."),
  F("🤖","Le robot poète","The poet robot","Écrit des sonnets et demande des mises à jour.","Writes sonnets and asks for updates."),
  F("👻","La barista fantôme","The ghost barista","Votre café traverse parfois la table.","Your coffee occasionally falls through the table."),
  F("🧝","L'archère des forêts","The forest archer","Précise, calme, préfère les rendez-vous dehors.","Precise, calm, prefers outdoor dates."),
  F("🕵️","Le détective insomniaque","The sleepless detective","Remarque tout, même vos messages supprimés.","Notices everything, including deleted messages."),
  F("👑","La reine sans royaume","The queen without a kingdom","Beaucoup d'assurance, peu de charges immobilières.","Plenty of confidence, very little property tax."),
  F("🥷","Le ninja pâtissier","The pastry ninja","Discret, rapide, laisse des croissants sur place.","Quiet, fast, leaves croissants behind."),
  F("🧟","Le zombie influenceur","The zombie influencer","Toujours tendance, conversation un peu lente.","Always trending, conversation slightly slow."),
  F("🧞","Le génie en reconversion","The retired genie","Trois souhaits maximum, cherche un meilleur équilibre.","Three wishes maximum, seeking better balance."),
  F("🦹","La super-vilaine écolo","The eco supervillain","Veut conquérir le monde, mais sans plastique.","Wants to conquer the world, plastic-free."),
  F("🧚","La fée comptable","The accountant fairy","Fait disparaître les erreurs, jamais les impôts.","Makes mistakes disappear, never taxes."),
  F("🧑‍🚀","L'explorateur martien","The Mars explorer","Très aventureux, relation forcément à distance.","Very adventurous, definitely long-distance."),
  F("🦇","La comtesse des chauves-souris","The bat countess","Élégante, nocturne, possède un immense château.","Elegant, nocturnal, owns a huge castle."),
  F("🐺","Le loup-garou végétarien","The vegetarian werewolf","Doux presque tout le mois, adore les salades.","Gentle most of the month, loves salads."),
  F("⚔️","La chevalière sans peur","The fearless knight","Loyale et brave, garde son armure au restaurant.","Loyal and brave, keeps armor on at dinner."),
  F("🔮","Le voyant très pessimiste","The pessimistic fortune teller","Voit tout venir et s'inquiète quand même.","Sees everything coming and worries anyway."),
  F("🧑‍🔬","La savante du multivers","The multiverse scientist","Il existe mille versions d'elle, celle-ci est disponible.","A thousand versions exist; this one is available."),
  F("🎭","Le prince métamorphe","The shapeshifting prince","Peut être qui vous voulez, identité compliquée.","Can be anyone you want, identity is complicated."),
  F("🌋","La gardienne du volcan","The volcano guardian","Passionnée, chaleureuse, parfois explosive.","Passionate, warm, occasionally explosive."),
  F("❄️","Le sorcier des glaces","The ice sorcerer","Garde son calme, appartement toujours trop froid.","Keeps cool, apartment always too cold."),
  F("🪽","La messagère céleste","The celestial messenger","Répond vite, mais uniquement par énigmes.","Replies quickly, but only in riddles."),
  F("🌿","Le druide urbain","The urban druid","Parle aux plantes et connaît les meilleurs parcs.","Talks to plants and knows the best parks."),
  F("🎪","La dompteuse de monstres","The monster tamer","Patiente, courageuse, animaux de compagnie gigantesques.","Patient, brave, owns gigantic pets."),
  F("🛡️","Le gardien du portail","The portal guardian","Protecteur, ponctuel, ne quitte jamais son poste.","Protective, punctual, never leaves their post.")
];

const I18N={fr:{games:"Jeux",eyebrow:"Aucun jugement, juste des choix",setupTitle:"Qui ose voter ?",playerName:"Nom du joueur",cards:"Cartes",category:"Catégorie",mix:"Mix",objects:"Objets",characters:"Personnages",start:"Commencer",skip:"Changer",finalKicker:"Votes terminés",finalTitle:"Le verdict du groupe",topSmash:"Les plus Smash",topPass:"Les plus Pass",settings:"Modifier les joueurs",again:"Rejouer"},en:{games:"Games",eyebrow:"No judgment, only choices",setupTitle:"Who dares to vote?",playerName:"Player name",cards:"Cards",category:"Category",mix:"Mix",objects:"Objects",characters:"Characters",start:"Start",skip:"Change",finalKicker:"Voting complete",finalTitle:"The group's verdict",topSmash:"Most Smash",topPass:"Most Pass",settings:"Edit players",again:"Play again"}};
const state={lang:localStorage.getItem("party-language")==="en"?"en":"fr",players:JSON.parse(localStorage.getItem("smash-pass-players")||"[]"),rounds:10,category:"mix",deck:[],round:0,voter:0,votes:[],recap:[]};
const text=(fr,en)=>state.lang==="fr"?fr:en;const shuffled=a=>[...a].sort(()=>Math.random()-.5);const current=()=>state.deck[state.round];
function avatar(player,index){return `<span class="avatar" title="${player}" style="background:hsl(${(index*71+335)%360} 72% 72%)">${player.trim().charAt(0).toUpperCase()}</span>`}
function show(name){$("#setup-screen").hidden=name!=="setup";$("#play-screen").hidden=name!=="play";$("#final-screen").hidden=name!=="final";scrollTo(0,0)}
function renderRoster(){$("#roster").innerHTML=state.players.map((p,i)=>`<div class="roster-item">${avatar(p,i)}<strong>${p}</strong><button class="remove" type="button" data-index="${i}" aria-label="Remove ${p}">&times;</button></div>`).join("");const enough=state.players.length>=2;$("#start-button").disabled=!enough;$("#player-status").textContent=enough?text(`${state.players.length} joueurs prêts`,`${state.players.length} players ready`):text("Ajoutez au moins 2 joueurs","Add at least 2 players");localStorage.setItem("smash-pass-players",JSON.stringify(state.players))}
function applyLanguage(){document.documentElement.lang=state.lang;$("#language-button").textContent=state.lang==="fr"?"EN":"FR";document.querySelectorAll("[data-i18n]").forEach(el=>el.textContent=I18N[state.lang][el.dataset.i18n]);localStorage.setItem("party-language",state.lang);renderRoster();if(!$("#play-screen").hidden)renderPlay();if(!$("#final-screen").hidden)renderFinal()}
function begin(){const source=state.category==="mix"?CARDS:CARDS.filter(c=>c.category===state.category);state.deck=shuffled(source).slice(0,state.rounds);state.round=0;state.voter=0;state.votes=[];state.recap=[];show("play");renderPlay()}
function renderPlay(){const card=current(),revealed=state.voter>=state.players.length;$("#round-label").textContent=text(`Carte ${state.round+1} sur ${state.rounds}`,`Card ${state.round+1} of ${state.rounds}`);$("#vote-progress").textContent=revealed?text("Vote terminé","Voting complete"):text(`Vote ${state.voter+1} sur ${state.players.length}`,`Vote ${state.voter+1} of ${state.players.length}`);$("#subject-type").textContent=card.category==="objects"?text("Objet improbable","Unlikely object"):text("Personnage de fiction","Fictional character");$("#subject-icon").textContent=card.icon;$("#subject-name").textContent=text(card.fr,card.en);$("#subject-detail").textContent=text(card.frDetail,card.enDetail);$("#state-label").textContent=revealed?text("Le groupe a tranché","The group has decided"):text("À toi de voter","Your turn to vote");$("#voter-name").textContent=revealed?text("Verdict révélé","Verdict revealed"):state.players[state.voter];document.querySelectorAll(".vote-button").forEach(b=>b.disabled=revealed);$("#next-button").hidden=!revealed;$("#skip-button").disabled=revealed;$("#smash-avatars").innerHTML=revealed?state.votes.map((v,i)=>v==="smash"?avatar(state.players[i],i):"").join(""):"";$("#pass-avatars").innerHTML=revealed?state.votes.map((v,i)=>v==="pass"?avatar(state.players[i],i):"").join(""):"";$("#result-meter").hidden=!revealed;if(revealed){const count=state.votes.filter(v=>v==="smash").length,pct=Math.round(count/state.players.length*100);$("#smash-meter").style.width=pct+"%";$("#smash-percent").textContent=`${pct}% Smash`;$("#pass-percent").textContent=`${100-pct}% Pass`;$("#next-label").textContent=state.round===state.rounds-1?text("Voir le bilan","See results"):text("Carte suivante","Next card")}}
function vote(value){if(state.voter>=state.players.length)return;state.votes[state.voter]=value;state.voter++;if(state.voter===state.players.length){const smash=state.votes.filter(v=>v==="smash").length;state.recap.push({card:current(),smash,percent:Math.round(smash/state.players.length*100)})}renderPlay()}
function next(){if(++state.round>=state.rounds){show("final");renderFinal()}else{state.voter=0;state.votes=[];renderPlay();scrollTo(0,0)}}
function skip(){const used=new Set(state.deck.map(c=>c.fr));const source=(state.category==="mix"?CARDS:CARDS.filter(c=>c.category===state.category)).filter(c=>!used.has(c.fr));if(source.length){state.deck[state.round]=source[Math.floor(Math.random()*source.length)];state.voter=0;state.votes=[];renderPlay()}}
function recapRow(item){return `<div class="recap-row"><span>${item.card.icon}</span><strong>${text(item.card.fr,item.card.en)}</strong><b>${item.percent}%</b></div>`}
function renderFinal(){const high=[...state.recap].sort((a,b)=>b.percent-a.percent).slice(0,5),low=[...state.recap].sort((a,b)=>a.percent-b.percent).slice(0,5);$("#final-summary").textContent=text(`${state.rounds} cartes jugées`,`${state.rounds} cards judged`);$("#top-smash").innerHTML=high.map(recapRow).join("");$("#top-pass").innerHTML=low.map(x=>recapRow({...x,percent:100-x.percent})).join("")}

$("#add-form").addEventListener("submit",e=>{e.preventDefault();const input=$("#player-input"),name=input.value.trim();if(name&&state.players.length<12&&!state.players.some(p=>p.toLowerCase()===name.toLowerCase())){state.players.push(name);input.value="";renderRoster()}input.focus()});
$("#roster").addEventListener("click",e=>{const b=e.target.closest(".remove");if(b){state.players.splice(Number(b.dataset.index),1);renderRoster()}});
$("#round-options").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;state.rounds=Number(b.dataset.value);$("#round-options").querySelectorAll("button").forEach(x=>x.classList.toggle("is-active",x===b))});
$("#category-options").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;state.category=b.dataset.value;$("#category-options").querySelectorAll("button").forEach(x=>x.classList.toggle("is-active",x===b))});
$("#start-button").addEventListener("click",begin);document.querySelectorAll(".vote-button").forEach(b=>b.addEventListener("click",()=>vote(b.dataset.vote)));$("#next-button").addEventListener("click",next);$("#skip-button").addEventListener("click",skip);$("#again-button").addEventListener("click",begin);$("#settings-button").addEventListener("click",()=>show("setup"));$("#language-button").addEventListener("click",()=>{state.lang=state.lang==="fr"?"en":"fr";applyLanguage()});
applyLanguage();renderRoster();
