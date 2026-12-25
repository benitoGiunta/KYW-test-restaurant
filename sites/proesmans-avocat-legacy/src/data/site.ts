// Tout vient de data/avocats/proesmans-avocat/ (site du cabinet, annuaire AVOCATS.BE, BCE).
const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const u = (p = '') => base + p.replace(/^\//, '');
const n = '\u00a0';

export const site = {
  nom: 'Proesmans Avocats',
  rue: 'Rue des Cognassiers 1',
  ville: '5020 Namur (Vedrin)',
  tel: '0497/38.34.85',
  telHref: 'tel:+32497383485',
  email: 'secretariat@proesavo.com',
  itineraire: 'https://www.openstreetmap.org/search?query=Rue%20des%20Cognassiers%201%2C%205020%20Namur',
};

export const liens = {
  code: 'https://avocats.be/deontologie',
  aide: 'https://avocats.be/aide-juridique',
  annuaire: 'https://avocats.be/trouver-une-avocate',
  ccby: 'https://creativecommons.org/licenses/by-nd/3.0/deed.fr',
  lucnix: 'http://www.lucnix.be/',
};

export const nav = [
  { id: 'cabinet', label: 'Le cabinet' },
  { id: 'matieres', label: 'Matières' },
  { id: 'avocat', label: 'Avocat' },
  { id: 'services', label: 'Solutions' },
  { id: 'honoraires', label: 'Honoraires' },
  { id: 'contact', label: 'Contact' },
];

export const groupes = [
  {
    id: 'entreprise',
    titre: 'L’entreprise et la vie professionnelle',
    intro: `L’avocat accompagne votre entreprise au quotidien. Ses missions comprennent${n}:`,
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
    titre: 'La famille et la vie quotidienne',
    intro: `La pratique en droit familial porte sur les matières suivantes${n}:`,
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

export const avocat = {
  nom: 'Me Jean Proesmans',
  titre: 'Avocat associé',
  barreau: 'Barreau de Namur-Dinant',
  depuis: '2002',
  formation: 'D.E.S. en Droit et Gestion des Technologies de l’Information et de la Communication (DGTIC)',
  langues: 'Français et néerlandais',
  email: 'jean.proesmans@proesavo.com',
  matieres: ['Droit commercial', 'Droit du travail et droit social', 'RGPD'],
  preferentielles: [
    'Droit de la construction',
    'Droit des sociétés',
    'Droit de la concurrence, des pratiques du commerce et de la consommation',
    'Droits intellectuels',
    'Droit de l’informatique',
  ],
};

// Matières de la seule fiche de Me Proesmans (site du cabinet et annuaire) : jamais les groupes « entreprise » ou « famille ».
export const matieresAvocat = [...avocat.matieres, ...avocat.preferentielles];

export const solutions = [
  { titre: 'Récupération de créances', texte: 'Confiez-nous vos impayés. Nous pratiquons le recouvrement sur toute la Belgique.' },
  { titre: 'Médiation', texte: 'La médiation fait partie des solutions proposées par le cabinet. Un tiers indépendant et neutre aide les parties à chercher elles-mêmes un accord.' },
  { titre: 'Réorganisation judiciaire', texte: 'La procédure de réorganisation judiciaire (PRJ) vise à préserver, sous le contrôle du tribunal, la continuité de tout ou partie des actifs ou des activités d’une entreprise en difficulté.' },
  { titre: 'Service de remplacement pour les confrères', texte: 'Nous assurons à l’attention de nos confrères de barreaux extérieurs un service de remplacement pour audiences ou dépôts d’actes de procédure devant les juridictions namuroises.' },
];
