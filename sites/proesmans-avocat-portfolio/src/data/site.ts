// Données de Proesmans Avocats. Source unique : data/avocats/proesmans-avocat/ (donnees.json, dossier.md).
// Aucun contenu inventé : un fait non publié n'a pas de champ.

export const cabinet = {
  nom: 'Proesmans Avocats',
  marque: 'Proesmans',
  sousTitre: 'Cabinet d’avocats à Namur',
  barreau: 'Namur-Dinant',
  adresse: { rue: 'Rue des Cognassiers 1', cp: '5020', commune: 'Namur (Vedrin)' },
  telephone: '0497/38.34.85',
  email: 'secretariat@proesavo.com',
  accroche: 'Un avocat, c’est quelqu’un qu’il vaut mieux voir avant pour éviter les ennuis après\u00a0!',
  presentation:
    'Situé à Namur, le cabinet œuvre dans différents domaines du droit depuis 2002. Il couvre une grande partie des matières de la vie familiale, professionnelle et privée, ainsi que la vie économique et sociale des entreprises, notamment celles de la région de Namur.',
  mandat:
    'Nos relations avec le client sont définies par un mandat écrit qui contient une description de la mission confiée par le client ainsi que le taux des frais et prestations qui seront appliqués dans le cadre de la gestion du dossier.',
  formation:
    'Le droit belge évolue constamment. Le cabinet porte une attention particulière à la formation continue et à la mise à jour de ses méthodes de travail, de sa documentation, de son équipement et de sa technologie.',
};

export const avocat = {
  nom: 'Jean Proesmans',
  role: 'Avocat associé',
  barreau: 'Avocat au barreau de Namur-Dinant',
  depuis: 2002,
  email: 'jean.proesmans@proesavo.com',
  formation: 'D.E.S. en Droit et Gestion des Technologies de l’Information et de la Communication (DGTIC)',
  langues: 'Français et néerlandais',
  matieres: ['Droit commercial', 'Droit du travail et droit social', 'RGPD'],
  preferentielles: [
    'Droit de la construction',
    'Droit des sociétés',
    'Droit de la concurrence, des pratiques du commerce et de la consommation',
    'Droits intellectuels',
    'Droit de l’informatique',
  ],
  aide: 'Accepte l’aide juridique',
};

export const bce = [
  { nom: 'Jean Proesmans', numero: '0831.822.312' },
];

export type Public = 'particulier' | 'entreprise';
export const publics: Public[] = ['particulier', 'entreprise'];

export const portes: Record<Public, {
  slug: string; titre: string; libelle: string; cote: string; renvoi: string; intro: string; apercu: string[]; situations: string[];
}> = {
  particulier: {
    slug: 'particuliers',
    titre: 'La famille et la vie quotidienne',
    libelle: 'Famille',
    cote: 'Voir le droit familial',
    renvoi: 'famille et vie quotidienne',
    intro: 'La pratique en droit familial porte sur les matières suivantes.',
    apercu: ['Divorce et séparation', 'Hébergement', 'Successions'],
    situations: [
      'Divorce et séparation', 'Conciliation', 'Négociation et représentation devant les tribunaux',
      'Liquidation du régime matrimonial', 'Contribution alimentaire', 'Hébergement',
      'Droit aux relations personnelles', 'Filiation et adoption', 'Protection judiciaire', 'Successions',
    ],
  },
  entreprise: {
    slug: 'entreprises',
    titre: 'L’entreprise et la vie professionnelle',
    libelle: 'Entreprise',
    cote: 'Voir le droit des entreprises',
    renvoi: 'entreprise et vie professionnelle',
    intro: 'Un avocat est un partenaire au quotidien de votre entreprise. Ses missions sont multiples.',
    apercu: ['Sociétés', 'Contrats', 'Récupération de créances'],
    situations: [
      'Création, cession et transmission (vente de fonds, prise de contrôle)',
      'Rédaction d’actes (baux commerciaux, ventes, contrats)', 'Exclusion d’un associé', 'Prise de participations',
      'Dissolution de sociétés', 'Réorganisations judiciaires (PRJ)', 'Récupération de créances',
      'Mise en place de plans de redressement', 'Assistance et consultation juridiques',
    ],
  },
};
export const autre = (p: Public): Public => (p === 'particulier' ? 'entreprise' : 'particulier');

export const solutions = [
  { id: 'recouvrement', nom: 'Recouvrement de créances', texte: 'Confiez-nous vos impayés. Nous pratiquons le recouvrement sur toute la Belgique.' },
  { id: 'mediation', nom: 'Médiation', texte: 'Devant l’insatisfaction grandissante quant au fonctionnement de la machine judiciaire, des «\u00a0techniques\u00a0» pour résoudre les conflits sont remises au goût du jour.' },
  { id: 'reorganisation', nom: 'Réorganisation judiciaire', texte: 'Le cabinet intervient dans les réorganisations judiciaires (PRJ) et la mise en place de plans de redressement.' },
  { id: 'remplacement', nom: 'Service de remplacement', texte: 'Nous assurons à l’attention de nos confrères de barreaux extérieurs un service de remplacement pour audiences ou dépôts d’actes de procédure devant les juridictions namuroises.' },
];

// Sur la ligne de partage : les solutions que le site du cabinet ne range d'aucun côté, phrases entières.
export const communes = solutions.filter((s) => s.id === 'recouvrement' || s.id === 'mediation');
export const autresSolutions = solutions.filter((s) => !communes.includes(s));

export const matieresFormulaire: { nom: string; publics: Public[] }[] = [
  { nom: 'Droit de la famille', publics: ['particulier'] },
  { nom: 'Droit commercial et sociétés', publics: ['entreprise'] },
  { nom: 'Droit du travail et droit social', publics: ['particulier', 'entreprise'] },
  { nom: 'RGPD et droit de l’informatique', publics: ['entreprise'] },
  { nom: 'Droit de la construction', publics: ['particulier', 'entreprise'] },
  { nom: 'Récupération de créances', publics: ['particulier', 'entreprise'] },
  { nom: 'Autre ou je ne sais pas', publics: ['particulier', 'entreprise'] },
];

export const photos = {
  portrait: { src: '/photos/jean-proesmans.webp', largeur: 696, hauteur: 1044 },
  citadelle: { src: '/photos/citadelle-namur.webp', largeur: 1600, hauteur: 1065 },
  nuit: { src: '/photos/namur-de-nuit.webp', largeur: 1600, hauteur: 970 },
};

export const liens = {
  deontologie: 'https://avocats.be/deontologie',
  aide: 'https://avocats.be/aide-juridique',
  annuaire: 'https://avocats.be/trouver-une-avocate',
};

export const description = `${cabinet.nom}, cabinet d’avocats à Namur\u00a0: famille, entreprise, droit commercial, social, construction, sociétés et RGPD.`;
export const adresseLigne = () => `${cabinet.adresse.rue}, ${cabinet.adresse.cp} ${cabinet.adresse.commune}`;
export const telHref = () => `tel:+32${cabinet.telephone.replace(/\D/g, '').slice(1)}`;
export const itineraire = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(adresseLigne())}`;
export const pageFormulaire = '/exposer-votre-situation/';
