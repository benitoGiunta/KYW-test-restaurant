// Contenu du cabinet Englebert. Chaque phrase vient de data/avocats/englebert-law/ (dossier.md, donnees.json,
// site-actuel/textes/). Aucun champ inventé : ce qui n'est pas publié n'apparaît pas.
export const site = {
  nom: 'Englebert',
  descripteur: 'Cabinet d’avocat à Namur',
  forme: 'SRL ENGLEBERT VLF',
  bce: '0836.707.647',
  tva: 'BE 0836.707.647',
  barreau: 'Namur',
  fondation: 2015,
  adresse: { rue: 'Rempart de la Vierge 2', etage: '6ème étage, boîte 7', cp: '5000', commune: 'Namur', geo: [50.4669256, 4.8583501] },
  telephone: '+32 476 97 28 64',
  telephoneFixe: '+32 81 23 02 43',
  email: 'je@englebert.legal',
  emailCabinet: 'info@englebert.legal',
  linkedin: 'https://www.linkedin.com/in/jacques-englebert/',
  siteActuel: 'https://www.englebert.info',
};

const medias = 'https://v3.globalcube.net/clients/englebert/content/medias/downloads';
export const documents = {
  conditions: `${medias}/conditions_generales_d_intervention_du_cabinet.pdf`,
  rgpd: `${medias}/charte-rgpd-englebert.pdf`,
  cv: `${medias}/curriculum_vitae_je_2020_06.pdf`,
};

export interface Matiere {
  id: string; nom: string; court: string; lignes: string[]; accroche: string; texte: string[];
  themes: string[]; titre: string | null;
  image: { src: string; alt: string; legende: string } | null;
}
export const matieres: Matiere[] = [
  {
    id: 'liberte-expression', nom: 'Liberté d’expression et droit de l’information', court: 'Liberté d’expression',
    lignes: ['Liberté', 'd’expression'],
    accroche: 'Le droit de l’expression libre est en pleine mutation, soumis à des forces contradictoires.',
    texte: ['Jamais acquise, la liberté d’exprimer ses opinions en toutes matières est le fondement et l’horizon indépassable des démocraties qui doivent résister à la tentation de l’estompement des droits fondamentaux au profit du « tout sécuritaire ».'],
    themes: ['Liberté d’expression', 'Liberté de la presse', 'Réseaux sociaux', 'Censure', 'Délit de presse', 'Secret des sources', 'Liberté de l’information', 'Droit des médias', 'Calomnie', 'Blasphème', 'Apologie du terrorisme', 'Harcèlement en ligne', 'Chiens de garde de la démocratie'],
    titre: 'Jacques Englebert est reconnu par l’Ordre des avocats comme spécialisé en droit des médias (2007).',
    image: { src: 'photos/calomnie.webp', alt: 'La Calomnie d’Apelle, tableau de Botticelli', legende: 'La Calomnie d’Apelle, Botticelli (1495)' },
  },
  {
    id: 'droit-d-auteur', nom: 'Droit de la création, droits d’auteur et droits voisins', court: 'Droit de la création',
    lignes: ['Droit', 'd’auteur'],
    accroche: 'Au début, était la création. L’œuvre, au centre, avec son auteur et ensuite son interprète.',
    texte: [
      'La matière est devenue d’autant plus contentieuse que les intérêts économiques sont colossaux. Dans le monde de la communication, il faut impérativement du contenu pour remplir les tuyaux.',
      'Dans un tel contexte, le droit, souvent, dérange ou contrarie. En réalité, il protège. Le créateur mais aussi le public. Un subtil équilibre s’impose.',
    ],
    themes: ['Droit d’auteur', 'Droits voisins'],
    titre: 'Jacques Englebert est reconnu par l’Ordre des avocats comme spécialisé en droit d’auteur (2012).',
    image: null,
  },
  {
    id: 'procedure-civile', nom: 'Droit de la procédure civile et de l’exécution', court: 'Procédure civile',
    lignes: ['La', 'procédure'],
    accroche: 'La procédure n’est jamais une fin en soi, mais elle sert toutes les causes soumises aux cours et tribunaux.',
    texte: [
      'La maîtrise de la procédure est un outil permettant de présenter au juge, le plus efficacement, un argument en vue de soutenir une demande ou d’opposer une défense.',
      'Jacques Englebert a enseigné la procédure civile à l’Université Libre de Bruxelles. Il a dirigé jusqu’en 2021 l’Unité de droit judiciaire de l’ULB et il a codirigé, avec X. Taton, le précis Droit du procès civil (Anthémis).',
    ],
    themes: ['Droit de la procédure civile', 'Exécution'],
    titre: null,
    image: null,
  },
];

