// Faits du cabinet uniquement : data/avocats/strepenne-avocat/donnees.json et dossier.md.
export const site = {
  cabinet: {
    nom: 'Laurent Strepenne, avocat',
    nom_court: 'Laurent Strepenne',
    titre: 'Avocat fiscaliste',
    raison_sociale: 'LAURENT STREPENNE SRL',
    forme: 'Société à responsabilité limitée (SRL)',
    bce: '0894.877.953',
    tva: 'BE 0894 877 953',
    barreau: 'Barreau de Bruxelles (Francophone)',
    accroche: 'Vivre votre fiscalité sereinement !',
    presentation: 'Je mets mon réseau à votre service pour que vous puissiez vous concentrer sur vos activités\u00a0: leur pérennité et leur développement.',
    invitation: 'Une question, besoin d’un conseil\u00a0? Contactez-moi.',
    adresse: { rue: 'Rue Léanne 96', cp: '5000', commune: 'Namur' },
    telephone: '+32 81 24 19 94',
    mobile: '+32 477 98 03 58',
    email: 'ls@strepenne.be',
    langues: ['Français'],
  },
  // Matières préférentielles de la fiche annuaire, dans son ordre.
  matieres: [
    { id: 'societes', nom: 'Droit des sociétés' },
    { id: 'contrats-distribution', nom: 'Droit des contrats et de la distribution' },
    { id: 'concurrence-consommation', nom: 'Droit de la concurrence, des pratiques du commerce et de la consommation' },
    { id: 'impots-directs', nom: 'Impôts directs' },
    { id: 'impots-indirects', nom: 'Impôts indirects' },
  ],
  // Secteurs d'activité publiés par le cabinet (ce ne sont pas des matières).
  secteurs: ['Public et non-marchand', 'Immobilier', 'Commerce intérieur', 'Commerce international'],
  mentions: {
    ordre: 'Barreau de Bruxelles (Francophone)',
    deontologie_url: 'https://avocats.be/deontologie',
  },
};

/** Les deux voies de la fourche : information générale de droit belge, sans chiffre ni engagement. */
export const voies = [
  {
    id: 'impots-directs',
    nom: 'Impôts directs',
    info: 'En Belgique, l’impôt des personnes physiques et l’impôt des sociétés sont des impôts directs\u00a0: ils sont établis sur les revenus.',
  },
  {
    id: 'impots-indirects',
    nom: 'Impôts indirects',
    info: 'La taxe sur la valeur ajoutée (TVA) est un impôt indirect\u00a0: elle porte sur des opérations, notamment les livraisons de biens et les prestations de services.',
  },
];

export const description = `${site.cabinet.nom} fiscaliste, ${site.cabinet.adresse.rue} à ${site.cabinet.adresse.commune}\u00a0: impôts directs, impôts indirects, droit des sociétés.`;
export const adresseLigne = () => `${site.cabinet.adresse.rue}, ${site.cabinet.adresse.cp} ${site.cabinet.adresse.commune}`;
export const telHref = (n: string = site.cabinet.telephone) => `tel:${n.replace(/[^+\d]/g, '')}`;
