// Données du cabinet : uniquement des faits de data/avocats/huet-duvivier/ (donnees.json, dossier.md, site-actuel/textes/).
export type Ton = 'lilas' | 'perle' | 'sable';

export const cabinet = {
  nom: 'Avocats Huet-Duvivier',
  societe: 'HUET-DUVIVIER SRL',
  baseline: 'Une défense attentive et adaptée à chaque moment de votre vie.',
  presentation: 'Maîtres Nathalie Duvivier et Hélène Huet accompagnent particuliers et professionnels en droit de la circulation, responsabilité civile et assurances, indemnisation du préjudice corporel, droit familial, contrats, bail et biens.',
  approche: 'Le cabinet privilégie une approche lisible : comprendre votre situation, identifier les enjeux, puis définir une stratégie proportionnée au dossier.',
  histoire: [
    'Depuis sa création par Me JP Huet, l’histoire du cabinet s’inscrit dans la durée, ancrée sur une pratique de proximité et une gestion personnalisée des dossiers rendues possibles par sa structure familiale. En bref, le cabinet se caractérise par son approche humaine.',
    'Formée par Me JP Huet, Me Duvivier se charge désormais de la formation de Me H. Huet, lui rappelant les valeurs jadis inculquées par son patron de stage : rigueur, confraternité, honnêteté et engagement.',
    'Fortes de cet héritage, Me Duvivier et Me Huet assurent la continuité du cabinet et accompagnent chaque client de manière personnalisée.',
  ],
  fondateur: 'Me JP Huet, docteur en droit, fondateur du cabinet, a prêté serment en 1967.',
  adresse: { lieu: 'Les Avresses', rue: 'Rue Jean-Baptiste Brabant 24, boîte 8', cp: '5000', commune: 'Namur' },
  carte: 'https://maps.app.goo.gl/XZmXQ11zepL3fRiN8',
  telephones: [
    { affiche: '081 73 79 40', tel: '+3281737940' },
    { affiche: '0472 60 29 66', tel: '+32472602966' },
  ],
  permanences: [
    { jours: 'Lundi au mercredi', heures: 'de 14 h 30 à 17 h' },
    { jours: 'Jeudi et vendredi', heures: 'de 14 h 30 à 16 h' },
  ],
  rendezVous: 'Pour une consultation, contactez le cabinet pendant les permanences téléphoniques ou par e-mail. Les rendez-vous ont lieu au cabinet de Namur.',
};

export const adresseLigne = () => `${cabinet.adresse.rue}, ${cabinet.adresse.cp} ${cabinet.adresse.commune}`;

export const honoraires = [
  { titre: 'Information', texte: 'Les modalités sont expliquées au début du dossier, selon sa nature, son urgence et les diligences nécessaires.' },
  { titre: 'Provisions', texte: 'Une provision peut être demandée afin d’organiser le traitement du dossier avec visibilité.' },
  { titre: 'Protection juridique', texte: 'Le cabinet peut tenir compte d’une éventuelle assurance protection juridique ou aide applicable.' },
];

export const aideJuridique = {
  intro: 'Me Nathalie Duvivier et Me Hélène Huet acceptent l’aide juridique.',
  lignes: 'L’aide juridique de première ligne donne de premiers conseils gratuits. L’aide de deuxième ligne fait désigner un avocat par le Bureau d’aide juridique (BAJ) de Namur ; elle est gratuite ou partiellement gratuite selon les revenus.',
  lien: 'https://avocats.be/aide-juridique',
};

export interface Matiere { id: string; nom: string; texte: string; ton: Ton; situations: string[] }
export const matieres: Matiere[] = [
  { id: 'circulation-routiere', nom: 'Circulation routière', ton: 'lilas', texte: 'Infractions, accidents, permis, assurances et conséquences civiles ou pénales.', situations: ['Infractions', 'Accidents', 'Permis', 'Assurances', 'Conséquences civiles ou pénales'] },
  { id: 'prejudice-corporel', nom: 'Préjudice corporel', ton: 'perle', texte: 'Évaluation du dommage, expertises, négociation et indemnisation des victimes.', situations: ['Évaluation du dommage', 'Expertises', 'Négociation', 'Indemnisation des victimes'] },
  { id: 'responsabilite-civile', nom: 'Responsabilité civile', ton: 'sable', texte: 'Responsabilité, assurances et litiges liés au dommage.', situations: ['Responsabilité civile et assurances', 'Litiges liés au dommage'] },
  { id: 'responsabilite-medicale', nom: 'Responsabilité médicale', ton: 'perle', texte: 'Accompagnement dans les dossiers de responsabilité médicale.', situations: ['Responsabilité médicale'] },
  { id: 'famille-et-patrimoine', nom: 'Famille et patrimoine', ton: 'sable', texte: 'Droit de la famille, contrats, bail, biens et conflits civils du quotidien.', situations: ['Droit de la famille', 'Contrats', 'Bail', 'Biens', 'Conflits civils du quotidien'] },
];

