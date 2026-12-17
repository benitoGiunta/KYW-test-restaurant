// Tout le contenu du site vit ici. Source : data/restaurants/<slug>/donnees.json et photos/index.json.
// Les trous des données réelles sont comblés par des données fictives marquées `placeholder: true` :
// un gabarit les affiche, la revue les signale, le client les remplace.

export type Jour = 'lundi' | 'mardi' | 'mercredi' | 'jeudi' | 'vendredi' | 'samedi' | 'dimanche';

export interface Creneau { ouverture: string; fermeture: string } // 'HH:MM'
export interface Horaire { jour: Jour; creneaux: Creneau[]; note?: string } // creneaux vide = fermé
export interface Plat { nom: string; description: string; prix: string | null; placeholder: boolean }
export interface Categorie { categorie: string; plats: Plat[] }
export interface Menu { nom: string; prix: string; description: string; placeholder: boolean }
export interface Membre { nom: string; role: string; photo?: string; placeholder: boolean }
export interface Avis { texte: string; auteur: string; source: string; date: string; note?: number; placeholder: boolean }
export interface Photo { src: string; alt: string; largeur: number; hauteur: number; placeholder: boolean }
export interface Reseau { nom: string; url: string }

export interface Restaurant {
  slug: string;
  nom: string;
  baseline: string;
  description: string; // meta description par défaut (50 à 160 caractères)
  url: string; // site actuel du client
  typeCuisine: string; // schema.org servesCuisine
  adresse: { rue: string; numero: string; cp: string; commune: string; pays: string };
  geo: { lat: number; lon: number };
  telephone: string; // format international
  email: { valeur: string; placeholder: boolean };
  reservation: { outil: string; url: string };
  horaires: Horaire[];
  reseaux: Reseau[];
  carte: Categorie[];
  menus: Menu[];
  histoire: string[]; // un paragraphe par entrée
  equipe: Membre[];
  avis: Avis[];
  photos: Photo[];
  valeurs: string[];
}

const photo = (src: string, alt: string, largeur: number, hauteur: number, placeholder = false): Photo => ({ src, alt, largeur, hauteur, placeholder });

