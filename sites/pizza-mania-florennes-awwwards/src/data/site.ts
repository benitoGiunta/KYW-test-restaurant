// Contenu de Pizza Mania (Florennes). Source : data/restaurants/pizza-mania-florennes/ (donnees.json, dossier.md), 11/12/2026.
// HYPOTHESES ET COMPLEMENTS (voir RAPPORT.md) :
// - Aucune photo exploitable (un logo seulement) : le site est composé en typographie, sans photo de stock ni fausse photo.
// - Histoire, équipe, e-mail, zone et frais de livraison : inconnus, non inventés. Rien n'est affiché à leur place sauf les `placeholder: true` ci-dessous.
// - La numérotation 1 à 40 des pizzas est un index KYW (ordre de la carte du client), pas la numérotation du restaurant.
// - Orthographe corrigée à la copie : « préstigieuses », « amende », « viande haché », « proscuitto », « oeuf », « fraiche ».
// - Horaires : 17 h 30 à 22 h 00 tous les jours (site du client) ; Facebook mentionne lundi à samedi : dimanche à confirmer.
const nb = ' ';
export const site = {
  nom: 'Pizza Mania',
  enseigne: 'Pizza Mania Florennes',
  description: 'Pizzeria de Florennes, Place Baurain : quarante pizzas de 10 à 15 €, pâtes et lasagnes, à emporter ou livrées. Ouvert tous les soirs de 17 h 30 à 22 h.',
  typeCuisine: 'Pizzeria',
  telephone: '+3271712892',
  telephoneHref: 'tel:+3271712892',
  telephoneLisible: `071${nb}71${nb}28${nb}92`,
  adresse: { rue: 'Place Baurain', numero: '3', cp: '5620', commune: 'Florennes', pays: 'BE' },
  geo: { lat: 50.2511943, lon: 4.6036304 }, // centre de la Place Baurain (approximatif, à confirmer)
  planUrl: 'https://www.openstreetmap.org/?mlat=50.2511943&mlon=4.6036304#map=18/50.2511943/4.6036304',
  commandeUrl: 'https://www.takeaway.com/be-en/menu/pizza-mania-florennes',
  facebookUrl: 'https://www.facebook.com/profile.php?id=61556262104429',
  siteClient: 'https://www.pizzamania-florennes.be',
  bce: '0684968072',
  ouverture: { debut: '17:30', fin: '22:00', debutLisible: `17${nb}h${nb}30`, finLisible: `22${nb}h` },
  jours: ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'],
  joursSchema: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
  avis: { note: '4,5', sur: '5', nombre: 92, source: 'Takeaway.com, page « Avis » du site de Pizza Mania, 11/12/2026' },
  extraitsAvis: [
    { texte: 'Pizzas délicieuses et bien garnies, idem pour les penne scampis. Le restaurant a bien respecté les commentaires notifiés sur la commande.', source: 'Client Takeaway.com, 5 décembre 2026 (orthographe corrigée)' },
    { texte: 'Encore une fois dans les temps et délicieux. Impeccable !', source: 'Client Takeaway.com, 31 octobre 2026' },
  ],
};
export type Plat = { n?: number; nom: string; desc?: string; prix: number; placeholder?: boolean };
export type Famille = { id: string; titre: string; pizza: boolean; plats: Plat[] };
export const carte: Famille[] = [
 {
  "id": "classiques",
  "titre": "Classiques",
  "pizza": true,
  "plats": [
   {
    "n": 1,
    "nom": "Bolognaise",
    "desc": "Viande hachée",
    "prix": 11
   },
   {
    "n": 2,
    "nom": "Chorizo",
    "desc": "Chorizo",
    "prix": 11
   },
   {
    "n": 3,
    "nom": "Régina",
    "desc": "Jambon, champignon",
    "prix": 11
   },
   {
    "n": 4,
    "nom": "Parmigiana",
    "desc": "Poivron, aubergine, parmesan",
    "prix": 11.5
   },
   {
    "n": 5,
    "nom": "Salami",
    "desc": "Salami",
    "prix": 11
   },
   {
    "n": 6,
    "nom": "Napoli",
    "desc": "Anchois, câpre",
    "prix": 11
   },
   {
    "n": 7,
    "nom": "Margherita",
    "desc": "Double mozzarella",
    "prix": 10
   },
   {
    "n": 8,
    "nom": "Prosciutto",
    "desc": "Jambon",
    "prix": 10.5
   }
  ]
 },
 {
  "id": "gourmandes",
  "titre": "Gourmandes",
  "pizza": true,
  "plats": [
   {
    "n": 9,
    "nom": "Tartiflette",
    "desc": "Lardon, pomme de terre, reblochon, crème",
    "prix": 12
   },
   {
    "n": 10,
    "nom": "Merguez",
    "desc": "Merguez, feta",
    "prix": 12.5
   },
   {
    "n": 11,
    "nom": "Végétarienne",
    "desc": "Champignon, poivron, aubergine, olive",
    "prix": 13
   },
   {
    "n": 12,
    "nom": "Express",
    "desc": "Jambon, champignon, artichaut, anchois, olive, œuf",
    "prix": 13.5
   },
   {
    "n": 13,
    "nom": "4 fromages",
    "desc": "4 fromages",
    "prix": 12.5
   },
   {
    "n": 14,
    "nom": "Capricciosa",
    "desc": "Jambon, champignon, œuf",
    "prix": 11.5
   },
   {
    "n": 15,
    "nom": "Forestière",
    "desc": "Lardon, oignon, champignon",
    "prix": 11.5
   },
   {
    "n": 16,
    "nom": "4 venti",
    "desc": "Jambon, champignon, artichaut, olive",
    "prix": 12.5
   },
   {
    "n": 17,
    "nom": "Barbecue",
    "desc": "Lardon, oignon, barbecue",
    "prix": 11
   },
   {
    "n": 18,
    "nom": "Campagnarde",
    "desc": "Fromage de chèvre, lardon",
    "prix": 11.5
   }
  ]
 },
 {
  "id": "del-mondo",
  "titre": "Del mondo",
  "pizza": true,
  "plats": [
   {
    "n": 19,
    "nom": "Miami",
    "desc": "Viande hachée, oignon, barbecue, cornichon",
    "prix": 13.5
   },
   {
    "n": 20,
    "nom": "Orientale",
    "desc": "Poulet, oignon, ananas, amande, raisin sec, miel",
    "prix": 13.5
   },
   {
    "n": 21,
    "nom": "Américaine",
    "desc": "Viande hachée, champignon, oignon, barbecue",
    "prix": 15
   },
   {
    "n": 22,
    "nom": "Chicago",
    "desc": "Base sauce curry et mozzarella, poivron, oignon, viande hachée, poulet",
    "prix": 15
   },
   {
    "n": 23,
    "nom": "Provençale",
    "desc": "Merguez, poivron, oignon, œuf",
    "prix": 14
   },
   {
    "n": 24,
    "nom": "India",
    "desc": "Poulet, curry, oignon, œuf",
    "prix": 12.5
   },
   {
    "n": 25,
    "nom": "Texane",
    "desc": "Viande hachée, oignon, pili pili",
    "prix": 12.5
   },
   {
    "n": 26,
    "nom": "Hawaï",
    "desc": "Jambon, ananas",
    "prix": 11
   },
   {
    "n": 27,
    "nom": "Mexicaine",
    "desc": "Poulet, maïs, poivron, œuf curry",
    "prix": 12.5
   }
  ]
 },
 {
  "id": "di-mare",
  "titre": "Di mare",
  "pizza": true,
  "plats": [
   {
    "n": 28,
    "nom": "Al salmone",
    "desc": "Saumon, oignon",
    "prix": 14
   },
   {
    "n": 29,
    "nom": "Scampis",
    "desc": "Scampis, tomate fraîche",
    "prix": 14.5
   },
   {
    "n": 30,
    "nom": "Pescatore",
    "desc": "Fruits de mer",
    "prix": 13.5
   },
   {
    "n": 31,
    "nom": "Al tonno",
    "desc": "Thon, câpre",
    "prix": 11
   }
  ]
 },
 {
  "id": "prestigieuses",
  "titre": "Prestigieuses",
  "pizza": true,
  "plats": [
   {
    "n": 32,
    "nom": "Maredsous Sp",
    "desc": "Jambon, Maredsous",
    "prix": 14.5
   },
   {
    "n": 33,
    "nom": "Calzone",
    "desc": "3 ingrédients au choix",
    "prix": 14.5
   },
   {
    "n": 34,
    "nom": "La Mania",
    "desc": "Jambon, roquette, tomate fraîche, parmesan, crème balsamique",
    "prix": 15
   },
   {
    "n": 35,
    "nom": "Cannibale",
    "desc": "Viande hachée, poulet, merguez, oignon, barbecue",
    "prix": 15
   },
   {
    "n": 36,
    "nom": "Spéciale",
    "desc": "Scampis, roquette, parmesan, crème balsamique",
    "prix": 14.5
   },
   {
    "n": 37,
    "nom": "Jalapeños poulet",
    "desc": "Poulet, champignon, oignon, jalapeños, roquette",
    "prix": 14
   },
   {
    "n": 38,
    "nom": "Jalapeños kefta",
    "desc": "Viande hachée, champignon, oignon, jalapeños, roquette",
    "prix": 14
   },
   {
    "n": 39,
    "nom": "Kebab",
    "desc": "Viande hachée, oignon, barbecue",
    "prix": 12.5
   },
   {
    "n": 40,
    "nom": "Maredsous",
    "desc": "Maredsous",
    "prix": 12.5
   }
  ]
 },
 {
  "id": "mini",
  "titre": "Mini Mania",
  "pizza": false,
  "plats": [
   {
    "nom": "Mini Mania",
    "desc": "2 ingrédients au choix, jus Capri-Sun, surprise",
    "prix": 8.9
   }
  ]
 },
 {
  "id": "accompagnements",
  "titre": "Accompagnements",
  "pizza": false,
  "plats": [
   {
    "nom": "Stick mozzarella",
    "prix": 3.9
   },
   {
    "nom": "Nuggets",
    "prix": 3.9
   },
   {
    "nom": "Chicken wings",
    "prix": 3.9
   },
   {
    "nom": "Pain maison à l'ail",
    "prix": 5
   },
   {
    "nom": "Pain à l'ail",
    "prix": 4
   }
  ]
 },
 {
  "id": "pasta",
  "titre": "Pasta",
  "pizza": false,
  "plats": [
   {
    "nom": "Penne saumon tomate",
    "prix": 14.5
   },
   {
    "nom": "Penne scampis",
    "prix": 14.5
   },
   {
    "nom": "Lasagne saumon",
    "prix": 14
   },
   {
    "nom": "Penne bolognaise",
    "prix": 11
   },
   {
    "nom": "Penne 4 fromages",
    "prix": 12
   },
   {
    "nom": "Penne jambon crème",
    "prix": 11.5
   },
   {
    "nom": "Lasagne bolognaise",
    "prix": 11
   },
   {
    "nom": "Penne carbonara",
    "prix": 11.5
   },
   {
    "nom": "Penne jambon crème tomate",
    "prix": 11.5
   }
  ]
 },
 {
  "id": "desserts",
  "titre": "Desserts",
  "pizza": false,
  "plats": [
   {
    "nom": "Tiramisu",
    "prix": 4.5
   },
   {
    "nom": "Mousse au chocolat",
    "prix": 4
   }
  ]
 },
 {
  "id": "boissons",
  "titre": "Boissons",
  "pizza": false,
  "plats": [
   {
    "nom": "Oasis tropical 33 cl",
    "prix": 2.5
   },
   {
    "nom": "Fanta Exotic 33 cl",
    "prix": 2.5
   },
   {
    "nom": "Fanta Lemon 33 cl",
    "prix": 2.5
   },
   {
    "nom": "Sprite 33 cl",
    "prix": 2.5
   },
   {
    "nom": "Fanta Lemon 1,5 l",
    "prix": 5
   },
   {
    "nom": "Ice Tea 33 cl",
    "prix": 2.5
   },
   {
    "nom": "Tropico 33 cl",
    "prix": 2.5
   },
   {
    "nom": "Ice Tea pétillant 33 cl",
    "prix": 2.5
   },
   {
    "nom": "Red Bull 25 cl",
    "prix": 3.5
   },
   {
    "nom": "Coca-Cola 33 cl",
    "prix": 2.5
   },
   {
    "nom": "Coca-Cola Zero 33 cl",
    "prix": 2.5
   },
   {
    "nom": "Coca-Cola 1,5 l",
    "prix": 5
   },
   {
    "nom": "Fanta Orange 33 cl",
    "prix": 2.5
   },
   {
    "nom": "Orangina 33 cl",
    "prix": 2.5
   },
   {
    "nom": "Schweppes agrumes 33 cl",
    "prix": 2.5
   },
   {
    "nom": "Jus de pomme pétillant 33 cl",
    "prix": 2.5
   },
   {
    "nom": "Fanta fraise kiwi 33 cl",
    "prix": 2.5
   },
   {
    "nom": "Coca-Cola Cherry 33 cl",
    "prix": 2.5
   }
  ]
 }
];
export const pizzas = carte.filter((f) => f.pizza);
export const nbPizzas = pizzas.reduce((s, f) => s + f.plats.length, 0); // 40
export const prix = (p: number) => p.toLocaleString('fr-BE', { minimumFractionDigits: p % 1 ? 2 : 0, maximumFractionDigits: 2 }).replace(/\s/g, ' ') + ' €';
export const fourchette = (f: Famille) => { const v = f.plats.map((p) => p.prix); return [Math.min(...v), Math.max(...v)] as const; };
export const laMania = pizzas.flatMap((f) => f.plats).find((p) => p.nom === 'La Mania')!;
export const cp = (s: string) => s.replace(/ ([€?!:;»])/g, ' $1');
