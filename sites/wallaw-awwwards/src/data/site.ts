// Données réelles seulement : data/avocats/wallaw/{donnees.json,dossier.md,site-actuel/textes}.

// source : donnees.json (adresses, telephones, emails, geo, reseaux, langues) ; site actuel (contact, plan, pied)
export const cabinet = {
  nom: 'Wallaw',
  societe: 'CEKAVOCAT SRL',
  rue: 'Rue Thémis 10/32',
  cp: '5000',
  localite: 'Namur',
  tel: '081/21.32.21',
  telHref: 'tel:+3281213221',
  tel2: '081/570.999',
  tel2Href: 'tel:+3281570999',
  email: 'k.steinier@wallaw.be',
  email2: 'c.leblanc@wallaw.be',
  site: 'https://www.wallaw.be',
  facebook: 'https://www.facebook.com/www.wallaw.be',
  geo: { lat: 50.46651, lon: 4.87193 },
  plan: 'https://www.openstreetmap.org/?mlat=50.46651&mlon=4.87193#map=18/50.46651/4.87193',
};

export type Avocat = {
  id: string;
  prenom: string;
  nom: string;
  titre: string;
  inscription: string;
  matieres: string[]; // identifiants de `matieres`
  agrements: string[];
  formation: string[];
  parcours: string[];
  email?: string;
  tel?: string;
  telHref?: string;
  aideJuridique: boolean; // annuaire AVOCATS.BE
};

// source : equipe.html et annuaire AVOCATS.BE (barreau, aide juridique). « Stagiaire » non repris (statut non prouvé).
export const avocats: Avocat[] = [
  {
    id: 'karl-steinier', prenom: 'Karl', nom: 'Steinier', titre: 'Avocat associé',
    inscription: 'Inscrit au barreau de Namur en juin 1997',
    matieres: ['famille', 'penal', 'civil', 'successions', 'construction', 'roulage', 'assurances', 'societes', 'administrateurs', 'entreprises', 'dettes', 'creances', 'judiciaire'],
    agrements: ['Agréé en droit collaboratif'],
    formation: [
      'Diplôme d’études spécialisées en droit international et européen (juin 1997)',
      'Licence en droit, Université catholique de Louvain (juin 1996)',
      'Candidature en droit, Facultés Notre-Dame de la Paix de Namur (juin 1993)',
    ],
    parcours: [
      'Médiateur de dettes, administrateur de biens et de la personne, curateur à successions vacantes',
      'Inscrit à la liste des curateurs du Tribunal de l’entreprise de Liège, division Namur',
      'Liquidateur et administrateur de sociétés et d’ASBL',
      'Membre du Conseil de l’Ordre du barreau de Namur (2021 à 2023)',
      'Syndic de l’association de fait des médiateurs de dettes (2011-2012, 2015-2016, 2016-2017)',
      'Syndic des curateurs et liquidateurs près le Tribunal de l’entreprise (2015 à 2019)',
      'Orateur de rentrée judiciaire (décembre 2005)',
      'Ancien membre de la Commission des honoraires du barreau de Namur et de la Commission de surveillance de l’établissement pénitentiaire de Namur',
      'Président de la Conférence du Jeune Barreau (2002-2003)',
    ],
    email: 'k.steinier@wallaw.be', tel: '081/21.32.21', telHref: 'tel:+3281213221', aideJuridique: true,
  },
  {
    id: 'celine-leblanc', prenom: 'Céline', nom: 'Leblanc', titre: 'Avocate associée',
    inscription: 'Inscrite au barreau de Namur en septembre 1998',
    matieres: ['famille', 'successions', 'entreprises', 'dettes', 'creances'],
    agrements: ['Agréée en droit collaboratif'],
    formation: [
      'Licence en droit, Université catholique de Louvain (juin 1998)',
      'Candidature en droit, Facultés Notre-Dame de la Paix de Namur (juin 1995)',
    ],
    parcours: [
      'Médiateur de dettes, administrateur de biens, curateur à successions vacantes',
      'Inscrite à la liste des curateurs du Tribunal de l’entreprise de Liège, division Namur',
      'Commissaire et trésorière de la Conférence du Jeune Barreau (1999 à 2003)',
    ],
    email: 'c.leblanc@wallaw.be', tel: '081/570.999', telHref: 'tel:+3281570999', aideJuridique: false,
  },
  {
    id: 'charline-bothy', prenom: 'Charline', nom: 'Bothy', titre: 'Avocate',
    inscription: 'Inscrite au barreau de Namur depuis le 1er\u00a0octobre 2022',
    matieres: ['famille', 'jeunesse', 'malades', 'penal', 'biens', 'judiciaire'],
    agrements: [],
    formation: ['Bachelier en droit, Université de Namur', 'Master en droit, droit privé et droit international, Université de Liège'],
    parcours: [], aideJuridique: true,
  },
  {
    id: 'alix-embrechts', prenom: 'Alix', nom: 'Embrechts', titre: 'Avocate',
    inscription: 'Inscrite au barreau de Namur depuis le 1er\u00a0octobre 2022',
    matieres: ['famille', 'penal', 'roulage', 'biens', 'judiciaire'],
    agrements: [],
    formation: ['Bachelier en droit, UNamur', 'Master en droit, finalité civile et pénale, ULB (juin 2022)'],
    parcours: [], aideJuridique: true,
  },
];

