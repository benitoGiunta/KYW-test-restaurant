// Seule source de contenu du site. Faits : data/avocats/wallaw/ (donnees.json, site-actuel/textes/). Rien d'illustratif.

export const cabinet = {
  nom: 'Wallaw',
  structure: 'CEKAVOCAT SRL',
  commune: 'Namur',
  barreau: 'Namur-Dinant',
  adresse: { rue: 'rue Thémis 10/32', cp: '5000', commune: 'Namur' },
  geo: { lat: 50.46651, lon: 4.87193 },
  contacts: [
    { nom: 'Karl Steinier', telephone: '081/21.32.21', tel: '+3281213221', email: 'k.steinier@wallaw.be' },
    { nom: 'Céline Leblanc', telephone: '081/570.999', tel: '+3281570999', email: 'c.leblanc@wallaw.be' },
  ],
  facebook: 'https://www.facebook.com/www.wallaw.be',
};
export const adresseLigne = `${cabinet.adresse.rue}, ${cabinet.adresse.cp} ${cabinet.adresse.commune}`;
export const itineraire = `https://www.openstreetmap.org/?mlat=${cabinet.geo.lat}&mlon=${cabinet.geo.lon}#map=18/${cabinet.geo.lat}/${cabinet.geo.lon}`;

export const description = 'Wallaw, cabinet d’avocats rue Thémis à Namur : matières, avocats, honoraires, accès et consultations sur rendez-vous.';

export const acces = [
  'Accès par la rue des Bourgeois.',
  'Dans la rue Thémis, prenez l’allée piétonne à droite de l’accès de l’Interparking « Casernes-Palais de Justice ».',
  'Bâtiment B, 2e porte à votre droite : un grand « 10 » figure au bas de la porte d’entrée vitrée.',
];
export const accesFaits = ['Accès facile, au centre-ville', 'Cabinet accessible aux personnes à mobilité réduite', 'Parking public souterrain'];

/** Accueil : les quatre verbes de l'accroche du cabinet, chacun avec une phrase du cabinet. */
export const verbes = ['Conseiller', 'Négocier', 'Défendre', 'Plaider'];
export const phrases = [
  'Nous écoutons, définissons et hiérarchisons vos objectifs, pour fixer ensemble la stratégie adéquate au moyen de conseils juridiques clairs et complets.',
  'Nous cherchons, ensemble, un mode de résolution des conflits, par la voie judiciaire ou au moyen de techniques alternatives. Karl Steinier et Céline Leblanc sont agréés en droit collaboratif.',
  'Nous vous assistons jusqu’au terme de votre dossier.',
  'Nous vous représentons devant toutes les juridictions.',
];

export const presentation = [
  'Nous mettons notre connaissance du droit à votre service, à Namur, capitale wallonne. WALLAW est la contraction de Wallonie et de Law.',
  'La taille humaine de notre étude permet une relation personnalisée, nécessaire à la confiance entre l’avocat et son client.',
  'La structure du cabinet permet une gestion des coûts qui limite au maximum les difficultés d’accès à un service juridique de qualité.',
  'Parce que la société se complexifie, nous examinons votre dossier de manière approfondie et pluridisciplinaire. La prévention et la maîtrise des risques guident l’analyse.',
];

export const logo = [
  { signe: 'La mise en balance', sens: 'l’équilibre, par la mise en balance des enjeux' },
  { signe: 'La dualité des couleurs', sens: 'l’opposition des intérêts' },
  { signe: 'Le carré', sens: 'la rigueur et l’exactitude' },
  { signe: 'Le sourire', sens: 'la volonté d’un service convivial, qui génère la confiance' },
];

