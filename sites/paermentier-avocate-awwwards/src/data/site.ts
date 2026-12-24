// Source [S] : https://mathieulamiroy.wixsite.com/paermentier-avocate (consulté le 24/12/2026)
// Source [BCE] : kbopub.economie.fgov.be. Voir data/avocats/paermentier-avocate/{dossier.md,donnees.json}.
export const cabinet = {
  nom: 'Christine Paermentier & Aline Comps', // [S]
  rue: 'Place du Malpas 21', cp: '5020', commune: 'Malonne', ville: 'Namur', // [S], [BCE]
  tel: '0476/53 46 94', telHref: 'tel:+32476534694', // [S]
  fax: '081/44 40 51', // [S]
  rdv: 'Consultation uniquement sur rendez-vous.', // [S]
  plan: 'https://www.openstreetmap.org/search?query=Place%20du%20Malpas%2021%2C%205020%20Malonne',
};

export const avocates = [
  { id: 'christine-paermentier', prenom: 'Christine', nom: 'Paermentier', depuis: '1999', ton: 'turquoise' }, // [S]
  { id: 'aline-comps', prenom: 'Aline', nom: 'Comps', depuis: '2014', ton: 'prune' }, // [S]
] as const;

// Noms des matières : [S]. « info » : information générale de droit belge, pas un texte du cabinet.
export const matieres = [
  { id: 'droit-civil', nom: 'Droit civil', qui: 'christine-paermentier',
    info: 'Le droit civil règle les relations entre personnes : contrats, propriété, responsabilité, successions.' },
  { id: 'droit-de-la-famille', nom: 'Droit de la famille', qui: 'christine-paermentier',
    info: 'Mariage, cohabitation, séparation, divorce, filiation, autorité parentale, contributions alimentaires : ces questions relèvent pour une large part du tribunal de la famille.' },
  { id: 'gestion-des-conflits', nom: 'Gestion des conflits', qui: 'christine-paermentier',
    info: 'Un différend peut se régler par la discussion entre les parties, par la conciliation ou, si nécessaire, devant le juge.' },
  { id: 'reglement-collectif-de-dettes', nom: 'Règlement collectif de dettes', qui: 'christine-paermentier',
    info: 'C’est une procédure devant le tribunal du travail pour les personnes surendettées qui n’ont pas la qualité d’entreprise. Le tribunal désigne un médiateur de dettes, chargé d’établir un plan de règlement.' },
  { id: 'administrateur-de-biens', nom: 'Administrateur de biens', qui: 'christine-paermentier',
    info: 'Lorsque l’état de santé d’une personne majeure, ou sa prodigalité, l’empêche de gérer ses biens, le juge de paix peut désigner un administrateur chargé de les gérer.' },
  { id: 'droit-penal', nom: 'Droit pénal', qui: 'aline-comps',
    info: 'Le droit pénal définit les infractions et les peines. Un avocat peut assister une personne soupçonnée comme une victime, de l’audition par la police jusqu’au jugement.' },
] as const;

export const avocate = (id: string) => avocates.find((a) => a.id === id)!;

export const honoraires = null; // non publiés

export const mentions = { // [BCE]
  entreprises: [
    { nom: 'Avocat Christine Paermentier, SRL', bce: '0818.325.553', siege: null },
    { nom: 'Aline Comps Avocat, SRL', bce: '0719.421.086', siege: 'Rue de Saint-Denis 7, 5080 La Bruyère' },
  ],
  deontologie: 'https://avocats.be/deontologie',
};