// source : « matières préférentielles » des fiches equipe.html ; précisions entre parenthèses reprises telles quelles.
export const matieres: { id: string; nom: string; court: string; precisions: string[] }[] = [
  { id: 'famille', nom: 'Droit de la famille et des personnes', court: 'famille', precisions: ['divorce', 'séparation', 'cohabitation', 'filiation', 'hébergement', 'violence conjugale', 'droit de la jeunesse'] },
  { id: 'jeunesse', nom: 'Droit de la jeunesse', court: 'jeunesse', precisions: [] },
  { id: 'malades', nom: 'Droit des malades mentaux', court: 'malades mentaux', precisions: [] },
  { id: 'successions', nom: 'Successions et indivisions', court: 'successions', precisions: [] },
  { id: 'penal', nom: 'Droit pénal et procédure pénale', court: 'pénal', precisions: ['droit commun', 'droit pénal des affaires'] },
  { id: 'roulage', nom: 'Droit de la circulation routière', court: 'circulation routière', precisions: [] },
  { id: 'assurances', nom: 'Droit des assurances et réparation du préjudice corporel', court: 'assurances', precisions: [] },
  { id: 'civil', nom: 'Droit civil', court: 'droit civil', precisions: ['baux', 'responsabilité civile', 'contrats'] },
  { id: 'biens', nom: 'Droit des biens', court: 'biens', precisions: [] },
  { id: 'construction', nom: 'Droit de la construction, immobilier et copropriété', court: 'construction', precisions: [] },
  { id: 'entreprises', nom: 'Faillites, réorganisation judiciaire, liquidations et entreprises en difficulté', court: 'entreprises en difficulté', precisions: [] },
  { id: 'societes', nom: 'Droit commercial et des sociétés', court: 'sociétés', precisions: [] },
  { id: 'administrateurs', nom: 'Responsabilité des administrateurs', court: 'administrateurs', precisions: ['responsabilité civile et pénale'] },
  { id: 'dettes', nom: 'Surendettement et règlement collectif de dettes', court: 'règlement collectif de dettes', precisions: ['surendettement', 'insolvabilité'] },
  { id: 'creances', nom: 'Récupération de créances', court: 'créances', precisions: [] },
  { id: 'judiciaire', nom: 'Droit judiciaire, saisies et voies d’exécution', court: 'saisies', precisions: [] },
];

// Libellé par personne : seulement la partie de la matière que sa fiche cite (equipe.html).
const libellesPartiels: Record<string, Record<string, string>> = {
  'celine-leblanc': { successions: 'Successions', entreprises: 'Faillites et entreprises en difficulté' },
  'charline-bothy': { famille: 'Droit de la famille', penal: 'Droit pénal', judiciaire: 'Droit judiciaire' },
  'alix-embrechts': { penal: 'Droit pénal', judiciaire: 'Droit judiciaire' },
};
export const libelleMatiere = (a: Avocat, id: string) =>
  libellesPartiels[a.id]?.[id] ?? matieres.find((m) => m.id === id)!.nom;

// Mes Steinier et Leblanc citent la jeunesse entre les précisions du droit de la famille.
const auSein: Record<string, Record<string, string>> = {
  jeunesse: { 'karl-steinier': 'au sein du droit de la famille', 'celine-leblanc': 'au sein du droit de la famille' },
};
export const avocatsDe = (id: string) =>
  avocats
    .filter((a) => a.matieres.includes(id) || auSein[id]?.[a.id])
    .map((a) => {
      const libelle = a.matieres.includes(id) ? libelleMatiere(a, id) : '';
      const precision = auSein[id]?.[a.id] ?? (libelle !== matieres.find((m) => m.id === id)!.nom ? libelle.toLowerCase() : '');
      return { ...a, precision };
    });

// source : index.html (présentation), reprise au plus près
export const presentation = {
  accroche: 'Nous mettons notre connaissance du droit à votre service, dans la capitale wallonne.',
  taille: 'La taille humaine de notre étude permet une relation personnalisée, nécessaire à la confiance qui fonde le lien entre l’avocat et son client.',
  cout: 'La structure du cabinet permet une gestion des coûts qui limite au maximum les difficultés d’accès à un service juridique de qualité.',
  approche: 'Parce que notre société se complexifie sans cesse, nous abordons votre dossier de manière pluridisciplinaire et approfondie.',
  ecoute: 'Tous nos soins sont apportés à l’écoute, à la définition et à la hiérarchisation de vos objectifs, afin de définir ensemble la stratégie adéquate au moyen de conseils juridiques clairs et complets.',
  prevention: 'La prévention et la maîtrise des risques guident l’analyse.',
  resolution: 'Nous cherchons ensemble comment résoudre le conflit, par la voie judiciaire ou au moyen de techniques alternatives.',
  terme: 'Nous vous assistons jusqu’au terme de votre dossier et vous représentons devant toutes les juridictions.',
};

// source : donnees.json logo_symbolique (contact et charte du site)
export const signe = [
  ['L’équilibre', 'par la mise en balance des enjeux'],
  ['La dualité des couleurs', 'l’opposition des intérêts'],
  ['Le carré', 'la rigueur et l’exactitude'],
  ['Le sourire', 'la volonté d’un service convivial qui génère la confiance'],
];

// source : charte.html (extraits)
export const charte = [
  'Toute personne a le droit de bénéficier des services d’un avocat.',
  'Tenu au secret professionnel, il est le confident de son client.',
  'Il informe ponctuellement son client de l’évolution de la mission qui lui est confiée.',
  'Il veille à parfaire sa formation afin de maîtriser la complexité et l’évolution du droit.',
];