export const charte = [
  'Toute personne a le droit de bénéficier des services d’un avocat.',
  'L’avocat exerce une profession libérale : son indépendance et son intégrité garantissent l’efficacité de son intervention.',
  'Qu’il conseille, négocie ou défende, l’intervention de l’avocat sera empreinte du dévouement qui constitue l’honneur de sa profession.',
  'L’avocat assure le respect des droits et des libertés.',
  'Tenu au secret professionnel, il est le confident de son client.',
  'Les intérêts du client constituent son objectif principal, qu’il privilégiera dans le respect de la loi et de la déontologie.',
  'Il informera ponctuellement son client de l’évolution de la mission qui lui est confiée.',
  'Il veille à parfaire sa formation afin de maîtriser la complexité et l’évolution du droit.',
  'Il est à l’écoute de la société : il n’ignore pas l’internationalisation des affaires et y adapte sa pratique.',
  'Sa mission est garantie par l’Ordre professionnel auquel il appartient et par les règles que celui-ci édicte.',
];

type Id = 'steinier' | 'leblanc' | 'bothy' | 'embrechts';
export interface Avocat {
  id: Id; nom: string; titre: string; inscription: string; photo: string; bce?: string;
  telephone?: string; tel?: string; email?: string; agrement?: string; aideJuridique: boolean;
  fonctions: string[]; formation: string[];
}
export const avocats: Avocat[] = [
  {
    id: 'steinier', nom: 'Karl Steinier', titre: 'Avocat associé', inscription: 'juin 1997', photo: 'photos/karl-steinier.webp',
    telephone: '081/21.32.21', tel: '+3281213221', email: 'k.steinier@wallaw.be', agrement: 'Agréé en droit collaboratif', aideJuridique: true,
    formation: [
      'Diplôme d’études spécialisées en droit international et européen, avec grande distinction (juin 1997)',
      'Licence en droit, avec distinction, Université catholique de Louvain (juin 1996)',
      'Candidature en droit, Facultés Notre-Dame de la Paix de Namur (juin 1993)',
    ],
    fonctions: [
      'Médiateur de dettes, administrateur de biens et de la personne, curateur à successions vacantes',
      'Inscrit à la liste des curateurs du Tribunal de l’entreprise de Liège, division Namur',
      'Liquidateur et administrateur de sociétés et d’ASBL',
      'Membre du Conseil de l’Ordre du barreau de Namur (2021-2023)',
      'Syndic de l’association de fait des médiateurs de dettes (2011-2012, 2015-2016, 2016-2017)',
      'Syndic des curateurs et liquidateurs près le Tribunal de l’entreprise (2015-2019)',
      'Orateur de rentrée judiciaire (décembre 2005)',
      'Ancien membre de la Commission des honoraires du barreau de Namur et de la Commission de surveillance de l’établissement pénitentiaire de Namur',
      'Président de la Conférence du Jeune Barreau (2002-2003), après en avoir été commissaire, trésorier et vice-président (1998-2002)',
    ],
  },
  {
    id: 'leblanc', nom: 'Céline Leblanc', titre: 'Avocate associée', inscription: 'septembre 1998', photo: 'photos/celine-leblanc.webp',
    telephone: '081/570.999', tel: '+3281570999', email: 'c.leblanc@wallaw.be', agrement: 'Agréée en droit collaboratif', aideJuridique: false,
    formation: [
      'Licence en droit, avec distinction, Université catholique de Louvain (juin 1998)',
      'Candidature en droit, Facultés Notre-Dame de la Paix de Namur (juin 1995)',
    ],
    fonctions: [
      'Médiatrice de dettes, administratrice de biens, curatrice à successions vacantes',
      'Inscrite à la liste des curateurs du Tribunal de l’entreprise de Liège, division Namur',
      'Commissaire et trésorière de la Conférence du Jeune Barreau (1999-2003)',
    ],
  },
  {
    id: 'bothy', nom: 'Charline Bothy', titre: 'Avocate', inscription: '1er octobre 2022', photo: 'photos/charline-bothy.webp', bce: '0790.548.515', aideJuridique: true,
    formation: ['Bachelier en droit, Université de Namur', 'Master en droit, finalité droit privé et droit international, Université de Liège'],
    fonctions: [],
  },
  {
    id: 'embrechts', nom: 'Alix Embrechts', titre: 'Avocate', inscription: '1er octobre 2022', photo: 'photos/alix-embrechts.webp', bce: '0790.548.812', aideJuridique: true,
    formation: ['Bachelier en droit, UNamur', 'Master en droit, finalité civile et pénale, ULB, avec distinction (juin 2022)'],
    fonctions: [],
  },
];

