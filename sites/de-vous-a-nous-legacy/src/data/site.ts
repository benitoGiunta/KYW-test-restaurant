// Données réelles : data/restaurants/de-vous-a-nous/donnees.json et site-actuel/page.html.
export const base = import.meta.env.BASE_URL;
export const u = (p = '') => `${base}${p}`.replace(/\/{2,}/g, '/');

export const resto = {
  nom: 'De Vous à Nous',
  chef: 'François Duvivier',
  siteActuel: 'https://restaurantdevousanous.be',
  adresse: { rue: 'Rue de Grand Bry', numero: '42', cp: '6110', ville: 'Montigny-le-Tilleul' },
  geo: { lat: 50.3646459, lon: 4.3645572 },
  tel: '071 47 47 03',
  telHref: 'tel:+3271474703',
  email: 'restaurantdevousanous@yahoo.fr',
  facebook: 'https://www.facebook.com/pages/De-Vous-A-Nous/1677848235798758',
  restoBe: 'http://www.resto.be/restaurant/montigny-le-tilleul/6110-montigny-le-tilleul/7788-de-vous-a-nous/',
  michelin: 'https://guide.michelin.com/jp/en/hainaut/montigny-le-tilleul/restaurant/de-vous-a-nous',
  gaultmillau: 'https://be.gaultmillau.com/restaurants/de-vous-a-nous?locale=fr-BE',
  note: 'Les produits sont frais : des changements peuvent survenir dans les préparations selon la disponibilité des marchandises.',
};
export const credit = 'Photos : site du restaurant (restaurantdevousanous.be).';
export const mapsHref = `https://www.google.com/maps?q=${resto.geo.lat},${resto.geo.lon}`;

// Jours fermés : lundi, mardi, samedi midi, dimanche soir (bloc Info du site). Heures : Restaurant Guru, à confirmer.
export const horaires = [
  { jour: 'Lundi', midi: null, soir: null },
  { jour: 'Mardi', midi: null, soir: null },
  { jour: 'Mercredi', midi: '12 h 00 à 14 h 00', soir: '19 h 00 à 21 h 00' },
  { jour: 'Jeudi', midi: '12 h 00 à 14 h 00', soir: '19 h 00 à 21 h 00' },
  { jour: 'Vendredi', midi: '12 h 00 à 14 h 00', soir: '19 h 00 à 21 h 00' },
  { jour: 'Samedi', midi: null, soir: '19 h 00 à 21 h 00' },
  { jour: 'Dimanche', midi: '12 h 00 à 14 h 00', soir: null },
];

export const degustation = {
  prix: [
    { label: '1 entrée, plat, dessert', sans: '45 €', vins: '22 €' },
    { label: '2 entrées, plat, dessert', sans: '52 €', vins: '27 €' },
  ],
  cours: [
    { nom: 'Entrée', choix: [
      { t: 'Foie gras de canard au torchon maison', d: 'Chutney ananas et mangue, tuile de pain d’épices, brioche' },
      { t: 'L’œuf parfait', d: 'Topinambour crémeux et croustillant, jus de volaille corsé, noisettes torréfiées, guanciale frit' } ] },
    { nom: 'Entrée', choix: [
      { t: 'Noix de Saint-Jacques rôties', d: 'Crudités de fenouil, gel d’orange, huile d’olive « Oro Siciliano »' },
      { t: 'Ravioles ouvertes de faisan', d: 'Émulsion au vin jaune, mousseline de butternut, châtaignes' } ] },
    { nom: 'Plat', choix: [
      { t: 'Filet de biche', sup: 'supplément 4 €', d: 'Jus de gibier, mousseline de céleri-rave, cromesquis de pommes de terre' },
      { t: 'Bar de ligne', d: 'Sommités de chou-fleur, crémeux de châtaignes, jus de coquillages' } ] },
    { nom: 'Dessert', choix: [
      { t: 'La poire façon tiramisu', d: 'Mascarpone vanillé, spéculoos, caramel à la fleur de sel' },
      { t: 'Sélection de fromages affinés', sup: 'supplément 12 €', d: 'À préciser en début de repas, en remplacement du dessert. Avec la sélection de vins : 16 €' } ] },
  ],
};

export const suggestions = [
  { id: 'entrees', nom: 'Entrées', plats: [
    { t: 'Foie gras de canard au torchon maison', d: 'Chutney ananas et mangue, tuile de pain d’épices, brioche', p: '26 €' },
    { t: 'L’œuf parfait', d: 'Topinambour crémeux et croustillant, jus de volaille corsé, noisettes torréfiées, guanciale frit', p: '24 €' },
    { t: 'Noix de Saint-Jacques rôties', d: 'Crudités de fenouil, gel d’orange, huile d’olive « Oro Siciliano »', p: '29 €' },
    { t: 'Ravioles ouvertes de faisan', d: 'Émulsion au vin jaune, mousseline de butternut, châtaignes', p: '28 €' },
    { t: 'Langoustines snackées', d: 'Baume de panais, courgettes, beurre mousseux', p: '32 €' } ] },
  { id: 'plats', nom: 'Plats', plats: [
    { t: 'Filet de biche', d: 'Jus de gibier, mousseline de céleri-rave, cromesquis de pommes de terre', p: '40 €' },
    { t: 'Bar de ligne', d: 'Sommités de chou-fleur, crémeux de châtaignes, jus de coquillages', p: '34 €' },
    { t: 'Turbot', d: 'Tombée d’épinards et pommes de terre, composition végétale de saison, beurre noisette', p: '34 €' },
    { t: 'Filet pur de bœuf Holstein', d: 'Caviar d’aubergine, polenta aux tomates confites, jus réduit au porto', p: '38 €' },
    { t: 'Ris de veau', d: 'Écrasé de pommes de terre, artichauts, jus corsé', p: '36 €' } ] },
];

const P = (f: string, w: number, h: number, alt: string) => ({ src: `photos/${f}.webp`, w, h, alt });
export const photos = {
  facade: P('01-facade', 1151, 768, 'Façade du restaurant, allée gravillonnée et haies, ciel bleu'),
  salle: P('13-salle-parquet-murs-sombres', 1445, 963, 'Salle : parquet, mur sombre en lattes, tables dressées'),
  fresque: P('11-salle-fresque', 1320, 880, 'Salle intérieure, grande fresque florale murale, tables en bois'),
  terrasse: P('15-terrasse-parasols-olivier', 1153, 768, 'Terrasse pavée, parasols, olivier, tables dressées'),
  vigne: P('16-terrasse-tables-vigne', 1153, 768, 'Terrasse ombragée, tables en bois, vigne'),
  couvert: P('18-couvert-verres', 1151, 768, 'Détail de table : verres, couverts, serviette bleue'),
  foie: P('02-plat-foie-gras', 1600, 1067, 'Plat dressé : foie gras, sauce betterave, légumes'),
  viande: P('03-plat-viande-legumes', 1600, 1067, 'Plat dressé : tranches de viande, carottes, radis, herbes'),
  fruits: P('05-plat-foie-gras-fruits-rouges', 1600, 1067, 'Plat dressé : foie gras poêlé, oignon, fruits rouges'),
  poitrine: P('08-plat-poitrine-radis', 1600, 1067, 'Plat dressé : poitrine rôtie, radis, pousses'),
  gibier: P('09-plat-gibier-gaufre', 1500, 1000, 'Plat dressé : viande rouge, gaufre, chou de Bruxelles'),
  dessus: P('10-plat-vue-dessus', 1500, 1000, 'Plat vu du dessus, assiette grise tachetée, table en bois'),
};
