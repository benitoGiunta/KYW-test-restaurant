// Source unique du contenu. Chaque champ vient de data/avocats/proesmans-avocat/ (donnees.json, dossier.md).
// Rien d'inventé : un fait absent du dossier n'a pas de champ.

// site : https://www.proesavo.com/index.html ; BCE (unité d'établissement) pour le téléphone
export const cabinet = {
  nom: 'Proesmans Avocats',
  rue: 'Rue des Cognassiers 1',
  cp: '5020',
  ville: 'Namur (Vedrin)',
  tel: '0497/38.34.85',
  telHref: 'tel:+32497383485',
  email: 'secretariat@proesavo.com',
  langues: ['français', 'néerlandais'],
  plan: 'https://www.openstreetmap.org/search?query=' + encodeURIComponent('Rue des Cognassiers 1, 5020 Namur'),
};

export const liens = {
  code: 'https://avocats.be/deontologie',
  aide: 'https://avocats.be/aide-juridique',
  annuaire: 'https://avocats.be/trouver-une-avocate',
};

// site, section « Bienvenue ! » (mis au singulier : un seul avocat est présenté)
export const textes = {
  presentation: 'Situé à Namur, le cabinet est multidisciplinaire et œuvre dans différents domaines du droit depuis 2002.',
  couverture: 'Cela lui permet de couvrir une grande partie des matières qui intéressent la vie de chacun (vie familiale, vie professionnelle, vie privée), ainsi que la vie économique et sociale des entreprises, notamment celles basées dans la région de Namur.',
  relations: 'Le cabinet privilégie des relations claires, saines et positives avec sa clientèle.',
  mandat: 'Les relations avec le client sont définies par un mandat écrit qui contient une description de la mission confiée par le client ainsi que le taux des frais et prestations qui seront appliqués dans le cadre de la gestion du dossier.',
  formation: 'Le droit belge évolue sans cesse. Le cabinet veille à la formation continue et tient à jour ses méthodes de travail, sa documentation, son équipement et sa technologie.',
};

// fiche « Votre avocat » du site ; annuaire AVOCATS.BE (barreau, matières préférentielles)
export const avocat = {
  nom: 'Jean Proesmans',
  titre: 'Avocat associé',
  barreau: 'barreau de Namur-Dinant',
  depuis: '2002',
  email: 'jean.proesmans@proesavo.com',
  formation: 'D.E.S. en Droit et Gestion des Technologies de l’Information et de la Communication (DGTIC)',
  langues: ['français', 'néerlandais'],
  preferentielles: [
    'Droit de la construction',
    'Droit des sociétés',
    'Droit de la concurrence, des pratiques du commerce et de la consommation',
    'Droits intellectuels',
    'Droit de l’informatique',
  ],
  autres: ['Droit commercial', 'Droit du travail et droit social', 'RGPD'],
};

// site, section des matières (deux groupes, aucune personne nommée)
export const groupes = [
  {
    id: 'entreprise',
    nom: 'L’entreprise et la vie professionnelle',
    texte: 'Les missions du cabinet auprès des entreprises.',
    situations: [
      'Création, cession et transmission (vente de fonds, prise de contrôle)',
      'Rédaction d’actes (baux commerciaux, ventes, contrats)',
      'Exclusion d’un associé',
      'Prise de participations',
      'Dissolution de sociétés',
      'Réorganisations judiciaires (PRJ)',
      'Récupération de créances',
      'Mise en place de plans de redressement',
      'Assistance et consultation juridiques',
    ],
  },
  {
    id: 'famille',
    nom: 'La famille et la vie quotidienne',
    texte: 'La pratique en droit familial porte sur les matières suivantes.',
    situations: [
      'Divorce et séparation',
      'Conciliation',
      'Négociation et représentation devant les tribunaux',
      'Liquidation du régime matrimonial',
      'Contribution alimentaire',
      'Hébergement',
      'Droit aux relations personnelles',
      'Filiation et adoption',
      'Protection judiciaire',
      'Successions',
    ],
  },
];

// site, section « Solutions »
export const solutions = [
  { nom: 'Recouvrement de créances', texte: 'Confiez-nous vos impayés. Nous pratiquons le recouvrement sur toute la Belgique.' },
  { nom: 'Médiation', texte: 'La médiation permet de chercher une solution à un conflit en dehors du tribunal.' },
  { nom: 'Service de remplacement', texte: 'Le cabinet assure à l’attention des confrères de barreaux extérieurs un service de remplacement pour audiences ou dépôts d’actes de procédure devant les juridictions namuroises.' },
];

// BCE de la personne physique présentée ; annuaire pour le barreau
export const mentions = { bce: '0831.822.312' };

// photos/index.json
export const photos = {
  portrait: { alt: 'Jean Proesmans, en veste bleue, devant un fond clair' },
  citadelle: {
    alt: 'La citadelle de Namur : tours en pierre, pont et route en lacets, la Meuse à droite',
    auteur: 'Melli Fikation',
    licence: 'CC BY-ND 3.0',
    licenceUrl: 'https://creativecommons.org/licenses/by-nd/3.0/',
  },
  nuit: { alt: 'Namur de nuit vue des hauteurs, la Meuse et ses ponts éclairés', auteur: 'Luc Viatour' },
};
