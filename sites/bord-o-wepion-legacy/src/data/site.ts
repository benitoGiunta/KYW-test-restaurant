// Données du Bord'O : tout vient de data/restaurants/bord-o-wepion/ (donnees.json, dossier.md, site-actuel/). Rien d'inventé.
import carteData from './carte.json';
import boissons from './boissons.json';

export const resto = {
  nom: "Bord’O",
  baseline: 'Une brasserie nouvelle génération',
  adresse: { rue: 'Rue Adrien de Prémorel 29', ville: '5100 Wépion (Namur)' },
  tel: '081 81 22 29',
  telHref: 'tel:081812229',
  email: 'brasserie@bord-o.be',
  reservation: 'https://aurorarestaurant.pro/r/bord-o-1w00',
  reservationAlt: 'https://seat-flex.lovable.app/r/bord-o-1w00',
  siteOrigine: 'https://www.bord-o.be',
  pdfSaintValentin: 'https://www.bord-o.be/_files/ugd/de0366_35917eaab66e44948481f5d728b7b51d.pdf',
  pdfEcailler: 'https://www.bord-o.be/_files/ugd/de0366_091081ed5331468a9be032cd5e8aa2c5.pdf',
  facebook: null as string | null, // page trouvée = ancienne enseigne (Le Val 9), non reprise
  instagram: null as string | null, // inconnu
};

export const nav: [string, string][] = [
  ['La carte', 'carte'],
  ['Le Comptoir de l’Écailler', 'ecailler'],
  ['Réserver', 'reservation'],
];

// Horaires (site, 17/12/2026). « 12:00-22:30 » en continu le dimanche et les jours fériés.
export const horaires: { jour: string; plages: [string, string][]; continu?: boolean }[] = [
  { jour: 'Lundi', plages: [['12:00', '14:30'], ['18:30', '22:30']] },
  { jour: 'Mardi', plages: [['12:00', '14:30'], ['18:30', '22:30']] },
  { jour: 'Mercredi', plages: [['12:00', '14:30'], ['18:30', '22:30']] },
  { jour: 'Jeudi', plages: [['12:00', '14:30'], ['18:30', '22:30']] },
  { jour: 'Vendredi', plages: [['12:00', '14:30'], ['18:30', '22:30']] },
  { jour: 'Samedi', plages: [['12:00', '14:30'], ['18:30', '22:30']] },
  { jour: 'Dimanche', plages: [['12:00', '22:30']], continu: true },
];
export const fmtHeure = (h: string) => h.replace(':', ' h ');

export const services = [
  'Terrasse au bord de la Meuse',
  'Ponton privé : on peut venir par voie navigable',
  'Parking public',
  'Accès de plain-pied, toilettes PMR',
  'WIFI',
  'Plats végétariens et menu enfants',
  'Visa, MasterCard, Maestro, Bancontact',
];

export const photos: Record<string, { n: string; w: number; h: number; alt: string; cap?: string }> = {
  facade: { n: '01', w: 2400, h: 1350, alt: 'Façade vitrée et terrasse de la brasserie, côté quai', cap: 'La façade vitrée, côté quai.' },
  terrasse: { n: '02', w: 1125, h: 693, alt: 'Terrasse couverte au bord de la Meuse, tables dressées et parasol', cap: 'La terrasse couverte, au bord de la Meuse.' },
  vueMeuse: { n: '03', w: 1179, h: 2058, alt: 'Terrasse vitrée, tables et chaises, vue sur la Meuse et les berges boisées' },
  vueChateau: { n: '04', w: 1179, h: 2009, alt: 'Terrasse vue sur la Meuse et une bâtisse au loin', cap: 'Sur la terrasse, la Meuse et, au loin, le château de Dave (selon le site).' },
  salleOlivier: { n: '05', w: 1536, h: 2304, alt: 'Salle intérieure lumineuse, grand arbre en pot, tables rondes', cap: 'La salle, sous l’arbre en pot.' },
  salleBanquettes: { n: '07', w: 1179, h: 2044, alt: 'Salle intérieure, banquettes et tables dressées, éclairage tamisé' },
  tableSoir: { n: '09', w: 1365, h: 2048, alt: 'Table dressée en lumière chaude, verres à pied', cap: 'Une table dressée pour le soir.' },
  verre: { n: '12', w: 1365, h: 2048, alt: 'Verre de vin blanc tenu en main, la Meuse floue à l’arrière-plan' },
  plateRiz: { n: '14', w: 2400, h: 1600, alt: 'Assiette Bord’O de riz jaune, crevettes et herbes', cap: 'Riz jaune, crevettes et herbes.' },
  duoAssiettes: { n: '13', w: 2400, h: 1600, alt: 'Deux assiettes au logo Bord’O portées au service' },
  plateauApero: { n: '17', w: 1365, h: 2048, alt: 'Plateau d’œufs garnis et de toasts, tartine de viande crue sur brioche' },
  cuisine: { n: '21', w: 1365, h: 2048, alt: 'Cuisinier dressant une assiette au siphon, en cuisine' },
};

