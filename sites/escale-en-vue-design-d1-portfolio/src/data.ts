// Faits tirés de data/restaurants/escale-en-vue/donnees.json (seule source autorisée).
export const resto = {
  nom: 'Escale en Vue !',
  baseline: 'Terrasse et restaurant saisonniers, cuisine fraîcheur créative, familiale, locale',
  adresse: { rue: 'Rue de la Rêche-Terre', numero: '21', cp: '5100', commune: 'Dave (Namur)' },
  geo: { lat: 50.413908, lon: 4.89467 },
  telephone: '0493 46 79 71',
  telHref: 'tel:+32493467971',
  email: 'info@escale-en-vue.be',
  facebook: 'https://facebook.com/escale.en.vue/',
  instagram: 'https://www.instagram.com/escale_en_vue/',
  // Saison 2026 du 19 juin au 6 septembre ; terrasse uniquement ; saison terminée.
  saison: { annee: '2026', debut: '19\u00a0juin', fin: '6\u00a0septembre' },
  horaires: [
    { jour: 'Lundi', h: null },
    { jour: 'Mardi', h: null },
    { jour: 'Mercredi', h: null },
    { jour: 'Jeudi', h: ['17:30', '20:30'] },
    { jour: 'Vendredi', h: ['17:30', '21:30'] },
    { jour: 'Samedi', h: ['11:30', '21:30'] },
    { jour: 'Dimanche', h: ['11:30', '17:00'] },
  ] as { jour: string; h: [string, string] | null }[],
};

export const adresseLigne = `${resto.adresse.rue} ${resto.adresse.numero}, ${resto.adresse.cp} ${resto.adresse.commune}`;
export const osm = `https://www.openstreetmap.org/?mlat=${resto.geo.lat}&mlon=${resto.geo.lon}#map=16/${resto.geo.lat}/${resto.geo.lon}`;
