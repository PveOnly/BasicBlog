const $ = (selector) => document.querySelector(selector);
const C = (icon, fr, en, ok) => ({ icon, fr, en, ok });
const RULES = [
  { icon:"🌊", fr:"Les choses qui peuvent flotter", en:"Things that can float", aliases:["flotte","flotter","float","floating"], cards:[C("🛶","Canoë","Canoe",1),C("🦆","Canard","Duck",1),C("🛟","Bouée","Life ring",1),C("🪵","Bûche","Log",1),C("🔨","Marteau","Hammer",0),C("🧱","Brique","Brick",0),C("🔑","Clé","Key",0),C("🏋️","Haltère","Dumbbell",0)] },
  { icon:"🍳", fr:"Les choses que l'on trouve dans une cuisine", en:"Things found in a kitchen", aliases:["cuisine","kitchen"], cards:[C("🥄","Cuillère","Spoon",1),C("🍳","Poêle","Pan",1),C("🧊","Glaçons","Ice cubes",1),C("🧂","Sel","Salt",1),C("🛏️","Lit","Bed",0),C("🛹","Skateboard","Skateboard",0),C("⛺","Tente","Tent",0),C("🎸","Guitare","Guitar",0)] },
  { icon:"🛞", fr:"Les choses qui ont des roues", en:"Things with wheels", aliases:["roue","roues","wheel","wheels"], cards:[C("🚲","Vélo","Bicycle",1),C("🛒","Caddie","Cart",1),C("🛹","Skateboard","Skateboard",1),C("🚌","Bus","Bus",1),C("⛵","Voilier","Sailboat",0),C("🪜","Échelle","Ladder",0),C("🎒","Sac","Backpack",0),C("🛋️","Canapé","Sofa",0)] },
  { icon:"🎩", fr:"Les choses que l'on porte sur la tête", en:"Things worn on your head", aliases:["tete","chapeau","head","hat"], cards:[C("🎩","Chapeau","Hat",1),C("👑","Couronne","Crown",1),C("⛑️","Casque","Helmet",1),C("🧢","Casquette","Cap",1),C("🧤","Gants","Gloves",0),C("👞","Chaussure","Shoe",0),C("🧣","Écharpe","Scarf",0),C("⌚","Montre","Watch",0)] },
  { icon:"🔊", fr:"Les choses qui produisent de la musique", en:"Things that make music", aliases:["musique","instrument","music"], cards:[C("🎸","Guitare","Guitar",1),C("🎹","Piano","Piano",1),C("🥁","Batterie","Drums",1),C("🎺","Trompette","Trumpet",1),C("🔦","Lampe","Flashlight",0),C("🧲","Aimant","Magnet",0),C("🪥","Brosse à dents","Toothbrush",0),C("📐","Équerre","Set square",0)] },
  { icon:"🏖️", fr:"Les choses que l'on emporte à la plage", en:"Things taken to the beach", aliases:["plage","beach"], cards:[C("🩴","Tongs","Flip-flops",1),C("🧴","Crème solaire","Sunscreen",1),C("🏖️","Parasol","Beach umbrella",1),C("🩱","Maillot","Swimsuit",1),C("🎻","Violon","Violin",0),C("🖨️","Imprimante","Printer",0),C("🛏️","Lit","Bed",0),C("🪴","Plante","Plant",0)] },
  { icon:"🪽", fr:"Les choses qui peuvent voler", en:"Things that can fly", aliases:["vole","voler","fly","flying"], cards:[C("🦅","Aigle","Eagle",1),C("✈️","Avion","Plane",1),C("🎈","Ballon","Balloon",1),C("🚁","Hélicoptère","Helicopter",1),C("🐘","Éléphant","Elephant",0),C("🚂","Train","Train",0),C("🏠","Maison","House",0),C("🐢","Tortue","Turtle",0)] },
  { icon:"⚡", fr:"Les choses qui utilisent de l'électricité", en:"Things powered by electricity", aliases:["electricite","electrique","electricity","electric"], cards:[C("📺","Télévision","Television",1),C("💻","Ordinateur","Computer",1),C("💡","Ampoule","Light bulb",1),C("🧺","Lave-linge","Washing machine",1),C("📕","Livre","Book",0),C("⚽","Ballon","Football",0),C("🕯️","Bougie","Candle",0),C("✏️","Crayon","Pencil",0)] },
  { icon:"🥗", fr:"Les aliments que l'on peut manger crus", en:"Foods you can eat raw", aliases:["cru","crus","raw"], cards:[C("🍎","Pomme","Apple",1),C("🥕","Carotte","Carrot",1),C("🥒","Concombre","Cucumber",1),C("🍓","Fraise","Strawberry",1),C("🍗","Poulet","Chicken",0),C("🍚","Riz","Rice",0),C("🥔","Pomme de terre","Potato",0),C("🍞","Pâte à pain","Bread dough",0)] },
  { icon:"🫙", fr:"Les choses généralement faites en verre", en:"Things usually made of glass", aliases:["verre","vitre","glass"], cards:[C("🪞","Miroir","Mirror",1),C("🍷","Verre à vin","Wine glass",1),C("🫙","Bocal","Jar",1),C("🪟","Fenêtre","Window",1),C("🧦","Chaussette","Sock",0),C("🛞","Pneu","Tire",0),C("🧺","Panier","Basket",0),C("🧸","Peluche","Teddy bear",0)] },
  { icon:"🔑", fr:"Les choses qui ont des touches ou des clés", en:"Things with keys", aliases:["touche","touches","cle","cles","key","keys"], cards:[C("🎹","Piano","Piano",1),C("⌨️","Clavier","Keyboard",1),C("🔐","Cadenas","Padlock",1),C("🚗","Voiture","Car",1),C("🧽","Éponge","Sponge",0),C("🧯","Extincteur","Fire extinguisher",0),C("🪣","Seau","Bucket",0),C("🧹","Balai","Broom",0)] },
  { icon:"👖", fr:"Les choses qui tiennent dans une poche", en:"Things that fit in a pocket", aliases:["poche","pocket"], cards:[C("🔑","Clé","Key",1),C("🪙","Pièce","Coin",1),C("📱","Téléphone","Phone",1),C("🍬","Bonbon","Sweet",1),C("🛋️","Canapé","Sofa",0),C("🚲","Vélo","Bicycle",0),C("🪜","Échelle","Ladder",0),C("📺","Télévision","Television",0)] },
  { icon:"🌙", fr:"Les choses que l'on utilise surtout la nuit", en:"Things mainly used at night", aliases:["nuit","dormir","night","sleep"], cards:[C("🛏️","Lit","Bed",1),C("🌙","Veilleuse","Night light",1),C("⏰","Réveil","Alarm clock",1),C("😴","Masque de nuit","Sleep mask",1),C("☀️","Crème solaire","Sunscreen",0),C("🕶️","Lunettes de soleil","Sunglasses",0),C("🥪","Boîte à déjeuner","Lunch box",0),C("🏖️","Parasol","Beach umbrella",0)] },
  { icon:"🌧️", fr:"Les choses faites pour être mouillées", en:"Things designed to get wet", aliases:["mouille","mouillees","eau","wet","water"], cards:[C("☂️","Parapluie","Umbrella",1),C("🩱","Maillot","Swimsuit",1),C("🧽","Éponge","Sponge",1),C("🚿","Douche","Shower",1),C("💻","Ordinateur","Computer",0),C("📕","Livre","Book",0),C("🧸","Peluche","Teddy bear",0),C("🎹","Piano","Piano",0)] },
  { icon:"⛺", fr:"Les choses utiles pour camper", en:"Things useful for camping", aliases:["camping","camper","camp"], cards:[C("⛺","Tente","Tent",1),C("🔦","Lampe torche","Flashlight",1),C("🛌","Sac de couchage","Sleeping bag",1),C("🧭","Boussole","Compass",1),C("🖨️","Imprimante","Printer",0),C("🛁","Baignoire","Bathtub",0),C("🛋️","Canapé","Sofa",0),C("🎰","Machine à sous","Slot machine",0)] }
];

