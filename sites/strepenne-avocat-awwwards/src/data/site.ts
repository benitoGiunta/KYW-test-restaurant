// Contenu : uniquement data/avocats/strepenne-avocat/ (donnees.json, dossier.md, site-actuel/).
// Sources : [site] https://strepenne.be (accueil, capture du 25/12/2026) ; [annuaire] fiche AVOCATS.BE de
// Laurent Strepenne (https://avocats.be/trouver-une-avocate?name=strepenne) ; [BCE] 0894.877.953.

export const cabinet = {
  nom: 'Laurent Strepenne', // [site]
  titre: 'Avocat fiscaliste', // [site]
  nomPublic: 'Laurent Strepenne, avocat fiscaliste', // [site] (sans tiret)
  societe: 'LAURENT STREPENNE SRL', // [BCE]
  rue: 'Rue Léanne\u00a096', // [BCE] et carte du [site]
  ville: '5000\u00a0Namur',
  adresse: 'Rue Léanne\u00a096, 5000\u00a0Namur',
  carteUrl: 'https://www.openstreetmap.org/search?query=Rue%20L%C3%A9anne%2096%2C%205000%20Namur',
  tel: { aff: '+32\u00a081\u00a024\u00a019\u00a094', href: 'tel:+3281241994' }, // [site]
  mobile: { aff: '+32\u00a0477\u00a098\u00a003\u00a058', href: 'tel:+32477980358' }, // [site], [annuaire]
  email: 'ls@strepenne.be', // [site]
  slogan: 'Vivre votre fiscalité sereinement\u00a0!', // [site]
  // [site] « Je mets mon expertise et mon réseau à votre service… », attribuée et passée à la troisième personne (sans « expertise »).
  presentation: 'Me\u00a0Strepenne se met à votre service pour que vous puissiez vivre sereinement votre fiscalité et vous concentrer pleinement sur vos activités\u00a0: leur pérennité et leur développement.',
  barreau: 'Barreau de Bruxelles (Francophone)', // [annuaire], libellé exact
  langue: 'Français', // [annuaire]
  bce: '0894.877.953', // [BCE]
  tva: 'BE\u00a00894\u00a0877\u00a0953', // [site]
};

// [annuaire] « matière préférentielle » pour Laurent Strepenne, libellés exacts.
// `repere` : information générale de droit belge, sans engagement du cabinet.
export const matieres = [
  { id: 'impots-directs', nom: 'Impôts directs', repere: 'Les impôts directs portent sur les revenus. En Belgique, il s’agit notamment de l’impôt des personnes physiques et de l’impôt des sociétés.' },
  { id: 'impots-indirects', nom: 'Impôts indirects', repere: 'Les impôts indirects portent sur des opérations ou des dépenses, notamment la taxe sur la valeur ajoutée (TVA) et les droits d’enregistrement.' },
  { id: 'droit-des-societes', nom: 'Droit des sociétés', repere: 'Le droit des sociétés règle la constitution d’une société, son fonctionnement, sa transformation et sa dissolution. En Belgique, le texte principal est le Code des sociétés et des associations.' },
  { id: 'contrats-distribution', nom: 'Droit des contrats et de la distribution', repere: 'Le droit des contrats règle la formation, l’exécution et la fin des conventions. Le droit de la distribution porte sur les accords par lesquels des produits ou des services sont commercialisés par un tiers, comme un distributeur ou un franchisé.' },
  { id: 'concurrence-consommation', nom: 'Droit de la concurrence, des pratiques du commerce et de la consommation', repere: 'Ce droit encadre le comportement des entreprises sur le marché et leurs pratiques à l’égard des autres entreprises et des consommateurs. En Belgique, une grande partie de ces règles figure dans le Code de droit économique.' },
];

// [site] « Secteurs d’activité » (ce ne sont pas des matières).
export const secteurs = ['Public et non-marchand', 'Immobilier', 'Commerce intérieur', 'Commerce international'];
export const secteursPhrase = `${[secteurs[0], ...secteurs.slice(1).map((s) => s.toLowerCase())].join(', ')}.`;
