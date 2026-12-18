// Données réelles : data/restaurants/le-darville/{donnees.json,dossier.md,site-actuel}. Rien d'inventé ; ce qui manque est null ou .fill.
export const resto = {
  nom: 'Le D’Arville',
  baseline: 'Restaurant gastronomique',
  chef: 'Olivier Bourguignon',
  adresse: ['Rue d’Arville 94', '5100 Wierde (Namur)'],
  tel: '081 46 23 65',
  telHref: 'tel:+3281462365',
  email: 'info@ledarville.be',
  facebook: 'https://www.facebook.com/ledarville/',
  facebookBarabas: 'https://www.facebook.com/LaSuiteDuDArville/',
  tripadvisor: 'https://fr.tripadvisor.be/Restaurant_Review-g188663-d796170-Reviews-Le_Darville-Namur_The_Ardennes_Wallonia.html',
  reservationUrl: 'https://www.ledarville.be/reservation/',
  mentions: 'https://www.ledarville.be/conditions-generales-et-vie-privee',
  geo: { lat: 50.4124263, lon: 4.9586829 },
  barabas: { rue: 'Rue de Barabas 81', distance: '200 m' },
  parking: 'Parking privé',
};

export const nav = [
  { href: 'menus-et-carte/', label: 'Menus et carte' },
  { href: 'traiteur-noel/', label: 'Noël, Nouvel An' },
  { href: 'photos/', label: 'Photos' },
  { href: 'seminaires/', label: 'Séminaires' },
  { href: 'chambres-barabas/', label: 'Nos chambres' },
  { href: 'cheque-cadeau/', label: 'Chèque cadeau' },
  { href: 'reservation/', label: 'Réservation et contact' },
];

// Heures exactes inconnues : slot .fill dans Horaires.astro.
export const horaires = [
  { jour: 'Lundi', etat: null },
  { jour: 'Mardi', etat: null },
  { jour: 'Mercredi', etat: null },
  { jour: 'Jeudi', etat: 'Le soir' },
  { jour: 'Vendredi', etat: 'Midi et soir' },
  { jour: 'Samedi', etat: 'Midi et soir' },
  { jour: 'Dimanche', etat: 'Le midi' },
];
export const conges = [
  '1er au 6 janvier',
  '26 avril au 5 mai',
  '16 août au 1er septembre',
  '20 au 31 décembre (service traiteur)',
];

export const menus = [
  { id: 'tendance', nom: 'Tendance de saison', prix: '73 €', accord: 'Accord mets, vins et café : 40 € par personne',
    texte: 'Mises en bouche, entrée au choix, plat au choix, dessert.', note: 'Menu d’actualité jusqu’au 20 décembre 2026.' },
  { id: 'balade', nom: 'Balade', prix: '90 €', accord: 'Accord mets, vins et café : 50 € par personne',
    texte: 'Mises en bouche, carpaccio de biche, Saint-Jacques, ris de veau, lièvre, dessert.', note: null },
  { id: 'bonplan', nom: 'Bon Plan', prix: '45 €', accord: null,
    texte: 'Jeudi soir, vendredi midi et samedi midi. En décembre 2026, « Le bon plan de fêtes » : quatre services, mises en bouche, homard, filet pur de marcassin, Paris-Brest.', note: 'Prix de décembre 2026.' },
];
export const menuEnfant = { nom: 'Menu enfant', prix: '28 €', texte: 'Entrée, plat et dessert.' };

export const carte = [
  { cat: 'Les entrées', plats: [
    { nom: 'Noix de Saint-Jacques rôties', desc: 'feuilleté, duxelles de champignons, émulsion de cèpes', prix: '30 €' },
    { nom: 'Quenelles de brochet', desc: 'crabe royal, sauce Nantua', prix: '30 €' },
    { nom: 'Carpaccio de biche', desc: 'texture de foie gras de canard, vinaigrette au jus de plume', prix: '30 €' },
    { nom: 'Noix de ris de veau croustillantes', desc: 'wok de légumes, jus corsé au saté de Chine', prix: '30 €' },
    { nom: 'Escalope de foie gras de canard rôtie', desc: 'cerise Amarena, pain d’épices, jus corsé', prix: '30 €' },
  ]},
  { cat: 'Les plats', plats: [
    { nom: 'Le homard en direct de notre vivier', desc: 'servi en deux assiettes', prix: '70 €' },
    { nom: 'Maigre cuit sur la peau', desc: 'blanc de poireau, sauce crème à la truffe, mousseline de pommes de terre au mascarpone', prix: '40 €' },
    { nom: 'Sole meunière', desc: 'servie en filets, pommes de terre tournées, beurre citron et herbes fraîches', prix: '55 €' },
    { nom: 'Filet de bœuf au poivre concassé', desc: 'crème à l’armagnac, frites, salade gourmande', prix: '40 €' },
    { nom: 'Le lièvre en deux préparations', desc: 'filet, purée de marrons, airelles, gratin de céleri rave ; cuisses à la royal, sauce arlequin', prix: '40 €' },
  ]},
  { cat: 'Fromages et desserts', plats: [
    { nom: 'Le chariot de fromages affinés', desc: 'fromages de nos régions, de France et d’ailleurs, accord mets-vins, salade et petit pain', prix: '22 €', prix2: '17 € en remplacement du dessert' },
    { nom: 'Moelleux au chocolat des Caraïbes', desc: 'autour de l’ananas et du fruit de la passion', prix: null },
    { nom: 'La dame blanche', desc: 'tournée à la minute et chocolat croquant', prix: null },
    { nom: 'Trompe l’œil « By Noa »', desc: 'le citron, glace au chocolat blanc d’Yvoir', prix: null },
    { nom: 'Notre île flottante', desc: 'glace au lait d’amande', prix: null },
  ]},
];
export const misesEnBouche = [
  'Crémeux de fromage de la vallée du Sanson, tuile de parmesan',
  'Cromesquis farci d’une crème végétale au caviar Avruga',
  'Salade de carotte marinée au curcuma, yaourt, huile de pistache',
  'Rillette de saumon fumé, beurre blanc, herbes fraîches',
];

