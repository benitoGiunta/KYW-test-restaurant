// Tout vient de data/avocats/wallaw/ (donnees.json, site-actuel/textes). Rien d’inventé.
const B = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const u = (p = '') => B + p.replace(/^\//, '');

export const cabinet = {
  nom: 'Wallaw',
  societe: 'CEKAVOCAT S.R.L.',
  rue: 'rue Thémis 10/32',
  cp: '5000',
  commune: 'Namur',
  slogan: ['Conseiller', 'négocier', 'défendre', 'plaider'],
  facebook: 'https://www.facebook.com/www.wallaw.be',
  itineraire: 'https://www.google.com/maps/search/?api=1&query=Rue+Th%C3%A9mis+10%2C+5000+Namur',
  deonto: 'https://avocats.be/deontologie',
  aide: 'https://avocats.be/aide-juridique',
};

export const lignes = [
  { nom: 'Me Karl Steinier', tel: '081/21.32.21', href: 'tel:+3281213221', email: 'k.steinier@wallaw.be' },
  { nom: 'Me Céline Leblanc', tel: '081/570.999', href: 'tel:+3281570999', email: 'c.leblanc@wallaw.be' },
];

export const nav = [
  { href: '', label: 'Accueil' },
  { href: 'equipe/', label: 'Équipe' },
  { href: 'honoraires/', label: 'Frais et honoraires' },
  { href: 'charte/', label: 'Charte de l’avocat' },
  { href: 'plan/', label: 'Localisation' },
  { href: 'contact/', label: 'Contact' },
  { href: 'liens/', label: 'Liens' },
];

export const avocats = [
  {
    id: 'karl-steinier', nom: 'Karl Steinier', court: 'K. Steinier', titre: 'Avocat associé', photo: 'steinier',
    naissance: 'Né à Namur le 7 septembre 1972.', inscription: 'Inscrit au barreau de Namur en juin 1997.', barreau: 'Avocat au barreau de Namur-Dinant',
    collaboratif: 'Agréé en droit collaboratif',
    formation: [
      'Diplôme d’études spécialisées en droit international et européen, avec grande distinction (juin 1997)',
      'Licence en droit, avec distinction, Université catholique de Louvain (juin 1996)',
      'Candidature en droit, Facultés Notre-Dame de la Paix de Namur (juin 1993)',
    ],
    parcours: [
      'Médiateur de dettes, administrateur de biens et de la personne, curateur à successions vacantes.',
      'Inscrit à la liste des curateurs du Tribunal de l’entreprise de Liège, division Namur.',
      'Liquidateur et administrateur de sociétés et d’ASBL.',
      'Membre du Conseil de l’Ordre du barreau de Namur (2021-2023).',
      'Syndic de l’association de fait des médiateurs de dettes (2011-2012, 2015-2016, 2016-2017).',
      'Syndic des curateurs et liquidateurs près le Tribunal de l’entreprise (2015-2019).',
      'Orateur de rentrée judiciaire (décembre 2005).',
      'Ancien membre de la Commission des honoraires du barreau de Namur et de la Commission de surveillance de l’établissement pénitentiaire de Namur.',
      'Président de la Conférence du Jeune Barreau (2002-2003), après en avoir été commissaire, trésorier et vice-président (1998-2002).',
    ],
    matieres: [
      'Faillites, procédures de réorganisation judiciaire, liquidations et entreprises en difficulté',
      'Droit pénal (droit commun, droit pénal des affaires) et procédure pénale',
      'Droit civil (baux, responsabilité civile, contrats)',
      'Droit de la famille et des personnes (divorce, cohabitation, filiation, droit de la jeunesse)',
      'Successions et indivisions',
      'Droit de la construction, droit immobilier et copropriété',
      'Droit de la circulation routière',
      'Droit des assurances et réparation du préjudice corporel',
      'Droit commercial et droit des sociétés',
      'Droit judiciaire, saisies et voies d’exécution',
      'Surendettement, insolvabilité et règlement collectif de dettes',
      'Récupération de créances et lutte contre l’insolvabilité',
      'Responsabilité civile et pénale des administrateurs',
    ],
    ligne: lignes[0],
  },
  {
    id: 'celine-leblanc', nom: 'Céline Leblanc', court: 'C. Leblanc', titre: 'Avocate associée', photo: 'leblanc',
    naissance: 'Née à Namur le 20 mai 1976.', inscription: 'Inscrite au barreau de Namur en septembre 1998.', barreau: 'Avocate au barreau de Namur-Dinant',
    collaboratif: 'Agréée en droit collaboratif',
    formation: [
      'Licence en droit, avec distinction, Université catholique de Louvain (juin 1998)',
      'Candidature en droit, Facultés Notre-Dame de la Paix de Namur (juin 1995)',
    ],
    parcours: [
      'Médiateur de dettes, administrateur de biens, curateur à successions vacantes.',
      'Inscrite à la liste des curateurs du Tribunal de l’entreprise de Liège, division Namur.',
      'Commissaire et trésorière de la Conférence du Jeune Barreau (1999-2003).',
    ],
    matieres: [
      'Droit de la famille et des personnes (divorce, séparation, violence conjugale, filiation, jeunesse)',
      'Surendettement et règlement collectif de dettes',
      'Faillites et entreprises en difficulté',
      'Successions',
      'Récupération de créances',
    ],
    ligne: lignes[1],
  },
  {
    id: 'charline-bothy', nom: 'Charline Bothy', court: 'C. Bothy', titre: 'Avocate', photo: 'bothy',
    naissance: 'Née à Anderlecht le 14 août 1998.', inscription: 'Inscrite au barreau de Namur depuis le 1er octobre 2022.', barreau: 'Avocate au barreau de Namur-Dinant',
    collaboratif: null,
    formation: ['Bachelier en droit, Université de Namur', 'Master en droit, finalité droit privé et droit international, Université de Liège'],
    parcours: [],
    matieres: [
      'Droit de la famille (séparation, divorce, hébergement, filiation)',
      'Droit de la jeunesse',
      'Droit des malades mentaux',
      'Droit pénal',
      'Droit des biens',
      'Droit judiciaire',
    ],
    ligne: null,
  },
  {
    id: 'alix-embrechts', nom: 'Alix Embrechts', court: 'A. Embrechts', titre: 'Avocate', photo: 'embrechts',
    naissance: 'Née à Namur le 11 décembre 1996.', inscription: 'Inscrite au barreau de Namur depuis le 1er octobre 2022.', barreau: 'Avocate au barreau de Namur-Dinant',
    collaboratif: null,
    formation: ['Bachelier en droit, UNamur', 'Master en droit, finalité civile et pénale, ULB, avec distinction (juin 2022)'],
    parcours: [],
    matieres: [
      'Droit de la famille (divorce, hébergement, filiation)',
      'Droit pénal',
      'Droit de la circulation routière',
      'Droit des personnes',
      'Droit judiciaire',
      'Droit des biens',
    ],
    ligne: null,
  },
];

// Rattachement : uniquement ce que la fiche de chacun nomme (équipe du site actuel).
const KS = avocats[0], CL = avocats[1], CB = avocats[2], AE = avocats[3];
export const groupes = [
  {
    titre: 'Famille et personnes',
    matieres: [
      { nom: 'Droit de la famille', detail: 'divorce, filiation', qui: [KS, CL, CB, AE] },
      { nom: 'Droit des personnes', detail: '', qui: [KS, CL, AE] },
      { nom: 'Droit de la jeunesse', detail: '', qui: [KS, CL, CB] },
      { nom: 'Droit des malades mentaux', detail: '', qui: [CB] },
      { nom: 'Successions', detail: '', qui: [KS, CL] },
      { nom: 'Indivisions', detail: '', qui: [KS] },
    ],
  },
  {
    titre: 'Pénal, civil et immobilier',
    matieres: [
      { nom: 'Droit pénal', detail: '', qui: [KS, CB, AE] },
      { nom: 'Procédure pénale, droit pénal des affaires', detail: '', qui: [KS] },
      { nom: 'Droit de la circulation routière', detail: '', qui: [KS, AE] },
      { nom: 'Droit civil', detail: 'baux, responsabilité civile, contrats', qui: [KS] },
      { nom: 'Droit des biens', detail: '', qui: [CB, AE] },
      { nom: 'Construction, immobilier et copropriété', detail: '', qui: [KS] },
      { nom: 'Assurances et réparation du préjudice corporel', detail: '', qui: [KS] },
      { nom: 'Droit judiciaire', detail: '', qui: [KS, CB, AE] },
      { nom: 'Saisies et voies d’exécution', detail: '', qui: [KS] },
    ],
  },
  {
    titre: 'Entreprises et dettes',
    matieres: [
      { nom: 'Faillites et entreprises en difficulté', detail: '', qui: [KS, CL] },
      { nom: 'Réorganisation judiciaire et liquidations', detail: '', qui: [KS] },
      { nom: 'Surendettement et règlement collectif de dettes', detail: '', qui: [KS, CL] },
      { nom: 'Récupération de créances', detail: '', qui: [KS, CL] },
      { nom: 'Droit commercial et des sociétés', detail: '', qui: [KS] },
      { nom: 'Responsabilité des administrateurs', detail: 'civile et pénale', qui: [KS] },
    ],
  },
];