const slug = (t: string) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const rotation: Ton[] = ['lilas', 'perle', 'sable'];
export const situations = matieres
  .flatMap((matiere) => matiere.situations.map((texte) => ({ texte, slug: slug(texte), matiere })))
  .map((s, i) => ({ ...s, ton: rotation[i % 3] }));
export type Situation = (typeof situations)[number];

export interface Avocate {
  id: string; nom: string; statut: string; barreau: string; bce: string; email: string;
  photo: string; bio: string[]; preferentielles: string[]; matieres: string[];
}
const toutes = matieres.map((m) => m.id);
export const avocates: Avocate[] = [
  {
    id: 'nathalie-duvivier', nom: 'Nathalie Duvivier', statut: 'Avocate, administrateur de la société', barreau: 'Barreau de Namur-Dinant',
    bce: '0445.927.410', email: 'n.duvivier@avocatshd.be', photo: 'photos/nathalie-duvivier.webp', matieres: toutes,
    bio: [
      'Licenciée en droit de l’UCL, Maître Nathalie Duvivier est inscrite au Barreau de Namur depuis septembre 1998.',
      'Elle a été membre de la Commission des Honoraires de 2012 à 2024 et membre du Conseil de l’Ordre de 2018 à 2021.',
      'Oratrice de la Rentrée solennelle du Barreau de Namur en décembre 2007, « Tu Quoque Filia Mea ».',
    ],
    preferentielles: ['Responsabilité, assurances, circulation routière', 'Droit de la responsabilité médicale'],
  },
  {
    id: 'helene-huet', nom: 'Hélène Huet', statut: 'Avocate, collaboratrice', barreau: 'Barreau de Namur-Dinant',
    bce: '1013.496.382', email: 'h.huet@avocatshd.be', photo: 'photos/helene-huet.webp', matieres: toutes.filter((id) => id !== 'responsabilite-medicale'),
    bio: [
      'Diplômée de l’UCL en 2024 en master civil et pénal, elle prête serment en septembre 2024.',
      'Elle a défendu le mémoire intitulé « Les modes d’indemnisation du dommage corporel - forfait, rente, capital : La guerre des Trois aura-t-elle lieu ? ».',
      'Elle est également certifiée en droit des assurances (formation UCL 2026).',
    ],
    preferentielles: [],
  },
];

export const dimensions: Record<string, { largeur: number; hauteur: number }> = {
  'photos/nathalie-duvivier.webp': { largeur: 720, hauteur: 540 },
  'photos/helene-huet.webp': { largeur: 395, hauteur: 500 },
  'photos/logo.webp': { largeur: 360, hauteur: 408 },
};

export const mentions = {
  deontologie: 'https://avocats.be/deontologie',
  rgpd: {
    responsable: 'Huet-Duvivier SRL, Rue Jean-Baptiste Brabant, 24 bp8 à 5000 Namur, BCE BE445.927.410, représenté par Maître Nathalie Duvivier, Avocate et responsable des données de la société.',
    usage: 'Le cabinet collecte uniquement les données nécessaires au traitement des demandes, à la communication avec les clients et à la gestion des dossiers. Elles ne sont pas vendues et ne sont partagées que lorsque la loi, la procédure ou la défense du dossier l’exige.',
    droits: 'Pour toute question ou demande relative à vos droits d’accès, de rectification, d’opposition ou de suppression, contactez',
    contact: 'rgpd@avocatshd.be',
    maj: '17 juin 2024',
  },
};

export const description = 'Avocats Huet-Duvivier à Namur : circulation routière, préjudice corporel, responsabilité civile et médicale, famille et patrimoine.';