export const suites = ['Suite « Glamour »', 'Suite « Orientale »', 'Chambre « Zen »', 'Suite « à la française »', 'Chambre « Aux pommes »'];

// Photos du client (public/photos/<id>-<w>.webp). alt = champ « sujet » de photos/index.json.
type P = { w: number; h: number; w2: number; alt: string };
export const photo: Record<string, P> = {
  'facade': { w: 1600, h: 900, w2: 800, alt: 'Façade de la ferme en brique, couverte de vigne vierge, Rue d’Arville' },
  'salle': { w: 1600, h: 1067, w2: 800, alt: 'Salle du restaurant, tables dressées, décor contemporain en bois' },
  'salle-bleue': { w: 1600, h: 1066, w2: 800, alt: 'Salle avec bandeau bleu ondulé et mur de bois, tables dressées' },
  'plat-assiette-noire': { w: 1600, h: 1066, w2: 800, alt: 'Assiette noire dressée, fleurs comestibles, vue du dessus' },
  'plat-dressage': { w: 1000, h: 1500, w2: 500, alt: 'Dressage d’un plat, sauce versée à la cuillère' },
  'dessert-chocolat': { w: 1600, h: 1066, w2: 800, alt: 'Dessert au chocolat sur une bûche de bois, fraises, couverts dorés' },
  'plat-entree': { w: 1600, h: 1066, w2: 800, alt: 'Deux petites préparations, velouté et bouchée, sur une planche de bois' },
  'cuisine-poele': { w: 1000, h: 1500, w2: 500, alt: 'Plat en cours de finition dans une poêle noire' },
  'terrasse-etang': { w: 1600, h: 1065, w2: 800, alt: 'Terrasse au bord du point d’eau, la ferme en arrière-plan' },
  'terrasse-voile-rouge': { w: 1600, h: 1066, w2: 800, alt: 'Terrasse dallée sous un voile d’ombrage rouge, jardin' },
  'terrasse-jardin': { w: 1600, h: 1065, w2: 800, alt: 'Terrasse, jardin et sculpture de pierre' },
  'terrasse-tente': { w: 1600, h: 1066, w2: 800, alt: 'Terrasse en bois sous une grande tente blanche' },
  'terrasse-tables': { w: 1600, h: 899, w2: 800, alt: 'Tables dressées sur la terrasse, côté point d’eau' },
  'table-terrasse-detail': { w: 1600, h: 1066, w2: 800, alt: 'Détail d’une table en terrasse : verres, huile, moulin à poivre' },
  'table-brique': { w: 1000, h: 1500, w2: 500, alt: 'Table dressée devant un mur de briques et un tableau' },
  'chef-facade': { w: 1000, h: 1498, w2: 500, alt: 'Le chef Olivier Bourguignon devant l’entrée, sous l’enseigne Le D’Arville' },
  'estelle-olivier': { w: 827, h: 827, w2: 800, alt: 'Estelle et Olivier, souriants' },
  'barabas-facade': { w: 1600, h: 900, w2: 800, alt: 'Villa Barabas, façade blanche, Rue de Barabas' },
  'barabas-piscine': { w: 1600, h: 1066, w2: 800, alt: 'Piscine de la Villa Barabas avec cascade' },
  'barabas-suite': { w: 1600, h: 1066, w2: 800, alt: 'Chambre de la Villa Barabas, poutres apparentes, tête de lit rouge' },
  'barabas-chambre-bleue': { w: 1600, h: 1066, w2: 800, alt: 'Chambre à thème, murs bleu et rouge, lit' },
  'barabas-salle-petit-dej': { w: 1600, h: 1066, w2: 800, alt: 'Grande table en bois et cuisine ouverte de la Villa Barabas' },
  'barabas-salle-de-bain': { w: 1364, h: 1364, w2: 800, alt: 'Salle de bain avec baignoire îlot et poutres' },
};