export const site: Restaurant = {
  slug: 'bord-o-wepion',
  nom: "Bord'O",
  baseline: 'Une brasserie nouvelle génération, au bord de la Meuse à Wépion.',
  description:
    "Bord'O, brasserie nouvelle génération à Wépion (Namur) : cuisine française aux saveurs du monde, terrasse sur la Meuse, ponton privé, ouvert 7 jours sur 7.",
  url: 'https://www.bord-o.be',
  typeCuisine: 'Brasserie, cuisine française revisitée aux saveurs du monde',
  adresse: { rue: 'Rue Adrien de Prémorel', numero: '29', cp: '5100', commune: 'Wépion', pays: 'BE' },
  geo: { lat: 50.4247, lon: 4.8658 }, // illustratif : GPS absent du dossier (position approximative de Wépion, non utilisée pour un itinéraire)
  telephone: '+32 81 81 22 29',
  email: { valeur: 'brasserie@bord-o.be', placeholder: false },
  reservation: { outil: 'le module de réservation en ligne', url: "https://aurorarestaurant.pro/r/bord-o-1w00" },
  horaires: [
    { jour: 'lundi', creneaux: [{ ouverture: '12:00', fermeture: '14:30' }, { ouverture: '18:30', fermeture: '22:30' }] },
    { jour: 'mardi', creneaux: [{ ouverture: '12:00', fermeture: '14:30' }, { ouverture: '18:30', fermeture: '22:30' }] },
    { jour: 'mercredi', creneaux: [{ ouverture: '12:00', fermeture: '14:30' }, { ouverture: '18:30', fermeture: '22:30' }] },
    { jour: 'jeudi', creneaux: [{ ouverture: '12:00', fermeture: '14:30' }, { ouverture: '18:30', fermeture: '22:30' }] },
    { jour: 'vendredi', creneaux: [{ ouverture: '12:00', fermeture: '14:30' }, { ouverture: '18:30', fermeture: '22:30' }] },
    { jour: 'samedi', creneaux: [{ ouverture: '12:00', fermeture: '14:30' }, { ouverture: '18:30', fermeture: '22:30' }] },
    { jour: 'dimanche', creneaux: [{ ouverture: '12:00', fermeture: '22:30' }], note: 'cuisine en continu' },
  ],
  reseaux: [],
  carte: [
    {
      "categorie": "Pour l'apéro",
      "plats": [
        {
          "nom": "Œufs mayonnaise truffés",
          "description": "3 pièces",
          "prix": "6,5 €",
          "placeholder": false
        },
        {
          "nom": "Tartare Signature",
          "description": "Tartare de bœuf relevé, brioche dorée, crème truffée, pickles d'oignon, cheveux d'ange - 1 pièce.",
          "prix": "8 €",
          "placeholder": false
        },
        {
          "nom": "Houmous",
          "description": "Effiloché de boeuf, grenade, fruits secs, herbes fraîches.",
          "prix": "20 €",
          "placeholder": false
        },
        {
          "nom": "Calamars frits",
          "description": "Sauce tartare",
          "prix": "19 €",
          "placeholder": false
        },
        {
          "nom": "Lobster roll",
          "description": "Pain brioché garni de homard, mayonnaise, citron et herbes fraîches.",
          "prix": "19 €",
          "placeholder": false
        },
        {
          "nom": "Saint-Jacques dans leur coquille",
          "description": "Beurre blanc et fondue de poireaux.",
          "prix": "6,5 € la pièce / 30 € les 5 pièces",
          "placeholder": false
        },
        {
          "nom": "Os à moelle",
          "description": "Pleurotes poêlés et pain toasté.",
          "prix": "21 €",
          "placeholder": false
        }
      ]
    },
    {
      "categorie": "Entrées",
      "plats": [
        {
          "nom": "Ris de veau croustillant",
          "description": "Sauce grand-mère.",
          "prix": "26 €",
          "placeholder": false
        },
        {
          "nom": "Foie gras maison",
          "description": "Confit d'échalotes et brioche dorée",
          "prix": "22 €",
          "placeholder": false
        },
        {
          "nom": "Croquettes de Fromage",
          "description": "2 pièces",
          "prix": "16 €",
          "placeholder": false
        },
        {
          "nom": "Croquettes de Crevettes",
          "description": "2 pièces.",
          "prix": "23 €",
          "placeholder": false
        },
        {
          "nom": "Carpaccio de Saint-Jacques",
          "description": "Guacamole au kiwi, vinaigrette asiatique et herbes fraîches.",
          "prix": "22 €",
          "placeholder": false
        },
        {
          "nom": "Soupe à l’oignon traditionnelle",
          "description": "",
          "prix": "17 €",
          "placeholder": false
        },
        {
          "nom": "Tataki de thon rouge",
          "description": "Rôti au sésame, chimichurri.",
          "prix": "22 €",
          "placeholder": false
        },
        {
          "nom": "Toast",
          "description": "Champignons des bois et foie gras.",
          "prix": "22 €",
          "placeholder": false
        },
        {
          "nom": "Raviole géante aux champignons",
          "description": "Raviole de \"Fameuse Pasta\", foie gras poêlé sauce au foie gras truffée.",
          "prix": "26 €",
          "placeholder": false
        }
      ]
    },
    {
      "categorie": "Fraîcheurs",
      "plats": [
        {
          "nom": "Salade César",
          "description": "",
          "prix": "22 €",
          "placeholder": false
        },
        {
          "nom": "Salade de croustillant de brie",
          "description": "Poire rôtie, noix caramélisées, pain perdu au romarin et vinaigrette au miel.",
          "prix": "23 €",
          "placeholder": false
        },
        {
          "nom": "Salade de tataki de thon",
          "description": "Fenouil, orange, noix et croûtons de pain d’épices.",
          "prix": "28 €",
          "placeholder": false
        }
      ]
    },
    {
      "categorie": "Pâtes fraîches",
      "plats": [
        {
          "nom": "Effiloché de canard confit",
          "description": "Jus aux cèpes, parmesan et petits pois. Choix de pâtes : pennes, spaghettis, tagliatelles ou pappardelles.",
          "prix": "26 €",
          "placeholder": false
        },
        {
          "nom": "Vongole",
          "description": "Vongoles, Vin blanc, huile d'olive, ail, persil",
          "prix": "24 €",
          "placeholder": false
        },
        {
          "nom": "Cacio e pepe",
          "description": "Pecorino et poivre noir.",
          "prix": "19 €",
          "placeholder": false
        },
        {
          "nom": "Lasagnes au bœuf",
          "description": "Bœuf effiloché et espuma au parmesan.",
          "prix": "28 €",
          "placeholder": false
        }
      ]
    },
    {
      "categorie": "Terre",
      "plats": [
        {
          "nom": "Pavé de Bœuf",
          "description": "Pavé de bœuf, salade, sauce et accompagnement au choix.",
          "prix": "28 €",
          "placeholder": false
        },
        {
          "nom": "Tartare Préparé",
          "description": "Tartare de bœuf haché, cornichons, échalottes, câpres.",
          "prix": "20 €",
          "placeholder": false
        },
        {
          "nom": "Hamburger Maison",
          "description": "Pur boeuf, sauce maison, cheddar, cornichons, salade, tomates, oignons.",
          "prix": "21 €",
          "placeholder": false
        },
        {
          "nom": "Vol-au-vent",
          "description": "Frites",
          "prix": "24 €",
          "placeholder": false
        },
        {
          "nom": "Tagliata",
          "description": "Risotto aux champignons des bois, soupçon de gorgonzola, figues rôties et noisettes torréfiées.",
          "prix": "31 €",
          "placeholder": false
        },
        {
          "nom": "Ris de Veau",
          "description": "Purée de butternut fumée, légumes du moment, pickles de graines de moutarde et jus au porto.",
          "prix": "39 €",
          "placeholder": false
        },
        {
          "nom": "Côte à l’Os limousine - 2 pers.",
          "description": "Pomme de terre rissolée et os à moelle. Sauce et accompagnement au choix.",
          "prix": "85 €",
          "placeholder": false
        },
        {
          "nom": "Entrecôte Irlandaise",
          "description": "Salade, sauce et accompagnement au choix.",
          "prix": "35 €",
          "placeholder": false
        },
        {
          "nom": "Filet pur Limousin",
          "description": "Salade et accompagnement au choix.",
          "prix": "39 €",
          "placeholder": false
        },
        {
          "nom": "Onglet de boeuf à l'échalote",
          "description": "Salade du moment et accompagnement au choix.",
          "prix": "29 €",
          "placeholder": false
        },
        {
          "nom": "Cassoulet du chef",
          "description": "",
          "prix": "29 €",
          "placeholder": false
        },
        {
          "nom": "Boulettes",
          "description": "Sauce tomate ou liégeoise, accompagnement au choix.",
          "prix": "19 €",
          "placeholder": false
        },
        {
          "nom": "Magret de canard rôti",
          "description": "Légumes du moment, sauce à la figue et pommes dauphines.",
          "prix": "34 €",
          "placeholder": false
        },
        {
          "nom": "Pithiviers - 2 pers.",
          "description": "Haché de veau, canard, foie gras et duxelles de champignons (notre coup de cœur).",
          "prix": "79 €",
          "placeholder": false
        },
        {
          "nom": "Filet de biche",
          "description": "Garniture automnale. Poire pochée au vin rouge, pomme et champignons des bois, crémeux de potimarron, sauce poivrade et pommes dauphines.",
          "prix": "36 €",
          "placeholder": false
        },
        {
          "nom": "Civet de cerf",
          "description": "Garniture automnale. Poire pochée au vin rouge, pomme et champignons des bois et pommes dauphines.",
          "prix": "32 €",
          "placeholder": false
        }
      ]
    },
    {
      "categorie": "Mer",
      "plats": [
        {
          "nom": "Saumon rôti",
          "description": "Sauce au vin jaune et à l'aneth, légumes du moment, pickles.",
          "prix": "32 €",
          "placeholder": false
        },
        {
          "nom": "La Bouillabaisse",
          "description": "Pêche du jour, jus façon bouillabaisse, pain toasté, rouille.",
          "prix": "32 €",
          "placeholder": false
        },
        {
          "nom": "Duo de Solettes",
          "description": "Légumes de saison et accompagnement au choix.",
          "prix": "33 €",
          "placeholder": false
        },
        {
          "nom": "Le Bord'O",
          "description": "Maquereaux, bisque crémeuse, poireaux, huile verte, zeste de citron, œufs de truite et pommes nature.",
          "prix": "28 €",
          "placeholder": false
        },
        {
          "nom": "Thon mi-cuit",
          "description": "Bouillon de lait de coco aux saveurs d'Asie, udon et légumes croquants.",
          "prix": "34 €",
          "placeholder": false
        },
        {
          "nom": "Saint-Jacques grenobloise",
          "description": "Purée de panais, croûtons de brioche, beurre noisette aux câpres et citron, légumes du moment.",
          "prix": "34 €",
          "placeholder": false
        }
      ]
    },
    {
      "categorie": "Desserts",
      "plats": [
        {
          "nom": "Crème brûlée",
          "description": "",
          "prix": "10 €",
          "placeholder": false
        },
        {
          "nom": "Mousse au chocolat",
          "description": "",
          "prix": "11 €",
          "placeholder": false
        },
        {
          "nom": "Moelleux au chocolat",
          "description": "",
          "prix": "11 €",
          "placeholder": false
        },
        {
          "nom": "Cookie mi-cuit à partager",
          "description": "2 personnes (11 € par personne)",
          "prix": "11 €",
          "placeholder": false
        },
        {
          "nom": "Profiterole",
          "description": "Glace vanille et chocolat fondu",
          "prix": "12 €",
          "placeholder": false
        },
        {
          "nom": "Café gourmand",
          "description": "Assortiment de desserts",
          "prix": "15 €",
          "placeholder": false
        },
        {
          "nom": "Crêpes mikado",
          "description": "",
          "prix": "12 €",
          "placeholder": false
        },
        {
          "nom": "Mille-feuille pistache",
          "description": "Crème de pistache et fruits rouges",
          "prix": "13 €",
          "placeholder": false
        },
        {
          "nom": "Paris-Brest à partager",
          "description": "2 personnes (15 € par personne)",
          "prix": "15 €",
          "placeholder": false
        },
        {
          "nom": "Tiramisu glacé",
          "description": "",
          "prix": "10 €",
          "placeholder": false
        },
        {
          "nom": "Dame blanche",
          "description": "",
          "prix": "11 €",
          "placeholder": false
        },
        {
          "nom": "Dame noire",
          "description": "",
          "prix": "11 €",
          "placeholder": false
        },
        {
          "nom": "Brésilienne",
          "description": "",
          "prix": "11 €",
          "placeholder": false
        },
        {
          "nom": "Glaces",
          "description": "Choix : vanille, chocolat, moka, pistache, fraise.",
          "prix": "4 € la boule / 8 € les deux boules",
          "placeholder": false
        },
        {
          "nom": "Sorbet",
          "description": "Choix : citron, framboise, fruit de la passion.",
          "prix": "4 € la boule / 8 € les deux boules",
          "placeholder": false
        }
      ]
    },
    {
      "categorie": "Boissons (extrait de la carte)",
      "plats": [
        {
          "nom": "Apéritifs",
          "description": "",
          "prix": "5,60 à 12 €",
          "placeholder": false
        },
        {
          "nom": "Cocktails et Spritz",
          "description": "",
          "prix": "11 à 13 €",
          "placeholder": false
        },
        {
          "nom": "Gins de Namur",
          "description": "",
          "prix": "12 €",
          "placeholder": false
        },
        {
          "nom": "Bières au fût",
          "description": "Jupiler 25 cl 3,70 €, Leffe 5 €, Triple Karmeliet 6,60 €.",
          "prix": null,
          "placeholder": false
        },
        {
          "nom": "Digestifs",
          "description": "",
          "prix": "8,50 à 12,50 €",
          "placeholder": false
        },
        {
          "nom": "Vins, eaux, softs et boissons chaudes",
          "description": "Carte complète à consulter sur place.",
          "prix": null,
          "placeholder": true
        }
      ]
    }
  ],
  menus: [
    { nom: 'Menu spécial Saint-Valentin', prix: '75 € par personne', description: "Trois mises en bouche. Entrées : tartare de saumon aux agrumes, guacamole au kiwi, herbes fraîches et grenade ; ravioles de langoustine, bisque crémeuse, zeste de citron vert, herbes fraîches et éclats de pistache. Plats : carré d'agneau rôti à la croûte de pistache, légumes de saison glacés, mousseline de topinambours ; dos de skrei, sauce au vin blanc, gnocchis maison, vongoles, huile verte et aneth. Desserts : cookie mi-cuit à partager, tarte Tatin, crème brûlée à la vanille de Madagascar.", placeholder: false },
    { nom: 'Menu enfants', prix: '12 à 14 €', description: 'Hamburger frites 13 €, steak frites 14 €, coquillettes jambon crème 12 €, boulettes sauce tomate 12 €.', placeholder: false },
  ],
  histoire: [
    "« Derrière Bord'O, il y a Semih. Un passionné de cuisine et d'accueil, qui a fait le pari d'un lieu chaleureux et raffiné. »",
    'La maison occupe les quais de Wépion, avec une architecture lumineuse, un design moderne et, depuis la salle comme depuis la terrasse, une vue sur la Meuse et le château de Dave.',
    'La carte mêle les classiques de la brasserie à des influences méditerranéennes, asiatiques ou orientales : produits frais, plats faits maison.',
    "Un lieu où la gastronomie française rencontre le monde, dans une ambiance contemporaine et chaleureuse.",
  ],
  equipe: [{ nom: 'Semih', role: 'Porteur du projet', placeholder: false }],
  avis: [],
  photos: [
    photo('/photos/facade-terrasse.webp', "Façade vitrée de la brasserie et sa terrasse, côté quai", 1800, 1013),
    photo('/photos/terrasse-parasols.webp', "Terrasse couverte au bord de la Meuse, tables dressées et parasol", 1125, 693),
    photo('/photos/terrasse-vue-meuse.webp', "Terrasse vitrée, tables et chaises, vue sur la Meuse et les berges boisées", 1000, 1746),
    photo('/photos/terrasse-chateau.webp', "Terrasse face à la Meuse, une bâtisse au loin", 1000, 1704),
    photo('/photos/paysage-meuse-rochers.webp', "Paysage de la Meuse et de ses rochers", 1500, 784),
    photo('/photos/salle-olivier.webp', "Salle lumineuse, grand arbre en pot et tables rondes", 1000, 1500),
    photo('/photos/salle-fauteuils.webp', "Salle, fauteuils clairs, arbre en pot, menu posé sur une table", 1000, 1500),
    photo('/photos/salle-banquettes.webp', "Salle, banquettes et tables dressées, éclairage tamisé", 1000, 1734),
    photo('/photos/salle-table-ronde.webp', "Table ronde dressée devant les baies vitrées", 1000, 1741),
    photo('/photos/table-ambiance-soir.webp', "Table dressée en lumière chaude, verres à pied", 1000, 1500),
    photo('/photos/entree-vitre-bordo.webp', "Porte vitrée à l'enseigne Bord'O gravée, plantes", 1000, 1500),
    photo('/photos/service-eau-verres.webp', "Service de l'eau dans des verres, fond de verdure", 1000, 1500),
    photo('/photos/verre-vin-blanc-meuse.webp', "Verre de vin blanc en main, la Meuse floue à l'arrière-plan", 1000, 1500),
    photo('/photos/plats-service-assiettes-bordo.webp', "Deux assiettes Bord'O portées au service, viande en sauce et légumes verts", 1500, 1000),
    photo('/photos/riz-crevettes.webp', "Assiette Bord'O de riz jaune, crevettes et herbes", 1500, 1000),
    photo('/photos/tartine-assiette.webp', "Assiette portée à la main : tartine garnie de viande crue et micro-pousses", 1000, 1333),
    photo('/photos/assiettes-service.webp', "Deux assiettes Bord'O : galettes dorées au citron et plat en sauce avec fromage frais", 1000, 1333),
    photo('/photos/plateau-apero.webp', "Plateau d'apéritif : œufs garnis, tartine de viande crue sur brioche, toasts de thon", 1000, 1500),
    photo('/photos/plat-creme-sombre.webp', "Plat allongé garni sur crème blanche, viande sombre et herbes", 1000, 1500),
    photo('/photos/plat-fourchette.webp', "Plat de viande sombre sur crème, fourchette en main, la Meuse floue derrière", 1000, 1500),
    photo('/photos/salade-avocat.webp', "Grande assiette de salade, avocat et poulet pané", 1000, 1500),
    photo('/photos/cuisine-siphon.webp', "Cuisinier dressant une assiette au siphon", 1000, 1500),
    photo('/photos/menu-sur-table.webp', "Carte Bord'O posée sur une table, fond de pierre", 1000, 1500),
  ],
  valeurs: [
    'Produits frais, plats faits maison',
    'Influences méditerranéennes, asiatiques ou orientales',
    'Une brasserie ouverte toute la journée',
    'Accueil chaleureux, cadre lumineux sur la Meuse',
  ],
};

