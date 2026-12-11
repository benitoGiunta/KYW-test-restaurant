// Tout le contenu du site « Pizza Mania Florennes » (variante portfolio, gabarit Affiche) vit ici.
// Source : data/restaurants/pizza-mania-florennes/ (donnees.json, dossier.md), recherche-client du 11/12/2026.
//
// Hypothèses (marquées `placeholder: true` ou « illustratif » à l'affichage) : la définition humoristique du nom ;
// l'ordre et le regroupement des pizzas « del mondo » dans la bande. Tout le reste est tiré du dossier. Données
// absentes et donc non affichées : e-mail, histoire, équipe, photos (seul le logo existe), note Google, zone et frais
// de livraison, horaires du dimanche (Facebook indique lundi à samedi : signalé sur la page).

export type Jour = 'lundi' | 'mardi' | 'mercredi' | 'jeudi' | 'vendredi' | 'samedi' | 'dimanche';

export interface Creneau { ouverture: string; fermeture: string } // 'HH:MM'
export interface Horaire { jour: Jour; creneaux: Creneau[]; note?: string } // creneaux vide = fermé
export interface Plat { nom: string; description: string; prix: string | null; placeholder: boolean; badges?: ('végé' | 'épicé' | 'signature')[] }
export interface Categorie { categorie: string; liste?: boolean; plats: Plat[] }
export interface Menu { nom: string; prix: string; description: string; placeholder: boolean }
export interface Avis { texte: string; auteur: string; source: string; date: string; placeholder: boolean }
export interface Reseau { nom: string; url: string }
export interface Couche { numero: string; nom: string; detail: string }
export interface Etape { titre: string; texte: string }

export interface Restaurant {
  slug: string;
  nom: string;
  nomLignes: [string, string]; // le nom sur deux registres (contour puis plein)
  baseline: string;
  description: string; // meta description par défaut (50 à 160 caractères)
  url: string; // site actuel du client
  typeCuisine: string; // schema.org servesCuisine
  adresse: { rue: string; numero: string; cp: string; commune: string; pays: string };
  geo: { lat: number; lon: number };
  telephone: string; // format international
  commande: { outil: string; url: string }; // commande en ligne (pas de réservation de table)
  horaires: Horaire[];
  horairesResume: string; // repli sans JavaScript de la pastille d'état
  horairesNote: string;
  reseaux: Reseau[];
  definition: { mot: string; prononciation: string; nature: string; sens: string[]; placeholder: boolean };
  signature: { nom: string; couches: Couche[]; prix: string; prixLabel: string; placeholder: boolean };
  carte: Categorie[];
  menus: Menu[];
  etapes: { livraison: Etape[]; aEmporter: Etape[] };
  avis: Avis[];
  note: { valeur: string; nombre: number; source: string };
  valeurs: string[]; // spécialités, en pastilles
  bce: string;
  logo: { src: string; alt: string; largeur: number; hauteur: number };
  adieu: string; // mot d'adieu géant du pied de page
  colophon: string;
}

