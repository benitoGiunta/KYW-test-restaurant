// Toutes les données viennent de data/avocats/avocats-svs/ : [S] site du cabinet, [A] annuaire AVOCATS.BE, [B] BCE.
export const cabinet = {
  nom: 'SVS Avocats',
  denomination: 'SVS AVOCATS, société civile d’avocats',
  forme: 'société en nom collectif',
  rue: 'Rue Saint-Jacques 32',
  ville: '5000 Namur',
  acces: 'À 500 m du Palais de Justice de Namur',
  tel: '081 22 33 26',
  telHref: 'tel:+3281223326',
  fax: '081 23 17 28',
  email: 'info@avocats-svs.be',
  bce: '0823.480.114',
  compteTiers: 'BE46 6301 8504 4636',
  itineraire: 'https://www.openstreetmap.org/search?query=Rue%20Saint-Jacques%2032%2C%205000%20Namur',
};

export const avocats = [
  {
    nom: 'Philippe Versailles', id: 'philippe-versailles', titre: 'Avocat au barreau de Namur-Dinant',
    specialiste: 'Avocat spécialiste en droit du travail et en droit de la sécurité sociale.',
    matieres: ['Droit du travail', 'Droit de la sécurité sociale', 'Droit de la jeunesse', 'Droit de l’urbanisme et de l’environnement', 'Baux à loyer et baux commerciaux'],
  },
  {
    nom: 'Aurélie Caruso', id: 'aurelie-caruso', titre: 'Avocate au barreau de Namur-Dinant',
    specialiste: null, matieres: ['Droit de la famille', 'Droit des étrangers'],
  },
  { nom: 'Manon Willems', id: 'manon-willems', titre: 'Avocate au barreau de Namur-Dinant', specialiste: null, matieres: [] as string[] },
];

// Explications générales en droit belge (deontologie § 1) : ni chiffre ni engagement du cabinet.
export const matieres = [
  { nom: 'Droit du travail', texte: 'Les relations entre employeurs et travailleurs : contrat de travail, rémunération, fin du contrat.', avocat: 'Me Philippe Versailles' },
  { nom: 'Droit de la sécurité sociale', texte: 'Les droits et les cotisations : chômage, maladie et invalidité, pensions, accidents du travail.', avocat: 'Me Philippe Versailles' },
  { nom: 'Droit de la famille', texte: 'Mariage, cohabitation, séparation et divorce, autorité parentale, contributions alimentaires.', avocat: 'Me Aurélie Caruso' },
  { nom: 'Droit des étrangers', texte: 'Le séjour, le regroupement familial, la nationalité, la protection internationale (asile).', avocat: 'Me Aurélie Caruso' },
  { nom: 'Droit de la jeunesse', texte: 'La situation des mineurs : protection de la jeunesse et aide à la jeunesse.', avocat: 'Me Philippe Versailles' },
  { nom: 'Droit de l’urbanisme et de l’environnement', texte: 'Les permis, les infractions urbanistiques et les règles de protection de l’environnement.', avocat: 'Me Philippe Versailles' },
  { nom: 'Baux à loyer et baux commerciaux', texte: 'Les relations entre bailleurs et locataires, pour un logement ou un commerce.', avocat: 'Me Philippe Versailles' },
];
