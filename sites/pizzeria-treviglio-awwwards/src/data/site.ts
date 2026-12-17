// Contenu unique du site. Source : data/restaurants/pizzeria-treviglio/{donnees.json,dossier.md}.
// Hypothèses (voir RAPPORT.md) :
//  - adresse : « Rue Georges Emmanuel 3, 5020 Flawinne (Namur) » (dossier.md) ; donnees.json dit « 5020 Namur » : douteux, non corrigé.
//  - aucune histoire datée, aucun nom de chef, aucune équipe : rien n’est inventé, la page « Le four » ne dit que ce que le site client dit.
//  - desserts et boissons : absents de la source, donc absents d’ici.
//  - photos du client en 300 px : affichées en ronds de 340 px au plus (un rond = une pizza vue du dessus).
import carteBrute from './carte.json';

export const restaurant = {
  nom: 'Pizzeria Treviglio',
  nomCourt: 'Treviglio',
  devise: "Pizza vera, sapore d’Italia\u202f!",
  cuisine: 'Cuisine italienne, pizzas au feu de bois',
  adresse: { rue: 'Rue Georges Emmanuel 3', cp: '5020', ville: 'Flawinne', commune: 'Namur', pays: 'BE' },
  geo: { lat: 50.4605329, lon: 4.7977141 },
  telephone: { fixe: '+32 81 57 07 90', fixeAffiche: '081 57 07 90', mobile: '+32 493 76 29 27', mobileAffiche: '0493 76 29 27' },
  email: 'info@pizzeriatreviglio.be',
  siteClient: 'https://pizzeriatreviglio.be/',
  contactUrl: 'https://pizzeriatreviglio.be/contact',
  reseaux: [
    { nom: 'Facebook', href: 'https://www.facebook.com/profile.php?id=100088617854588' },
    { nom: 'Instagram', href: 'https://www.instagram.com/trevigliopizzeria/' },
  ],
  services: ['Sur place', 'À emporter', 'Livraison'],
  tva: 'TVA BE 0781.581.854',
  creditPhotos: 'photos : Pizzeria Treviglio',
} as const;

/** Horaires du site client. Deux services par jour ouvert, lundi fermé. */
export const horaires = [
  { jour: 'Lundi', ouvert: false, services: [] as string[] },
  { jour: 'Mardi', ouvert: true, services: ['12 h à 15 h', '17 h 30 à 22 h'] },
  { jour: 'Mercredi', ouvert: true, services: ['12 h à 15 h', '17 h 30 à 22 h'] },
  { jour: 'Jeudi', ouvert: true, services: ['12 h à 15 h', '17 h 30 à 22 h'] },
  { jour: 'Vendredi', ouvert: true, services: ['12 h à 15 h', '17 h 30 à 23 h'] },
  { jour: 'Samedi', ouvert: true, services: ['12 h à 15 h', '17 h 30 à 23 h'] },
  { jour: 'Dimanche', ouvert: true, services: ['12 h à 15 h', '17 h 30 à 22 h'] },
];

export type Plat = { nom: string; description: string; prix: number; ingredients: string[]; placeholder?: boolean };
export type Categorie = { id: string; titre: string; italien: string; ground: 'rosso' | 'bianco' | 'verde'; photo: string; plats: Plat[] };

const meta: Record<string, { id: string; titre: string; italien: string; ground: Categorie['ground']; photo: string }> = {
  'Pizzas cuites au four à bois': { id: 'pizzas', titre: 'Pizzas', italien: 'Pizze', ground: 'bianco', photo: '01' },
  'Salades - Insalate': { id: 'salades', titre: 'Salades', italien: 'Insalate', ground: 'verde', photo: '02' },
  'Entrées froides - Antipasti': { id: 'antipasti', titre: 'Entrées froides', italien: 'Antipasti', ground: 'bianco', photo: '03' },
  'Entrées chaudes - Primi piatti': { id: 'primi', titre: 'Entrées chaudes', italien: 'Primi piatti', ground: 'rosso', photo: '06' },
  'Plats - Secondi': { id: 'secondi', titre: 'Plats', italien: 'Secondi', ground: 'bianco', photo: '08' },
  Accompagnements: { id: 'accompagnements', titre: 'Accompagnements', italien: 'Contorni', ground: 'verde', photo: '' },
};

