// Faits repris de data/restaurants/le-d-arville/donnees.json et dossier.md (relevé du 16-20/11/2026).
// Rien n'est inventé : ce qui manque est écrit « à confirmer ».

export const maison = {
  nom: "Le D'Arville",
  adresse: { rue: "Rue d'Arville 94", cp: '5100', commune: 'Wierde (Namur)' },
  geo: { lat: 50.41238, lon: 4.95854 },
  telAffiche: '081 46 23 65',
  telLien: 'tel:+3281462365',
  email: 'info@ledarville.be',
  reservation: 'https://www.ledarville.be/reservation/',
  siteOfficiel: 'https://www.ledarville.be',
  carteOfficielle: 'https://www.ledarville.be/menus-et-carte/',
  facebook: 'https://www.facebook.com/ledarville/',
  facebookBarabas: 'https://www.facebook.com/LaSuiteDuDArville/',
};

export const horaires: { jour: string; service: string; ouvert: boolean }[] = [
  { jour: 'Lundi', service: 'Fermé', ouvert: false },
  { jour: 'Mardi', service: 'Fermé', ouvert: false },
  { jour: 'Mercredi', service: 'Fermé', ouvert: false },
  { jour: 'Jeudi', service: 'Soir', ouvert: true },
  { jour: 'Vendredi', service: 'Midi et soir', ouvert: true },
  { jour: 'Samedi', service: 'Midi et soir', ouvert: true },
  { jour: 'Dimanche', service: 'Midi', ouvert: true },
];

export const conges2027 = [
  '1er au 6 janvier',
  '26 avril au 5 mai',
  '16 août au 1er septembre',
  '20 au 31 décembre (service traiteur)',
];

export type Plat = { nom: string; detail: string; prix: string | null };

export const carte: { titre: string; plats: Plat[] }[] = [
  {
    titre: 'Entrées',
    plats: [
      { nom: 'Noix de Saint-Jacques rôties', detail: 'feuilleté, duxelles de champignons, émulsion de cèpes', prix: '30 €' },
      { nom: 'Quenelles de brochet', detail: 'crabe royal, sauce Nantua', prix: '30 €' },
      { nom: 'Carpaccio de biche', detail: 'texture de foie gras de canard, vinaigrette au jus de plume', prix: '30 €' },
      { nom: 'Noix de ris de veau croustillantes', detail: 'wok de légumes, jus corsé au saté de Chine', prix: '30 €' },
      { nom: 'Escalope de foie gras de canard rôtie', detail: "cerise Amarena, pain d'épices, jus corsé", prix: '30 €' },
    ],
  },
  {
    titre: 'Plats',
    plats: [
      { nom: 'Le homard en direct de notre vivier', detail: 'servi en deux assiettes', prix: '70 €' },
      { nom: 'Maigre cuit sur la peau', detail: 'blanc de poireau, sauce crème à la truffe, mousseline de pommes de terre au mascarpone', prix: '40 €' },
      { nom: 'Sole meunière', detail: 'servie en filets, pommes de terre tournées, beurre citron et herbes fraîches', prix: '55 €' },
      { nom: 'Filet de bœuf au poivre concassé', detail: "crème à l'armagnac, frites, salade gourmande", prix: '40 €' },
      { nom: 'Le lièvre en deux préparations', detail: 'filet, purée de marrons, airelles, gratin de céleri-rave ; cuisses à la royale, sauce arlequin', prix: '40 €' },
    ],
  },
  {
    titre: 'Fromages',
    plats: [
      { nom: 'Chariot de fromages affinés', detail: "fromages de nos régions, de France et d'ailleurs, accord mets-vin, salade et petit pain (17 € en remplacement du dessert)", prix: '22 €' },
    ],
  },
  {
    titre: 'Desserts',
    plats: [
      { nom: 'Moelleux au chocolat des Caraïbes', detail: "autour de l'ananas et du fruit de la passion", prix: null },
      { nom: 'La dame blanche tournée à la minute', detail: 'chocolat croquant', prix: null },
      { nom: 'Trompe-l’œil « By Noa »', detail: 'le citron, glace au chocolat blanc Yvoir', prix: null },
      { nom: 'Notre île flottante', detail: "glace au lait d'amande", prix: null },
    ],
  },
];

export const menus = [
  {
    nom: 'Tendance de saison',
    prix: '73 €',
    accord: 'Accord mets, vins et café : 40 € par personne',
    lignes: [
      'Quatre mises en bouche',
      'Noix de Saint-Jacques ou carpaccio de biche',
      'Quenelles de brochet ou ris de veau',
      'Maigre ou lièvre en deux préparations',
      'Dessert de la carte',
    ],
  },
  {
    nom: 'Balade',
    prix: '90 €',
    accord: 'Accord mets, vins et café : 50 € par personne',
    lignes: [
      'Quatre mises en bouche',
      'Noix de Saint-Jacques rôties',
      'Carpaccio de biche',
      'Noix de ris de veau croustillantes',
      'Le lièvre en deux préparations',
      'Dessert de la carte',
    ],
  },
];
