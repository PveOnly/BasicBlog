const ROSTER_KEY = "most-likely-roster-v1";
const HISTORY_KEY = "most-likely-history-v1";
const LANGUAGE_KEY = "most-likely-language-v1";
const SEEN_PROMPTS_KEY = "most-likely-seen-prompts-v1";
const ACTIVE_MEMORY_RUN_KEY = "most-likely-active-memory-run-v1";
const MEMORY_MODE_KEY = "most-likely-memory-mode-v1";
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
    memoryMode: "Avoid repeats",
    memoryRemaining: "{count} unseen prompts",
    memoryDisabled: "Memory is off",
    clearMemory: "Reset memory",
    memoryCleared: "Prompt memory cleared.",
    memoryCycle: "All prompts were seen. A fresh cycle has started.",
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
    memoryMode: "Éviter les répétitions",
    memoryRemaining: "{count} questions inédites",
    memoryDisabled: "Mémoire désactivée",
    clearMemory: "Vider la mémoire",
    memoryCleared: "Mémoire des questions effacée.",
    memoryCycle: "Toutes les questions ont été vues. Un nouveau cycle commence.",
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
  { category: "holiday", text: "get lost while holding the map?", fr: "se perdre tout en tenant la carte ?" },
  { category: "holiday", text: "miss breakfast because they are still asleep?", fr: "rater le petit-déjeuner parce qu'il dort encore ?" },
  { category: "holiday", text: "learn one local phrase and use it constantly?", fr: "apprendre une expression locale et l'utiliser sans arrêt ?" },
  { category: "holiday", text: "jump into the sea fully clothed?", fr: "sauter dans la mer tout habillé ?" },
  { category: "holiday", text: "spend the entire budget on the first day?", fr: "dépenser tout son budget dès le premier jour ?" },
  { category: "holiday", text: "complain about the hotel room and then refuse to leave it?", fr: "se plaindre de sa chambre puis ne plus vouloir la quitter ?" },
  { category: "holiday", text: "come home with a suitcase twice as heavy?", fr: "revenir avec une valise deux fois plus lourde ?" },
  { category: "holiday", text: "act like a local tour guide after one day?", fr: "se prendre pour un guide local après une seule journée ?" },
  { category: "holiday", text: "take five hundred photos of the same sunset?", fr: "prendre cinq cents photos du même coucher de soleil ?" },
  { category: "holiday", text: "sign the whole group up for karaoke?", fr: "inscrire tout le groupe à un karaoké ?" },
  { category: "social", text: "reveal a secret by accident?", fr: "révéler un secret par accident ?" },
  { category: "social", text: "leave a party without saying goodbye to anyone?", fr: "quitter une soirée sans dire au revoir à personne ?" },
  { category: "social", text: "create the group's next inside joke?", fr: "créer la prochaine blague privée du groupe ?" },
  { category: "social", text: "make peace after everyone starts arguing?", fr: "réconcilier tout le monde après une dispute ?" },
  { category: "social", text: "know everyone's usual order?", fr: "connaître la commande habituelle de chacun ?" },
  { category: "social", text: "cry during an emotional speech?", fr: "pleurer pendant un discours émouvant ?" },
  { category: "social", text: "still be awake when everyone else is asleep?", fr: "être encore réveillé quand tout le monde dort ?" },
  { category: "social", text: "start a philosophical debate at three in the morning?", fr: "lancer un débat philosophique à trois heures du matin ?" },
  { category: "social", text: "convince the group that a bad idea is brilliant?", fr: "convaincre le groupe qu'une mauvaise idée est excellente ?" },
  { category: "social", text: "become best friends with someone they met that day?", fr: "devenir le meilleur ami d'une personne rencontrée le jour même ?" },
  { category: "food", text: "eat the spiciest dish without taking a drink?", fr: "manger le plat le plus épicé sans boire ?" },
  { category: "food", text: "photograph their meal before touching it?", fr: "prendre son repas en photo avant d'y toucher ?" },
  { category: "food", text: "finish all the leftovers the next day?", fr: "finir tous les restes le lendemain ?" },
  { category: "food", text: "make the best breakfast in the group?", fr: "préparer le meilleur petit-déjeuner du groupe ?" },
  { category: "food", text: "survive entirely on bread and cheese?", fr: "survivre uniquement avec du pain et du fromage ?" },
  { category: "food", text: "order exactly the same thing every time?", fr: "commander toujours exactement la même chose ?" },
  { category: "food", text: "bring a homemade dish to every party?", fr: "apporter un plat fait maison à chaque fête ?" },
  { category: "food", text: "invent the best snack combination?", fr: "inventer la meilleure combinaison de snacks ?" },
  { category: "food", text: "eat two breakfasts in the same morning?", fr: "prendre deux petits-déjeuners dans la même matinée ?" },
  { category: "food", text: "choose a restaurant only for its desserts?", fr: "choisir un restaurant uniquement pour ses desserts ?" },
  { category: "future", text: "start a business that actually succeeds?", fr: "créer une entreprise qui marche vraiment ?" },
  { category: "future", text: "become an influencer without trying?", fr: "devenir influenceur sans l'avoir cherché ?" },
  { category: "future", text: "live on a boat?", fr: "vivre sur un bateau ?" },
  { category: "future", text: "run a marathon on a sudden impulse?", fr: "courir un marathon sur un coup de tête ?" },
  { category: "future", text: "go viral because of an embarrassing video?", fr: "devenir viral à cause d'une vidéo embarrassante ?" },
  { category: "future", text: "adopt ten animals?", fr: "adopter dix animaux ?" },
  { category: "future", text: "learn five languages?", fr: "apprendre cinq langues ?" },
  { category: "future", text: "be invited to a fancy event without knowing why?", fr: "être invité à un événement chic sans savoir pourquoi ?" },
  { category: "future", text: "completely change careers?", fr: "changer complètement de carrière ?" },
  { category: "future", text: "host a legendary annual party?", fr: "organiser une fête annuelle légendaire ?" },
  { category: "everyday", text: "look for their keys while holding them?", fr: "chercher ses clés alors qu'elles sont dans sa main ?" },
  { category: "everyday", text: "delay doing laundry until nothing clean remains?", fr: "repousser la lessive jusqu'à ne plus avoir de vêtements propres ?" },
  { category: "everyday", text: "reply to every message immediately?", fr: "répondre immédiatement à chaque message ?" },
  { category: "everyday", text: "keep one hundred browser tabs open?", fr: "garder cent onglets ouverts dans son navigateur ?" },
  { category: "everyday", text: "fix something broken using only tape?", fr: "réparer quelque chose uniquement avec du ruban adhésif ?" },
  { category: "everyday", text: "arrive exactly on time but never early?", fr: "arriver exactement à l'heure, mais jamais en avance ?" },
  { category: "everyday", text: "keep every receipt forever?", fr: "conserver tous ses tickets de caisse ?" },
  { category: "everyday", text: "fall asleep on the sofa before the film ends?", fr: "s'endormir sur le canapé avant la fin du film ?" },
  { category: "everyday", text: "spend Sunday reorganizing one drawer?", fr: "passer son dimanche à réorganiser un seul tiroir ?" },
  { category: "everyday", text: "remember a Wi-Fi password years later?", fr: "se souvenir d'un mot de passe Wi-Fi plusieurs années plus tard ?" },
  { category: "chaos", text: "accidentally start a rumor about themselves?", fr: "lancer accidentellement une rumeur à son propre sujet ?" },
  { category: "chaos", text: "challenge a stranger to a race?", fr: "défier un inconnu à la course ?" },
  { category: "chaos", text: "take the wrong train and enjoy the trip anyway?", fr: "prendre le mauvais train et profiter quand même du voyage ?" },
  { category: "chaos", text: "become a meme overnight?", fr: "devenir un mème du jour au lendemain ?" },
  { category: "chaos", text: "laugh during a very serious ceremony?", fr: "rire pendant une cérémonie très sérieuse ?" },
  { category: "chaos", text: "open an emergency exit by mistake?", fr: "ouvrir une sortie de secours par erreur ?" },
  { category: "chaos", text: "get stuck in an elevator and make friends there?", fr: "rester coincé dans un ascenseur et s'y faire des amis ?" },
  { category: "chaos", text: "volunteer without understanding the task?", fr: "se porter volontaire sans avoir compris la mission ?" },
  { category: "chaos", text: "make a harmless game far too competitive?", fr: "rendre un jeu innocent beaucoup trop compétitif ?" },
  { category: "chaos", text: "wear a costume to a party that is not a costume party?", fr: "venir déguisé à une fête qui n'était pas costumée ?" },
  { category: "holiday", text: "book an activity nobody likes and somehow make it fun?", fr: "réserver une activité que personne n'aime puis la rendre amusante ?" },
  { category: "holiday", text: "fall asleep on the beach and wake up with a strange tan line?", fr: "s'endormir sur la plage et se réveiller avec une marque étrange ?" },
  { category: "holiday", text: "know the airport better than the staff?", fr: "connaître l'aéroport mieux que le personnel ?" },
  { category: "holiday", text: "pack only the night before leaving?", fr: "faire sa valise seulement la veille du départ ?" },
  { category: "holiday", text: "insist on walking instead of taking a taxi?", fr: "insister pour marcher plutôt que prendre un taxi ?" },
  { category: "holiday", text: "bring the wrong currency?", fr: "emporter la mauvaise monnaie ?" },
  { category: "holiday", text: "learn the names of the entire hotel staff?", fr: "connaître les prénoms de tout le personnel de l'hôtel ?" },
  { category: "holiday", text: "discover the best hidden spot of the trip?", fr: "découvrir le meilleur endroit secret du voyage ?" },
  { category: "holiday", text: "accidentally book the wrong dates?", fr: "réserver accidentellement les mauvaises dates ?" },
  { category: "holiday", text: "come home speaking with a new accent?", fr: "revenir avec un nouvel accent ?" },
  { category: "social", text: "be the first person to start singing?", fr: "commencer à chanter en premier ?" },
  { category: "social", text: "turn a stranger into a group member before the night ends?", fr: "intégrer un inconnu au groupe avant la fin de la soirée ?" },
  { category: "social", text: "keep debating after everyone already agrees?", fr: "continuer un débat alors que tout le monde est déjà d'accord ?" },
  { category: "social", text: "know all the gossip but never reveal their sources?", fr: "connaître tous les potins sans jamais révéler ses sources ?" },
  { category: "social", text: "apologize first after an argument?", fr: "s'excuser en premier après une dispute ?" },
  { category: "social", text: "invent a nickname that lasts for years?", fr: "inventer un surnom qui restera pendant des années ?" },
  { category: "social", text: "host a dinner without having enough chairs?", fr: "organiser un dîner sans avoir assez de chaises ?" },
  { category: "social", text: "take control of the music at a party?", fr: "prendre le contrôle de la musique pendant une soirée ?" },
  { category: "social", text: "be invited to the wedding of someone they just met?", fr: "être invité au mariage d'une personne rencontrée la veille ?" },
  { category: "social", text: "convince everyone to play a game at midnight?", fr: "convaincre tout le monde de jouer à un jeu à minuit ?" },
  { category: "food", text: "eat someone else's leftovers without asking?", fr: "manger les restes de quelqu'un sans demander ?" },
  { category: "food", text: "recognize ingredients while blindfolded?", fr: "reconnaître des ingrédients les yeux fermés ?" },
  { category: "food", text: "put hot sauce on absolutely everything?", fr: "mettre de la sauce piquante sur absolument tout ?" },
  { category: "food", text: "wake up early only to visit a bakery?", fr: "se lever tôt uniquement pour aller à la boulangerie ?" },
  { category: "food", text: "cook a recipe without measuring anything?", fr: "cuisiner une recette sans rien mesurer ?" },
  { category: "food", text: "order a starter as their main course?", fr: "prendre une entrée comme plat principal ?" },
  { category: "food", text: "order three desserts to share and then eat most of them?", fr: "commander trois desserts à partager puis en manger la majorité ?" },
  { category: "food", text: "bring their own seasoning to a restaurant?", fr: "emporter son propre assaisonnement au restaurant ?" },
  { category: "food", text: "become vegetarian for a week and then forget?", fr: "devenir végétarien pendant une semaine puis l'oublier ?" },
  { category: "food", text: "love a snack nobody else can stand?", fr: "adorer un snack que personne d'autre ne supporte ?" },
  { category: "future", text: "become a digital nomad?", fr: "devenir nomade numérique ?" },
  { category: "future", text: "appear in a documentary?", fr: "apparaître dans un documentaire ?" },
  { category: "future", text: "win the lottery and keep their job?", fr: "gagner à la loterie et garder son travail ?" },
  { category: "future", text: "build a tiny house?", fr: "construire une toute petite maison ?" },
  { category: "future", text: "open a completely eccentric cafe?", fr: "ouvrir un café complètement excentrique ?" },
  { category: "future", text: "become a local legend?", fr: "devenir une légende locale ?" },
  { category: "future", text: "take a year off to travel?", fr: "prendre une année sabbatique pour voyager ?" },
  { category: "future", text: "buy a vintage car that never works?", fr: "acheter une voiture ancienne qui ne fonctionne jamais ?" },
  { category: "future", text: "start a podcast with their friends?", fr: "lancer un podcast avec ses amis ?" },
  { category: "future", text: "study a completely different subject at fifty?", fr: "reprendre des études dans un domaine totalement différent à cinquante ans ?" },
  { category: "everyday", text: "forget why they entered a room?", fr: "oublier pourquoi il est entré dans une pièce ?" },
  { category: "everyday", text: "send an email without the attachment?", fr: "envoyer un e-mail sans la pièce jointe ?" },
  { category: "everyday", text: "organize phone apps by color?", fr: "classer les applications de son téléphone par couleur ?" },
  { category: "everyday", text: "check the weather and then completely ignore it?", fr: "regarder la météo puis l'ignorer complètement ?" },
  { category: "everyday", text: "make a to-do list for organizing other to-do lists?", fr: "faire une liste de tâches pour organiser ses autres listes de tâches ?" },
  { category: "everyday", text: "sing very loudly in the shower?", fr: "chanter très fort sous la douche ?" },
  { category: "everyday", text: "take the elevator for just one floor?", fr: "prendre l'ascenseur pour monter d'un seul étage ?" },
  { category: "everyday", text: "keep an empty box because it might be useful one day?", fr: "garder une boîte vide parce qu'elle pourrait servir un jour ?" },
  { category: "everyday", text: "talk to their plants?", fr: "parler à ses plantes ?" },
  { category: "everyday", text: "wear the same favorite outfit every week?", fr: "porter la même tenue préférée chaque semaine ?" },
  { category: "chaos", text: "accidentally become responsible for organizing everything?", fr: "devenir accidentellement responsable de toute l'organisation ?" },
  { category: "chaos", text: "get locked outside while wearing pajamas?", fr: "se retrouver enfermé dehors en pyjama ?" },
  { category: "chaos", text: "set off the fire alarm while cooking?", fr: "déclencher l'alarme incendie en cuisinant ?" },
  { category: "chaos", text: "lose a shoe during a party?", fr: "perdre une chaussure pendant une soirée ?" },
  { category: "chaos", text: "convince the whole group to take a spontaneous detour?", fr: "convaincre tout le groupe de faire un détour improvisé ?" },
  { category: "chaos", text: "break something while trying to fix it?", fr: "casser quelque chose en essayant de le réparer ?" },
  { category: "chaos", text: "end up on stage without knowing why?", fr: "se retrouver sur scène sans savoir pourquoi ?" },
  { category: "chaos", text: "start a water fight indoors?", fr: "commencer une bataille d'eau à l'intérieur ?" },
  { category: "chaos", text: "enter the wrong hotel room and unpack their suitcase?", fr: "entrer dans la mauvaise chambre d'hôtel et défaire sa valise ?" },
  { category: "chaos", text: "invent a new rule halfway through a game so they can win?", fr: "inventer une nouvelle règle en plein jeu pour pouvoir gagner ?" },
  { category: "holiday", text: "volunteer to keep all the group's passports safe?", fr: "se porter volontaire pour garder les passeports de tout le groupe ?" },
  { category: "holiday", text: "memorize the entire train timetable?", fr: "mémoriser tous les horaires de train ?" },
  { category: "holiday", text: "go swimming before breakfast every morning?", fr: "aller nager avant le petit-déjeuner chaque matin ?" },
  { category: "holiday", text: "negotiate the price of a souvenir for twenty minutes?", fr: "négocier le prix d'un souvenir pendant vingt minutes ?" },
  { category: "holiday", text: "bring a board game that takes up half the suitcase?", fr: "emporter un jeu de société qui prend la moitié de la valise ?" },
  { category: "holiday", text: "find an incredibly cheap flight at an impossible hour?", fr: "trouver un vol incroyablement bon marché à une heure impossible ?" },
  { category: "holiday", text: "forget sunscreen and borrow it from everyone else?", fr: "oublier la crème solaire puis en emprunter à tout le monde ?" },
  { category: "holiday", text: "become friends with the tour guide?", fr: "devenir ami avec le guide touristique ?" },
  { category: "holiday", text: "enjoy a rainy holiday more than a sunny one?", fr: "préférer des vacances pluvieuses à des vacances ensoleillées ?" },
  { category: "holiday", text: "leave their charger in the hotel room?", fr: "oublier son chargeur dans la chambre d'hôtel ?" },
  { category: "social", text: "plan a surprise and make it impossible to keep secret?", fr: "organiser une surprise puis être incapable de garder le secret ?" },
  { category: "social", text: "arrive at dinner with two extra guests?", fr: "arriver au dîner avec deux invités supplémentaires ?" },
  { category: "social", text: "save the most awkward conversation?", fr: "sauver la conversation la plus gênante ?" },
  { category: "social", text: "start a tradition the group keeps for years?", fr: "lancer une tradition que le groupe gardera pendant des années ?" },
  { category: "social", text: "know every lyric when the music starts?", fr: "connaître toutes les paroles dès que la musique commence ?" },
  { category: "social", text: "turn dinner into an improvised quiz?", fr: "transformer le dîner en quiz improvisé ?" },
  { category: "social", text: "remember a tiny detail someone mentioned months ago?", fr: "se souvenir d'un petit détail mentionné plusieurs mois plus tôt ?" },
  { category: "social", text: "introduce two people using the wrong names?", fr: "présenter deux personnes en utilisant les mauvais prénoms ?" },
  { category: "social", text: "give the best speech without preparing anything?", fr: "faire le meilleur discours sans rien avoir préparé ?" },
  { category: "social", text: "organize everyone for a perfect group photo?", fr: "organiser tout le monde pour une photo de groupe parfaite ?" },
  { category: "food", text: "judge a restaurant entirely by its bread?", fr: "juger un restaurant uniquement sur son pain ?" },
  { category: "food", text: "eat breakfast food for dinner?", fr: "manger un petit-déjeuner au dîner ?" },
  { category: "food", text: "invent a surprisingly good cocktail from leftovers?", fr: "inventer un très bon cocktail avec les restes disponibles ?" },
  { category: "food", text: "carry their own reusable cutlery everywhere?", fr: "emporter ses propres couverts réutilisables partout ?" },
  { category: "food", text: "know the best bakery in every neighborhood?", fr: "connaître la meilleure boulangerie de chaque quartier ?" },
  { category: "food", text: "send a dish back because it is not hot enough?", fr: "renvoyer un plat parce qu'il n'est pas assez chaud ?" },
  { category: "food", text: "politely finish a completely burnt meal?", fr: "finir poliment un repas complètement brûlé ?" },
  { category: "food", text: "choose the most expensive item without noticing?", fr: "choisir le plat le plus cher sans s'en rendre compte ?" },
  { category: "food", text: "finish the entire cheese board?", fr: "terminer tout le plateau de fromages ?" },
  { category: "food", text: "add a strange condiment that somehow works?", fr: "ajouter un condiment étrange qui fonctionne étonnamment bien ?" },
  { category: "future", text: "open a guesthouse by the sea?", fr: "ouvrir une maison d'hôtes au bord de la mer ?" },
  { category: "future", text: "run for local office?", fr: "se présenter à une élection locale ?" },
  { category: "future", text: "move to the countryside and grow vegetables?", fr: "partir vivre à la campagne et cultiver des légumes ?" },
  { category: "future", text: "build an app everyone in the group uses?", fr: "créer une application utilisée par tout le groupe ?" },
  { category: "future", text: "become an excellent teacher?", fr: "devenir un excellent professeur ?" },
  { category: "future", text: "restore an old house by themselves?", fr: "rénover seul une vieille maison ?" },
  { category: "future", text: "speak at a major conference?", fr: "prendre la parole lors d'une grande conférence ?" },
  { category: "future", text: "publish a cookbook?", fr: "publier un livre de cuisine ?" },
  { category: "future", text: "live happily without owning a car?", fr: "vivre heureux sans posséder de voiture ?" },
  { category: "future", text: "start collecting unusual art?", fr: "commencer une collection d'œuvres d'art insolites ?" },
  { category: "everyday", text: "forget their phone at home and enjoy the day more?", fr: "oublier son téléphone à la maison et mieux profiter de la journée ?" },
  { category: "everyday", text: "alphabetize every spice in the kitchen?", fr: "classer toutes les épices de la cuisine par ordre alphabétique ?" },
  { category: "everyday", text: "overwater a neighbor's plants while trying to help?", fr: "trop arroser les plantes d'un voisin en voulant aider ?" },
  { category: "everyday", text: "wear slippers outside without noticing?", fr: "sortir en chaussons sans s'en rendre compte ?" },
  { category: "everyday", text: "reply to a message only in their head?", fr: "répondre à un message uniquement dans sa tête ?" },
  { category: "everyday", text: "start deep-cleaning the kitchen at midnight?", fr: "commencer un grand nettoyage de la cuisine à minuit ?" },
  { category: "everyday", text: "miss a delivery while being at home all day?", fr: "rater une livraison alors qu'il est resté chez lui toute la journée ?" },
  { category: "everyday", text: "use the same mug for every drink?", fr: "utiliser la même tasse pour toutes ses boissons ?" },
  { category: "everyday", text: "narrate what they are cooking like a television chef?", fr: "commenter sa cuisine comme un chef à la télévision ?" },
  { category: "everyday", text: "keep a mystery cable for ten years?", fr: "garder un câble mystérieux pendant dix ans ?" },
  { category: "chaos", text: "set off a confetti cannon indoors?", fr: "déclencher un canon à confettis à l'intérieur ?" },
  { category: "chaos", text: "lose the entire group inside a supermarket?", fr: "perdre tout le groupe dans un supermarché ?" },
  { category: "chaos", text: "walk into the wrong birthday party and stay?", fr: "entrer dans la mauvaise fête d'anniversaire et y rester ?" },
  { category: "chaos", text: "break the karaoke machine during their song?", fr: "casser la machine de karaoké pendant sa chanson ?" },
  { category: "chaos", text: "get everyone onto the wrong bus?", fr: "faire monter tout le monde dans le mauvais bus ?" },
  { category: "chaos", text: "be mistaken for an employee and start helping customers?", fr: "être pris pour un employé puis commencer à aider les clients ?" },
  { category: "chaos", text: "start a conga line in a very serious place?", fr: "lancer une chenille dans un endroit très sérieux ?" },
  { category: "chaos", text: "bid at an auction by accident?", fr: "enchérir accidentellement pendant une vente aux enchères ?" },
  { category: "chaos", text: "set an alarm that wakes the entire hotel?", fr: "programmer une alarme qui réveille tout l'hôtel ?" },
  { category: "chaos", text: "adopt a random object as the group's mascot?", fr: "adopter un objet quelconque comme mascotte du groupe ?" },
];