const I18N = {
  fr:{games:"Jeux",eyebrow:"Observez, testez, déduisez",setupTitle:"Qui cherche la règle ?",playerName:"Nom du joueur",rounds:"Manches",start:"Commencer",revealSecret:"Voir la règle secrète",yourRule:"Votre règle secrète",judgeHint:"Acceptez uniquement les cartes qui respectent cette règle.",hideStart:"Masquer et jouer",giveUp:"Révéler",chooseCard:"Choisissez une carte à tester",findRule:"Quelle est la règle secrète ?",accepted:"Accepté",rejected:"Refusé",judgeQuestion:"Cette carte respecte-t-elle la règle ?",reject:"Refuser",accept:"Accepter",guessLabel:"Vous pensez avoir trouvé ?",guess:"Proposer",finalKicker:"Enquête terminée",finalTitle:"Toutes les règles sont levées",settings:"Modifier les joueurs",again:"Rejouer"},
  en:{games:"Games",eyebrow:"Observe, test, deduce",setupTitle:"Who is finding the rule?",playerName:"Player name",rounds:"Rounds",start:"Start",revealSecret:"See the secret rule",yourRule:"Your secret rule",judgeHint:"Only accept cards that follow this rule.",hideStart:"Hide and play",giveUp:"Reveal",chooseCard:"Choose a card to test",findRule:"What is the secret rule?",accepted:"Accepted",rejected:"Rejected",judgeQuestion:"Does this card follow the rule?",reject:"Reject",accept:"Accept",guessLabel:"Think you have it?",guess:"Guess",finalKicker:"Investigation complete",finalTitle:"Every rule has been revealed",settings:"Edit players",again:"Play again"}
};