export const carte: Categorie[] = (carteBrute as { categorie: string; plats: Plat[] }[]).map((c) => ({
  ...meta[c.categorie],
  plats: c.plats,
}));

export const nbPlats = carte.reduce((n, c) => n + c.plats.length, 0);
export const pizzas = carte[0].plats;
export const fourchette = (c: Categorie) => {
  const p = c.plats.map((x) => x.prix);
  return { min: Math.min(...p), max: Math.max(...p) };
};
export const euro = (n: number) => `${n.toFixed(2).replace('.', ',')}\u00a0€`.replace(',00', '');
export const euroEntier = (n: number) => `${String(n).replace('.', ',')}\u00a0€`;

/** Avis affichés sur le site actuel du client (auteur et plateforme non indiqués). */
export const avis = [
  "Pizza très bonne, osso bucco incroyable, les calamars frits une tuerie. Le personnel super aimable, venez sans hésiter c’est une valeur sûre\u202f!",
  'Très bon accueil. Le patron met les clients à l\u2019aise. Plats copieux, produits de qualité. Pizza savoureuse.',
  'Super restaurant à l\u2019ambiance familiale. Service aux petits oignons. Plats authentiques et parfaitement exécutés\u202f!',
];

/** Texte de la page « Le four » : uniquement des faits du site client. */
export const four = {
  titre: 'Le four, la pâte, la table',
  paragraphes: [
    'La pâte repose longtemps, puis se façonne à la main. Elle part au four à bois, dans le four à bois en briques, et ressort croustillante sur les bords.',
    'Les produits sont frais, locaux ou importés d\u2019Italie. Un chef cuisinier expérimenté tient la carte : pizzas, mais aussi ossobuco, scaloppine, ravioli, gambas grillées et frutti di mare.',
    'Le cadre est chaleureux et élégant : on y vient en famille, entre amis, ou à deux pour un dîner romantique. La maison propose aussi la vente à emporter et la livraison.',
  ],
};

export const photos: Record<string, { fichier: string; alt: string }> = {
  '01': { fichier: '01-pizza-ragu-mozzarella.jpg', alt: 'Pizza garnie de ragù et de mozzarella, décorée d\u2019une feuille de basilic' },
  '02': { fichier: '02-salade-roquette-st-jacques.jpg', alt: 'Salade de roquette, copeaux de parmesan, noix de Saint-Jacques et fraises' },
  '03': { fichier: '03-gambas-grillees.jpg', alt: 'Gambas grillées sur un lit de roquette, avec du citron' },
  '04': { fichier: '04-pizzas-dans-le-four.jpg', alt: 'Pizzas crues posées dans le four à bois en briques' },
  '05': { fichier: '05-table-verres-serviettes-rouges.jpg', alt: 'Table dressée : verres, serviettes rouges, huile et vinaigre' },
  '06': { fichier: '06-viande-grillee-ravioli.jpg', alt: 'Viande grillée au parmesan et aux baies roses sur roquette, ravioli en sauce' },
  '07': { fichier: '07-salle-bar-verres-suspendus.jpg', alt: 'La salle et le comptoir, verres suspendus au premier plan' },
  '08': { fichier: '08-four-bois-plats-gratines.jpg', alt: 'Flamme du four à bois et plats gratinés en terre cuite' },
};

export const nav = [
  { href: '/carte/', label: 'Carte' },
  { href: '/a-propos/', label: 'Le four' },
  { href: '/reservation/', label: 'Réserver' },
];

export const site = {
  nom: restaurant.nom,
  description:
    'Pizzeria Treviglio à Flawinne, près de Namur : pizzas au four à bois, pâtes, ossobuco et scaloppine. Sur place, à emporter, livraison. Fermé le lundi.',
};