PROMPTS.push(
  { category:"holiday", text:"book an activity for sunrise and regret it immediately?", fr:"réserver une activité au lever du soleil puis le regretter immédiatement ?" },
  { category:"holiday", text:"learn five words of the local language and use them constantly?", fr:"apprendre cinq mots de la langue locale et les utiliser sans arrêt ?" },
  { category:"holiday", text:"turn a short walk into a three-hour expedition?", fr:"transformer une petite balade en expédition de trois heures ?" },
  { category:"holiday", text:"bring home the strangest souvenir?", fr:"rapporter le souvenir le plus étrange ?" },
  { category:"holiday", text:"find the best restaurant without reading any reviews?", fr:"trouver le meilleur restaurant sans lire aucun avis ?" },
  { category:"social", text:"remember everyone's exact drink order?", fr:"se souvenir de la commande exacte de tout le monde ?" },
  { category:"social", text:"organize a reunion nobody thought would happen?", fr:"organiser des retrouvailles que personne ne pensait possibles ?" },
  { category:"social", text:"send a ten-minute voice message to explain a simple story?", fr:"envoyer un vocal de dix minutes pour raconter une histoire simple ?" },
  { category:"social", text:"become best friends with a friend's parent?", fr:"devenir meilleur ami avec le parent d'un ami ?" },
  { category:"social", text:"bring a board game to every gathering?", fr:"apporter un jeu de société à chaque soirée ?" },
  { category:"food", text:"order the spiciest dish and pretend everything is fine?", fr:"commander le plat le plus épicé et prétendre que tout va bien ?" },
  { category:"food", text:"eat dessert while everyone else is still choosing?", fr:"manger son dessert pendant que les autres choisissent encore ?" },
  { category:"food", text:"invent a surprisingly good recipe from leftovers?", fr:"inventer une recette étonnamment bonne avec des restes ?" },
  { category:"food", text:"carry emergency snacks everywhere?", fr:"transporter des snacks de secours partout ?" },
  { category:"food", text:"order the strangest item on the menu?", fr:"commander le plat le plus étrange du menu ?" },
  { category:"future", text:"host a television show one day?", fr:"présenter une émission de télévision un jour ?" },
  { category:"future", text:"live in a tiny house in the middle of nowhere?", fr:"vivre dans une tiny house au milieu de nulle part ?" },
  { category:"future", text:"turn a strange hobby into a successful business?", fr:"transformer un loisir étrange en entreprise à succès ?" },
  { category:"future", text:"be interviewed about an accidental invention?", fr:"être interviewé pour une invention accidentelle ?" },
  { category:"future", text:"own a robot and give it a dramatic name?", fr:"posséder un robot et lui donner un nom dramatique ?" },
  { category:"everyday", text:"open the fridge and forget what they wanted?", fr:"ouvrir le réfrigérateur et oublier ce qu'il voulait ?" },
  { category:"everyday", text:"have seventeen browser tabs open for one simple task?", fr:"avoir dix-sept onglets ouverts pour une tâche simple ?" },
  { category:"everyday", text:"wear their favorite outfit three days in a row?", fr:"porter sa tenue préférée trois jours de suite ?" },
  { category:"everyday", text:"clean the entire kitchen to avoid one important task?", fr:"nettoyer toute la cuisine pour éviter une tâche importante ?" },
  { category:"everyday", text:"wave back at someone who was greeting somebody else?", fr:"répondre au signe de quelqu'un qui saluait une autre personne ?" },
  { category:"chaos", text:"accidentally become the spokesperson for a cause they just discovered?", fr:"devenir accidentellement porte-parole d'une cause qu'il vient de découvrir ?" },
  { category:"chaos", text:"press the emergency button just to see what happens?", fr:"appuyer sur le bouton d'urgence juste pour voir ce qui se passe ?" },
  { category:"chaos", text:"bring home an animal found during a night out?", fr:"ramener chez lui un animal trouvé pendant une soirée ?" },
  { category:"chaos", text:"turn a quiet dinner into an improvised costume party?", fr:"transformer un dîner calme en soirée déguisée improvisée ?" },
  { category:"chaos", text:"become the leader of a parade they did not know existed?", fr:"devenir le chef d'un défilé dont il ignorait l'existence ?" },
  { category:"holiday", text:"negotiate a room upgrade by charming the receptionist?", fr:"obtenir une meilleure chambre en charmant la réception ?" },
  { category:"holiday", text:"pack every charger but forget the actual device?", fr:"emporter tous les chargeurs mais oublier l'appareil ?" },
  { category:"holiday", text:"befriend a street cat and plan to bring it home?", fr:"se lier d'amitié avec un chat errant et vouloir le ramener ?" },
  { category:"holiday", text:"volunteer to navigate and lead everyone the wrong way?", fr:"se proposer comme guide et emmener tout le monde dans la mauvaise direction ?" },
  { category:"holiday", text:"arrive at the airport five hours early?", fr:"arriver à l'aéroport cinq heures en avance ?" },
  { category:"holiday", text:"sleep through the most scenic part of the journey?", fr:"dormir pendant la plus belle partie du trajet ?" },
  { category:"holiday", text:"suggest a sunrise hike and regret it first?", fr:"proposer une randonnée au lever du soleil et le regretter en premier ?" },
  { category:"holiday", text:"understand the local transport system immediately?", fr:"comprendre immédiatement les transports locaux ?" },
  { category:"holiday", text:"lose the room key twice in one day?", fr:"perdre deux fois la clé de la chambre dans la même journée ?" },
  { category:"holiday", text:"choose a destination because of one beautiful photo?", fr:"choisir une destination à cause d'une seule belle photo ?" },
  { category:"social", text:"keep a straight face during the group's worst prank?", fr:"garder son sérieux pendant la pire blague du groupe ?" },
  { category:"social", text:"introduce two friends who become closer than expected?", fr:"présenter deux amis qui deviendront inséparables ?" },
  { category:"social", text:"answer the phone without saying hello?", fr:"répondre au téléphone sans dire bonjour ?" },
  { category:"social", text:"turn a tiny anecdote into a twenty-minute performance?", fr:"transformer une petite anecdote en spectacle de vingt minutes ?" },
  { category:"social", text:"offer to host everyone and immediately start panicking?", fr:"proposer de recevoir tout le monde puis paniquer immédiatement ?" },
  { category:"social", text:"notice someone wants to leave and invent their escape?", fr:"remarquer que quelqu'un veut partir et lui inventer une sortie ?" },
  { category:"social", text:"start clapping before anyone else at a performance?", fr:"commencer à applaudir avant tout le monde pendant un spectacle ?" },
  { category:"social", text:"make the server laugh before ordering?", fr:"faire rire le serveur avant même de commander ?" },
  { category:"social", text:"reject every photo while choosing the group picture?", fr:"refuser toutes les photos au moment de choisir celle du groupe ?" },
  { category:"social", text:"turn a five-minute visit into an entire evening?", fr:"transformer une visite de cinq minutes en soirée entière ?" },
  { category:"food", text:"dip something completely inappropriate into coffee?", fr:"tremper un aliment complètement improbable dans son café ?" },
  { category:"food", text:"taste a dish once and recreate it from memory?", fr:"goûter un plat une fois puis le recréer de mémoire ?" },
  { category:"food", text:"eat the garnish before touching the actual meal?", fr:"manger la décoration avant de toucher au vrai plat ?" },
  { category:"food", text:"order whatever looks best on the next table?", fr:"commander ce qui semble meilleur sur la table voisine ?" },
  { category:"food", text:"bring a container specifically for restaurant leftovers?", fr:"apporter une boîte spécialement pour les restes du restaurant ?" },
  { category:"food", text:"defend a universally disliked food with passion?", fr:"défendre avec passion un aliment que tout le monde déteste ?" },
  { category:"food", text:"forget a cake in the oven while telling a story?", fr:"oublier un gâteau au four en racontant une histoire ?" },
  { category:"food", text:"turn a buffet into a detailed strategy game?", fr:"transformer un buffet en véritable jeu de stratégie ?" },
  { category:"food", text:"snack while preparing another snack?", fr:"grignoter en préparant un autre snack ?" },
  { category:"food", text:"know exactly which bakery still has warm bread?", fr:"savoir exactement quelle boulangerie a encore du pain chaud ?" },
  { category:"future", text:"open a bookshop with a resident cat?", fr:"ouvrir une librairie avec un chat résident ?" },
  { category:"future", text:"become a world expert on an extremely niche topic?", fr:"devenir expert mondial d'un sujet extrêmement précis ?" },
  { category:"future", text:"give a brilliant speech with no preparation?", fr:"faire un discours brillant sans aucune préparation ?" },
  { category:"future", text:"discover they have a famous distant relative?", fr:"découvrir un lien de parenté lointain avec une célébrité ?" },
  { category:"future", text:"restore an old building instead of buying a new home?", fr:"restaurer un vieux bâtiment plutôt qu'acheter une maison neuve ?" },
  { category:"future", text:"create an app the whole group actually uses?", fr:"créer une application que tout le groupe utilise vraiment ?" },
  { category:"future", text:"own far too many houseplants?", fr:"posséder beaucoup trop de plantes d'intérieur ?" },
  { category:"future", text:"join the local council to fix one tiny problem?", fr:"rejoindre le conseil municipal pour régler un minuscule problème ?" },
  { category:"future", text:"publish a memoir nobody expected?", fr:"publier des mémoires que personne n'attendait ?" },
  { category:"future", text:"build their dream home around one unusual feature?", fr:"construire la maison de ses rêves autour d'un détail insolite ?" },
  { category:"everyday", text:"reread a simple message ten times before sending it?", fr:"relire dix fois un message simple avant de l'envoyer ?" },
  { category:"everyday", text:"make the bed only because guests are coming?", fr:"faire son lit uniquement parce que des invités arrivent ?" },
  { category:"everyday", text:"talk to an appliance when it stops working?", fr:"parler à un appareil quand il cesse de fonctionner ?" },
  { category:"everyday", text:"carry a reusable bag and forget to use it?", fr:"transporter un sac réutilisable puis oublier de s'en servir ?" },
  { category:"everyday", text:"put something somewhere safe and never find it again?", fr:"ranger quelque chose en lieu sûr puis ne jamais le retrouver ?" },
  { category:"everyday", text:"check the weather and still wear the wrong clothes?", fr:"regarder la météo puis porter quand même la mauvaise tenue ?" },
  { category:"everyday", text:"start deep-cleaning the house at midnight?", fr:"commencer un grand ménage à minuit ?" },
  { category:"everyday", text:"use their favorite mug as permanent desk storage?", fr:"utiliser sa tasse préférée comme rangement de bureau permanent ?" },
  { category:"everyday", text:"remember an obscure fact but forget why they entered the room?", fr:"retenir un fait obscur mais oublier pourquoi il est entré dans la pièce ?" },
  { category:"everyday", text:"apologize to a piece of furniture after bumping into it?", fr:"s'excuser auprès d'un meuble après l'avoir heurté ?" },
  { category:"chaos", text:"board the wrong wedding bus and only notice at the venue?", fr:"monter dans le mauvais bus de mariage et ne s'en rendre compte qu'à l'arrivée ?" },
  { category:"chaos", text:"accidentally win an auction by waving at someone?", fr:"gagner accidentellement une enchère en faisant signe à quelqu'un ?" },
  { category:"chaos", text:"give a street interview that becomes unexpectedly viral?", fr:"donner une interview dans la rue qui devient virale ?" },
  { category:"chaos", text:"start a dance circle and immediately escape from it?", fr:"lancer un cercle de danse puis s'en échapper immédiatement ?" },
  { category:"chaos", text:"try to fix a leak and flood the entire room?", fr:"tenter de réparer une fuite et inonder toute la pièce ?" },
  { category:"chaos", text:"accept a dare before hearing what it is?", fr:"accepter un défi avant de savoir de quoi il s'agit ?" },
  { category:"chaos", text:"be mistaken for event staff and start helping?", fr:"être pris pour un membre du personnel et commencer à aider ?" },
  { category:"chaos", text:"set off confetti indoors at the worst possible moment?", fr:"déclencher des confettis à l'intérieur au pire moment ?" },
  { category:"chaos", text:"insist on a shortcut that makes the journey twice as long?", fr:"insister pour prendre un raccourci qui double la durée du trajet ?" },
  { category:"chaos", text:"turn a power cut into a themed party?", fr:"transformer une panne de courant en soirée à thème ?" }
);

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
const memoryToggle = document.querySelector("#memory-toggle");
const memoryStatus = document.querySelector("#memory-status");
const clearMemoryButton = document.querySelector("#clear-memory-button");