/** Photo par chemin (erreur explicite si le chemin n'existe pas : un gabarit ne doit pas pointer dans le vide). */
export function photoDe(src: string): Photo {
  const p = site.photos.find((x) => x.src === src);
  if (!p) throw new Error(`Photo inconnue dans site.ts : ${src}`);
  return p;
}

/** Adresse sur une ligne. */
export const adresseLigne = (r: Restaurant = site) => `${r.adresse.rue} ${r.adresse.numero}, ${r.adresse.cp} ${r.adresse.commune}`;

/** Horaires lisibles : '12:00 à 14:00, 19:00 à 21:00' ou la note. */
export const horaireTexte = (h: Horaire) =>
  h.creneaux.length ? h.creneaux.map((c) => `${c.ouverture} à ${c.fermeture}`).join(', ') : h.note || 'fermé';

/** Téléphone pour href="tel:" (sans espaces). */
export const telHref = (r: Restaurant = site) => `tel:${r.telephone.replace(/\s+/g, '')}`;

/* ───────── Données propres au gabarit « Marée » ───────── */

export interface Plateau { nom: string; prix: string; contenu: string[] }
export interface LigneEcailler { nom: string; detail: string; prix: string }
export interface PointPlan { numero: number; nom: string; detail: string; x: number; y: number; placeholder: boolean }
export interface Regle { texte: string; placeholder: boolean }
export interface Service { jour: Jour; debut: string; fin: string; nom: 'midi' | 'soir' | 'continu' }

