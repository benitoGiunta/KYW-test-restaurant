/* Oh Happy Food : contenu. Sources : data/restaurants/oh-happy-food/{dossier.md,donnees.json}.
   HYPOTHESES (aucune question posee) :
   - Oh Happy Food n'est PAS un restaurant (animatrice culinaire, ateliers, teambuilding, stages enfants, traiteur). La maquette
     reinterprete le gabarit : « carte » devient « ateliers » (/ateliers/), « histoire » devient « a propos » (/a-propos/),
     « reservation » devient « demande de date » (/reservation/), sans salle, sans horaires, sans prix de plats.
   - Horaires : inconnus, donc absents (« sur reservation »). Aucun avis, aucune note, aucun reseau social propre.
   - E-mail : donnees.json (gwen.evrard@gmail.com) ; le site actuel affiche aussi gwen@ohhappyfood.be : divergence a confirmer.
   - Seul prix reel : teambuilding des 75 EUR HTVA par personne. Rien d'autre n'est chiffre.
   - Noms des partenaires lus sur des logos du site actuel : a confirmer (champ `aConfirmer`). */
export const site = {
  nom: 'Oh Happy Food',
  baseline: 'Cuisine douce, saine et gourmande',
  baselineAConfirmer: true,
  description: 'Ateliers culinaires, teambuilding, stages pour enfants et traiteur à Wépion, près de Namur. Cuisine de saison, saine et gourmande, avec Gwen.',
  typeCuisine: 'Cuisine santé de saison : index glycémique bas, sans gluten, sans lactose de vache, options végétariennes et vegan',
  adresse: { rue: 'Chemin de la Sablonnière', numero: '8', cp: '5100', commune: 'Wépion (Namur)', pays: 'BE' },
  telephone: '+32 498 57 73 21',
  telephoneHref: 'tel:+32498577321',
  telephoneLisible: '0498 57 73 21',
  email: 'gwen.evrard@gmail.com',
  contactUrl: 'https://oh-happy-food.odoo.com/contactus',
  planUrl: 'https://www.openstreetmap.org/search?query=Chemin%20de%20la%20Sablonni%C3%A8re%208%2C%205100%20Namur',
  siteActuel: 'https://oh-happy-food.odoo.com',
  groupeMin: 8,
  prixTeambuilding: 75,
};

export type Offre = {
  id: string; nom: string; accroche: string; texte: string; repere: string; photo: string;
  details: string[]; placeholder?: boolean;
};

export const offres: Offre[] = [
  { id: 'ateliers', nom: 'Ateliers culinaires', repere: 'Groupe privé dès 8 personnes',
    accroche: 'Un thème ou un menu en trois services, cuisinés ensemble.',
    texte: 'Gwen propose des ateliers à thème ou un menu en trois services accompagné de vins et d’eaux. Tablier et matériel sont fournis : il suffit de venir avec l’envie de cuisiner.',
    details: ['Ateliers à thème ou menu 3 services avec vins et eaux', 'Tablier et matériel fournis', 'Groupe privé dès 8 personnes'], photo: 'ustensiles' },
  { id: 'teambuilding', nom: 'Teambuilding culinaire', repere: 'Dès 75 € HTVA par personne',
    accroche: 'Une équipe, un plan de travail, un repas à finir ensemble.',
    texte: 'Un atelier de cuisine en équipe, chez vous ou à Wépion, voire à La Plante. Les formules démarrent à 75 € HTVA par personne.',
    details: ['Sur votre lieu de travail, à Wépion ou à La Plante', 'Dès 8 personnes', 'Formules à partir de 75 € HTVA par personne'], photo: 'tajine' },
  { id: 'enfants', nom: 'Ateliers enfants', repere: '6 à 12 ans, mardis après l’école',
    accroche: 'Les mains dans la pâte, pour de vrai.',
    texte: 'Des ateliers extrascolaires organisés pour l’asbl Les Epicurieux, pour les enfants de 6 à 12 ans, les mardis après l’école.',
    details: ['Pour l’asbl Les Epicurieux', 'Enfants de 6 à 12 ans', 'Les mardis après l’école'], photo: 'enfants' },
  { id: 'stages', nom: 'Stages pour enfants', repere: '21 et 22 décembre 2026',
    accroche: 'Cuisine de fêtes et de partage.',
    texte: 'Le prochain stage, « Cuisine de fêtes et de partage », se tient les 21 et 22 décembre 2026 pour les enfants de 6 à 12 ans.',
    details: ['21 et 22 décembre 2026', 'Enfants de 6 à 12 ans', 'Renseignements et inscription auprès de Gwen'], photo: 'tartinesEtoile' },
  { id: 'traiteur', nom: 'Service traiteur', repere: 'Formules famille et lunchs',
    accroche: 'La même cuisine, livrée à votre table.',
    texte: 'Des formules pour la famille et des lunchs d’entreprise, avec la même cuisine de saison, saine et gourmande.',
    details: ['Formules famille', 'Lunchs d’entreprise', 'Tarifs sur demande auprès de Gwen'], photo: 'saladeComposee' },
];

export const themes = ['Collations saines', 'Zéro déchet', 'Petit déjeuner équilibré', 'Menu en trois services avec vins'];

export const engagements = [
  { titre: 'De saison', texte: 'Des légumes de saison et des super-aliments, au rythme de ce qui pousse.' },
  { titre: 'Sans gaspillage', texte: 'Cuisiner pour ne rien jeter : l’anti-gaspillage fait partie de chaque atelier.' },
  { titre: 'Local et raisonné', texte: 'Une production locale et raisonnée, chaque fois que c’est possible.' },
  { titre: 'Doux pour tous', texte: 'Index glycémique bas, sans gluten, sans lactose de vache, avec des alternatives végétariennes et vegan.' },
];

export const gwen = {
  nom: 'Gwen (Gwenaëlle Evrard)',
  role: 'Fondatrice, animatrice culinaire et traiteur',
  paragraphes: [
    'Gwen est namuroise et maman de deux enfants. Elle est formée et certifiée traiteur-restaurateur, et animatrice en centre de vacances : deux métiers qui se rejoignent dans ses ateliers.',
    'Sa philosophie tient en une phrase : parce que manger, c’est la santé. Une fête, un moment de partage, le respect de soi, des autres et de la planète.',
  ],
};

export const partenaires = [
  { nom: 'Paysans Artisans', aConfirmer: true },
  { nom: 'Notre-Dame au Bois, fraises de Wépion', aConfirmer: true },
  { nom: 'Jardin animé', aConfirmer: true },
];

export const acces = [
  'Les ateliers ont lieu chez vous, à Wépion ou à La Plante, selon la formule choisie.',
  'Wépion est une section de Namur, sur la rive gauche de la Meuse.',
  'Le lieu exact et l’accès sont précisés à la confirmation de la date.',
];
