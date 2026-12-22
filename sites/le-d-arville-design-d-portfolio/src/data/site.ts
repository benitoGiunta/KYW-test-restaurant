// Données reprises de data/restaurants/le-d-arville/donnees.json et dossier.md (recherche du 20/11/2026).
// Rien d'inventé : ce qui manque est marqué « à confirmer ».

export const resto = {
  nom: "Le D'Arville",
  baseline: 'Restaurant gastronomique',
  adresse: { rue: "Rue d'Arville 94", cp: '5100', commune: 'Wierde (Namur)' },
  geo: { lat: 50.41238, lon: 4.95854 },
  tel: '+32 81 46 23 65',
  telAffiche: '081 46 23 65',
  email: 'info@ledarville.be',
  reservation: 'https://www.ledarville.be/reservation/',
  facebook: 'https://www.facebook.com/ledarville/',
  facebookBarabas: 'https://www.facebook.com/LaSuiteDuDArville/',
  carteVins: 'https://www.ledarville.be/menus-et-carte/',
};

// Jours de service : site officiel (18/11/2026). Heures non publiées.
export const semaine = [
  { jour: 'Lundi', court: 'Lun', midi: false, soir: false },
  { jour: 'Mardi', court: 'Mar', midi: false, soir: false },
  { jour: 'Mercredi', court: 'Mer', midi: false, soir: false },
  { jour: 'Jeudi', court: 'Jeu', midi: false, soir: true },
  { jour: 'Vendredi', court: 'Ven', midi: true, soir: true },
  { jour: 'Samedi', court: 'Sam', midi: true, soir: true },
  { jour: 'Dimanche', court: 'Dim', midi: true, soir: false },
];

export const conges2027 = [
  '1 – 6 janvier',
  '26 avril – 5 mai',
  '16 août – 1er septembre',
  '20 – 31 décembre (service traiteur)',
];

export type Plat = { nom: string; description: string; prix: string | null };

export const carte: { categorie: string; note?: string; plats: Plat[] }[] = [
  {
    categorie: 'Entrées',
    plats: [
      { nom: 'Noix de Saint-Jacques rôties', description: 'Feuilleté, duxelles de champignons, émulsion de cèpes', prix: '30 €' },
      { nom: 'Quenelles de brochet', description: 'Crabe royal, sauce Nantua', prix: '30 €' },
      { nom: 'Carpaccio de biche', description: 'Texture de foie gras de canard, vinaigrette au jus de plume', prix: '30 €' },
      { nom: 'Noix de ris de veau croustillantes', description: 'Wok de légumes, jus corsé au saté de Chine', prix: '30 €' },
      { nom: 'Escalope de foie gras de canard rôtie', description: "Cerise Amarena, pain d'épices, jus corsé", prix: '30 €' },
    ],
  },
  {
    categorie: 'Plats',
    plats: [
      { nom: 'Le homard en direct de notre vivier', description: 'Servi en deux assiettes', prix: '70 €' },
      { nom: 'Maigre cuit sur la peau', description: 'Blanc de poireau, sauce crème à la truffe, mousseline de pommes de terre au mascarpone', prix: '40 €' },
      { nom: 'Sole meunière', description: 'Servie en filets, pommes de terre tournées, beurre citron et herbes fraîches', prix: '55 €' },
      { nom: 'Filet de bœuf au poivre concassé', description: "Crème à l'armagnac, frites, salade gourmande", prix: '40 €' },
      { nom: 'Le lièvre en deux préparations', description: 'Filet, purée de marrons, airelles, gratin de céleri-rave ; cuisses à la royale, sauce arlequin', prix: '40 €' },
    ],
  },
  {
    categorie: 'Fromages',
    plats: [
      { nom: 'Chariot de fromages affinés', description: "Fromages de nos régions, de France et d'ailleurs, accord mets-vin, salade et petit pain. 17 € en remplacement du dessert.", prix: '22 €' },
    ],
  },
  {
    categorie: 'Desserts',
    note: 'Prix non publiés : à confirmer sur place.',
    plats: [
      { nom: 'Moelleux au chocolat des Caraïbes', description: "Autour de l'ananas et du fruit de la passion", prix: null },
      { nom: 'La dame blanche tournée à la minute', description: 'Chocolat croquant', prix: null },
      { nom: 'Trompe-l’œil « By Noa »', description: 'Le citron, glace au chocolat blanc Yvoir', prix: null },
      { nom: 'Notre île flottante', description: "Glace au lait d'amande", prix: null },
    ],
  },
];

export const menus = [
  {
    nom: 'Tendance de saison',
    prix: '73 €',
    accord: 'Accord mets, vins et café : 40 € par personne',
    etapes: [
      'Quatre mises en bouche',
      'Saint-Jacques ou carpaccio de biche',
      'Quenelles de brochet ou ris de veau',
      'Maigre ou lièvre',
      'Dessert de la carte',
    ],
  },
  {
    nom: 'Balade',
    prix: '90 €',
    accord: 'Accord mets, vins et café : 50 € par personne',
    etapes: [
      'Quatre mises en bouche',
      'Noix de Saint-Jacques rôties',
      'Carpaccio de biche',
      'Noix de ris de veau croustillantes',
      'Le lièvre en deux préparations',
      'Dessert de la carte',
    ],
  },
];

export const menuEnfant = {
  prix: '28 €',
  detail: 'Entrée (fondu au parmesan ou scampis à la crème), plat (filet de volaille ou cabillaud), dessert (salade de fruits ou dame blanche).',
};
