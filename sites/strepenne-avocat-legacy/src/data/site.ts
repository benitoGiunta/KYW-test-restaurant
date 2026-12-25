// Faits tirés de data/avocats/strepenne-avocat/ (donnees.json, dossier.md) : rien d'ajouté.
const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const u = (p = '') => base + p.replace(/^\//, '');

export const cabinet = {
  nom: 'Laurent Strepenne',
  titre: 'Avocat fiscaliste',
  societe: 'LAURENT STREPENNE SRL',
  bce: '0894.877.953',
  tva: 'BE\u00a00894\u00a0877\u00a0953',
  barreau: 'Barreau de Bruxelles (Francophone)',
  langue: 'français',
  rue: 'Rue Léanne 96',
  cp: '5000',
  commune: 'Namur',
  email: 'ls@strepenne.be',
  itineraire: 'https://www.google.com/maps/search/?api=1&query=Rue+L%C3%A9anne+96%2C+5000+Namur',
};

export const fixe = { libelle: 'Téléphone', txt: '+32\u00a081\u00a024\u00a019\u00a094', href: 'tel:+3281241994' };
export const mobile = { libelle: 'Mobile', txt: '+32\u00a0477\u00a098\u00a003\u00a058', href: 'tel:+32477980358' };
export const mailto = `mailto:${cabinet.email}`;

/** Annuaire AVOCATS.BE, fiche de Laurent Strepenne : « matière préférentielle ». */
export const matieres = [
  'Droit des sociétés',
  'Droit des contrats et de la distribution',
  'Droit de la concurrence, des pratiques du commerce et de la consommation',
  'Impôts directs',
  'Impôts indirects',
];

/** Site du cabinet, « Secteurs d’activité » (des secteurs, pas des matières). */
export const secteurs = ['Public et non-marchand', 'Immobilier', 'Commerce intérieur', 'Commerce international'];
