// Données réelles (data/restaurants/le-d-arville/donnees.json et dossier.md). Rien d'inventé.
export const resto = {
  nom: "Le D'Arville",
  baseline: 'Restaurant gastronomique',
  rue: "Rue d'Arville 94",
  cp: '5100 Wierde (Namur)',
  tel: '+32 81 46 23 65',
  telAffiche: '081 46 23 65',
  telHref: 'tel:+3281462365',
  email: 'info@ledarville.be',
  reservation: 'https://www.ledarville.be/reservation/',
  facebook: 'https://www.facebook.com/ledarville/',
  facebookBarabas: 'https://www.facebook.com/LaSuiteDuDArville/',
  tripadvisor:
    'https://fr.tripadvisor.be/Restaurant_Review-g188663-d796170-Reviews-Le_Darville-Namur_The_Ardennes_Wallonia.html',
  gaultmillau: 'https://www.gaultmillau.be/en/restaurants/le-darville-namur-wierde',
  carteSite: 'https://www.ledarville.be/menus-et-carte/',
  geo: { lat: 50.41238, lon: 4.95854 },
};

// Jours d'ouverture (site officiel). Heures non publiées : à confirmer.
export const semaine = [
  { j: 'Lun', jour: 'Lundi', midi: false, soir: false },
  { j: 'Mar', jour: 'Mardi', midi: false, soir: false },
  { j: 'Mer', jour: 'Mercredi', midi: false, soir: false },
  { j: 'Jeu', jour: 'Jeudi', midi: false, soir: true },
  { j: 'Ven', jour: 'Vendredi', midi: true, soir: true },
  { j: 'Sam', jour: 'Samedi', midi: true, soir: true },
  { j: 'Dim', jour: 'Dimanche', midi: true, soir: false },
];

export const conges = [
  '1er au 6 janvier',
  '26 avril au 5 mai',
  '16 août au 1er septembre',
  '20 au 31 décembre (service traiteur)',
];

export const menus = [
  {
    nom: 'Tendance de saison',
    prix: '73',
    accord: 'Accord mets, vins et café : 40 € par personne',
    detail: [
      'Quatre mises en bouche',
      'Entrée au choix : Saint-Jacques ou carpaccio de biche',
      'Deuxième entrée au choix : quenelles de brochet ou ris de veau',
      'Plat au choix : maigre ou lièvre',
      'Dessert de la carte',
    ],
  },
  {
    nom: 'Balade',
    prix: '90',
    accord: 'Accord mets, vins et café : 50 € par personne',
    detail: [
      'Quatre mises en bouche',
      'Saint-Jacques',
      'Carpaccio de biche',
      'Ris de veau',
      'Lièvre en deux préparations',
      'Dessert de la carte',
    ],
  },
];

export const carte = [
  {
    categorie: 'Les entrées',
    plats: [
      { nom: 'Noix de Saint-Jacques rôties', desc: 'feuilleté, duxelles de champignons, émulsion de cèpes', prix: '30' },
      { nom: 'Quenelles de brochet', desc: 'crabe royal, sauce Nantua', prix: '30' },
      { nom: 'Carpaccio de biche', desc: 'texture de foie gras de canard, vinaigrette au jus de plume', prix: '30' },
      { nom: 'Noix de ris de veau croustillantes', desc: 'wok de légumes, jus corsé au saté de Chine', prix: '30' },
      { nom: 'Escalope de foie gras de canard rôtie', desc: "cerise Amarena, pain d'épices, jus corsé", prix: '30' },
    ],
  },
  {
    categorie: 'Les plats',
    plats: [
      { nom: 'Le homard en direct de notre vivier', desc: 'servi en deux assiettes', prix: '70' },
      { nom: 'Maigre cuit sur la peau', desc: 'blanc de poireau, sauce crème à la truffe, mousseline de pommes de terre au mascarpone', prix: '40' },
      { nom: 'Sole meunière', desc: 'servie en filets, pommes de terre tournées, beurre citron et herbes fraîches', prix: '55' },
      { nom: 'Filet de bœuf au poivre concassé', desc: "crème à l'armagnac, frites, salade gourmande", prix: '40' },
      { nom: 'Le lièvre en deux préparations', desc: 'filet, purée de marrons, airelles, gratin de céleri-rave ; cuisses à la royale, sauce arlequin', prix: '40' },
    ],
  },
  {
    categorie: 'Fromages',
    plats: [
      { nom: 'Chariot de fromages affinés', desc: "fromages de nos régions, de France et d'ailleurs, accord mets-vin, salade et petit pain (17 € en remplacement du dessert)", prix: '22' },
    ],
  },
  {
    categorie: 'Desserts',
    note: 'Prix des desserts non publiés : à confirmer.',
    plats: [
      { nom: 'Moelleux au chocolat des Caraïbes', desc: "autour de l'ananas et du fruit de la passion", prix: null },
      { nom: 'La dame blanche tournée à la minute', desc: 'chocolat croquant', prix: null },
      { nom: "Trompe-l'œil « By Noa »", desc: 'le citron, glace au chocolat blanc Yvoir', prix: null },
      { nom: 'Notre île flottante', desc: "glace au lait d'amande", prix: null },
    ],
  },
];