let players = loadRoster();
let language = loadLanguage();
let selectedRoundCount = 15;
let gamePrompts = [];
let currentRoundIndex = 0;
let activePlayerIndex = 0;
let votes = [];
let isRevealed = false;
let displayedResult = null;
let memoryEnabled = localStorage.getItem(MEMORY_MODE_KEY) !== "off";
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

function loadMemoryKeys(storageKey) {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    return Array.isArray(saved) ? saved.filter((key) => typeof key === "string") : [];
  } catch {
    return [];
  }
}

function saveMemoryKeys(storageKey, keys) {
  localStorage.setItem(storageKey, JSON.stringify([...new Set(keys)]));
}

function renderMemorySetting() {
  const validKeys = new Set(PROMPTS.map((prompt) => prompt.text));
  const seenCount = loadMemoryKeys(SEEN_PROMPTS_KEY).filter((key) => validKeys.has(key)).length;
  memoryToggle.setAttribute("aria-pressed", String(memoryEnabled));
  memoryStatus.textContent = memoryEnabled ? t("memoryRemaining", { count: PROMPTS.length - seenCount }) : t("memoryDisabled");
  clearMemoryButton.disabled = seenCount === 0 && loadMemoryKeys(ACTIVE_MEMORY_RUN_KEY).length === 0;
}