/** Trois univers sous le nom (tous prouvés par le dossier). */
export const univers = [
  { mot: 'brasserie', placeholder: false },
  { mot: 'terrasse', placeholder: false },
  { mot: 'ponton', placeholder: false },
];

/** Le Comptoir de l'Écailler (5 décembre au 1er janvier) : plateaux de l'affiche du site actuel (carte2.pdf), pour 2 personnes. */
export const ecaillerPeriode = 'du 5 décembre au 1er janvier';
export const plateaux: Plateau[] = [
  { nom: "L'Écailler", prix: '35 €', contenu: ['6 huîtres Cancale Céline n°3', '2 huîtres plates de Zélande 3/0', 'Crevettes royales (200 g)', 'Bulots (150 g)', 'Bigorneaux (100 g)'] },
  { nom: 'Le Royal', prix: '62 €', contenu: ['6 huîtres Cancale Céline n°3', '2 huîtres Gillardeau n°4', '2 huîtres plates de Zélande 3/0', '1 tourteau entier', 'Crevettes royales (200 g)', 'Bulots (150 g)', 'Bigorneaux (100 g)'] },
  { nom: 'Le Prestige', prix: '85 €', contenu: ["Composition de l'Écailler et du Royal", 'Homard entier', '1/2 tourteau', 'Crevettes royales (250 g)'] },
];
export const ecaillerCarte: LigneEcailler[] = [
  { nom: 'Huîtres de Cancale', detail: 'les 6 / les 12', prix: '12 € / 24 €' },
  { nom: 'Huîtres de Zélande', detail: 'les 6 / les 12', prix: '15 € / 30 €' },
  { nom: 'Huîtres Gillardeau', detail: 'les 6 / les 12', prix: '22 € / 44 €' },
  { nom: 'Bigorneaux', detail: 'à la carte', prix: '6 €' },
  { nom: 'Bulots', detail: 'à la carte', prix: '8 €' },
  { nom: 'Crevettes royales', detail: 'à la carte', prix: '8 €' },
  { nom: 'Demi-tourteau', detail: 'à la carte', prix: '9 €' },
  { nom: 'Tourteau', detail: 'à la carte', prix: '17 €' },
  { nom: 'Demi-homard', detail: 'à la carte', prix: '23 €' },
  { nom: 'Homard', detail: 'à la carte', prix: '42 €' },
  { nom: 'Oursins', detail: 'à la carte', prix: 'prix du jour' },
];
export const plateauxEmporter = 'Plateaux à emporter les 24, 25, 31 décembre et 1er janvier.';

