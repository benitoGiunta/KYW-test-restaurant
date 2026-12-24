// Source unique : data/avocats/englebert-law/{donnees.json,dossier.md,site-actuel/}. Aucun champ inventé.
export const cabinet = {
  nom: 'Englebert',
  raison: 'SRL ENGLEBERT VLF', // mentions-legales
  baseline: 'Un avocat engagé', // accueil
  fondation: 2015, // accueil : « Fondé en 2015 »
  rue: 'Rempart de la Vierge 2', // contact
  etage: '6e étage, bte\u00a07',
  cp: '5000',
  commune: 'Namur',
  geo: { lat: 50.4669256, lon: 4.8583501 }, // donnees.json
  mobile: { href: 'tel:+32476972864', txt: '+32\u00a0476\u00a097\u00a028\u00a064' }, // contact
  fixe: { href: 'tel:+3281230243', txt: '+32\u00a081\u00a023\u00a002\u00a043' }, // mentions légales
  email: 'je@englebert.legal', // contact
  linkedin: 'https://www.linkedin.com/in/jacques-englebert/',
  langue: 'français',
  carte: 'https://www.openstreetmap.org/?mlat=50.4669256&mlon=4.8583501#map=18/50.4669256/4.8583501',
};
export const docs = {
  conditions: 'https://v3.globalcube.net/clients/englebert/content/medias/downloads/conditions_generales_d_intervention_du_cabinet.pdf',
  rgpd: 'https://v3.globalcube.net/clients/englebert/content/medias/downloads/charte-rgpd-englebert.pdf',
  cv: 'https://v3.globalcube.net/clients/englebert/content/medias/downloads/curriculum_vitae_je_2020_06.pdf',
};
export const matieres = [
  {
    id: 'liberte-expression',
    nom: 'Liberté d’expression et droit de l’information',
    court: 'Liberté d’expression',
    // droit-de-l-information.html
    texte: [
      'Le droit de l’expression libre est en pleine mutation, soumis à des forces contradictoires.',
      'Jamais acquise, la liberté d’exprimer ses opinions en toutes matières est le fondement et l’horizon indépassable des démocraties qui doivent résister à la tentation de l’estompement des droits fondamentaux au profit du « tout sécuritaire ».',
    ],
    situations: ['Liberté d’expression', 'Liberté de la presse', 'Réseaux sociaux', 'Censure', 'Délit de presse', 'Secret des sources', 'Liberté de l’information', 'Droit des médias', 'Calomnie', 'Blasphème', 'Apologie du terrorisme', 'Harcèlement en ligne'],
    note: 'Spécialisation reconnue par l’Ordre des avocats : droit des médias (2007).', // CV, donnees.json
  },
  {
    id: 'droit-de-la-creation',
    nom: 'Droit de la création : droits d’auteur et droits voisins',
    court: 'Droit de la création',
    // droits-auteurs.html
    texte: [
      'Au début, était la création. L’œuvre, au centre, avec son auteur et ensuite son interprète.',
      'La matière est devenue d’autant plus contentieuse que les intérêts économiques sont colossaux. Dans un tel contexte, le droit, souvent, dérange ou contrarie. En réalité, il protège. Le créateur mais aussi le public. Un subtil équilibre s’impose.',
    ],
    situations: ['Droit d’auteur', 'Droits voisins'],
    note: 'Spécialisation reconnue par l’Ordre des avocats : droit d’auteur (2012).',
  },
  {
    id: 'procedure-civile',
    nom: 'Droit de la procédure civile et de l’exécution',
    court: 'Procédure civile',
    // droit-procedure-civile.html + le-cabinet.html (« et de l'exécution »)
    texte: [
      'La maîtrise de la procédure est un outil permettant de présenter au juge, le plus efficacement, un argument en vue de soutenir une demande ou d’opposer une défense.',
      'La procédure n’est jamais une fin en soi, mais elle sert toutes les causes soumises aux cours et tribunaux. Elle est le rempart contre l’arbitraire et la garantie de l’effectivité des promesses de droits.',
    ],
    situations: ['Procédure civile', 'Exécution'],
    note: 'Jacques Englebert a enseigné la procédure civile à l’Université Libre de Bruxelles et codirigé, avec X. Taton, le précis Droit du procès civil (Anthémis).',
  },
];
// le-cabinet.html : « virtuel mais aussi réel et rationnel »
export const manieres = [
  { mot: 'Virtuel', court: 'Toute l’activité est numérisée.', texte: 'Toute l’activité est numérisée. Les documents reçus sur papier sont scannés et toutes les communications se font par voie électronique. Le cabinet a renoncé à la production « papier », au courrier postal et au télécopieur.' },
  { mot: 'Réel', court: 'Toute l’activité est centrée sur le travail intellectuel.', texte: 'Toute l’activité est centrée sur le travail intellectuel : une configuration volontairement réduite, quelques compétences de niche et aucun intermédiaire entre le client et son avocat.' },
  { mot: 'Rationnel', court: 'Ni réceptionniste, ni personnel administratif.', texte: 'Ni locaux somptueux, ni réceptionniste, ni personnel administratif. Il n’y a pas non plus de frais administratifs mis à charge du client.' },
];
export const avocat = {
  nom: 'Jacques Englebert',
  titre: 'Avocat au barreau de Namur',
  faits: [
    'Avocat depuis 1988', // accueil
    'Docteur en sciences juridiques (ULB, 2013)',
    'Professeur à l’Université Libre de Bruxelles',
    'Assesseur à la section de législation du Conseil d’État',
  ],
  parcours: [
    ['1983 à 1988', 'Études de droit à l’Université Libre de Bruxelles'],
    ['1988 à 2011', 'Barreau de Bruxelles (1er septembre 1988 au 30 juin 2011)'],
    ['1997 à 2009', 'Barreau de Paris (6 mars 1997 au 1er janvier 2009)'],
    ['2011', 'Barreau de Namur depuis le 1er juillet'],
    ['2013', 'Docteur en sciences juridiques, ULB'],
  ],
  bio: 'Il a mené en parallèle une carrière académique à l’ULB, où il a été, jusqu’en 2021, directeur de l’Unité de droit judiciaire.',
  anecdote: 'Il fut aussi bassiste du groupe pop new wave The Ice Creams, en 1981.', // le-cabinet.html
};
// notre-doctrine.html
export const publications = [
  { date: '2025-05-09', txt: '9 mai 2025', titre: 'Le délit de presse, la compétence du jury d’assises et la tentation d’y échapper' },
  { date: '2025-05-01', txt: '1er mai 2025', titre: 'Liberté d’expression : chronique de jurisprudence de la Cour européenne des droits de l’homme (Auteurs & Media)' },
  { date: '2022-12-21', txt: '21 décembre 2022', titre: 'Liberté d’expression : contours et sanction en cas d’abus (Le Pli Juridique n° 62)' },
  { date: '2022-12-20', txt: '20 décembre 2022', titre: 'La régulation des contenus haineux sur les réseaux sociaux (dir., Anthémis, 2022)' },
];
export const doctrineUrl = 'https://www.englebert.info/fr/notre-doctrine.html';
export const nav = [
  { href: 'matieres/', txt: 'Matières' },
  { href: 'cabinet/', txt: 'Le cabinet' },
  { href: 'honoraires/', txt: 'Honoraires' },
  { href: 'rendez-vous/', txt: 'Contact' },
];