function createPromptDeck(requiredCount) {
  if (!memoryEnabled) return shuffle(PROMPTS);
  const previousRun = loadMemoryKeys(ACTIVE_MEMORY_RUN_KEY);
  let seen = new Set(loadMemoryKeys(SEEN_PROMPTS_KEY));
  let available = PROMPTS.filter((prompt) => !seen.has(prompt.text));
  if (available.length < requiredCount) {
    seen = new Set(previousRun);
    saveMemoryKeys(SEEN_PROMPTS_KEY, previousRun);
    available = PROMPTS.filter((prompt) => !seen.has(prompt.text));
    showToast(t("memoryCycle"));
  }
  saveMemoryKeys(ACTIVE_MEMORY_RUN_KEY, []);
  renderMemorySetting();
  return shuffle(available);
}

function rememberPrompt(prompt) {
  if (!memoryEnabled || !prompt) return;
  saveMemoryKeys(SEEN_PROMPTS_KEY, [...loadMemoryKeys(SEEN_PROMPTS_KEY), prompt.text]);
  saveMemoryKeys(ACTIVE_MEMORY_RUN_KEY, [...loadMemoryKeys(ACTIVE_MEMORY_RUN_KEY), prompt.text]);
  renderMemorySetting();
}

function clearPromptMemory() {
  localStorage.removeItem(SEEN_PROMPTS_KEY);
  localStorage.removeItem(ACTIVE_MEMORY_RUN_KEY);
  renderMemorySetting();
  showToast(t("memoryCleared"));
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
  renderMemorySetting();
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
  rememberPrompt(gamePrompts[currentRoundIndex]);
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
  gamePrompts = createPromptDeck(selectedRoundCount).slice(0, selectedRoundCount);
  currentRoundIndex = 0;
  activePlayerIndex = 0;
  votes = [];
  displayedResult = null;
  showScreen(playScreen);
  renderRound();
}

function skipPrompt() {
  if (isRevealed) return;
  const used = new Set(gamePrompts.map((prompt) => prompt.text));
  const seen = new Set(memoryEnabled ? loadMemoryKeys(SEEN_PROMPTS_KEY) : []);
  let candidates = PROMPTS.filter((prompt) => !used.has(prompt.text) && !seen.has(prompt.text));
  if (!candidates.length) candidates = PROMPTS.filter((prompt) => !used.has(prompt.text));
  const replacement = shuffle(candidates)[0];
  if (replacement) gamePrompts[currentRoundIndex] = replacement;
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
memoryToggle.addEventListener("click", () => {
  memoryEnabled = !memoryEnabled;
  localStorage.setItem(MEMORY_MODE_KEY, memoryEnabled ? "on" : "off");
  renderMemorySetting();
});
clearMemoryButton.addEventListener("click", clearPromptMemory);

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