/** Bon à savoir : tout vient du dossier (site actuel). */
export const regles: Regle[] = [
  { texte: 'Terrasse au bord de la Meuse', placeholder: false },
  { texte: 'Ponton privé, accès par voie navigable', placeholder: false },
  { texte: 'Parking public', placeholder: false },
  { texte: 'Accès de plain-pied, toilettes PMR', placeholder: false },
  { texte: 'WIFI', placeholder: false },
  { texte: 'Plats végétariens', placeholder: false },
  { texte: 'Menu enfants', placeholder: false },
  { texte: 'Visa, MasterCard, Maestro, Bancontact', placeholder: false },
];

/** Plan schématique de la rive : le tracé est stylisé (non à l'échelle), la position des pastilles 2 à 4 est illustrative. */
export const plan: PointPlan[] = [
  { numero: 1, nom: "Bord'O", detail: 'Rue Adrien de Prémorel 29, 5100 Wépion', x: 44, y: 54, placeholder: false },
  { numero: 2, nom: 'Parking public', detail: 'à proximité de la brasserie', x: 36, y: 72, placeholder: true },
  { numero: 3, nom: 'Ponton privé', detail: 'arrivée par voie navigable', x: 60, y: 46, placeholder: true },
  { numero: 4, nom: 'Château de Dave', detail: 'sur la rive opposée, vu depuis la salle et la terrasse', x: 78, y: 30, placeholder: true },
];

/** Services (réels, dérivés des horaires) : alimentent la ligne de temps 08h-23h. */
export const services: Service[] = site.horaires.flatMap((h) =>
  h.creneaux.map((c) => ({ jour: h.jour, debut: c.ouverture, fin: c.fermeture, nom: c.ouverture < '16:00' ? (c.fermeture > '20:00' ? 'continu' : 'midi') : 'soir' }) as Service),
);

/** Citation de la terrasse : texte du site client (Dossier, Cadre). */
export const citationTerrasse = { texte: 'Vue sur la Meuse et le château de Dave, depuis la salle comme depuis la terrasse.', placeholder: false };

/** Photos libres : aucune (le client fournit 23 photos exploitables). */
export interface PhotoLibre extends Photo { credit: string; source: string }
export const photosLibres: PhotoLibre[] = [];

/** Photo (client ou libre) par chemin. */
export function photoAny(src: string): Photo {
  return site.photos.find((x) => x.src === src) ?? photosLibres.find((x) => x.src === src) ?? (() => { throw new Error(`Photo inconnue : ${src}`); })();
}
