// Carte du Bord’O, extraite de data/restaurants/bord-o-wepion/donnees.json (site client, relevé du 17/12/2026).
// Prix en euros (nombre) ; `note` porte les variantes (« la pièce », « pour 2 personnes »). Aucun plat fictif.
export interface Plat { nom: string; desc?: string; prix: number; note?: string; cat: string; vege?: boolean; placeholder?: boolean }
export const categories = ["Pour l’apéro","Entrées","Fraîcheurs","Pâtes fraîches","Terre","Mer","Desserts"] as const;
export const plats: Plat[] = [
 {
  "nom": "Œufs mayonnaise truffés",
  "desc": "3 pièces",
  "prix": 6.5,
  "cat": "Pour l’apéro",
  "vege": true
 },
 {
  "nom": "Tartare Signature",
  "desc": "Tartare de bœuf relevé, brioche dorée, crème truffée, pickles d’oignon, cheveux d’ange - 1 pièce.",
  "prix": 8,
  "cat": "Pour l’apéro"
 },
 {
  "nom": "Houmous",
  "desc": "Effiloché de bœuf, grenade, fruits secs, herbes fraîches.",
  "prix": 20,
  "cat": "Pour l’apéro"
 },
 {
  "nom": "Calamars frits",
  "desc": "Sauce tartare",
  "prix": 19,
  "cat": "Pour l’apéro"
 },
 {
  "nom": "Lobster roll",
  "desc": "Pain brioché garni de homard, mayonnaise, citron et herbes fraîches.",
  "prix": 19,
  "cat": "Pour l’apéro"
 },
 {
  "nom": "Saint-Jacques dans leur coquille",
  "desc": "Beurre blanc et fondue de poireaux.",
  "prix": 6.5,
  "note": "la pièce / 30 € les 5 pièces",
  "cat": "Pour l’apéro"
 },
 {
  "nom": "Os à moelle",
  "desc": "Pleurotes poêlés et pain toasté.",
  "prix": 21,
  "cat": "Pour l’apéro"
 },
 {
  "nom": "Ris de veau croustillant",
  "desc": "Sauce grand-mère.",
  "prix": 26,
  "cat": "Entrées"
 },
 {
  "nom": "Foie gras maison",
  "desc": "Confit d’échalotes et brioche dorée",
  "prix": 22,
  "cat": "Entrées"
 },
 {
  "nom": "Croquettes de Fromage",
  "desc": "2 pièces",
  "prix": 16,
  "cat": "Entrées",
  "vege": true
 },
 {
  "nom": "Croquettes de Crevettes",
  "desc": "2 pièces.",
  "prix": 23,
  "cat": "Entrées"
 },
 {
  "nom": "Carpaccio de Saint-Jacques",
  "desc": "Guacamole au kiwi, vinaigrette asiatique et herbes fraîches.",
  "prix": 22,
  "cat": "Entrées"
 },
 {
  "nom": "Soupe à l’oignon traditionnelle",
  "prix": 17,
  "cat": "Entrées",
  "vege": true
 },
 {
  "nom": "Tataki de thon rouge",
  "desc": "Rôti au sésame, chimichurri.",
  "prix": 22,
  "cat": "Entrées"
 },
 {
  "nom": "Toast",
  "desc": "Champignons des bois et foie gras.",
  "prix": 22,
  "cat": "Entrées"
 },
 {
  "nom": "Raviole géante aux champignons",
  "desc": "Raviole de « Fameuse Pasta », foie gras poêlé sauce au foie gras truffée.",
  "prix": 26,
  "cat": "Entrées"
 },
 {
  "nom": "Salade César",
  "prix": 22,
  "cat": "Fraîcheurs"
 },
 {
  "nom": "Salade de croustillant de brie",
  "desc": "Poire rôtie, noix caramélisées, pain perdu au romarin et vinaigrette au miel.",
  "prix": 23,
  "cat": "Fraîcheurs",
  "vege": true
 },
 {
  "nom": "Salade de tataki de thon",
  "desc": "Fenouil, orange, noix et croûtons de pain d’épices.",
  "prix": 28,
  "cat": "Fraîcheurs"
 },
 {
  "nom": "Effiloché de canard confit",
  "desc": "Jus aux cèpes, parmesan et petits pois. Choix de pâtes : pennes, spaghettis, tagliatelles ou pappardelles.",
  "prix": 26,
  "cat": "Pâtes fraîches"
 },
 {
  "nom": "Vongole",
  "desc": "Vongoles, Vin blanc, huile d’olive, ail, persil",
  "prix": 24,
  "cat": "Pâtes fraîches"
 },
 {
  "nom": "Cacio e pepe",
  "desc": "Pecorino et poivre noir.",
  "prix": 19,
  "cat": "Pâtes fraîches",
  "vege": true
 },
 {
  "nom": "Lasagnes au bœuf",
  "desc": "Bœuf effiloché et espuma au parmesan.",
  "prix": 28,
  "cat": "Pâtes fraîches"
 },
 {
  "nom": "Pavé de Bœuf",
  "desc": "Pavé de bœuf, salade, sauce et accompagnement au choix.",
  "prix": 28,
  "cat": "Terre"
 },
 {
  "nom": "Tartare Préparé",
  "desc": "Tartare de bœuf haché, cornichons, échalottes, câpres.",
  "prix": 20,
  "cat": "Terre"
 },
 {
  "nom": "Hamburger Maison",
  "desc": "Pur bœuf, sauce maison, cheddar, cornichons, salade, tomates, oignons.",
  "prix": 21,
  "cat": "Terre"
 },
 {
  "nom": "Vol-au-vent",
  "desc": "Frites",
  "prix": 24,
  "cat": "Terre"
 },
 {
  "nom": "Tagliata",
  "desc": "Risotto aux champignons des bois, soupçon de gorgonzola, figues rôties et noisettes torréfiées.",
  "prix": 31,
  "cat": "Terre"
 },
 {
  "nom": "Ris de Veau",
  "desc": "Purée de butternut fumée, légumes du moment, pickles de graines de moutarde et jus au porto.",
  "prix": 39,
  "cat": "Terre"
 },
 {
  "nom": "Côte à l’Os limousine",
  "desc": "Pomme de terre rissolée et os à moelle. Sauce et accompagnement au choix.",
  "prix": 85,
  "note": "pour 2 personnes",
  "cat": "Terre"
 },
 {
  "nom": "Entrecôte Irlandaise",
  "desc": "Salade, sauce et accompagnement au choix.",
  "prix": 35,
  "cat": "Terre"
 },
 {
  "nom": "Filet pur Limousin",
  "desc": "Salade et accompagnement au choix.",
  "prix": 39,
  "cat": "Terre"
 },
 {
  "nom": "Onglet de bœuf à l’échalote",
  "desc": "Salade du moment et accompagnement au choix.",
  "prix": 29,
  "cat": "Terre"
 },
 {
  "nom": "Cassoulet du chef",
  "prix": 29,
  "cat": "Terre"
 },
 {
  "nom": "Boulettes",
  "desc": "Sauce tomate ou liégeoise, accompagnement au choix.",
  "prix": 19,
  "cat": "Terre"
 },
 {
  "nom": "Magret de canard rôti",
  "desc": "Légumes du moment, sauce à la figue et pommes dauphines.",
  "prix": 34,
  "cat": "Terre"
 },
 {
  "nom": "Pithiviers",
  "desc": "Haché de veau, canard, foie gras et duxelles de champignons (notre coup de cœur).",
  "prix": 79,
  "note": "pour 2 personnes",
  "cat": "Terre"
 },
 {
  "nom": "Filet de biche",
  "desc": "Garniture automnale. Poire pochée au vin rouge, pomme et champignons des bois, crémeux de potimarron, sauce poivrade et pommes dauphines.",
  "prix": 36,
  "cat": "Terre"
 },
 {
  "nom": "Civet de cerf",
  "desc": "Garniture automnale. Poire pochée au vin rouge, pomme et champignons des bois et pommes dauphines.",
  "prix": 32,
  "cat": "Terre"
 },
 {
  "nom": "Saumon rôti",
  "desc": "Sauce au vin jaune et à l’aneth, légumes du moment, pickles.",
  "prix": 32,
  "cat": "Mer"
 },
 {
  "nom": "La Bouillabaisse",
  "desc": "Pêche du jour, jus façon bouillabaisse, pain toasté, rouille.",
  "prix": 32,
  "cat": "Mer"
 },
 {
  "nom": "Duo de Solettes",
  "desc": "Légumes de saison et accompagnement au choix.",
  "prix": 33,
  "cat": "Mer"
 },
 {
  "nom": "Le Bord’O",
  "desc": "Maquereaux, bisque crémeuse, poireaux, huile verte, zeste de citron, œufs de truite et pommes nature.",
  "prix": 28,
  "cat": "Mer"
 },
 {
  "nom": "Thon mi-cuit",
  "desc": "Bouillon de lait de coco aux saveurs d’Asie, udon et légumes croquants.",
  "prix": 34,
  "cat": "Mer"
 },
 {
  "nom": "Saint-Jacques grenobloise",
  "desc": "Purée de panais, croûtons de brioche, beurre noisette aux câpres et citron, légumes du moment.",
  "prix": 34,
  "cat": "Mer"
 },
 {
  "nom": "Crème brûlée",
  "prix": 10,
  "cat": "Desserts"
 },
 {
  "nom": "Mousse au chocolat",
  "prix": 11,
  "cat": "Desserts"
 },
 {
  "nom": "Moelleux au chocolat",
  "prix": 11,
  "cat": "Desserts"
 },
 {
  "nom": "Cookie mi-cuit à partager",
  "desc": "2 personnes (11 € par personne)",
  "prix": 11,
  "cat": "Desserts"
 },
 {
  "nom": "Profiterole",
  "desc": "Glace vanille et chocolat fondu",
  "prix": 12,
  "cat": "Desserts"
 },
 {
  "nom": "Café gourmand",
  "desc": "Assortiment de desserts",
  "prix": 15,
  "cat": "Desserts"
 },
 {
  "nom": "Crêpes mikado",
  "prix": 12,
  "cat": "Desserts"
 },
 {
  "nom": "Mille-feuille pistache",
  "desc": "Crème de pistache et fruits rouges",
  "prix": 13,
  "cat": "Desserts"
 },
 {
  "nom": "Paris-Brest à partager",
  "desc": "2 personnes (15 € par personne)",
  "prix": 15,
  "cat": "Desserts"
 },
 {
  "nom": "Tiramisu glacé",
  "prix": 10,
  "cat": "Desserts"
 },
 {
  "nom": "Dame blanche",
  "prix": 11,
  "cat": "Desserts"
 },
 {
  "nom": "Dame noire",
  "prix": 11,
  "cat": "Desserts"
 },
 {
  "nom": "Brésilienne",
  "prix": 11,
  "cat": "Desserts"
 },
 {
  "nom": "Glaces",
  "desc": "Choix : vanille, chocolat, moka, pistache, fraise.",
  "prix": 4,
  "note": "la boule / 8 € les deux boules",
  "cat": "Desserts"
 },
 {
  "nom": "Sorbet",
  "desc": "Choix : citron, framboise, fruit de la passion.",
  "prix": 4,
  "note": "la boule / 8 € les deux boules",
  "cat": "Desserts"
 }
];
