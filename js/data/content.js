/**
 * Contenu éditorial de Boussole.
 * Volontairement générique : aucune donnée personnelle ici (le repo est public).
 * Les notes perso vont dans le journal, stocké uniquement sur le téléphone.
 */

/** Règles de base, affichées sur l'écran du jour. */
export const PRINCIPLES = Object.freeze([
  { icon: '🫶', title: 'Présence sans pression', text: 'Chaque message doit pouvoir se lire « je pense à toi, tu ne me dois rien ».' },
  { icon: '☝️', title: 'Une relance, pas deux', text: 'Si elle ne répond pas, un seul petit mot léger, puis je lui laisse la main.' },
  { icon: '👂', title: 'Accueillir avant de résoudre', text: 'Quand elle va mal : valider ce qu’elle ressent, pas analyser ni proposer un plan.' },
  { icon: '🚪', title: 'Proposer une fois, respecter', text: 'Je propose deux options également OK, puis j’accepte sa réponse sans insister.' },
  { icon: '🌱', title: 'Garder ma vie à moi', text: 'Amis, sport, danse, projets : c’est bon pour moi et rassurant pour elle.' },
  { icon: '⏳', title: 'Le futur peut attendre', text: 'Savourer le présent. Les grands projets, quand elle les amène aussi.' },
]);

/** Cartes du jour : une par jour, tirée de façon déterministe selon la date. */
export const DAILY_CARDS = Object.freeze([
  'Aujourd’hui, un message qui n’appelle aucune réponse. Juste « je pense à toi ».',
  'Remarque un détail d’elle et dis-le simplement. Pas de superlatif, juste du vrai.',
  'Si tu sens un silence, transforme l’inquiétude en geste pour toi : sport, ami, projet.',
  'Pose une question ouverte ce soir : « C’était quoi le meilleur moment de ta journée ? »',
  'Pas de grands projets aujourd’hui. Propose un petit plaisir concret pour cette semaine.',
  'Avant d’envoyer un long message, attends 10 minutes. Garde la version courte.',
  'Dis merci pour une chose précise qu’elle a faite récemment.',
  'Si elle a besoin d’une soirée à elle : « Profite de ton cocon ❤️ ». Rien de plus.',
  'Note un moment drôle de la semaine dans le journal : la mémoire du positif, ça se travaille.',
  'Pas d’analyse de ses messages aujourd’hui. Vis le moment, pas les statistiques.',
  'Propose une sortie qui sort de la routine : expo, balade nouvelle, resto testé à deux.',
  'Si la jalousie pointe : nomme-la pour toi (« je suis jaloux »), respire, ne l’envoie pas.',
  'Un compliment sur ce qu’elle fait (son métier, sa force), pas seulement sur ce qu’elle est.',
  'Laisse-la t’apprendre quelque chose aujourd’hui, et montre que ça t’intéresse.',
]);