// Plats mis en avant (specialites de donnees.json), prix et descriptions lus dans la carte (donnees.json).
export const signatures = [
  { cat: "Pour l'apéro", cle: 'Tartare Signature', nom: 'Tartare signature', suffixe: 'la pièce' },
  { cat: "Pour l'apéro", cle: 'Os à moelle', nom: 'Os à moelle aux pleurotes' },
  { cat: 'Terre', cle: 'Ris de Veau', nom: 'Ris de veau' },
  { cat: 'Terre', cle: 'Côte à l’Os', nom: 'Côte à l’os limousine', suffixe: 'pour deux' },
  { cat: 'Terre', cle: 'Pithiviers', nom: 'Pithiviers', suffixe: 'pour deux' },
  { cat: 'Mer', cle: 'La Bouillabaisse', nom: 'Bouillabaisse' },
];

// Le Comptoir de l'Écailler (affiche PDF du site, 5 décembre au 1er janvier).
export const ecailler = {
  du: '5 décembre', au: '1er janvier',
  emporter: ['24 décembre', '25 décembre', '31 décembre', '1er janvier'],
  mailCommande: 'mailto:brasserie@bord-o.be?subject=Commande%20plateau%20de%20fruits%20de%20mer%20-%20F%C3%AAtes',
  plateaux: [
    { nom: 'L’Écailler', prix: '35 €', pour: '2 personnes', contenu: ['6 huîtres Cancale Céline n° 3', '2 huîtres plates de Zélande 3/0', 'Crevettes royales (200 g)', 'Bulots (150 g)', 'Bigorneaux (100 g)'] },
    { nom: 'Le Royal', prix: '62 €', pour: '2 personnes', contenu: ['6 huîtres Cancale Céline n° 3', '2 huîtres Gillardeau n° 4', '2 huîtres plates de Zélande 3/0', '1 tourteau entier', 'Crevettes royales (200 g)', 'Bulots (150 g)', 'Bigorneaux (100 g)'] },
    { nom: 'Le Prestige', prix: '85 €', pour: '2 personnes', contenu: ['6 huîtres Cancale Céline n° 3', '2 huîtres Gillardeau n° 4', '2 huîtres plates de Zélande 3/0', '1 homard entier', '1/2 tourteau', 'Crevettes royales (250 g)', 'Bulots (150 g)', 'Bigorneaux (100 g)'] },
  ],
  accompagnement: 'Les plateaux sont accompagnés de pain, de beurre demi-sel, de mayonnaise maison, de citron et de vinaigre à l’échalote. Produits disponibles selon la saison et les arrivages.',
  huitres: [
    { nom: 'Cancale Céline n° 3', six: '12 €', douze: '24 €' },
    { nom: 'Gillardeau n° 4', six: '22 €', douze: '44 €' },
    { nom: 'Plates de Zélande 3/0', six: '15 €', douze: '30 €' },
    { nom: 'Dégustation des trois variétés', six: '18 €', douze: '36 €' },
  ],
  carte: [
    ['Bigorneaux (150 g)', '6 €'], ['Bulots (200 g)', '8 €'], ['Crevettes royales (200 g)', '8 €'], ['Demi-tourteau', '9 €'],
    ['Tourteau entier', '17 €'], ['Demi-homard', '23 €'], ['Homard entier', '42 €'], ['Oursins de saison', 'Prix du jour'],
  ],
};

// Menu Saint-Valentin (affiche PDF du site, édition à confirmer).
export const valentin = {
  prix: '75 €', note: 'par personne',
  etapes: [
    ['Mises en bouche', 'Trois mises en bouche.'],
    ['Entrées', 'Tartare de saumon aux agrumes, guacamole au kiwi, herbes fraîches et grenade. Ravioles de langoustine, bisque crémeuse, zeste de citron vert, herbes fraîches et éclats de pistache.'],
    ['Plats', 'Carré d’agneau rôti à la croûte de pistache, légumes de saison glacés, mousseline de topinambours. Dos de skrei, sauce au vin blanc, gnocchis maison, vongoles, huile verte et aneth.'],
    ['Desserts', 'Cookie mi-cuit à partager, tarte Tatin, crème brûlée à la vanille de Madagascar.'],
  ],
};

export { carteData, boissons };
