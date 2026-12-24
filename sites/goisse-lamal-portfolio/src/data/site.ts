// Contenu = data/avocats/goisse-lamal/ (donnees.json, dossier.md). Aucun champ sans source.

export type Ton = 'pale' | 'celadon' | 'brun';

export const cabinet = {
  nom: 'Goisse-Lamal & Associés',
  forme: 'Société à responsabilité limitée (SRL)',
  barreau: 'Namur-Dinant',
  bce: '0632.719.320',
  tva: 'BE 0632 719 320',
  telephone: '+32 81 22 85 05',
  fax: '+32 81 22 85 26',
  email: 'avocats@goisse-lamal.be',
  linkedin: 'https://fr.linkedin.com/company/goisse.lamal.mailleux-&-associ%C3%A9s',
};

export const bureaux = [
  { libelle: 'Bureau de Namur', rue: 'Rue Pépin 26', cp: '5000', commune: 'Namur', telephone: cabinet.telephone },
  { libelle: 'Bureau de Bruxelles', rue: 'Boulevard Lambermont 102/1', cp: '1030', commune: 'Bruxelles (Schaerbeek)', telephone: '+32 2 243 00 00' },
];

export const adresseLigne = (b = bureaux[0]) => `${b.rue}, ${b.cp} ${b.commune}`;
export const telHref = (t = cabinet.telephone) => `tel:${t.replace(/[^+\d]/g, '')}`;
export const description = `${cabinet.nom}, avocats rue Pépin 26 à Namur : bail à ferme, droit rural, successions, immobilier, droit civil, familial et pénal.`;

export const aideJuridiqueUrl = 'https://avocats.be/aide-juridique';
export const deontologieUrl = 'https://avocats.be/deontologie';

export interface Avocat {
  id: string; prenom: string; nom: string; role: string; serment: string; email: string;
  matieres: string[]; aide: boolean; formation: string[]; bio: string[]; photo: { l: number; h: number };
}

export const avocats: Avocat[] = [
  {
    id: 'gaetan-goisse', prenom: 'Gaëtan', nom: 'Goisse', role: 'Avocat, fondateur du cabinet', serment: 'Serment en 1979',
    email: 'g.goisse@avocat.be', aide: false,
    matieres: ['droit-rural', 'bail-a-ferme', 'planification', 'immobilier', 'droit-civil', 'droit-familial', 'droit-penal'],
    formation: ['Études de droit aux Facultés Notre-Dame de la Paix à Namur, à Leuven et à Louvain-la-Neuve', 'Licence spéciale en notariat, Louvain-la-Neuve'],
    bio: [
      'Originaire de Tourinnes-Saint-Lambert et fils d’agriculteur, Gaëtan Goisse a fondé le cabinet en 1980. Il a effectué son stage à Gembloux.',
      'Il s’est tourné vers la matière rurale, en particulier le bail à ferme, qu’il enseigne à Gembloux Agro-Bio Tech.',
    ],
    photo: { l: 1040, h: 853 },
  },
  {
    id: 'vincent-lamal', prenom: 'Vincent', nom: 'Lamal', role: 'Avocat associé', serment: 'Serment en 1999',
    email: 'v.lamal@avocat.be', aide: false,
    matieres: ['droit-rural', 'bail-a-ferme', 'droit-civil', 'droit-penal'],
    formation: ['Hoger Instituut voor Bedrijfsopleiding en Public Relation, Gand', 'Études de droit aux Facultés Notre-Dame de la Paix à Namur et à Louvain-la-Neuve'],
    bio: [
      'Vincent Lamal a effectué son stage au barreau de Namur, au cabinet Goisse-Dupont. Il s’est associé avec Gaëtan Goisse en 2005.',
      'Il se consacre notamment au droit pénal financier et au droit rural au sens large.',
    ],
    photo: { l: 900, h: 1200 },
  },
  {
    id: 'eleonore-goisse', prenom: 'Eléonore', nom: 'Goisse', role: 'Avocate', serment: 'Serment le 22 avril 2022',
    email: 'eleonore.goisse@avocat.be', aide: true,
    matieres: ['droit-rural', 'bail-a-ferme', 'droit-familial', 'immobilier'],
    formation: ['Bachelier en droit et master en cours du soir, Université catholique de Louvain'],
    bio: ['Au sein du cabinet, elle développe, sous la supervision de Gaëtan Goisse et Vincent Lamal, ses connaissances en droit rural, en droit familial et en liquidation.'],
    photo: { l: 900, h: 1439 },
  },
  {
    id: 'ronan-goisse', prenom: 'Ronan', nom: 'Goisse', role: 'Avocat', serment: 'Serment le 22 avril 2022',
    email: 'ronan.goisse@avocat.be', aide: true,
    matieres: ['droit-rural'],
    formation: ['Bachelier en droit en cours du soir, université de Namur', 'Master en cours du soir, Université catholique de Louvain'],
    bio: [
      'Ronan Goisse a intégré le cabinet comme juriste avant de prêter serment.',
      'Il développe, sous la supervision de Gaëtan Goisse et Vincent Lamal, ses connaissances en droit rural, en droit des successions et en liquidation.',
    ],
    photo: { l: 890, h: 1252 },
  },
];

