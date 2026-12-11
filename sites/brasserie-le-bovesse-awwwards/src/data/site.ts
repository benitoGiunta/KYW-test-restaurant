// Contenu de la Brasserie Le Bovesse (variante « La buée »). Sources : data/restaurants/brasserie-le-bovesse/ (donnees.json, dossier.md, site-actuel/).
// Hypothèses : (1) adresse d'exploitation = Avenue Gouverneur Bovesse 4F, 5100 Namur (Jambes), PAS le siège BCE de restaurants.json ;
// (2) horaires du site officiel (Schlouk Map : 9 h à 23 h 30 ; Cirkwi : 8 h à 24 h, à confirmer) ; (3) GPS approximatif (milieu de rue) ;
// (4) aucune histoire, aucun chef, aucune équipe, aucun avis, aucune presse : rien n'est inventé, les sections correspondantes n'existent pas ;
// (5) accès, parking, à emporter : inconnus, signalés comme à confirmer. Aucun élément `placeholder` n'est publié comme réel.
export const site = {
  nom: 'Brasserie Le Bovesse',
  court: 'Le Bovesse',
  sousTitre: 'Brasserie-restaurant à Namur',
  description: 'Brasserie-restaurant au cœur de Jambes, à Namur : grande terrasse, véranda couverte et carte de brasserie complète, ouverts dès 9 h et jusqu’à 23 h.',
  adresse: { rue: 'Avenue Gouverneur Bovesse', numero: '4F', cp: '5100', commune: 'Namur (Jambes)', pays: 'BE' },
  geo: { lat: 50.4601, lon: 4.8761 }, // centre de l'avenue (Nominatim), numéro 4F non localisé : à confirmer
  telephoneHref: 'tel:+3281307665',
  telephoneIntl: '+32 81 30 76 65',
  telephoneLisible: '081 30 76 65',
  email: 'info@lebovesse.be',
  reservationUrl: 'https://bookings.zenchef.com/results?rid=379188&pid=1001',
  planUrl: 'https://www.openstreetmap.org/?mlat=50.4601&mlon=4.8761#map=17/50.4601/4.8761',
  siteClient: 'https://www.lebovesse.be',
  reseaux: [
    { nom: 'Instagram', url: 'https://www.instagram.com/brasserie_le_bovesse' },
    { nom: 'Facebook', url: 'https://facebook.com/share/fCbo5gZumvKbTyEx/' },
  ],
  couverts: 100,
} as const;

/** Horaires (site officiel) : ouvre et ferme en heures décimales (24 = minuit). */
export const horaires = [
  { jour: 'Lundi', o: 9, f: 23 },
  { jour: 'Mardi', o: 9, f: 23 },
  { jour: 'Mercredi', o: 9, f: 23 },
  { jour: 'Jeudi', o: 9, f: 23 },
  { jour: 'Vendredi', o: 9, f: 24 },
  { jour: 'Samedi', o: 9, f: 24 },
  { jour: 'Dimanche', o: 9, f: 23 },
] as const;
export const heure = (h: number) => (h === 24 ? 'minuit' : `${h} h`);
export const ouvertureJsonLd = [
  { dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Sunday'], opens: '09:00', closes: '23:00' },
  { dayOfWeek: ['Friday', 'Saturday'], opens: '09:00', closes: '23:59' },
];

export const menuNoel = {
  nom: 'Menu de Noël',
  prix: 55,
  lignes: [
    'Kir ou apéritif maison',
    'Terrine de marcassin, confiture d’oignons et toasts grillés',
    'Brochettes de biche sauce poivre vert, légumes et gratin dauphinois',
    'Bûche de Noël',
    'Café ou thé offert par la maison',
  ],
};
export const specialites = [
  'Mix grill spécial Bovesse, à partager à deux ou à quatre',
  'Moules Jumbo en saison',
  'Escalope maison au poivre vert et champignons crème',
  'Hamburger d’agneau',
  'Gibier en saison : marcassin, faisan, biche',
];
