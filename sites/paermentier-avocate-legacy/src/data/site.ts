// Source : data/avocats/paermentier-avocate/{dossier.md,donnees.json} (site du cabinet et BCE, consultés le 24/12/2026).
export const cabinet = {
  nom: 'Christine Paermentier & Aline Comps',
  rue: 'Place du Malpas 21',
  cp: '5020',
  localite: 'Malonne',
  tel: '0476/53\u00a046\u00a094',
  telHref: 'tel:+32476534694',
  fax: '081/44\u00a040\u00a051',
  carte: 'https://www.google.com/maps/search/?api=1&query=Place+du+Malpas+21+5020+Malonne',
};
export const avocates = [
  { prenom: 'Christine', nom: 'Paermentier', depuis: 1999 },
  { prenom: 'Aline', nom: 'Comps', depuis: 2014 },
];
export const matieres = [
  { nom: 'Droit civil', avocate: 'Christine Paermentier', ton: 'turquoise' },
  { nom: 'Droit de la famille', avocate: 'Christine Paermentier', ton: 'turquoise' },
  { nom: 'Gestion des conflits', avocate: 'Christine Paermentier', ton: 'turquoise' },
  { nom: 'Règlement collectif de dettes', avocate: 'Christine Paermentier', ton: 'turquoise' },
  { nom: 'Administrateur de biens', avocate: 'Christine Paermentier', ton: 'turquoise' },
  { nom: 'Droit pénal', avocate: 'Aline Comps', ton: 'prune' },
];
export const societes = [
  { nom: 'AVOCAT CHRISTINE PAERMENTIER, SRL', bce: '0818.325.553', siege: 'Place du Malpas 21, 5020 Malonne' },
  { nom: 'ALINE COMPS AVOCAT, SRL', bce: '0719.421.086', siege: 'Rue de Saint-Denis (Rhisnes) 7, 5080 La Bruyère' },
];
