// Données pratiques, toutes issues de data/restaurants/maison-des-desserts (donnees.json, dossier.md).
export const maison = {
  nom: 'La Maison des Desserts',
  rue: 'Rue Haute Marcelle 17',
  ville: '5000 Namur',
  tel: '081 22 74 51',
  telHref: 'tel:+3281227451',
  email: 'info@mddnam.be',
  boutique: 'https://shop.lamaisondesdesserts.be',
  siteActuel: 'https://lamaisondesdesserts.be',
  facebook: 'https://www.facebook.com/p/La-maison-des-desserts-100089286496824/',
  instagram: 'https://www.instagram.com/lamaisondesdesserts/',
  carteOsm: 'https://www.openstreetmap.org/?mlat=50.4669&mlon=4.8675#map=18/50.4669/4.8675',
};

// Index 0 = dimanche (Date.getDay()).
export const horaires = [
  { jour: 'Dimanche', h: null },
  { jour: 'Lundi', h: null },
  { jour: 'Mardi', h: [8, 18] },
  { jour: 'Mercredi', h: [8, 18] },
  { jour: 'Jeudi', h: [8, 18] },
  { jour: 'Vendredi', h: [8, 18] },
  { jour: 'Samedi', h: [8, 18] },
];
// Ordre d'affichage : lundi → dimanche.
export const semaine = [1, 2, 3, 4, 5, 6, 0].map((i) => ({ ...horaires[i], index: i }));