export const avocat = {
  nom: 'Jacques Englebert',
  roles: ['Avocat au barreau de Namur', 'Docteur en droit (ULB, 2013)', 'Professeur à l’Université Libre de Bruxelles', 'Assesseur à la section de législation du Conseil d’État'],
  titres: ['Spécialisation reconnue par l’Ordre en droit des médias (Conseil de l’Ordre français des avocats du barreau de Bruxelles, février 2007)', 'Spécialisation reconnue par l’Ordre en droit d’auteur (Conseil de l’Ordre des avocats du barreau de Namur, janvier 2012)'],
  parcours: [
    { quand: '1983 à 1988', quoi: 'Études de droit à l’Université Libre de Bruxelles' },
    { quand: '1988 à 2011', quoi: 'Avocat au barreau de Bruxelles' },
    { quand: '1997 à 2009', quoi: 'Inscrit aussi au barreau de Paris' },
    { quand: 'Depuis 2011', quoi: 'Avocat au barreau de Namur' },
    { quand: '2013', quoi: 'Docteur en sciences juridiques, ULB' },
  ],
  langue: 'Français',
};

export const cabinet = [
  { titre: 'Virtuel', sujet: 'Sans papier', cite: true, textes: ['Toute mon activité est entièrement numérisée et dématérialisée.', 'Les documents reçus en version papier sont systématiquement scannés. Toutes les communications se font par voie électronique.'] },
  { titre: 'Réel', sujet: 'Le travail intellectuel', cite: true, textes: ['Toute mon activité est centrée sur le travail intellectuel.', 'Une configuration volontairement réduite, quelques compétences « de niche », les technologies de communication et de gestion, et aucun intermédiaire entre le client et son avocat.'] },
  { titre: 'Rationnel', sujet: 'Sans frais administratifs', cite: true, textes: ['Grâce à la dématérialisation, je suis à tout moment, où que je sois, connecté à mes dossiers.', 'Il n’y a ni locaux somptueux, ni réceptionniste, ni personnel administratif, et donc pas de frais administratifs mis à charge du client.'] },
];

export const publications = [
  { date: '9 mai 2025', titre: 'Le délit de presse, la compétence du jury d’assises et la tentation d’y échapper', note: 'Note sous l’arrêt de la Cour de cassation du 19 janvier 2022, Revue Critique de Jurisprudence Belge (2025-2026/1).' },
  { date: '1er mai 2025', titre: 'Liberté d’expression : chronique de jurisprudence de la Cour européenne des droits de l’homme', note: 'Pour la revue Auteurs & Media.' },
  { date: '21 décembre 2022', titre: 'Liberté d’expression : contours et sanction en cas d’abus', note: 'Le Pli Juridique n° 62 (2022/4).' },
  { date: '20 décembre 2022', titre: 'La régulation des contenus haineux sur les réseaux sociaux', note: 'Ouvrage publié sous la direction scientifique de Jacques Englebert, Anthémis, 2022.' },
  { date: '15 décembre 2022', titre: 'La course folle de la désinformation', note: 'Article dans Espace de liberté, le magazine du Centre d’Action Laïque.' },
];

export const honoraires = {
  methode: 'Sauf accord particulier écrit, les honoraires sont calculés sur la base du temps consacré au dossier, à un taux horaire propre à chaque avocat.',
  points: [
    { titre: 'Le taux horaire', texte: 'Il est précisé dans les conditions d’intervention ou fixé lors de la première facturation. Il peut varier et être revu.' },
    { titre: 'La facturation', texte: 'Elle est mensuelle, avec un relevé détaillé des prestations. Les factures sont payables au comptant ; l’intérêt de retard est de 5 % l’an.' },
    { titre: 'Les frais', texte: 'Pas de frais administratifs ordinaires. Les frais exceptionnels sont comptés à prix coûtant et les déplacements en voiture à 0,50 € par kilomètre.' },
    { titre: 'Les débours', texte: 'Les débours externes sont en principe payés directement par le client.' },
  ],
};

export const telHref = (n: string = site.telephone) => `tel:${n.replace(/[^+\d]/g, '')}`;
export const adresseLigne = () => `${site.adresse.rue}, ${site.adresse.cp} ${site.adresse.commune}`;
export const description = 'Englebert, cabinet d’avocat à Namur : liberté d’expression et droit de l’information, droit d’auteur et droits voisins, procédure civile.';

export const dimensions: Record<string, { largeur: number; hauteur: number }> = {
  'photos/portrait.webp': { largeur: 600, hauteur: 600 },
  'photos/portrait-bureau.webp': { largeur: 600, hauteur: 600 },
  'photos/carte.webp': { largeur: 1600, hauteur: 1067 },
  'photos/brochures.webp': { largeur: 1600, hauteur: 1067 },
  'photos/robe.webp': { largeur: 1285, hauteur: 527 },
  'photos/calomnie.webp': { largeur: 1600, hauteur: 1112 },
};
