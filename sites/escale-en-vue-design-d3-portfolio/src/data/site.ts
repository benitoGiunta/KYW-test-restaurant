// Faits tirés de data/restaurants/escale-en-vue/donnees.json uniquement.
export const site = {
  nom: 'Escale en Vue !',
  baseline: 'Terrasse et restaurant saisonniers, cuisine fraîcheur créative, familiale, locale',
  adresse: { rue: 'Rue de la Rêche-Terre 21', cp: '5100', commune: 'Dave (Namur)' },
  geo: { lat: 50.413908, lon: 4.89467 },
  telephone: '0493 46 79 71',
  telHref: 'tel:+32493467971',
  email: 'info@escale-en-vue.be',
  facebook: 'https://facebook.com/escale.en.vue/',
  instagram: 'https://www.instagram.com/escale_en_vue/',
  saison: { debut: '19 juin', fin: '6 septembre', annee: '2026' },
};

export const horaires: { jour: string; heures: string | null }[] = [
  { jour: 'Lundi', heures: null },
  { jour: 'Mardi', heures: null },
  { jour: 'Mercredi', heures: null },
  { jour: 'Jeudi', heures: '17h30 – 20h30' },
  { jour: 'Vendredi', heures: '17h30 – 21h30' },
  { jour: 'Samedi', heures: '11h30 – 21h30' },
  { jour: 'Dimanche', heures: '11h30 – 17h00' },
];

export const offre = [
  { nom: 'Apéro planchette', quand: 'Du jeudi soir au dimanche midi' },
  { nom: 'Plat du jour maison', quand: 'Sur réservation, avec une variante végé' },
  { nom: 'Bières régionales et trappistes', quand: null },
  { nom: 'Softs de qualité', quand: null },
];

export const valeurs = [
  "Des produits d'artisans locaux",
  'Une cuisine fraîcheur, familiale, imparfaite',
  'Le jardin potager',
  'La coopérative Paysans-Artisans',
];

export const osm = `https://www.openstreetmap.org/?mlat=${site.geo.lat}&mlon=${site.geo.lon}#map=16/${site.geo.lat}/${site.geo.lon}`;
export const gmaps = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent('Rue de la Rêche-Terre 21, 5100 Dave')}`;