export interface Matiere { nom: string; detail?: string; avocats: Id[] }
export const familles: { titre: string; id: string; matieres: Matiere[] }[] = [
  {
    titre: 'Famille et personnes', id: 'famille', matieres: [
      { nom: 'Droit de la famille', detail: 'Divorce, séparation, cohabitation, filiation, hébergement, violence conjugale', avocats: ['steinier', 'leblanc', 'bothy', 'embrechts'] },
      { nom: 'Droit des personnes', avocats: ['steinier', 'leblanc', 'embrechts'] },
      { nom: 'Droit de la jeunesse', avocats: ['steinier', 'leblanc', 'bothy'] },
      { nom: 'Droit des malades mentaux', avocats: ['bothy'] },
      { nom: 'Successions', avocats: ['steinier', 'leblanc'] },
      { nom: 'Indivisions', avocats: ['steinier'] },
    ],
  },
  {
    titre: 'Pénal et circulation', id: 'penal', matieres: [
      { nom: 'Droit pénal', avocats: ['steinier', 'bothy', 'embrechts'] },
      { nom: 'Procédure pénale et droit pénal des affaires', avocats: ['steinier'] },
      { nom: 'Droit de la circulation routière', avocats: ['steinier', 'embrechts'] },
    ],
  },
  {
    titre: 'Biens, contrats et dommages', id: 'biens', matieres: [
      { nom: 'Droit civil', detail: 'Baux, responsabilité civile, contrats', avocats: ['steinier'] },
      { nom: 'Droit des biens', avocats: ['bothy', 'embrechts'] },
      { nom: 'Droit de la construction, droit immobilier et copropriété', avocats: ['steinier'] },
      { nom: 'Droit des assurances et réparation du préjudice corporel', avocats: ['steinier'] },
    ],
  },
  {
    titre: 'Entreprises et dettes', id: 'entreprises', matieres: [
      { nom: 'Faillites et entreprises en difficulté', avocats: ['steinier', 'leblanc'] },
      { nom: 'Réorganisation judiciaire et liquidations', avocats: ['steinier'] },
      { nom: 'Droit commercial et droit des sociétés', avocats: ['steinier'] },
      { nom: 'Responsabilité civile et pénale des administrateurs', avocats: ['steinier'] },
      { nom: 'Surendettement et règlement collectif de dettes', detail: 'Surendettement, insolvabilité', avocats: ['steinier', 'leblanc'] },
      { nom: 'Récupération de créances', detail: 'Lutte contre l’insolvabilité', avocats: ['steinier', 'leblanc'] },
    ],
  },
  {
    titre: 'Procédure', id: 'procedure', matieres: [
      { nom: 'Droit judiciaire', avocats: ['steinier', 'bothy', 'embrechts'] },
      { nom: 'Saisies et voies d’exécution', avocats: ['steinier'] },
    ],
  },
];
export const matieres = familles.flatMap((f) => f.matieres);
export const avocat = (id: Id) => avocats.find((a) => a.id === id)!;

export const dimensions: Record<string, { largeur: number; hauteur: number }> = {
  'photos/associes.webp': { largeur: 448, hauteur: 410 },
  'photos/karl-steinier.webp': { largeur: 373, hauteur: 466 },
  'photos/celine-leblanc.webp': { largeur: 373, hauteur: 466 },
  'photos/charline-bothy.webp': { largeur: 373, hauteur: 466 },
  'photos/alix-embrechts.webp': { largeur: 373, hauteur: 466 },
  'logo.webp': { largeur: 282, hauteur: 121 },
};
