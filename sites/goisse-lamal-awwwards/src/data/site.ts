// Données réelles uniquement : data/avocats/goisse-lamal/donnees.json, dossier.md et site-actuel/textes/.
// S = https://www.goisse-lamal.be ; annuaire = https://avocats.be/trouver-une-avocate
const NB = '\u00a0';

export const cabinet = {
  nom: 'Goisse-Lamal & Associés', // S, BCE
  forme: 'Société à responsabilité limitée (SRL)', // BCE
  bce: '0632.719.320', // BCE
  tva: 'BE 0632 719 320', // S
  fonde: 1980, // S/qui-sommes-nous/
  rue: 'Rue Pépin 26', cp: '5000', commune: 'Namur', // S/contact/
  tel: '+32 81 22 85 05', telAffiche: `+32${NB}81${NB}22${NB}85${NB}05`, // S/contact/
  fax: `+32${NB}81${NB}22${NB}85${NB}26`, // S
  email: 'avocats@goisse-lamal.be', // S
  langue: 'Français', // annuaire
  linkedin: 'https://fr.linkedin.com/company/goisse.lamal.mailleux-&-associ%C3%A9s', // donnees.json
  plan: 'https://www.openstreetmap.org/?mlat=50.4654845&mlon=4.868707#map=18/50.46548/4.86871',
};

// Bureau publié sur le site du cabinet (aucune unité d'établissement BCE : noté dans RAPPORT.md).
export const bruxelles = {
  rue: 'Boulevard Lambermont 102/1', cp: '1030', commune: 'Bruxelles',
  tel: '+32 2 243 00 00', telAffiche: `+32${NB}2${NB}243${NB}00${NB}00`,
};

export const tel = (n: string) => `tel:${n.replace(/\s/g, '')}`;

export interface Avocat {
  id: string; prenom: string; nom: string; titre: string; serment: string; email: string;
  bio: string[]; formation: string[]; aide: boolean; alt: string; bce?: string;
}

// S/equipe/avocat-maitre-*/ et annuaire (barreau, aide juridique).
export const avocats: Avocat[] = [
  {
    id: 'gaetan-goisse', prenom: 'Gaëtan', nom: 'Goisse', titre: 'Avocat, fondateur du cabinet', serment: 'Serment en 1979', email: 'g.goisse@avocat.be',
    bio: [
      'Originaire de Tourinnes-Saint-Lambert et fils d’agriculteur, Gaëtan Goisse a fondé le cabinet en 1980, après un stage à Gembloux.',
      'Il s’est tourné vers la matière rurale, en particulier le bail à ferme, qu’il enseigne aux Facultés agronomiques de Gembloux (Gembloux Agro-Bio Tech).',
    ],
    formation: ['Droit : Facultés Notre-Dame de la Paix à Namur, Leuven et Louvain-la-Neuve', 'Licence spéciale en notariat, Louvain-la-Neuve'],
    aide: false, alt: 'Maître Gaëtan Goisse, de profil, en réunion',
  },
  {
    id: 'vincent-lamal', prenom: 'Vincent', nom: 'Lamal', titre: 'Avocat associé', serment: 'Serment en 1999', email: 'v.lamal@avocat.be',
    bio: [
      'Vincent Lamal a effectué son stage au barreau de Namur et s’est associé avec Gaëtan Goisse en 2005.',
      'Il se consacre notamment au droit pénal financier et au droit rural au sens large.',
    ],
    formation: ['Hoger Instituut voor Bedrijfsopleiding en Public Relation, Gand', 'Droit : Facultés Notre-Dame de la Paix à Namur et Louvain-la-Neuve'],
    aide: false, alt: 'Maître Vincent Lamal assis dans un bureau',
  },
  {
    id: 'eleonore-goisse', prenom: 'Eléonore', nom: 'Goisse', titre: 'Avocate', serment: `Serment le 22${NB}avril${NB}2022`, email: 'eleonore.goisse@avocat.be', bce: '0776.960.595',
    bio: [
      'Eléonore Goisse a prêté serment au barreau de Namur.',
      'Au sein du cabinet, elle développe sous la supervision de Gaëtan Goisse et Vincent Lamal ses connaissances en droit rural, en droit familial et en liquidation.',
    ],
    formation: ['Bachelier en droit et master en cours du soir, Université catholique de Louvain'],
    aide: true, alt: 'Maître Eléonore Goisse devant un mur de briques',
  },
  {
    id: 'ronan-goisse', prenom: 'Ronan', nom: 'Goisse', titre: 'Avocat', serment: `Serment le 22${NB}avril${NB}2022`, email: 'ronan.goisse@avocat.be',
    bio: [
      'Ronan Goisse a intégré le cabinet comme juriste avant de prêter serment au barreau de Namur.',
      'Il développe sous la supervision de Gaëtan Goisse et Vincent Lamal ses connaissances en droit rural, en droit des successions et en liquidation.',
    ],
    formation: ['Bachelier en droit en cours du soir, université de Namur', 'Master en cours du soir, Université catholique de Louvain'],
    aide: true, alt: 'Maître Ronan Goisse devant un mur de briques',
  },
];

