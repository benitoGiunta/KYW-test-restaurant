// Carte réelle du 26 novembre (CARTE-PRINCE-26nov.pdf), reprise de donnees.json. Aucun plat inventé.
// prix : premier montant en nombre (tri, schéma) ; prixTexte : affichage exact de la carte.
export interface Plat { nom: string; description: string | null; prixTexte: string; prix: number | null; placeholder: boolean }
export interface Categorie { id: string; titre: string; note: string; plats: Plat[] }
export const carte: Categorie[] = [
 {
  "id": "pour-debuter",
  "titre": "Pour débuter",
  "note": "En duo ou en solo",
  "plats": [
   {
    "nom": "Planche de charcuterie",
    "description": null,
    "prixTexte": "20 €",
    "prix": 20,
    "placeholder": false
   },
   {
    "nom": "Calamars frits à la chapelure panko",
    "description": "sauce tartare maison",
    "prixTexte": "20 €",
    "prix": 20,
    "placeholder": false
   },
   {
    "nom": "Tataki de thon rouge",
    "description": "salade d’herbes, arachides et wasabi",
    "prixTexte": "22 €",
    "prix": 22,
    "placeholder": false
   },
   {
    "nom": "Bao bun",
    "description": "effiloché de porc cuit à basse température, sauce barbecue maison",
    "prixTexte": "19 €",
    "prix": 19,
    "placeholder": false
   },
   {
    "nom": "Boudin blanc grillé",
    "description": "crumble de lard, sauce pickles",
    "prixTexte": "19 €",
    "prix": 19,
    "placeholder": false
   },
   {
    "nom": "Assortiment de shumai artisanaux",
    "description": "condiment coco-citronnelle, sauce ponzu",
    "prixTexte": "18 €",
    "prix": 18,
    "placeholder": false
   },
   {
    "nom": "Accras de légumes à la scamorza fumée",
    "description": "gel de mangue, jalapeños",
    "prixTexte": "16 €",
    "prix": 16,
    "placeholder": false
   }
  ]
 },
 {
  "id": "entrees",
  "titre": "Entrées",
  "note": "",
  "plats": [
   {
    "nom": "Fondu au parmesan « maison »",
    "description": "confit de tomates, mesclun de jeunes pousses",
    "prixTexte": "1 pièce 11 € | 2 pièces 17 €",
    "prix": 1,
    "placeholder": false
   },
   {
    "nom": "Croquette de crevettes « maison »",
    "description": "mesclun de jeunes pousses, persil frit",
    "prixTexte": "1 pièce 13 € | 2 pièces 22 €",
    "prix": 1,
    "placeholder": false
   },
   {
    "nom": "Duo de croquettes « maison »",
    "description": "confit de tomates, mesclun de jeunes pousses, persil frit",
    "prixTexte": "19 €",
    "prix": 19,
    "placeholder": false
   },
   {
    "nom": "Saumon fumé de Gembloux",
    "description": "gaufre de pomme de terre au parmesan, crème d’Isigny, avruga",
    "prixTexte": "21 €",
    "prix": 21,
    "placeholder": false
   },
   {
    "nom": "Os à moelle rôti",
    "description": "petits gris de Namur, beurre d’ail persillé et salade d’herbes fraîches",
    "prixTexte": "19 €",
    "prix": 19,
    "placeholder": false
   },
   {
    "nom": "Croustillant de shitaké au tofu et gingembre",
    "description": "crème de cacahuète, fraîcheur de mangue et concombre",
    "prixTexte": "18 €",
    "prix": 18,
    "placeholder": false
   },
   {
    "nom": "Foie gras de canard « maison »",
    "description": "confit de figues, réduction de vin chaud, pomme Granny Smith",
    "prixTexte": "22 €",
    "prix": 22,
    "placeholder": false
   },
   {
    "nom": "Brioche perdue aux crevettes grises",
    "description": "émulsion bisquée, fondue de poireau, aneth, citron vert (le prix peut varier en fonction du marché)",
    "prixTexte": "23 €",
    "prix": 23,
    "placeholder": false
   },
   {
    "nom": "Carpaccio de bœuf Holstein maturé aux épices",
    "description": "Comté, vinaigrette au café, raifort, noisette, sarrasin croustillant",
    "prixTexte": "19 €",
    "prix": 19,
    "placeholder": false
   }
  ]
 },
 {
  "id": "plats-brasserie",
  "titre": "Plats brasserie",
  "note": "",
  "plats": [
   {
    "nom": "Tartare de bœuf du Prince",
    "description": "frites fraîches, salade, mayonnaise maison",
    "prixTexte": "25 €",
    "prix": 25,
    "placeholder": false
   },
   {
    "nom": "Burger de bœuf « En direct de mon élevage »",
    "description": "sauce maison, coleslaw à la moutarde à l’ancienne, frites fraîches",
    "prixTexte": "25 €",
    "prix": 25,
    "placeholder": false
   },
   {
    "nom": "Polpettes siciliennes aux pignons de pin et basilic",
    "description": "sauce tomate, linguine fraîches",
    "prixTexte": "24 €",
    "prix": 24,
    "placeholder": false
   },
   {
    "nom": "Boulets à la liégeoise « maison » à la Bertinchamps brune",
    "description": "Herve et pèket, frites fraîches",
    "prixTexte": "24 €",
    "prix": 24,
    "placeholder": false
   },
   {
    "nom": "La bouchée à la reine des Terrasses",
    "description": "ris de veau croustillant et morilles, frites fraîches",
    "prixTexte": "28 €",
    "prix": 28,
    "placeholder": false
   },
   {
    "nom": "Rigatoni all’arrabbiata",
    "description": "chair à saucisse italienne et burrata crémeuse",
    "prixTexte": "25 €",
    "prix": 25,
    "placeholder": false
   },
   {
    "nom": "Chou pointu braisé",
    "description": "beurre blanc au miso, feta, châtaigne, noix, citron confit, jus corsé à l’ail noir",
    "prixTexte": "24 €",
    "prix": 24,
    "placeholder": false
   },
   {
    "nom": "Risotto crémeux aux champignons",
    "description": "poêlée de champignons des bois",
    "prixTexte": "24 €",
    "prix": 24,
    "placeholder": false
   }
  ]
 },
 {
  "id": "poissons",
  "titre": "Poissons",
  "note": "",
  "plats": [
   {
    "nom": "Les solettes meunière",
    "description": "purée du Prince, mesclun de jeunes pousses",
    "prixTexte": "35 €",
    "prix": 35,
    "placeholder": false
   },
   {
    "nom": "Tartare de thon rouge au sésame",
    "description": "concombre, mousseline d’avocat au wasabi, croquette de riz à sushi",
    "prixTexte": "30 €",
    "prix": 30,
    "placeholder": false
   },
   {
    "nom": "Saint-Jacques snackées",
    "description": "purée du Prince, coulis de cresson, poireaux fondants",
    "prixTexte": "36 €",
    "prix": 36,
    "placeholder": false
   },
   {
    "nom": "Filet de saumon au sésame",
    "description": "condiment ananas rôti et basilic thaï, lait de coco au curry, riz sauté",
    "prixTexte": "29 €",
    "prix": 29,
    "placeholder": false
   }
  ]
 },
 {
  "id": "viandes",
  "titre": "Viandes",
  "note": "Sauces au choix : poivre noir, roquefort, béarnaise, archiduc, beurre maître d’hôtel.",
  "plats": [
   {
    "nom": "Entrecôte de bœuf Angus 300 g",
    "description": "frites fraîches, salade, sauce au choix",
    "prixTexte": "40 €",
    "prix": 40,
    "placeholder": false
   },
   {
    "nom": "Filet pur de bœuf « En direct de mon élevage » 220 g",
    "description": "frites fraîches, légumes de saison, sauce au choix",
    "prixTexte": "42 €",
    "prix": 42,
    "placeholder": false
   },
   {
    "nom": "Jambonneau laqué au sirop de Liège",
    "description": "mousseline de panais, échalote, carottes rôties, jus corsé à l’ail noir et balsamique blanc",
    "prixTexte": "30 €",
    "prix": 30,
    "placeholder": false
   },
   {
    "nom": "Cordon bleu de veau au fromage de Chimay et jambon blanc",
    "description": "linguine fraîches, sauce tomate au basilic",
    "prixTexte": "32 €",
    "prix": 32,
    "placeholder": false
   },
   {
    "nom": "Spare-ribs de porc cuits 12 h",
    "description": "salade croquante de chou chinois au sésame, frites fraîches",
    "prixTexte": "28 €",
    "prix": 28,
    "placeholder": false
   },
   {
    "nom": "Côte à l’os de bœuf Aubrac 1 kg",
    "description": "frites fraîches, salade, sauce au choix, 2 couverts",
    "prixTexte": "90 €",
    "prix": 90,
    "placeholder": false
   }
  ]
 },
 {
  "id": "salades",
  "titre": "Salades",
  "note": "",
  "plats": [
   {
    "nom": "Salade de poulpe laqué au miel et citron",
    "description": "scampis sautés, fenouil en pickles, pamplemousse, pois chiches croustillants, herbes fraîches, vinaigrette bisquée",
    "prixTexte": "28 €",
    "prix": 28,
    "placeholder": false
   },
   {
    "nom": "Salade de canard en deux façons",
    "description": "pomme Granny Smith, noisette, pain d’épices, raifort, vinaigrette au Xérès, touche acidulée de fruits rouges",
    "prixTexte": "26 €",
    "prix": 26,
    "placeholder": false
   },
   {
    "nom": "Camembert rôti",
    "description": "miel aux pistaches, pommes grenailles, mesclun de jeunes pousses, fruits secs et baguette toastée (trio de charcuterie artisanale +4 €)",
    "prixTexte": "24 €",
    "prix": 24,
    "placeholder": false
   }
  ]
 },
 {
  "id": "pour-les-enfants",
  "titre": "Pour les enfants",
  "note": "",
  "plats": [
   {
    "nom": "Boulette sauce tomate ou sauce liégeoise, frites fraîches (1 pièce)",
    "description": null,
    "prixTexte": "15 €",
    "prix": 15,
    "placeholder": false
   },
   {
    "nom": "Burger enfant, ketchup, frites fraîches",
    "description": null,
    "prixTexte": "15 €",
    "prix": 15,
    "placeholder": false
   },
   {
    "nom": "Solette en filet, purée du Prince (1 pièce)",
    "description": null,
    "prixTexte": "15 €",
    "prix": 15,
    "placeholder": false
   },
   {
    "nom": "Rigatoni jambon-fromage",
    "description": null,
    "prixTexte": "15 €",
    "prix": 15,
    "placeholder": false
   }
  ]
 },
 {
  "id": "desserts",
  "titre": "Desserts",
  "note": "Tous faits maison.",
  "plats": [
   {
    "nom": "Île flottante",
    "description": "amandes caramélisées, crème anglaise, sirop d’érable",
    "prixTexte": "12 €",
    "prix": 12,
    "placeholder": false
   },
   {
    "nom": "Trio de sorbets turbinés minute",
    "description": null,
    "prixTexte": "11 €",
    "prix": 11,
    "placeholder": false
   },
   {
    "nom": "Crème brûlée à la vanille",
    "description": null,
    "prixTexte": "11 €",
    "prix": 11,
    "placeholder": false
   },
   {
    "nom": "Tarte café cassonade",
    "description": "glace vanille",
    "prixTexte": "11 €",
    "prix": 11,
    "placeholder": false
   },
   {
    "nom": "Moelleux au chocolat",
    "description": "glace vanille turbinée minute",
    "prixTexte": "12 €",
    "prix": 12,
    "placeholder": false
   },
   {
    "nom": "Tiramisu",
    "description": null,
    "prixTexte": "11 €",
    "prix": 11,
    "placeholder": false
   },
   {
    "nom": "Gaufre de Bruxelles croustillante",
    "description": "sucre et chantilly",
    "prixTexte": "9 €",
    "prix": 9,
    "placeholder": false
   },
   {
    "nom": "Gaufre Mikado",
    "description": "glace vanille, chocolat et chantilly",
    "prixTexte": "11 €",
    "prix": 11,
    "placeholder": false
   },
   {
    "nom": "Colonel",
    "description": null,
    "prixTexte": "12 €",
    "prix": 12,
    "placeholder": false
   },
   {
    "nom": "Café gourmand",
    "description": null,
    "prixTexte": "15 €",
    "prix": 15,
    "placeholder": false
   },
   {
    "nom": "Dame blanche",
    "description": null,
    "prixTexte": "11 €",
    "prix": 11,
    "placeholder": false
   },
   {
    "nom": "Affogato, brisures de pistaches",
    "description": "supplément liqueur Noir d’Ivoire de Biercée +5 €",
    "prixTexte": "7 €",
    "prix": 7,
    "placeholder": false
   },
   {
    "nom": "Craquelin perdu flambé",
    "description": "caramel au rhum, glace vanille",
    "prixTexte": "12 €",
    "prix": 12,
    "placeholder": false
   }
  ]
 },
 {
  "id": "boissons",
  "titre": "Boissons",
  "note": "Extraits de la carte.",
  "plats": [
   {
    "nom": "Stella 25 cl",
    "description": null,
    "prixTexte": "3,80 €",
    "prix": 3.8,
    "placeholder": false
   },
   {
    "nom": "Bertinchamps Triple 25 cl",
    "description": null,
    "prixTexte": "4 €",
    "prix": 4,
    "placeholder": false
   },
   {
    "nom": "Orval (jeune / 2 ans / 4 ans)",
    "description": null,
    "prixTexte": "6,50 € / 7,50 € / 8,50 €",
    "prix": 6.5,
    "placeholder": false
   },
   {
    "nom": "Cocktail Maison",
    "description": "rhum brun, purée de passion, jus d’orange frais pressé, sucre de canne et vanille",
    "prixTexte": "12 €",
    "prix": 12,
    "placeholder": false
   },
   {
    "nom": "Mojito",
    "description": "rhum blanc, menthe, sucre roux, citron vert, eau pétillante",
    "prixTexte": "12 €",
    "prix": 12,
    "placeholder": false
   },
   {
    "nom": "Espresso Martini",
    "description": "vodka, espresso, Kahlua, sirop de noisette",
    "prixTexte": "12 €",
    "prix": 12,
    "placeholder": false
   },
   {
    "nom": "Basil smash",
    "description": "gin, citron jaune, sucre de canne, basilic",
    "prixTexte": "10 €",
    "prix": 10,
    "placeholder": false
   },
   {
    "nom": "Le Gin des Terrasses 5 cl",
    "description": null,
    "prixTexte": "10 €",
    "prix": 10,
    "placeholder": false
   },
   {
    "nom": "Café / Espresso (Delahaut)",
    "description": null,
    "prixTexte": "3,80 €",
    "prix": 3.8,
    "placeholder": false
   },
   {
    "nom": "Thés Kusmi tea",
    "description": null,
    "prixTexte": "4 €",
    "prix": 4,
    "placeholder": false
   }
  ]
 }
];
export const lunch = [{"nom":"Plat du jour","prix":22},{"nom":"Lunch 2 services","prix":29},{"nom":"Lunch 3 services","prix":34}] as const;
export const fetes = [
 {
  "nom": "2 services plat · dessert",
  "prix": "37 €",
  "description": "Retrait le 24 ou 31 décembre, 10h-15h ; millésime à confirmer (page du site actuel)"
 },
 {
  "nom": "2 services entrée · plat",
  "prix": "44 €",
  "description": null
 },
 {
  "nom": "3 services entrée · plat · dessert",
  "prix": "53 €",
  "description": null
 },
 {
  "nom": "3 services 2 entrées · plat",
  "prix": "59 €",
  "description": null
 },
 {
  "nom": "4 services 2 entrées · plat · dessert",
  "prix": "69 €",
  "description": "Entrées : foie gras de canard au torchon, ravioles de homard, kadaïf au chèvre (végétarien) ; plats : saumon laqué au miel, tarte de polenta (végétarien), biche rôtie ; desserts : entremets façon Forêt-Noire, moelleux au chocolat blanc"
 },
 {
  "nom": "Assortiment de 3 zakouskis (fêtes)",
  "prix": "10 € / pers.",
  "description": "Cromesquis de canard confit, brioche aux scampis, verrine de saumon fumé"
 }
];