export const site: Restaurant = {
  slug: 'pizza-mania-florennes',
  nom: 'Pizza Mania',
  nomLignes: ['Pizza', 'Mania'],
  baseline: 'Quarante pizzas, des pâtes et des desserts, livrés ou à emporter. Place Baurain, Florennes.',
  description: 'Pizza Mania à Florennes : 40 pizzas de 10 à 15 €, pâtes, lasagnes et desserts, en livraison ou à emporter, tous les jours de 17h30 à 22h.',
  url: 'https://www.pizzamania-florennes.be',
  typeCuisine: 'Pizzeria, pâtes, vente à emporter et livraison',
  adresse: { rue: 'Place Baurain', numero: '3', cp: '5620', commune: 'Florennes', pays: 'BE' },
  geo: { lat: 50.2511943, lon: 4.6036304 },
  telephone: '+32 71 71 28 92',
  commande: { outil: 'Takeaway.com', url: 'https://www.takeaway.com/be-en/menu/pizza-mania-florennes' },
  horaires: [
    { jour: 'lundi', creneaux: [{ ouverture: '17:30', fermeture: '22:00' }] },
    { jour: 'mardi', creneaux: [{ ouverture: '17:30', fermeture: '22:00' }] },
    { jour: 'mercredi', creneaux: [{ ouverture: '17:30', fermeture: '22:00' }] },
    { jour: 'jeudi', creneaux: [{ ouverture: '17:30', fermeture: '22:00' }] },
    { jour: 'vendredi', creneaux: [{ ouverture: '17:30', fermeture: '22:00' }] },
    { jour: 'samedi', creneaux: [{ ouverture: '17:30', fermeture: '22:00' }] },
    { jour: 'dimanche', creneaux: [{ ouverture: '17:30', fermeture: '22:00' }] },
  ],
  horairesResume: 'Tous les jours, de 17h30 à 22h',
  horairesNote: 'Horaires du site du restaurant. Le dimanche est à confirmer : la page Facebook indique lundi au samedi.',
  reseaux: [{ nom: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61556262104429' }],
  definition: {
    mot: 'pizza mania',
    prononciation: '[pi.dza ma.nja]',
    nature: 'n. f.',
    sens: [
      'Envie irrépressible de pizza : une pâte, de la tomate, de la mozzarella, et quarante façons de recommencer.',
      'Par extension : la pizzeria de la Place Baurain, à Florennes, qui livre ou prépare à emporter, tous les soirs de 17h30 à 22h. Voir aussi : Mini Mania.',
    ],
    placeholder: true,
  },
  signature: {
    nom: 'Pizza la Mania',
    couches: [
      { numero: '01', nom: 'Sauce tomate', detail: 'la base, sur la pâte' },
      { numero: '02', nom: 'Mozzarella', detail: 'sur toute la pizza' },
      { numero: '03', nom: 'Jambon', detail: 'étalé en tranches' },
      { numero: '04', nom: 'Tomate fraîche', detail: 'en rondelles' },
      { numero: '05', nom: 'Roquette et parmesan', detail: 'finis à la crème balsamique' },
    ],
    prix: '15 €',
    prixLabel: 'la pizza la Mania, la signature de la maison',
    placeholder: false,
  },
  carte: [
   {
    "categorie": "Les classiques",
    "liste": false,
    "plats": [
     {
      "nom": "Pizza bolognaise",
      "description": "Tomate, mozzarella, viande hachée.",
      "prix": "11 €",
      "placeholder": false,
      "badges": []
     },
     {
      "nom": "Pizza chorizo",
      "description": "Tomate, mozzarella, chorizo.",
      "prix": "11 €",
      "placeholder": false,
      "badges": []
     },
     {
      "nom": "Pizza régina",
      "description": "Tomate, mozzarella, jambon, champignon.",
      "prix": "11 €",
      "placeholder": false,
      "badges": []
     },
     {
      "nom": "Pizza parmigiana",
      "description": "Tomate, mozzarella, poivron, aubergine, parmesan.",
      "prix": "11,50 €",
      "placeholder": false,
      "badges": [
       "végé"
      ]
     },
     {
      "nom": "Pizza salami",
      "description": "Tomate, mozzarella, salami.",
      "prix": "11 €",
      "placeholder": false,
      "badges": []
     },
     {
      "nom": "Pizza Napoli",
      "description": "Tomate, mozzarella, anchois, câpre.",
      "prix": "11 €",
      "placeholder": false,
      "badges": []
     },
     {
      "nom": "Pizza Margherita",
      "description": "Tomate, mozzarella, double mozzarella.",
      "prix": "10 €",
      "placeholder": false,
      "badges": [
       "végé"
      ]
     },
     {
      "nom": "Pizza prosciutto",
      "description": "Tomate, mozzarella, jambon.",
      "prix": "10,50 €",
      "placeholder": false,
      "badges": []
     }
    ]
   },
   {
    "categorie": "Les gourmandes",
    "liste": false,
    "plats": [
     {
      "nom": "Pizza tartiflette",
      "description": "Tomate, mozzarella, lardon, pomme de terre, reblochon, crème.",
      "prix": "12 €",
      "placeholder": false,
      "badges": []
     },
     {
      "nom": "Pizza merguez",
      "description": "Tomate, mozzarella, merguez, feta.",
      "prix": "12,50 €",
      "placeholder": false,
      "badges": []
     },
     {
      "nom": "Pizza végétarienne",
      "description": "Tomate, mozzarella, champignon, poivron, aubergine, olive.",
      "prix": "13 €",
      "placeholder": false,
      "badges": [
       "végé"
      ]
     },
     {
      "nom": "Pizza express",
      "description": "Tomate, mozzarella, jambon, champignon, artichaut, anchois, olive, œuf.",
      "prix": "13,50 €",
      "placeholder": false,
      "badges": []
     },
     {
      "nom": "Pizza 4 fromages",
      "description": "Tomate, mozzarella, 4 fromages.",
      "prix": "12,50 €",
      "placeholder": false,
      "badges": [
       "végé"
      ]
     },
     {
      "nom": "Pizza capricciosa",
      "description": "Tomate, mozzarella, jambon, champignon, œuf.",
      "prix": "11,50 €",
      "placeholder": false,
      "badges": []
     },
     {
      "nom": "Pizza forestière",
      "description": "Tomate, mozzarella, lardon, oignon, champignon.",
      "prix": "11,50 €",
      "placeholder": false,
      "badges": []
     },
     {
      "nom": "Pizza 4 venti",
      "description": "Tomate, mozzarella, jambon, champignon, artichaut, olive.",
      "prix": "12,50 €",
      "placeholder": false,
      "badges": []
     },
     {
      "nom": "Pizza barbecue",
      "description": "Tomate, mozzarella, lardon, oignon, barbecue.",
      "prix": "11 €",
      "placeholder": false,
      "badges": []
     },
     {
      "nom": "Pizza campagnarde",
      "description": "Tomate, mozzarella, fromage de chèvre, lardon.",
      "prix": "11,50 €",
      "placeholder": false,
      "badges": []
     }
    ]
   },
   {
    "categorie": "Del mondo",
    "liste": false,
    "plats": [
     {
      "nom": "Pizza Miami",
      "description": "Tomate, mozzarella, viande hachée, oignon, barbecue, cornichon.",
      "prix": "13,50 €",
      "placeholder": false,
      "badges": []
     },
     {
      "nom": "Pizza orientale",
      "description": "Tomate, mozzarella, poulet, oignon, ananas, amande, raisin sec, miel.",
      "prix": "13,50 €",
      "placeholder": false,
      "badges": []
     },
     {
      "nom": "Pizza américaine",
      "description": "Tomate, mozzarella, viande hachée, champignon, oignon, barbecue.",
      "prix": "15 €",
      "placeholder": false,
      "badges": []
     },
     {
      "nom": "Pizza Chicago",
      "description": "Curry, mozzarella, poivron, oignon, viande hachée, poulet.",
      "prix": "15 €",
      "placeholder": false,
      "badges": []
     },
     {
      "nom": "Pizza provençale",
      "description": "Tomate, mozzarella, merguez, poivron, oignon, œuf.",
      "prix": "14 €",
      "placeholder": false,
      "badges": []
     },
     {
      "nom": "Pizza India",
      "description": "Tomate, mozzarella, poulet, curry, oignon, œuf.",
      "prix": "12,50 €",
      "placeholder": false,
      "badges": []
     },
     {
      "nom": "Pizza texane",
      "description": "Tomate, mozzarella, viande hachée, oignon, pili pili.",
      "prix": "12,50 €",
      "placeholder": false,
      "badges": [
       "épicé"
      ]
     },
     {
      "nom": "Pizza Hawaï",
      "description": "Tomate, mozzarella, jambon, ananas.",
      "prix": "11 €",
      "placeholder": false,
      "badges": []
     },
     {
      "nom": "Pizza mexicaine",
      "description": "Tomate, mozzarella, poulet, maïs, poivron, œuf curry.",
      "prix": "12,50 €",
      "placeholder": false,
      "badges": []
     }
    ]
   },
   {
    "categorie": "Di mare",
    "liste": false,
    "plats": [
     {
      "nom": "Pizza al salmone",
      "description": "Tomate, mozzarella, saumon, oignon.",
      "prix": "14 €",
      "placeholder": false,
      "badges": []
     },
     {
      "nom": "Pizza scampis",
      "description": "Tomate, mozzarella, scampis, tomate fraîche.",
      "prix": "14,50 €",
      "placeholder": false,
      "badges": []
     },
     {
      "nom": "Pizza pescatore",
      "description": "Tomate, mozzarella, fruits de mer.",
      "prix": "13,50 €",
      "placeholder": false,
      "badges": []
     },
     {
      "nom": "Pizza al tonno",
      "description": "Tomate, mozzarella, thon, câpre.",
      "prix": "11 €",
      "placeholder": false,
      "badges": []
     }
    ]
   },
   {
    "categorie": "Les prestigieuses",
    "liste": false,
    "plats": [
     {
      "nom": "Pizza Maredsous et jambon",
      "description": "Tomate, mozzarella, jambon, maredsous.",
      "prix": "14,50 €",
      "placeholder": false,
      "badges": []
     },
     {
      "nom": "Pizza calzone",
      "description": "Tomate, mozzarella, 3 ingrédients au choix.",
      "prix": "14,50 €",
      "placeholder": false,
      "badges": []
     },
     {
      "nom": "Pizza la Mania",
      "description": "Tomate, mozzarella, jambon, roquette, tomate fraîche, parmesan, crème balsamique.",
      "prix": "15 €",
      "placeholder": false,
      "badges": [
       "signature"
      ]
     },
     {
      "nom": "Pizza cannibale",
      "description": "Tomate, mozzarella, viande hachée, poulet, merguez, oignon, barbecue.",
      "prix": "15 €",
      "placeholder": false,
      "badges": []
     },
     {
      "nom": "Pizza spéciale",
      "description": "Tomate, mozzarella, scampis, roquette, parmesan, crème balsamique.",
      "prix": "14,50 €",
      "placeholder": false,
      "badges": []
     },
     {
      "nom": "Pizza jalapenos poulet",
      "description": "Tomate, mozzarella, poulet, champignon, oignon, jalapenos, roquette.",
      "prix": "14 €",
      "placeholder": false,
      "badges": [
       "épicé"
      ]
     },
     {
      "nom": "Pizza jalapenos kefta",
      "description": "Tomate, mozzarella, viande hachée, champignon, oignon, jalapenos, roquette.",
      "prix": "14 €",
      "placeholder": false,
      "badges": [
       "épicé"
      ]
     },
     {
      "nom": "Pizza kebab",
      "description": "Tomate, mozzarella, viande hachée, oignon, barbecue.",
      "prix": "12,50 €",
      "placeholder": false,
      "badges": []
     },
     {
      "nom": "Pizza Maredsous",
      "description": "Tomate, mozzarella, maredsous.",
      "prix": "12,50 €",
      "placeholder": false,
      "badges": []
     }
    ]
   },
   {
    "categorie": "Mini Mania",
    "liste": false,
    "plats": [
     {
      "nom": "Mini Mania",
      "description": "Tomate, mozzarella, 2 ingrédients au choix, jus Capri-Sun, surprise.",
      "prix": "8,90 €",
      "placeholder": false,
      "badges": []
     }
    ]
   },
   {
    "categorie": "Les accompagnements",
    "liste": false,
    "plats": [
     {
      "nom": "Stick mozzarella",
      "description": "",
      "prix": "3,90 €",
      "placeholder": false,
      "badges": []
     },
     {
      "nom": "Nuggets",
      "description": "",
      "prix": "3,90 €",
      "placeholder": false,
      "badges": []
     },
     {
      "nom": "Chicken wings",
      "description": "",
      "prix": "3,90 €",
      "placeholder": false,
      "badges": []
     },
     {
      "nom": "Pain maison à l’ail",
      "description": "",
      "prix": "5 €",
      "placeholder": false,
      "badges": []
     },
     {
      "nom": "Pain à l’ail",
      "description": "",
      "prix": "4 €",
      "placeholder": false,
      "badges": []
     }
    ]
   },
   {
    "categorie": "Pâtes et lasagnes",
    "liste": false,
    "plats": [
     {
      "nom": "Penne saumon tomate",
      "description": "",
      "prix": "14,50 €",
      "placeholder": false,
      "badges": []
     },
     {
      "nom": "Penne scampis",
      "description": "",
      "prix": "14,50 €",
      "placeholder": false,
      "badges": []
     },
     {
      "nom": "Lasagne saumon",
      "description": "",
      "prix": "14 €",
      "placeholder": false,
      "badges": []
     },
     {
      "nom": "Penne bolognaise",
      "description": "",
      "prix": "11 €",
      "placeholder": false,
      "badges": []
     },
     {
      "nom": "Penne 4 fromages",
      "description": "",
      "prix": "12 €",
      "placeholder": false,
      "badges": []
     },
     {
      "nom": "Penne jambon crème",
      "description": "",
      "prix": "11,50 €",
      "placeholder": false,
      "badges": []
     },
     {
      "nom": "Lasagne bolognaise",
      "description": "",
      "prix": "11 €",
      "placeholder": false,
      "badges": []
     },
     {
      "nom": "Penne carbonara",
      "description": "",
      "prix": "11,50 €",
      "placeholder": false,
      "badges": []
     },
     {
      "nom": "Penne jambon crème tomate",
      "description": "",
      "prix": "11,50 €",
      "placeholder": false,
      "badges": []
     }
    ]
   },
   {
    "categorie": "Desserts",
    "liste": false,
    "plats": [
     {
      "nom": "Tiramisu",
      "description": "",
      "prix": "4,50 €",
      "placeholder": false,
      "badges": []
     },
     {
      "nom": "Mousse au chocolat",
      "description": "",
      "prix": "4 €",
      "placeholder": false,
      "badges": []
     }
    ]
   },
   {
    "categorie": "Boissons",
    "liste": true,
    "plats": [
     {
      "nom": "Oasis tropical 33 cl",
      "description": "",
      "prix": "2,50 €",
      "placeholder": false,
      "badges": []
     },
     {
      "nom": "Fanta Exotic 33 cl",
      "description": "",
      "prix": "2,50 €",
      "placeholder": false,
      "badges": []
     },
     {
      "nom": "Fanta Lemon 33 cl",
      "description": "",
      "prix": "2,50 €",
      "placeholder": false,
      "badges": []
     },
     {
      "nom": "Sprite 33 cl",
      "description": "",
      "prix": "2,50 €",
      "placeholder": false,
      "badges": []
     },
     {
      "nom": "Fanta Lemon 1,5 L",
      "description": "",
      "prix": "5 €",
      "placeholder": false,
      "badges": []
     },
     {
      "nom": "Ice Tea 33 cl",
      "description": "",
      "prix": "2,50 €",
      "placeholder": false,
      "badges": []
     },
     {
      "nom": "Tropico 33 cl",
      "description": "",
      "prix": "2,50 €",
      "placeholder": false,
      "badges": []
     },
     {
      "nom": "Ice Tea pétillant 33 cl",
      "description": "",
      "prix": "2,50 €",
      "placeholder": false,
      "badges": []
     },
     {
      "nom": "Red Bull 25 cl",
      "description": "",
      "prix": "3,50 €",
      "placeholder": false,
      "badges": []
     },
     {
      "nom": "Coca-Cola 33 cl",
      "description": "",
      "prix": "2,50 €",
      "placeholder": false,
      "badges": []
     },
     {
      "nom": "Coca-Cola Zero 33 cl",
      "description": "",
      "prix": "2,50 €",
      "placeholder": false,
      "badges": []
     },
     {
      "nom": "Coca-Cola 1,5 L",
      "description": "",
      "prix": "5 €",
      "placeholder": false,
      "badges": []
     },
     {
      "nom": "Fanta Orange 33 cl",
      "description": "",
      "prix": "2,50 €",
      "placeholder": false,
      "badges": []
     },
     {
      "nom": "Orangina 33 cl",
      "description": "",
      "prix": "2,50 €",
      "placeholder": false,
      "badges": []
     },
     {
      "nom": "Schweppes agrumes 33 cl",
      "description": "",
      "prix": "2,50 €",
      "placeholder": false,
      "badges": []
     },
     {
      "nom": "Jus de pomme pétillant 33 cl",
      "description": "",
      "prix": "2,50 €",
      "placeholder": false,
      "badges": []
     },
     {
      "nom": "Fanta fraise kiwi 33 cl",
      "description": "",
      "prix": "2,50 €",
      "placeholder": false,
      "badges": []
     },
     {
      "nom": "Coca-Cola Cherry 33 cl",
      "description": "",
      "prix": "2,50 €",
      "placeholder": false,
      "badges": []
     }
    ]
   }
  ],
  menus: [
    { nom: 'Mini Mania', prix: '8,90 €', description: 'Le menu enfant : pizza sauce tomate et mozzarella, 2 ingrédients au choix, jus Capri-Sun et une surprise.', placeholder: false },
  ],
  etapes: {
    livraison: [
      { titre: 'Choisissez', texte: 'Quarante pizzas, des pâtes, des desserts : la carte est en ligne, avec les prix.' },
      { titre: 'Commandez', texte: 'La commande se passe sur Takeaway.com, avec livraison à domicile.' },
      { titre: 'Recevez', texte: 'La pizza arrive chez vous, entre 17h30 et 22h.' },
    ],
    aEmporter: [
      { titre: 'Choisissez', texte: 'Même carte, mêmes prix, pour la livraison comme pour l’emporter.' },
      { titre: 'Commandez', texte: 'Sur Takeaway.com, en choisissant « à emporter ».' },
      { titre: 'Passez la prendre', texte: 'Place Baurain 3, à Florennes, entre 17h30 et 22h.' },
    ],
  },
  avis: [
    { texte: 'Pizzas délicieuses et bien garnies. Idem pour les pennes scampis. Le restaurant a bien respecté les commentaires notifiés sur la commande.', auteur: 'Marie', source: 'Takeaway.com', date: '2026-12-05', placeholder: false },
    { texte: 'Livraison rapide, livreur au top !', auteur: 'Tomy', source: 'Takeaway.com', date: '2026-11-18', placeholder: false },
    { texte: 'Encore une fois dans les temps et délicieux. Impeccable !', auteur: 'Jean', source: 'Takeaway.com', date: '2026-10-31', placeholder: false },
    { texte: 'Rapide comme d’hab.', auteur: 'Justinien', source: 'Takeaway.com', date: '2026-10-29', placeholder: false },
  ],
  note: { valeur: '4,5', nombre: 92, source: 'Takeaway.com, page avis du restaurant, 11/12/2026' },
  valeurs: ['40 pizzas', 'Pizzas del mondo', 'Pizzas di mare', 'Fromages belges type Maredsous', 'Penne et lasagnes', 'Tiramisu', 'Pain à l’ail', 'Mini Mania pour les enfants'],
  bce: 'BCE 0684968072',
  logo: { src: '/logo-pizza-mania.webp', alt: 'Logo Pizza Mania : une toque de chef et le nom en écriture manuscrite noire', largeur: 465, hauteur: 320 },
  adieu: 'À table !',
  colophon: 'Caractère Archivo (Google Fonts, licence OFL). Logo : Pizza Mania. Aucune photo du restaurant n’était disponible : le plat est dessiné par KYW.',
};

/** Adresse sur une ligne. */
export const adresseLigne = (r: Restaurant = site) => `${r.adresse.rue} ${r.adresse.numero}, ${r.adresse.cp} ${r.adresse.commune}`;

/** Horaires lisibles : '17:30 à 22:00' ou la note. */
export const horaireTexte = (h: Horaire) =>
  h.creneaux.length ? h.creneaux.map((c) => `${c.ouverture} à ${c.fermeture}`).join(', ') : h.note || 'fermé';

/** Téléphone pour href="tel:" (sans espaces). */
export const telHref = (r: Restaurant = site) => `tel:${r.telephone.replace(/\s+/g, '')}`;

/** Jour abrégé en 3 lettres pour les cartes d'horaires. */
export const jourCourt = (j: Jour) => ({ lundi: 'Lun', mardi: 'Mar', mercredi: 'Mer', jeudi: 'Jeu', vendredi: 'Ven', samedi: 'Sam', dimanche: 'Dim' })[j];

const tousLesPlats = () => site.carte.flatMap((c) => c.plats);
/** Les six plats du bento de l'accueil, choisis par nom. */
export const bentoAccueil = (): Plat[] =>
  ['Pizza la Mania', 'Pizza tartiflette', 'Pizza Maredsous et jambon', 'Pizza scampis', 'Pizza Margherita', 'Penne scampis']
    .map((n) => tousLesPlats().find((p) => p.nom === n)!);

/** Les pizzas del mondo pour la bande de l'accueil. */
export const delMondo = (): Plat[] => site.carte.find((c) => c.categorie === 'Del mondo')!.plats;