const state={lang:localStorage.getItem("party-language")==="en"?"en":"fr",players:JSON.parse(localStorage.getItem("secret-rule-players")||"[]"),rounds:5,round:0,rules:[],selected:null,classified:[],recap:[]};
const screens=["setup","private","secret","play","result","final"];
const text=(fr,en)=>state.lang==="fr"?fr:en;
const norm=(value)=>value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9 ]/g,"").trim();
const shuffled=(items)=>[...items].sort(()=>Math.random()-.5);
const currentRule=()=>state.rules[state.round];
const currentJudge=()=>state.players[state.round%state.players.length];

function show(name){screens.forEach(id=>$(`#${id}-screen`).hidden=id!==name);scrollTo(0,0)}
function avatar(player,index){return `<span class="avatar" style="background:hsl(${(index*67+42)%360} 65% 68%)">${player.trim().charAt(0).toUpperCase()}</span>`}
function renderRoster(){
  $("#roster").innerHTML=state.players.map((p,i)=>`<div class="roster-item">${avatar(p,i)}<strong>${p}</strong><button class="remove" type="button" data-index="${i}" aria-label="Remove ${p}">&times;</button></div>`).join("");
  const enough=state.players.length>=3; $("#start-button").disabled=!enough;
  $("#player-status").textContent=enough?text(`${state.players.length} joueurs prêts`,`${state.players.length} players ready`):text("Ajoutez au moins 3 joueurs","Add at least 3 players");
  localStorage.setItem("secret-rule-players",JSON.stringify(state.players));
}
function applyLanguage(){
  document.documentElement.lang=state.lang; $("#language-button").textContent=state.lang==="fr"?"EN":"FR";
  document.querySelectorAll("[data-i18n]").forEach(el=>el.textContent=I18N[state.lang][el.dataset.i18n]);
  $("#guess-input").placeholder=text("Entrez la règle...","Enter the rule...");
  localStorage.setItem("party-language",state.lang); renderRoster();
  if(!$("#play-screen").hidden)renderPlay();
}
function begin(){state.round=0;state.recap=[];state.rules=shuffled(RULES).slice(0,state.rounds);prepareRound()}
function prepareRound(){state.selected=null;state.classified=[];$("#judge-name").textContent=currentJudge();$("#private-kicker").textContent=text("Passez l'écran à","Pass the screen to");$("#private-copy").textContent=text("Les autres joueurs détournent le regard.","Everyone else looks away.");show("private")}
function showSecret(){const r=currentRule();$("#secret-icon").textContent=r.icon;$("#secret-rule").textContent=text(r.fr,r.en);show("secret")}
function startPlay(){show("play");renderPlay()}
function renderPlay(){
  const r=currentRule(), judge=currentJudge();
  $("#round-label").textContent=text(`Manche ${state.round+1} sur ${state.rounds}`,`Round ${state.round+1} of ${state.rounds}`);
  $("#judge-label").textContent=text(`Juge : ${judge}`,`Judge: ${judge}`);
  const remaining=r.cards.map((c,i)=>({c,i})).filter(({i})=>!state.classified.some(x=>x.index===i));
  $("#card-grid").innerHTML=remaining.map(({c,i})=>`<button class="picture-card${state.selected===i?" is-selected":""}" type="button" data-index="${i}"><span>${c.icon}</span><strong>${text(c.fr,c.en)}</strong></button>`).join("");
  for(const kind of ["accepted","rejected"]){$("#"+kind+"-cards").innerHTML=state.classified.filter(x=>x.kind===kind).map(x=>{const c=r.cards[x.index];return `<div class="mini-card"><span>${c.icon}</span><small>${text(c.fr,c.en)}</small></div>`}).join("")}
  const selected=state.selected===null?null:r.cards[state.selected]; $("#judge-bar").hidden=!selected;
  if(selected){$("#selected-icon").textContent=selected.icon;$("#selected-name").textContent=text(selected.fr,selected.en)}
  $("#guess-feedback").textContent="";
}
function classify(kind){if(state.selected===null)return;state.classified.push({index:state.selected,kind});state.selected=null;renderPlay();if(state.classified.length===currentRule().cards.length)setTimeout(()=>finish(false),350)}
function guess(event){
  event.preventDefault();const value=norm($("#guess-input").value);if(value.length<3)return;
  const r=currentRule();const targets=[r.fr,r.en,...r.aliases].map(norm);const correct=targets.some(a=>value.includes(a)||a.includes(value));
  if(correct){$("#guess-input").value="";finish(true)}else{$("#guess-feedback").textContent=text("Ce n'est pas la règle. Continuez à tester des cartes.","That is not the rule. Keep testing cards.");$("#guess-input").select()}
}
function finish(found){
  const r=currentRule();state.recap.push({rule:r,found,judge:currentJudge(),tested:state.classified.length});
  $("#result-kicker").textContent=found?text("Règle trouvée","Rule found"):text("Règle révélée","Rule revealed");
  $("#result-icon").textContent=r.icon;$("#result-rule").textContent=text(r.fr,r.en);
  $("#result-copy").textContent=found?text(`Bien observé ! ${state.classified.length} cartes ont suffi.`,`Good deduction! It took ${state.classified.length} cards.`):text(`Le juge était ${currentJudge()}.`,`The judge was ${currentJudge()}.`);
  const last=state.round===state.rounds-1;$("#next-label").textContent=last?text("Voir le bilan","See results"):text("Manche suivante","Next round");show("result");
}
function next(){if(++state.round>=state.rounds){renderFinal();show("final")}else prepareRound()}
function renderFinal(){
  $("#final-summary").textContent=text(`${state.rounds} règles jouées · ${state.recap.filter(x=>x.found).length} trouvées`,`${state.rounds} rules played · ${state.recap.filter(x=>x.found).length} found`);
  $("#recap").innerHTML=state.recap.map(x=>`<div class="recap-row"><span>${x.rule.icon}</span><div><strong>${text(x.rule.fr,x.rule.en)}</strong><br><small>${text("Juge","Judge")}: ${x.judge}</small></div><b>${x.found?"✓":"—"}</b></div>`).join("");
}

