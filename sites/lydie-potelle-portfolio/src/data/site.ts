// Faits du cabinet uniquement : data/avocats/lydie-potelle/donnees.json et site-actuel/textes/ (lydiepotelle.be).
export const cabinet = {
  nom: 'Lydie Potelle, avocate',
  personne: 'Lydie Potelle',
  societe: 'Lydie POTELLE Avocate',
  forme: 'SRL',
  barreau: 'Barreau de Namur-Dinant',
  bce: '1032.551.439',
  tva: 'BE1032.551.439',
  telephone: '081 25 75 97',
  email: 'contact@lydiepotelle.be',
  baseline: 'Assurances, dommage corporel, responsabilité, circulation routière',
  presentation: 'Je suis Lydie Potelle, une avocate du Barreau de Namur-Dinant, en droit des assurances, responsabilité, circulation routière et dommages corporels.',
  deontologie: 'https://avocats.be/deontologie',
  aideJuridique: 'https://avocats.be/aide-juridique',
};
export const adresses = [
  { libelle: 'Cabinet principal', rue: 'Rue Galliot 15, boîte 5', cp: '5000', commune: 'Namur' },
  { libelle: 'Cabinet secondaire', rue: 'Chaussée de Couvin 50b', cp: '6460', commune: 'Chimay' },
];
export const ligne = (a: (typeof adresses)[number]) => `${a.rue}, ${a.cp} ${a.commune}`;
export const telHref = () => 'tel:+3281257597';

export const matieres = [
  {
    id: 'circulation', nom: 'Droit de la circulation routière',
    resume: 'Je compte parmi mes compétences le droit de la circulation routière : les infractions au code de la route, l’indemnisation des victimes et les procédures devant le tribunal de police.',
    situations: ['Défense pénale devant le tribunal de police', 'Infractions au code de la route (excès de vitesse, non-respect du feu rouge, conduite sous l’influence d’alcool ou de drogues, usage du téléphone au volant, délit de fuite)', 'Déchéance du droit de conduire', 'Indemnisation des victimes d’accidents de la route', 'Démarches à la suite d’un jugement de condamnation'],
  },
  {
    id: 'reparation-du-dommage', nom: 'Réparation du dommage',
    resume: 'Mon rôle consiste à vous assister dans l’obtention d’une indemnisation appropriée, notamment pour les dommages corporels et matériels résultant d’un accident en droit commun ou d’un accident du travail.',
    situations: ['Dommage corporel', 'Dommage matériel', 'Demande d’expertises médicales ou autres', 'Accident du travail', 'Assurance maladie-invalidité (refus de l’assureur)'],
  },
  {
    id: 'responsabilite', nom: 'Droit de la responsabilité',
    resume: 'Mon rôle est d’enquêter, d’analyser les preuves et d’établir qui est responsable, dans les accidents, les affaires de construction ou les cas de responsabilité médicale.',
    situations: ['Accidents (route, travail, domestique, animal, chute)', 'Responsabilité pour faute ou sans faute', 'Responsabilité en matière de construction', 'Responsabilité médicale', 'Responsabilité professionnelle'],
  },
  {
    id: 'assurances', nom: 'Droit des assurances',
    resume: 'Mon rôle est de vous aider à comprendre et à gérer la RC auto, la RC exploitation pour les entreprises, la RC vie privée et familiale, ou encore l’assurance incendie.',
    situations: ['RC auto et dégâts matériels', 'RC exploitation', 'RC immeuble', 'RC vie privée et familiale', 'Assurance incendie', 'Protection juridique ou « défense en justice »'],
  },
];
export const matiereDe = (id: string) => matieres.find((m) => m.id === id)!;