export const barreau = 'barreau de Namur-Dinant'; // annuaire

export interface Matiere {
  id: string; nom: string; court: string; fond: 'colza' | 'pre' | 'terre' | 'blanc' | 'bois'; texte: string[]; liste: string[]; avocats: string[];
}

// Textes et listes : S/specialites/* ; rattachements : donnees.json (fiches et annuaire).
export const matieres: Matiere[] = [
  {
    id: 'bail-a-ferme', nom: 'Bail à ferme', court: 'De la constitution à la résiliation', fond: 'colza',
    texte: [
      'Le fondateur du cabinet, issu du milieu agricole, a été dès le départ particulièrement sensible aux problèmes qu’un agriculteur peut rencontrer, parmi lesquels la pérennité de son bail à ferme.',
      'Régler un problème de bail à ferme, c’est aussi gérer ce qui l’accompagne : implications fiscales, successorales, patrimoniales et administratives.',
    ],
    liste: ['Constitution et résiliation du bail', 'Préavis de congé', 'Droit de préemption', 'Cessions privilégiées', 'Fermage', 'Primes et subsides', 'Occupations précaires et commodat', 'Mise en société de l’exploitation agricole et implications fiscales'],
    avocats: ['gaetan-goisse', 'vincent-lamal', 'eleonore-goisse'],
  },
  {
    id: 'droit-rural', nom: 'Droit rural', court: 'Terres, forêts, bâtiments agricoles', fond: 'pre',
    texte: [
      'Le cabinet est axé sur la ruralité : problèmes liés aux terres, aux forêts et aux bâtiments agricoles. Il traite aussi le droit de chasse (dégâts de gibiers, responsabilité des chasseurs), l’aménagement foncier, les permis d’environnement et la défense des agriculteurs face à l’AFSCA.',
      'Ces matières recoupent le droit réel immobilier.',
    ],
    liste: ['Droit forestier', 'Droit de la chasse (dégâts de gibiers, responsabilité)', 'Aménagement foncier', 'Permis d’environnement (porcherie, poulailler, étable)', 'AFSCA et bien-être animal', 'Bornage', 'Servitude', 'Action en réintégrande', 'Action possessoire'],
    avocats: ['gaetan-goisse', 'vincent-lamal', 'eleonore-goisse', 'ronan-goisse'],
  },
  {
    id: 'successions', nom: 'Planification patrimoniale et successorale', court: 'Organiser son patrimoine et sa succession', fond: 'bois',
    texte: [
      'Il y a deux raisons essentielles de planifier sa succession : permettre à ses enfants d’économiser des impôts et éviter qu’ils ne s’entredéchirent.',
      'Le cabinet y a été sensibilisé par le souhait des agriculteurs d’assurer la continuité de leur exploitation et celui des propriétaires terriens de maintenir leurs propriétés rurales en un seul bloc.',
      'De nombreuses techniques juridiques existent, mais elles demandent souvent un étalement dans le temps : l’organisation est d’autant plus efficace qu’elle est envisagée tôt.',
    ],
    liste: ['Organisation successorale', 'Passage en société des exploitations agricoles', 'Transformation des anciennes sociétés agricoles', 'Contrats d’association', 'Donations', 'Restructuration du patrimoine', 'Liquidation des régimes matrimoniaux et des successions en phase contentieuse'],
    avocats: ['gaetan-goisse'],
  },
  {
    id: 'droit-immobilier', nom: 'Droit réel immobilier', court: 'Propriété, servitudes, voisinage', fond: 'terre',
    texte: [
      'Les habitats groupés et les copropriétés se multiplient, et des solutions sont cherchées à travers les droits d’emphytéose et de superficie.',
      'Avec la multiplication des habitats, les troubles de voisinage sont plus nombreux, de même que les problèmes de mitoyenneté, de bornage ou de servitude.',
      'Intervenant très souvent dans le domaine rural, le cabinet traite les différentes matières du droit réel immobilier.',
    ],
    liste: ['Propriété', 'Copropriété', 'Usufruit', 'Servitude', 'Superficie et emphytéose', 'Hypothèque', 'Bornage', 'Mitoyenneté', 'Trouble de voisinage', 'Action possessoire', 'Action en revendication de propriété'],
    avocats: ['gaetan-goisse', 'eleonore-goisse'],
  },
  {
    id: 'droit-civil', nom: 'Droit civil', court: 'Contrats, baux, responsabilité', fond: 'blanc',
    texte: [
      'Le droit civil régit toutes les sphères de la vie quotidienne, de l’achat de son pain à la vente de sa maison.',
      'Nous passons tous les jours des contrats, même verbaux, et notre responsabilité peut à tout moment être mise en cause.',
    ],
    liste: ['Contrats de vente ou de services : rédaction, analyse des clauses, action en exécution ou en résolution, vices cachés', 'Baux privés et commerciaux : rédaction, conseils aux bailleurs et locataires, contentieux locatif', 'Responsabilité contractuelle ou extracontractuelle : roulage, fait des enfants, des animaux, du commettant, des choses'],
    avocats: ['gaetan-goisse', 'vincent-lamal'],
  },
  {
    id: 'droit-familial', nom: 'Droit familial', court: 'Filiation, contrat de mariage, divorce', fond: 'pre',
    texte: [
      'La notion de famille s’est diversifiée et les législations ont changé à de multiples reprises, en matière de filiation, de régimes matrimoniaux et de divorce.',
      'Le cabinet conseille et assiste en matière de filiation ou d’adoption, de contrat de mariage et de procédure en divorce jusqu’à la liquidation du régime matrimonial.',
    ],
    liste: ['Régimes matrimoniaux : régime légal (communauté réduite aux acquêts) et séparation de biens', 'Divorce par consentement mutuel ou pour désunion irrémédiable', 'Liquidation du régime matrimonial', 'Filiation et adoption'],
    avocats: ['gaetan-goisse', 'eleonore-goisse'],
  },
  {
    id: 'droit-penal', nom: 'Droit pénal', court: 'Affaires, finances, environnement, AFSCA', fond: 'blanc',
    texte: [
      'Le procès pénal peut aboutir à une privation de liberté : la matière touche aux droits et libertés.',
      'Le cabinet ne prétend pas traiter toutes les matières du droit pénal ; il intervient notamment en droit pénal des affaires et droit pénal financier, pour les infractions environnementales et face à l’AFSCA.',
    ],
    liste: ['Droit pénal des affaires', 'Droit pénal financier', 'Infractions environnementales', 'Poursuites liées à l’AFSCA (exploitants et fabricants)'],
    avocats: ['gaetan-goisse', 'vincent-lamal'],
  },
];

export const avocat = (id: string) => avocats.find((a) => a.id === id)!;