$("#add-form").addEventListener("submit",e=>{e.preventDefault();const input=$("#player-input"),name=input.value.trim();if(name&&state.players.length<10&&!state.players.some(p=>p.toLowerCase()===name.toLowerCase())){state.players.push(name);input.value="";renderRoster()}input.focus()});
$("#roster").addEventListener("click",e=>{const b=e.target.closest(".remove");if(b){state.players.splice(Number(b.dataset.index),1);renderRoster()}});
$("#round-options").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;state.rounds=Number(b.dataset.value);$("#round-options").querySelectorAll("button").forEach(x=>x.classList.toggle("is-active",x===b))});
$("#start-button").addEventListener("click",begin);$("#reveal-button").addEventListener("click",showSecret);$("#hide-button").addEventListener("click",startPlay);
$("#card-grid").addEventListener("click",e=>{const b=e.target.closest(".picture-card");if(b){state.selected=Number(b.dataset.index);renderPlay()}});
$("#accept-button").addEventListener("click",()=>classify("accepted"));$("#reject-button").addEventListener("click",()=>classify("rejected"));$("#guess-form").addEventListener("submit",guess);$("#reveal-rule-button").addEventListener("click",()=>finish(false));$("#next-button").addEventListener("click",next);
$("#again-button").addEventListener("click",begin);$("#settings-button").addEventListener("click",()=>show("setup"));$("#language-button").addEventListener("click",()=>{state.lang=state.lang==="fr"?"en":"fr";applyLanguage()});

applyLanguage();renderRoster();