/** Situations : petites fiches réflexes. */
export const SITUATIONS = Object.freeze([
  {
    id: 'pas-bien',
    icon: '🌧️',
    title: 'Elle me dit qu’elle ne va pas bien',
    steps: [
      ['Accueillir', '« Oh mon cœur… c’est vraiment dur ce que tu ressens. Je suis là. »'],
      ['Rassurer', '« Tu ne me fais rien subir. Tu n’as pas besoin d’être à fond avec moi. »'],
      ['Proposer une fois', '« Tu veux que je passe, ou tu préfères ton cocon ? Les deux me vont. »'],
      ['Respecter', '« D’accord 🥟 Je suis à côté si tu changes d’avis. » Puis nouvelles demain matin.'],
    ],
    avoid: ['« Pourquoi ? » / « Qu’est-ce qui t’impacte réellement ? »', 'Les solutions toutes faites', 'Insister pour venir', 'Le ton coquin juste après'],
  },
  {
    id: 'silence',
    icon: '🤫',
    title: 'Elle n’a rien envoyé aujourd’hui',
    steps: [
      ['Respirer', 'Un silence = une journée chargée, presque toujours. Pas une info sur nous.'],
      ['Une relance légère', '« Je pense à toi 🥟 J’espère que ta journée n’est pas trop rude. » Ou un reel drôle.'],
      ['Lâcher', 'Pas de 3ᵉ message tant qu’elle n’a pas répondu.'],
      ['Au retour', 'Répondre à ce qu’elle dit, sans commenter le silence.'],
    ],
    avoid: ['« Tu réponds plus ? »', '« T’es où ? »', '« Ah enfin ! »'],
  },
  {
    id: 'soiree-seule',
    icon: '🛋️',
    title: 'Elle préfère une soirée seule',
    steps: [
      ['Accepter simplement', '« Profite bien de ta soirée ❤️ »'],
      ['Ne pas négocier', 'Pas de « je passe juste 5 min ».'],
      ['Faire ma soirée', 'Je prévois quelque chose pour moi, vraiment.'],
    ],
    avoid: ['Bouder ou répondre sèchement', 'Lui demander de se justifier'],
  },
  {
    id: 'soirees-separees',
    icon: '🥂',
    title: 'Chacun sa soirée de son côté',
    steps: [
      ['Avant', '« Profite bien ce soir 🎉 Tu l’as méritée. »'],
      ['Pendant', 'Pas de message de contrôle. Téléphone dans la poche, je profite.'],
      ['Fin de soirée', 'Un « bonne nuit, j’espère que t’as passé une super soirée », sans relance.'],
      ['Le lendemain', '« Alors, c’était comment ? » Curieux, léger.'],
    ],
    avoid: ['« Avec qui ? »', 'Les blagues sur un collègue', 'Les longs messages après quelques verres'],
  },
  {
    id: 'jalousie',
    icon: '🫥',
    title: 'Je me sens jaloux',
    steps: [
      ['Nommer pour moi', '« Je suis jaloux. C’est une émotion, pas un fait. »'],
      ['Revenir aux faits', 'Ce qu’elle fait concrètement pour nous dit plus que mes scénarios.'],
      ['Agir sur moi', 'Bouger, appeler un ami, écrire dans le journal.'],
      ['Si ça dure', 'En parler une fois, calmement, en « je » : « C’est mon truc à moi, je te fais confiance. »'],
    ],
    avoid: ['Surveiller ses réseaux', 'Les questions déguisées', 'Les reproches'],
  },
  {
    id: 'conflit-externe',
    icon: '⛈️',
    title: 'Elle gère un conflit difficile (famille, ex, boulot)',
    steps: [
      ['Être un appui calme', '« C’est injuste ce que tu vis. Tu fais les choses bien. »'],
      ['Son avis d’abord', '« Qu’est-ce qui te semble juste, à toi ? Je te soutiens. »'],
      ['Proposer sans imposer', '« Si tu veux que je sois là, je viens. C’est toi qui décides. »'],
    ],
    avoid: ['Les insultes envers l’autre camp', 'Faire du conflit mon combat', 'Être le 46ᵉ avis'],
  },
  {
    id: 'apres-tension',
    icon: '🩹',
    title: 'Après un moment tendu entre nous',
    steps: [
      ['Réparer tôt', 'Une phrase simple : « J’ai un peu trop insisté, je voulais t’aider. »'],
      ['Sans justification', 'Pas de « mais » derrière.'],
      ['Tourner la page', 'Proposer un moment doux, sans revenir sur le sujet.'],
    ],
    avoid: ['Attendre qu’elle fasse le premier pas', 'Refaire le débat par écrit'],
  },
]);

/** Modèles de messages, copiables en un tap. */
export const TEMPLATES = Object.freeze([
  { tag: 'Matin', text: 'Coucou toi 😌 Je te souhaite une douce journée ❤️' },
  { tag: 'Matin', text: 'Have a good day ma mignonne 🥟' },
  { tag: 'Pensée', text: 'Je pense à toi, c’est tout 🥟' },
  { tag: 'Relance', text: 'J’espère que ta journée n’est pas trop rude, je pense fort à toi ❤️' },
  { tag: 'Soutien', text: 'C’est vraiment dur ce que tu traverses. Je suis là, sans rien attendre.' },
  { tag: 'Soutien', text: 'Tu veux que je passe ce soir, ou tu préfères ton cocon ? Les deux me vont vraiment ❤️' },
  { tag: 'Soutien', text: 'D’accord ma mignonne. Je suis à côté si tu changes d’avis 🥟' },
  { tag: 'Soirée', text: 'Profite bien de ta soirée 🎉 Tu l’as tellement méritée.' },
  { tag: 'Soirée', text: 'Bonne nuit, j’espère que t’as passé une super soirée 🥟❤️' },
  { tag: 'Lendemain', text: 'Alors cette soirée, c’était comment ? 😌' },
  { tag: 'Réparer', text: 'Hier j’ai un peu trop insisté. Je voulais juste t’aider. La prochaine fois, c’est toi qui décides ❤️' },
  { tag: 'Tendresse', text: 'Je suis content d’être avec toi, même quand c’est dur ❤️' },
]);

/** Idées de moments à deux. */
export const IDEAS = Object.freeze([
  'Petit-déj au lit le week-end, avec son thé préféré',
  'Balade dans un quartier qu’on ne connaît pas encore',
  'Soirée cabine photo + chocolat chaud',
  'Cours de danse improvisé dans le salon',
  'Pique-nique d’hiver sous un plaid',
  'Expo ou musée, puis débrief au café',
  'Cuisiner ensemble une recette jamais faite',
  'Ciné, puis on refait le film en rentrant',
  'Une lettre manuscrite cachée dans son sac',
  'Organiser une mini-surprise : son plat préféré quand elle rentre',
  'Week-end sans écrans, juste nous',
  'Préparer une playlist pour elle avec un mot par chanson',
]);

/** Check-list « avant d’envoyer ». */
export const BEFORE_SENDING = Object.freeze([
  'Est-ce que ce message exige une réponse ?',
  'Est-ce que je relance alors qu’elle n’a pas répondu ?',
  'Est-ce que je cherche à être rassuré ?',
  'Est-ce que j’ai bu ou je suis énervé ?',
  'Est-ce que la version courte suffit ?',
]);
