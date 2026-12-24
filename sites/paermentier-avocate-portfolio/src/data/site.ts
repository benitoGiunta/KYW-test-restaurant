// Contenu : data/avocats/paermentier-avocate/ (donnees.json, dossier.md). Rien d'autre : un fait non publié est absent.
// Les textes `info` sont des informations générales de droit belge, pas des engagements du cabinet.

export const site = {
  cabinet: {
    nom: 'Christine Paermentier & Aline Comps',
    adresse: { rue: 'Place du Malpas 21', cp: '5020', commune: 'Malonne', ville: 'Namur' },
    telephone: '0476/53 46 94',
    fax: '081/44 40 51',
    rendez_vous: 'Consultation uniquement sur rendez-vous.',
  },
  structures: [
    { nom: 'Avocat Christine Paermentier', forme: 'SRL', bce: '0818.325.553', siege: null as string | null },
    { nom: 'Aline Comps Avocat', forme: 'SRL', bce: '0719.421.086', siege: 'Rue de Saint-Denis (Rhisnes) 7, 5080 La Bruyère' },
  ],
  deontologie_url: 'https://avocats.be/deontologie',
};

export const avocates = [
  { id: 'christine-paermentier', nom: 'Christine Paermentier', nomCourt: 'Me Paermentier', initiales: 'CP', depuis: 1999 },
  { id: 'aline-comps', nom: 'Aline Comps', nomCourt: 'Me Comps', initiales: 'AC', depuis: 2014 },
];

export const matieres = [
  {
    id: 'droit-civil', nom: 'Droit civil', court: 'Civil', avocate: 'christine-paermentier',
    info: 'Le droit civil règle les rapports entre les personnes : contrats, biens, responsabilité.',
  },
  {
    id: 'droit-de-la-famille', nom: 'Droit de la famille', court: 'Famille', avocate: 'christine-paermentier',
    info: 'Le droit de la famille traite notamment du mariage, de la cohabitation légale, de la séparation, de la filiation et des pensions alimentaires.',
  },
  {
    id: 'gestion-des-conflits', nom: 'Gestion des conflits', court: 'Conflits', avocate: 'christine-paermentier',
    info: 'Un conflit peut se terminer par un accord entre les personnes ou par une décision de justice.',
  },
  {
    id: 'reglement-collectif-de-dettes', nom: 'Règlement collectif de dettes', court: 'Dettes', avocate: 'christine-paermentier',
    info: 'Le règlement collectif de dettes est une procédure menée devant le tribunal du travail pour une personne physique, hors entreprise, qui n’est durablement plus en état de payer ses dettes.',
  },
  {
    id: 'administrateur-de-biens', nom: 'Administrateur de biens', court: 'Biens', avocate: 'christine-paermentier',
    info: 'Le juge de paix peut désigner un administrateur pour gérer les biens d’une personne qui n’est plus en état de le faire elle-même.',
  },
  {
    id: 'droit-penal', nom: 'Droit pénal', court: 'Pénal', avocate: 'aline-comps',
    info: 'Le droit pénal concerne les infractions et leurs peines. La personne poursuivie comme la victime peuvent être assistées par un avocat.',
  },
];

/** Information générale sur les honoraires (le cabinet ne publie ni méthode ni montant). */
export const honoraires = [
  'Dès le premier rendez-vous, l’avocat informe son client de la méthode de calcul de ses honoraires, frais et débours.',
  'Une assurance de protection juridique peut prendre en charge une partie des frais : vérifiez vos contrats.',
  'L’aide juridique existe aussi, sous conditions. Renseignez-vous auprès du Bureau d’aide juridique.',
];

export const description = `${site.cabinet.nom}, avocates à ${site.cabinet.adresse.commune} (${site.cabinet.adresse.ville}). Droit civil, famille, dettes, pénal. Sur rendez-vous.`;
export const adresseLigne = () => `${site.cabinet.adresse.rue}, ${site.cabinet.adresse.cp} ${site.cabinet.adresse.commune}`;
export const telHref = () => `tel:+32${site.cabinet.telephone.replace(/\D/g, '').slice(1)}`;