export interface Matiere {
  id: string; nom: string; court: string; ton: Ton; scene: string; alt: string;
  resume: string; texte: string[]; situations: string[];
}

export const matieres: Matiere[] = [
  {
    id: 'droit-rural', nom: 'Droit rural', court: 'Droit rural', ton: 'pale', scene: 'droit-rural',
    alt: 'Un sanglier fouille un champ labouré, sous les yeux d’une personne debout près de la ferme.',
    resume: 'Le cabinet est axé sur la ruralité : les terres, les forêts et les bâtiments agricoles.',
    texte: [
      'Le cabinet traite les problèmes liés aux terres, aux forêts et aux bâtiments agricoles.',
      'Il traite du droit de la chasse (dégâts de gibiers, responsabilité des chasseurs), de l’aménagement foncier, des permis d’environnement et de la défense des agriculteurs face à l’AFSCA. Ces matières recoupent le droit réel immobilier.',
    ],
    situations: ['Droit forestier', 'Droit de la chasse (dégâts de gibiers, responsabilité)', 'Aménagement foncier', 'Permis d’environnement (porcherie, poulailler, étable)', 'AFSCA et bien-être animal', 'Bornage', 'Servitude', 'Action en réintégrande', 'Action possessoire'],
  },
  {
    id: 'bail-a-ferme', nom: 'Bail à ferme', court: 'Bail à ferme', ton: 'celadon', scene: 'bail-ferme',
    alt: 'Deux personnes parlent à la barrière d’un champ, la ferme derrière elles.',
    resume: 'De la constitution du bail à sa résiliation, avec les matières qui l’accompagnent.',
    texte: [
      'Issu du milieu agricole, le fondateur du cabinet a été sensible dès le début de sa carrière aux problèmes qu’un agriculteur peut rencontrer, parmi lesquels la pérennité de son bail à ferme.',
      'Régler un problème de bail à ferme, c’est aussi gérer ce qui l’accompagne : implications fiscales, successorales, patrimoniales et administratives. Le cabinet traite ce qui a trait au bail à ferme, de sa constitution à sa résiliation, et les matières connexes.',
    ],
    situations: ['Constitution et résiliation du bail', 'Préavis de congé', 'Droit de préemption', 'Cessions privilégiées', 'Fermage', 'Primes et subsides', 'Occupations précaires et commodat', 'Mise en société de l’exploitation agricole et implications fiscales'],
  },
  {
    id: 'planification', nom: 'Planification patrimoniale et successorale', court: 'Successions et patrimoine', ton: 'brun', scene: 'succession',
    alt: 'Deux générations plantent un jeune arbre devant la maison.',
    resume: 'Organiser son patrimoine et sa succession, en particulier autour d’une exploitation ou de terres.',
    texte: [
      'Planifier l’organisation de son patrimoine et de sa succession vise à préparer la transmission et à prévenir les conflits entre les enfants.',
      'Le cabinet y a été sensibilisé par le souhait des agriculteurs d’assurer la continuité de leur exploitation et celui des propriétaires terriens de maintenir leurs propriétés rurales en un seul bloc. Les techniques juridiques sont nombreuses et demandent souvent un étalement dans le temps : mieux vaut y penser tôt.',
    ],
    situations: ['Organisation successorale', 'Passage en société des exploitations agricoles', 'Transformation des anciennes sociétés agricoles', 'Contrats d’association', 'Donations', 'Restructuration du patrimoine', 'Liquidation des régimes matrimoniaux et des successions en phase contentieuse'],
  },
  {
    id: 'immobilier', nom: 'Droit réel immobilier', court: 'Droit réel immobilier', ton: 'pale', scene: 'immobilier',
    alt: 'Une personne relève la limite entre deux maisons avec un appareil de géomètre.',
    resume: 'Propriété, copropriété, voisinage, bornage et servitudes.',
    texte: [
      'Habitats groupés, copropriétés, droits d’emphytéose et de superficie : la multiplication des habitats rend plus fréquents les troubles de voisinage et les questions de mitoyenneté, de bornage ou de servitude.',
      'Intervenant très souvent dans le domaine rural, le cabinet traite les différentes matières du droit réel immobilier.',
    ],
    situations: ['Propriété', 'Copropriété', 'Usufruit', 'Servitude', 'Superficie et emphytéose', 'Hypothèque', 'Bornage', 'Mitoyenneté', 'Trouble de voisinage', 'Action possessoire', 'Action en revendication de propriété'],
  },
  {
    id: 'droit-civil', nom: 'Droit civil', court: 'Droit civil', ton: 'celadon', scene: 'civil',
    alt: 'Au comptoir d’une boulangerie, une cliente reçoit son pain.',
    resume: 'Les contrats et la responsabilité, dans la vie de tous les jours.',
    texte: [
      'Le droit civil régit les sphères de la vie quotidienne, de l’achat de son pain à la vente de sa maison.',
      'Nous passons tous les jours des contrats, même verbaux, et notre responsabilité peut à tout moment être mise en cause.',
    ],
    situations: ['Contrats de vente ou de services : rédaction, analyse des clauses, action en exécution ou en résolution, vices cachés', 'Baux privés et commerciaux : rédaction, conseils aux bailleurs et locataires, contentieux locatif', 'Responsabilité contractuelle ou extracontractuelle : roulage, fait des enfants, des animaux, du commettant, des choses'],
  },
  {
    id: 'droit-familial', nom: 'Droit familial', court: 'Droit familial', ton: 'brun', scene: 'famille',
    alt: 'Deux personnes assises face à face à la table de la cuisine, un document entre elles.',
    resume: 'Filiation, adoption, contrat de mariage, divorce et liquidation.',
    texte: [
      'La notion de famille s’est diversifiée et les législations ont changé à plusieurs reprises, en matière de filiation, de régimes matrimoniaux et de divorce.',
      'Le cabinet conseille et assiste en matière de filiation ou d’adoption, de contrat de mariage et de procédure en divorce jusqu’à la liquidation du régime matrimonial.',
    ],
    situations: ['Régimes matrimoniaux : régime légal (communauté réduite aux acquêts) et séparation de biens', 'Divorce par consentement mutuel ou pour désunion irrémédiable', 'Liquidation du régime matrimonial', 'Filiation et adoption'],
  },
  {
    id: 'droit-penal', nom: 'Droit pénal', court: 'Droit pénal', ton: 'pale', scene: 'penal',
    alt: 'À l’audience, un avocat plaide debout devant trois juges.',
    resume: 'Pénal des affaires et financier, infractions environnementales, AFSCA.',
    texte: [
      'Le procès pénal peut aboutir à une privation de liberté : la matière touche aux droits et aux libertés.',
      'Le cabinet ne prétend pas traiter toutes les matières du droit pénal ; il intervient notamment en droit pénal des affaires et en droit pénal financier, pour les infractions environnementales et face à l’AFSCA.',
    ],
    situations: ['Droit pénal des affaires', 'Droit pénal financier', 'Infractions environnementales', 'Poursuites liées à l’AFSCA (exploitants et fabricants)'],
  },
];

export const numero = (i: number) => String(i + 1).padStart(2, '0');
export const total = numero(matieres.length - 1);
export const avocatsDe = (id: string) => avocats.filter((a) => a.matieres.includes(id));
export const nomComplet = (a: Avocat) => `${a.prenom} ${a.nom}`;
