// Faits repris de data/restaurants/le-d-arville/donnees.json (reformulés pour le client, sans notes de méthode).
export const resto = {
  nom: "Le D'Arville",
  baseline: 'Restaurant gastronomique',
  rue: "Rue d'Arville 94",
  cp: '5100',
  commune: 'Wierde (Namur)',
  lat: 50.41238,
  lon: 4.95854,
  tel: '+32 81 46 23 65',
  telHref: 'tel:+3281462365',
  email: 'info@ledarville.be',
  reservation: 'https://www.ledarville.be/reservation/',
  facebook: 'https://www.facebook.com/ledarville/',
  facebookBarabas: 'https://www.facebook.com/LaSuiteDuDArville/',
  gaultMillau: { note: '15/20', url: 'https://www.gaultmillau.be/en/restaurants/le-darville-namur-wierde' },
  tripadvisor: { note: '4,5/5', nombre: 545 },
};

export const osm = `https://www.openstreetmap.org/?mlat=${resto.lat}&mlon=${resto.lon}#map=16/${resto.lat}/${resto.lon}`;
export const itineraire = `https://www.google.com/maps/dir/?api=1&destination=${resto.lat},${resto.lon}`;

export const horaires = [
  { jour: 'Lundi', service: 'Fermé', ouvert: false },
  { jour: 'Mardi', service: 'Fermé', ouvert: false },
  { jour: 'Mercredi', service: 'Fermé', ouvert: false },
  { jour: 'Jeudi', service: 'Soir', ouvert: true },
  { jour: 'Vendredi', service: 'Midi et soir', ouvert: true },
  { jour: 'Samedi', service: 'Midi et soir', ouvert: true },
  { jour: 'Dimanche', service: 'Midi', ouvert: true },
];

export const conges2027 = ['1er – 6 janvier', '26 avril – 5 mai', '16 août – 1er septembre', '20 – 31 décembre (service traiteur des fêtes)'];

export const menus = [
  {
    nom: 'Menu « Balade »',
    prix: '90 €',
    plats: ['Quatre mises en bouche', 'Noix de Saint-Jacques rôties', 'Carpaccio de biche', 'Noix de ris de veau croustillantes', 'Le lièvre en deux préparations', 'Dessert de la carte'],
    accord: 'Accord mets, vins et café : 50 € par personne',
  },
  {
    nom: 'Menu « Tendance de saison »',
    prix: '73 €',
    plats: ['Quatre mises en bouche', 'Entrée au choix : Saint-Jacques ou carpaccio de biche', 'Deuxième entrée au choix : quenelles de brochet ou ris de veau', 'Plat au choix : maigre ou lièvre', 'Dessert de la carte'],
    accord: 'Accord mets, vins et café : 40 € par personne',
  },
];

export const menuEnfant = {
  nom: 'Menu enfant',
  prix: '28 €',
  plats: ['Entrée : fondu au parmesan ou scampis à la crème', 'Plat : filet de volaille ou cabillaud', 'Dessert : salade de fruits ou dame blanche'],
};

export const carte = [
  {
    categorie: 'Les entrées',
    plats: [
      { nom: 'Noix de Saint-Jacques rôties', description: 'feuilleté, duxelles de champignons, émulsion de cèpes', prix: '30 €' },
      { nom: 'Quenelles de brochet', description: 'crabe royal, sauce Nantua', prix: '30 €' },
      { nom: 'Carpaccio de biche', description: 'texture de foie gras de canard, vinaigrette au jus de plume', prix: '30 €' },
      { nom: 'Noix de ris de veau croustillantes', description: 'wok de légumes, jus corsé au saté de Chine', prix: '30 €' },
      { nom: 'Escalope de foie gras de canard rôtie', description: "cerise Amarena, pain d'épices, jus corsé", prix: '30 €' },
    ],
  },
  {
    categorie: 'Les plats',
    plats: [
      { nom: 'Le homard en direct de notre vivier', description: 'servi en deux assiettes', prix: '70 €' },
      { nom: 'Maigre cuit sur la peau', description: 'blanc de poireau, sauce crème à la truffe, mousseline de pommes de terre au mascarpone', prix: '40 €' },
      { nom: 'Sole meunière', description: 'servie en filets, pommes de terre tournées, beurre citron et herbes fraîches', prix: '55 €' },
      { nom: 'Filet de bœuf au poivre concassé', description: "crème à l'armagnac, frites, salade gourmande", prix: '40 €' },
      { nom: 'Le lièvre en deux préparations', description: 'filet, purée de marrons, airelles, gratin de céleri-rave ; cuisses à la royale, sauce arlequin', prix: '40 €' },
    ],
  },
  {
    categorie: 'Fromages',
    plats: [
      { nom: 'Chariot de fromages affinés', description: "fromages de nos régions, de France et d'ailleurs, accord mets-vin, salade et petit pain — 17 € en remplacement du dessert", prix: '22 €' },
    ],
  },
  {
    categorie: 'Desserts',
    note: 'Prix affichés sur place',
    plats: [
      { nom: 'Moelleux au chocolat des Caraïbes', description: "autour de l'ananas et du fruit de la passion", prix: null },
      { nom: 'La dame blanche tournée à la minute', description: 'chocolat croquant', prix: null },
      { nom: "Trompe-l'œil « By Noa »", description: 'le citron, glace au chocolat blanc Yvoir', prix: null },
      { nom: 'Notre île flottante', description: "glace au lait d'amande", prix: null },
    ],
  },
];

export const specialites = ['Homard du vivier', 'Lièvre en deux préparations, en saison', 'Sole meunière', 'Chariot de fromages affinés'];
