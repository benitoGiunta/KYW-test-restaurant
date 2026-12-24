// Sources : data/avocats/andre-ghesquiere/donnees.json et dossier.md (site du cabinet, annuaire AVOCATS.BE, BCE).

export const cabinet = {
  nom: 'Julie André et Blaise Ghesquiere, avocats', // site
  court: 'André et Ghesquiere',
  url: 'https://kyw-test-restaurant.vercel.app/andre-ghesquiere/awwwards/',
  fondation: '2003', // site
  // site (texte « À propos »), repris mot pour mot
  presentation: "Situé à Namur et fondé en 2003, notre cabinet a la vocation d'assurer la prise en charge personnalisée de votre défense juridique dans le respect, l'écoute et la transparence.".replaceAll("'", '’'),
  rue: 'Chaussée de Dinant 343 boîte 4', // BCE et annuaire (le site dit 317 : voir a_verifier)
  cp: '5000',
  commune: 'Namur',
  tel: '081 313 913', // site, BCE, annuaire
  telHref: 'tel:+3281313913',
  email: 'info@andre-ghesquiere.be', // site
  plan: 'https://www.openstreetmap.org/search?query=Chauss%C3%A9e%20de%20Dinant%20343%2C%205000%20Namur',
  // site
  horaires: [
    { jours: 'Lundi au vendredi', heures: '9 h à 12 h 30 et 14 h à 17 h' },
    { jours: 'Samedi et dimanche', heures: 'Fermé' },
  ],
  langues: ['Français'],
};

export type Qui = 'andre' | 'ghesquiere';

export const avocats = [
  {
    id: 'andre' as Qui,
    nom: 'Julie André',
    titre: 'Avocate',
    barreau: 'Barreau de Namur-Dinant', // annuaire
    depuis: 'Avocate à Namur depuis 2001', // site
    formation: ['Licence en droit (U.C.L.)'],
    agrements: ['Médiateur agréé par la Commission Fédérale de Médiation en matière familiale'], // annuaire et site
    gsm: '0485 74 05 37', // site
    gsmHref: 'tel:+32485740537',
    bce: '0817.612.901',
  },
  {
    id: 'ghesquiere' as Qui,
    nom: 'Blaise Ghesquiere',
    titre: 'Avocat',
    barreau: 'Barreau de Namur-Dinant',
    depuis: 'Avocat à Namur depuis 1997',
    formation: ['Diplôme en histoire et en philosophie (U.C.L.)', 'Diplôme en droit (U.L.B.)'],
    agrements: [] as string[],
    gsm: '0475 96 54 71',
    gsmHref: 'tel:+32475965471',
    bce: '0817.575.188',
  },
];

// Couples avocat / matière : ceux de donnees.json (site et annuaire). Les textes sont une information
// générale en droit belge, sans chiffre ni engagement du cabinet.
export const matieres: { id: string; nom: string; qui: Qui[]; texte: string }[] = [
  { id: 'famille', nom: 'Droit de la famille', qui: ['andre', 'ghesquiere'], texte: 'Le droit de la famille règle les liens entre conjoints, cohabitants, parents et enfants : filiation, séparation, divorce, hébergement des enfants, contributions alimentaires.' },
  { id: 'jeunesse', nom: 'Droit de la jeunesse', qui: ['andre', 'ghesquiere'], texte: 'Le droit de la jeunesse concerne les mineurs : l’aide et la protection de la jeunesse, et les suites données aux faits qu’un mineur est soupçonné d’avoir commis.' },
  { id: 'penal', nom: 'Droit pénal', qui: ['andre', 'ghesquiere'], texte: 'Le droit pénal définit les infractions et les peines. La procédure pénale règle l’enquête, l’instruction et le jugement, pour la personne poursuivie comme pour la victime.' },
  { id: 'circulation', nom: 'Circulation routière', qui: ['andre', 'ghesquiere'], texte: 'La circulation routière réunit les infractions au code de la route et leurs suites, notamment devant le tribunal de police.' },
  { id: 'patrimonial', nom: 'Droit patrimonial', qui: ['andre'], texte: 'Le droit patrimonial touche aux biens des couples et des familles, notamment les régimes matrimoniaux, les successions et les donations.' },
  { id: 'mediation', nom: 'Médiation', qui: ['andre'], texte: 'La médiation est un processus volontaire et confidentiel : un tiers neutre et indépendant aide les parties à chercher elles-mêmes une solution à leur différend.' },
  { id: 'collaboratif', nom: 'Droit collaboratif', qui: ['andre'], texte: 'En droit collaboratif, chaque partie est assistée de son avocat et tous s’engagent à négocier sans saisir le juge. En cas d’échec, ces avocats se retirent du dossier.' },
  { id: 'internement', nom: 'Droit de l’internement', qui: ['ghesquiere'], texte: 'L’internement est une mesure de sûreté qu’un juge peut ordonner à l’égard d’une personne qui a commis un crime ou un délit portant atteinte à l’intégrité physique ou psychique d’autrui, ou la menaçant, qui est atteinte d’un trouble mental abolissant ou altérant gravement son discernement ou le contrôle de ses actes, et qui risque de commettre de nouvelles infractions en raison de ce trouble, dans les conditions fixées par la loi.' },
];

export const nomsDe = (qui: Qui[]) => avocats.filter((a) => qui.includes(a.id)).map((a) => a.nom);
