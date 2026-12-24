// Données du cabinet. Sources : [S] avocats-svs.be, [A] annuaire AVOCATS.BE (barreau NAM), [B] BCE Public Search.
// Voir data/avocats/avocats-svs/{donnees.json,dossier.md}. Aucune valeur inventée.

export const cabinet = {
  nom: 'SVS Avocats', // [S]
  denomination: 'SVS AVOCATS, société civile d’avocats', // [B]
  forme: 'société en nom collectif', // [B]
  rue: 'Rue Saint-Jacques 32', // [S][B]
  cp: '5000',
  commune: 'Namur',
  acces: 'à 500 m du Palais de Justice de Namur', // [S]
  geo: { lat: 50.4652486, lon: 4.8639191 }, // géocodage approximatif de l'adresse
  tel: '081 22 33 26', // [S][A]
  telHref: 'tel:+3281223326',
  fax: '081 23 17 28', // [S]
  email: 'info@avocats-svs.be', // [S]
  barreau: 'Namur-Dinant', // [A]
  bce: '0823.480.114', // [S][B]
  tva: 'BE 0823.480.114', // [S][B]
  compteTiers: 'BE46 6301 8504 4636', // [S]
  carte: 'https://www.openstreetmap.org/search?query=Rue%20Saint-Jacques%2032%2C%205000%20Namur',
  annuaire: 'https://avocats.be/trouver-une-avocate?bar=NAM',
};

export type Avocat = {
  id: string;
  prenom: string;
  nom: string;
  initiales: string;
  titre: 'Avocat' | 'Avocate';
  specialiste: string[]; // titre publié par l'annuaire [A], deux matières au plus
};

export const avocats: Avocat[] = [
  { id: 'versailles', prenom: 'Philippe', nom: 'Versailles', initiales: 'PV', titre: 'Avocat', specialiste: ['Droit du travail', 'Droit de la sécurité sociale'] },
  { id: 'caruso', prenom: 'Aurélie', nom: 'Caruso', initiales: 'AC', titre: 'Avocate', specialiste: [] },
  { id: 'willems', prenom: 'Manon', nom: 'Willems', initiales: 'MW', titre: 'Avocate', specialiste: [] },
];

export type Matiere = {
  id: string;
  nom: string; // libellé officiel de l'annuaire [A]
  court: string;
  avocat: string;
  info: string; // information générale de droit belge, pas un engagement du cabinet
};

export const matieres: Matiere[] = [
  { id: 'travail', nom: 'Droit du travail', court: 'Travail', avocat: 'versailles',
    info: 'Les relations entre un travailleur et un employeur : le contrat de travail, son exécution et sa rupture. Les litiges relèvent en principe du tribunal du travail.' },
  { id: 'securite-sociale', nom: 'Droit de la sécurité sociale', court: 'Sécurité sociale', avocat: 'versailles',
    info: 'Les cotisations et les prestations sociales, par exemple le chômage, l’assurance maladie et invalidité ou les pensions. Ici aussi, le juge compétent est en principe le tribunal du travail.' },
  { id: 'jeunesse', nom: 'Droit de la jeunesse', court: 'Jeunesse', avocat: 'versailles',
    info: 'Les règles propres aux mineurs, notamment l’aide et la protection de la jeunesse. Le tribunal de la famille et de la jeunesse en connaît.' },
  { id: 'urbanisme', nom: 'Droit de l’urbanisme et de l’environnement', court: 'Urbanisme et environnement', avocat: 'versailles',
    info: 'Les permis d’urbanisme et d’environnement, les infractions en la matière et les recours contre les décisions de l’administration.' },
  { id: 'baux', nom: 'Baux à loyer et baux commerciaux', court: 'Baux', avocat: 'versailles',
    info: 'La location d’un logement ou d’un local commercial : loyer, état des lieux, congé. Les litiges de bail relèvent en principe du juge de paix.' },
  { id: 'famille', nom: 'Droit de la famille', court: 'Famille', avocat: 'caruso',
    info: 'Mariage, cohabitation, séparation, divorce, hébergement des enfants et contributions alimentaires. Ces litiges relèvent en principe du tribunal de la famille.' },
  { id: 'etrangers', nom: 'Droit des étrangers', court: 'Étrangers', avocat: 'caruso',
    info: 'L’entrée et le séjour en Belgique, le regroupement familial, la protection internationale et l’éloignement.' },
];

export const avocatDe = (id: string) => avocats.find((a) => a.id === id)!;
export const matieresDe = (id: string) => matieres.filter((m) => m.avocat === id);
