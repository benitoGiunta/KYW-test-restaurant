// Faits repris de data/restaurants/le-d-arville/donnees.json, reformulés pour le client
// (les notes de méthode du fichier source ne sont jamais affichées).

export const resto = {
  nom: "Le D'Arville",
  baseline: 'Restaurant gastronomique',
  rue: "Rue d'Arville 94",
  cp: '5100',
  commune: 'Wierde (Namur)',
  telAffiche: '+32 81 46 23 65',
  telHref: 'tel:+3281462365',
  email: 'info@ledarville.be',
  reservation: 'https://www.ledarville.be/reservation/',
  facebook: 'https://www.facebook.com/ledarville/',
  facebookBarabas: 'https://www.facebook.com/LaSuiteDuDArville/',
  carte: 'https://www.google.com/maps/search/?api=1&query=50.41238%2C4.95854',
  gaultMillau: '15/20',
  resumeHoraires: 'Ouvert du jeudi soir au dimanche midi',
};

export const horaires: { jour: string; service: string; ferme?: boolean }[] = [
  { jour: 'Lundi', service: 'Fermé', ferme: true },
  { jour: 'Mardi', service: 'Fermé', ferme: true },
  { jour: 'Mercredi', service: 'Fermé', ferme: true },
  { jour: 'Jeudi', service: 'Soir' },
  { jour: 'Vendredi', service: 'Midi et soir' },
  { jour: 'Samedi', service: 'Midi et soir' },
  { jour: 'Dimanche', service: 'Midi' },
];

export const conges2027 = [
  'du 1er au 6 janvier',
  'du 26 avril au 5 mai',
  'du 16 août au 1er septembre',
  'du 20 au 31 décembre (service traiteur)',
];

export type Plat = { nom: string; description: string; prix: string | null };

export const carte: { id: string; titre: string; plats: Plat[] }[] = [
  {
    id: 'entrees',
    titre: 'Les entrées',
    plats: [
      { nom: 'Noix de Saint-Jacques rôties', description: 'feuilleté, duxelles de champignons, émulsion de cèpes', prix: '30 €' },
      { nom: 'Quenelles de brochet', description: 'crabe royal, sauce Nantua', prix: '30 €' },
      { nom: 'Carpaccio de biche', description: 'texture de foie gras de canard, vinaigrette au jus de plume', prix: '30 €' },
      { nom: 'Noix de ris de veau croustillantes', description: 'wok de légumes, jus corsé au saté de Chine', prix: '30 €' },
      { nom: 'Escalope de foie gras de canard rôtie', description: "cerise Amarena, pain d'épices, jus corsé", prix: '30 €' },
    ],
  },
  {
    id: 'plats',
    titre: 'Les plats',
    plats: [
      { nom: 'Le homard en direct de notre vivier', description: 'servi en deux assiettes', prix: '70 €' },
      { nom: 'Maigre cuit sur la peau', description: 'blanc de poireau, sauce crème à la truffe, mousseline de pommes de terre au mascarpone', prix: '40 €' },
      { nom: 'Sole meunière', description: 'servie en filets, pommes de terre tournées, beurre citron et herbes fraîches', prix: '55 €' },
      { nom: 'Filet de bœuf au poivre concassé', description: "crème à l'armagnac, frites, salade gourmande", prix: '40 €' },
      { nom: 'Le lièvre en deux préparations', description: 'filet, purée de marrons, airelles, gratin de céleri-rave ; cuisses à la royale, sauce arlequin', prix: '40 €' },
    ],
  },
  {
    id: 'fromages',
    titre: 'Les fromages',
    plats: [
      { nom: 'Chariot de fromages affinés', description: "fromages de nos régions, de France et d'ailleurs, accord mets-vin, salade et petit pain ; 17 € en remplacement du dessert", prix: '22 €' },
    ],
  },
  {
    id: 'desserts',
    titre: 'Les desserts',
    plats: [
      { nom: 'Moelleux au chocolat des Caraïbes', description: "autour de l'ananas et du fruit de la passion", prix: null },
      { nom: 'La dame blanche tournée à la minute', description: 'chocolat croquant', prix: null },
      { nom: 'Trompe-l’œil « By Noa »', description: 'le citron, glace au chocolat blanc Yvoir', prix: null },
      { nom: 'Notre île flottante', description: "glace au lait d'amande", prix: null },
    ],
  },
];

export const menus: { nom: string; prix: string | null; description: string; accord?: string }[] = [
  {
    nom: 'Menu « Tendance de saison »',
    prix: '73 €',
    description: 'Quatre mises en bouche, entrée au choix (Saint-Jacques ou carpaccio de biche), deuxième entrée au choix (quenelles de brochet ou ris de veau), plat au choix (maigre ou lièvre), dessert de la carte.',
    accord: 'Accord mets, vins et café : 40 € par personne',
  },
  {
    nom: 'Menu « Balade »',
    prix: '90 €',
    description: 'Quatre mises en bouche, Saint-Jacques, carpaccio de biche, ris de veau, lièvre en deux préparations, dessert de la carte.',
    accord: 'Accord mets, vins et café : 50 € par personne',
  },
  {
    nom: 'Menu enfant',
    prix: '28 €',
    description: 'Entrée (fondu au parmesan ou scampis à la crème), plat (filet de volaille ou cabillaud), dessert (salade de fruits ou dame blanche).',
  },
  {
    nom: 'Menu « Bon Plan »',
    prix: null,
    description: 'Le jeudi soir, le vendredi midi et le samedi midi. Composition et prix au téléphone.',
  },
];
