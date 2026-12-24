// Toutes les données viennent de data/avocats/humblet-avocats/{donnees.json,dossier.md,site-actuel/textes}.
export const cabinet = {
  nom: 'Cabinet d’avocats Humblet', // donnees.json nom
  court: 'Cabinet Humblet',
  legal: 'SRL Cabinet d’avocats HUMBLET', // pied du site du cabinet
  tel: '081/24.16.60',
  telHref: 'tel:+3281241660',
  fax: '081/24.16.62', // mentions légales du cabinet
  email: 'secretariat@humblet-avocats.be',
  geo: { lat: 50.4736136, lon: 4.8488274 },
  reseaux: [
    { nom: 'Facebook', href: 'https://www.facebook.com/BH-Avocats-130066997721679/' },
    { nom: 'X', href: 'https://x.com/BH_avocats' },
  ],
  // texte visible de la page cabinet (le JSON-LD du site diffère, écarté)
  horaires: [
    ['Lundi', '8 h 30 à 12 h 30 et 14 h à 18 h'],
    ['Mardi', '8 h 30 à 12 h 30 et 14 h à 17 h 30'],
    ['Mercredi', 'Bureaux fermés'],
    ['Jeudi', '8 h 30 à 12 h 30 et 14 h à 16 h 30'],
    ['Vendredi', '8 h 30 à 12 h 30 et 14 h à 16 h'],
  ],
  credit: 'Olivier Gilgean et Sophie Lex',
};

export const lieux = [
  {
    id: 'saint-servais', ville: 'Saint-Servais', titre: 'Cabinet principal', rue: 'Rue de Gembloux 136', cp: '5002 Namur',
    agenda: 'https://rdv.meetlaw.fr/rdv/717-bn-nn-dicte-humblet',
    acces: 'La rue de Gembloux est en zone bleue. Un parking gratuit se trouve à 500 mètres, à l’arrière du Hall Octave Henry, rue de Gembloux 224.',
  },
  {
    id: 'bois-de-villers', ville: 'Bois-de-Villers', titre: 'Cabinet secondaire de Bénédicte Humblet', rue: 'Rue Fernand Louis 10', cp: '5170 Profondeville',
    agenda: 'https://rdv.meetlaw.fr/rdv/741-bn-nn-dicte-humblet',
    acces: null,
  },
];
export const carte = (l: { rue: string; cp: string }) => `https://www.openstreetmap.org/search?query=${encodeURIComponent(`${l.rue}, ${l.cp}, Belgique`)}`;

// Ordre des chaises sur la photo 04, de gauche à droite (dossier.md : attribution d'après les fiches).
export const equipe = [
  { id: 'humblet', nom: 'Bénédicte Humblet', role: 'Avocat associé', bref: 'Avocat associé. Serment en 1998.', avocat: true },
  { id: 'gabrielli', nom: 'Gaylord Gabrielli', role: 'Avocat collaborateur', bref: 'Avocat collaborateur. Serment en 2019.', avocat: true },
  { id: 'mura', nom: 'Noémie Mura', role: 'Juriste et secrétaire', bref: 'Juriste et secrétaire, pas avocate.', avocat: false },
];

// Liste et sous-matières : page « expertises » du cabinet.
export const matieres = [
  { id: 'surendettement', nom: 'Surendettement', situations: ['Règlement collectif de dettes', 'Médiation de dettes', 'Saisies'] },
  { id: 'entreprise', nom: 'Droit de l’entreprise', situations: ['Litiges entre client et fournisseur', 'Droit du consommateur', 'Récupération de créances', 'Droit des sociétés et associations', 'Contrats commerciaux', 'Faillite', 'Entreprises en difficulté : réorganisation judiciaire, médiation', 'Hypothèque et privilèges', 'Liquidation', 'Cession d’entreprise'] },
  { id: 'penal', nom: 'Droit pénal', situations: ['Infractions au code de la route, tribunal de police', 'Droit pénal général', 'Droit pénal économique et financier', 'Intérêts civils, victimes'] },
  { id: 'famille', nom: 'Droit de la famille', situations: ['Divorce et séparation', 'Hébergement et aliments', 'Régimes matrimoniaux', 'Successions'] },
  { id: 'assurances', nom: 'Assurances et responsabilités', situations: ['Accident', 'Réparation de dommage corporel', 'Réparation de dommage matériel', 'Protection juridique', 'Assurance RC automobile, omnium', 'Assurance RC familiale', 'Assurance RC incendie', 'Assurance RC exploitation'] },
  { id: 'contrats', nom: 'Contrats', situations: ['Vente', 'Construction', 'Baux', 'Location', 'Crédits'] },
  { id: 'immobilier', nom: 'Immobilier', situations: ['Bail à loyer et bail commercial', 'Privilège et hypothèque', 'Propriété'] },
  { id: 'mediation', nom: 'Médiation', situations: ['Médiation civile', 'Médiation commerciale', 'Médiation familiale'] },
];