// Messages du panneau : intitulés nominaux (jamais de question), textes tirés des pages de matières du cabinet.
export const messages = [
  { slug: 'tribunal-de-police', matiere: 'circulation', lignes: ['Défense', 'devant le', 'tribunal', 'de police'], situation: 'Défense pénale devant le tribunal de police', texte: ['J’examine attentivement le dossier répressif (auditions, constatations par les services de police) et les circonstances de l’infraction.', 'Je peux également vous guider concernant les démarches à réaliser à la suite d’un jugement de condamnation.'] },
  { slug: 'code-de-la-route', matiere: 'circulation', lignes: ['Infractions', 'au code', 'de la route'], situation: 'Infractions au code de la route', texte: ['Excès de vitesse, non-respect du feu rouge, conduite sous l’influence d’alcool ou de drogues, usage du téléphone au volant, délit de fuite.', 'Analyser le dossier répressif et les préventions à votre charge, pointer les éventuels vices de procédure.'] },
  { slug: 'decheance', matiere: 'circulation', lignes: ['Déchéance', 'du droit de', 'conduire'], situation: 'Déchéance du droit de conduire', texte: ['Rechercher des informations ou pièces en votre faveur : témoins, vidéos de surveillance, prise de sang, situation professionnelle et familiale, circonstances de fait, casier judiciaire.'] },
  { slug: 'victimes-de-la-route', matiere: 'circulation', lignes: ['Victimes', 'd’accidents', 'de la route'], situation: 'Indemnisation des victimes d’accidents de la route', texte: ['En cas de désaccord avec les assureurs, je peux entamer des poursuites judiciaires.', 'En cas de décès d’un proche dans un accident de la route, je peux aider la famille à obtenir notamment une indemnisation de leur dommage moral.'] },
  { slug: 'dommage-corporel', matiere: 'reparation-du-dommage', lignes: ['Dommage', 'corporel'], situation: 'Dommage corporel', texte: ['Je m’efforce de recueillir des preuves solides et d’évaluer l’étendue de vos dommages.', 'Expertises médicales ou techniques : choix des experts, coordination des évaluations.'] },
  { slug: 'accident-du-travail', matiere: 'reparation-du-dommage', lignes: ['Accident', 'du travail'], situation: 'Accident du travail', texte: ['Mon rôle consiste à vous assister dans l’obtention d’une indemnisation appropriée, notamment pour les dommages corporels résultant d’un accident du travail.'] },
  { slug: 'responsabilite-medicale', matiere: 'responsabilite', lignes: ['Responsabilité', 'médicale'], situation: 'Responsabilité médicale', texte: ['Examiner les circonstances et recueillir des preuves médicales.'] },
  { slug: 'construction', matiere: 'responsabilite', lignes: ['Litiges de', 'construction'], situation: 'Responsabilité en matière de construction', texte: ['Mon rôle englobe notamment l’élaboration de contrats, la représentation en cas de litige et les malfaçons.'] },
  { slug: 'assurances', matiere: 'assurances', lignes: ['Contrat', 'd’assurance'], situation: 'Contrat d’assurance et couverture', texte: ['J’examine les termes de votre contrat d’assurance et j’évalue la couverture dont vous disposez.', 'Que vous soyez victime ou responsable, je vous guide depuis la déclaration de sinistre jusqu’à l’indemnisation.'] },
];

export const valeurs = [
  ['Dévouement', 'Je m’efforce de fournir à mes clients une assistance complète et dévouée.'],
  ['Confiance', 'Mes clients peuvent compter sur ma transparence et mon engagement à les représenter de manière loyale et compétente.'],
  ['Écoute', 'Je prends le temps de comprendre les besoins de mes clients et de leur fournir des solutions adaptées.'],
  ['Justice', 'Chacun mérite une défense équitable et une résolution conforme à la loi.'],
];
export const formation = [
  'Master en gestion à finalité spécialisée en droit, ULiège (2019)',
  'Master en droit à finalité spécialisée en gestion, ULiège (2020)',
  'Certificat universitaire en droit des assurances, UCL (2021)',
];
export const premierRdv = 'Lors de la première consultation, nous discutons de votre problème juridique. Vous me fournissez des informations et je vous poserai des questions pour mieux comprendre votre situation.';
export const faq = [
  ['Comment se passe la première consultation ?', premierRdv],
  ['La confidentialité entre un avocat et son client', 'La relation avocat-client est protégée par le secret professionnel. Toutes les informations que vous partagez avec moi sont confidentielles.'],
  ['Combien coûte une consultation ?', 'Le coût peut varier en fonction de la complexité de votre problème juridique, du temps nécessaire à sa résolution, et des honoraires.'],
  ['Combien de temps faut-il pour résoudre un litige ?', 'La durée de résolution d’un litige dépend de nombreux facteurs, notamment la complexité de l’affaire, la juridiction, et la coopération des parties.'],
];
export const description = `Lydie Potelle, avocate à Namur : ${cabinet.baseline.toLowerCase()}.`;
export const dimensions: Record<string, { largeur: number; hauteur: number }> = {
  'photos/portrait-meuse.webp': { largeur: 1280, hauteur: 960 },
  'photos/portrait-passerelle.webp': { largeur: 960, hauteur: 1280 },
  'photos/entretien.webp': { largeur: 960, hauteur: 1280 },
  'photos/namur-citadelle.webp': { largeur: 1280, hauteur: 960 },
};
