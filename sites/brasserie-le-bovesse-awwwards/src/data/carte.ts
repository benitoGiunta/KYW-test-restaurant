// Carte transcrite de data/restaurants/brasserie-le-bovesse/donnees.json (site officiel lebovesse.be, déc. 2026).
// Typographie reprise (œ, apostrophes, « env. »), prix en nombres ; `l` = libellé de la variante de prix (normal, maxi, 2 pers.).
export type Prix = { m: number; l: string };
export type Plat = { nom: string; desc: string | null; prix: Prix[] };
export type Rubrique = { id: string; titre: string; note: string | null; plats: Plat[] };
export const carte: Rubrique[] = [
 {
  "id": "suggestion-du-mois",
  "titre": "Suggestion du mois",
  "note": null,
  "plats": [
   {
    "nom": "Scampis à la crème de curry",
    "desc": null,
    "prix": [
     {
      "m": 17.9,
      "l": ""
     }
    ]
   },
   {
    "nom": "Chicon au gratin, servi avec sa purée maison",
    "desc": null,
    "prix": [
     {
      "m": 18.9,
      "l": ""
     }
    ]
   },
   {
    "nom": "Civet de marcassin au vin rouge, garni de pomme et d’airelles, purée maison",
    "desc": null,
    "prix": [
     {
      "m": 25.5,
      "l": ""
     }
    ]
   },
   {
    "nom": "Filet de faisan et sa sauce au poivre vert",
    "desc": null,
    "prix": [
     {
      "m": 29.0,
      "l": ""
     }
    ]
   },
   {
    "nom": "Magret de canard à la crème de basilic",
    "desc": null,
    "prix": [
     {
      "m": 26.9,
      "l": ""
     }
    ]
   }
  ]
 },
 {
  "id": "nos-preferees",
  "titre": "Nos préférées",
  "note": null,
  "plats": [
   {
    "nom": "Boulettes sauce tomate préparées maison",
    "desc": null,
    "prix": [
     {
      "m": 18.5,
      "l": ""
     }
    ]
   },
   {
    "nom": "Hamburger d’agneau",
    "desc": "env. 250 g, salade, rondelles d’oignons, fromage et sa sauce",
    "prix": [
     {
      "m": 22.9,
      "l": ""
     }
    ]
   },
   {
    "nom": "Assiette américaine frites",
    "desc": null,
    "prix": [
     {
      "m": 19.5,
      "l": ""
     }
    ]
   },
   {
    "nom": "Hamburger de poulet",
    "desc": null,
    "prix": [
     {
      "m": 22.9,
      "l": ""
     }
    ]
   }
  ]
 },
 {
  "id": "entrees",
  "titre": "Entrées",
  "note": null,
  "plats": [
   {
    "nom": "Croquettes de fromage",
    "desc": null,
    "prix": [
     {
      "m": 15.7,
      "l": ""
     }
    ]
   },
   {
    "nom": "Croquettes de crevettes",
    "desc": null,
    "prix": [
     {
      "m": 17.7,
      "l": ""
     }
    ]
   },
   {
    "nom": "Cuisses de grenouilles à l’ail",
    "desc": null,
    "prix": [
     {
      "m": 17.7,
      "l": ""
     }
    ]
   },
   {
    "nom": "Cuisses de grenouilles crème à l’ail",
    "desc": null,
    "prix": [
     {
      "m": 18.7,
      "l": ""
     }
    ]
   },
   {
    "nom": "Cassolette de scampis à l’ail",
    "desc": null,
    "prix": [
     {
      "m": 16.9,
      "l": ""
     }
    ]
   },
   {
    "nom": "Cassolette de scampis crème à l’ail",
    "desc": null,
    "prix": [
     {
      "m": 17.9,
      "l": ""
     }
    ]
   },
   {
    "nom": "Brochette de scampis grillés",
    "desc": null,
    "prix": [
     {
      "m": 17.5,
      "l": ""
     }
    ]
   }
  ]
 },
 {
  "id": "viandes",
  "titre": "Viandes",
  "note": "accompagnement au choix compris : frites, pâtes, croquettes ou pommes au four",
  "plats": [
   {
    "nom": "Brochettes de bœuf",
    "desc": null,
    "prix": [
     {
      "m": 23.5,
      "l": ""
     }
    ]
   },
   {
    "nom": "Brochettes d’agneau",
    "desc": null,
    "prix": [
     {
      "m": 24.9,
      "l": ""
     }
    ]
   },
   {
    "nom": "Brochette de poulet",
    "desc": null,
    "prix": [
     {
      "m": 21.5,
      "l": ""
     }
    ]
   },
   {
    "nom": "Jambonneau à l’ancienne, moutarde ou béarnaise",
    "desc": null,
    "prix": [
     {
      "m": 23.9,
      "l": ""
     }
    ]
   },
   {
    "nom": "Aloyau Bleu Blanc Belge",
    "desc": "env. 250 g",
    "prix": [
     {
      "m": 23.5,
      "l": ""
     }
    ]
   },
   {
    "nom": "Mix grill spécial Bovesse",
    "desc": null,
    "prix": [
     {
      "m": 60.0,
      "l": "2 pers."
     },
     {
      "m": 120.0,
      "l": "4 pers."
     }
    ]
   },
   {
    "nom": "Entrecôte irlandaise",
    "desc": "env. 300 g",
    "prix": [
     {
      "m": 28.2,
      "l": ""
     }
    ]
   },
   {
    "nom": "Côtes à l’os",
    "desc": "env. 500 g",
    "prix": [
     {
      "m": 51.0,
      "l": ""
     }
    ]
   },
   {
    "nom": "Côtes d’agneau à l’ail",
    "desc": null,
    "prix": [
     {
      "m": 24.9,
      "l": ""
     }
    ]
   },
   {
    "nom": "Onglet à l’échalote (ou sauce poivre vert)",
    "desc": null,
    "prix": [
     {
      "m": 25.4,
      "l": ""
     }
    ]
   },
   {
    "nom": "Escalope cordon bleu",
    "desc": null,
    "prix": [
     {
      "m": 23.9,
      "l": ""
     }
    ]
   },
   {
    "nom": "Escalope milanaise",
    "desc": null,
    "prix": [
     {
      "m": 21.9,
      "l": ""
     }
    ]
   },
   {
    "nom": "Escalope archiduc",
    "desc": null,
    "prix": [
     {
      "m": 22.9,
      "l": ""
     }
    ]
   },
   {
    "nom": "Escalope aubergine mozzarella",
    "desc": null,
    "prix": [
     {
      "m": 23.9,
      "l": ""
     }
    ]
   },
   {
    "nom": "Escalope maison",
    "desc": "Poivre vert, champignons crème, dés de tomates",
    "prix": [
     {
      "m": 22.9,
      "l": ""
     }
    ]
   },
   {
    "nom": "Escalope mamma mia",
    "desc": "Crème, tomate et poivrons",
    "prix": [
     {
      "m": 22.9,
      "l": ""
     }
    ]
   }
  ]
 },
 {
  "id": "sauces-et-supplements",
  "titre": "Sauces et suppléments",
  "note": null,
  "plats": [
   {
    "nom": "Béarnaise",
    "desc": null,
    "prix": [
     {
      "m": 4.0,
      "l": ""
     }
    ]
   },
   {
    "nom": "Champignons crème",
    "desc": null,
    "prix": [
     {
      "m": 4.0,
      "l": ""
     }
    ]
   },
   {
    "nom": "Poivre vert crème",
    "desc": null,
    "prix": [
     {
      "m": 4.0,
      "l": ""
     }
    ]
   },
   {
    "nom": "Roquefort",
    "desc": null,
    "prix": [
     {
      "m": 5.0,
      "l": ""
     }
    ]
   },
   {
    "nom": "Supplément salade",
    "desc": null,
    "prix": [
     {
      "m": 4.5,
      "l": ""
     }
    ]
   },
   {
    "nom": "Portion de frites",
    "desc": null,
    "prix": [
     {
      "m": 6.0,
      "l": ""
     }
    ]
   },
   {
    "nom": "Supplément de frites",
    "desc": null,
    "prix": [
     {
      "m": 3.5,
      "l": ""
     }
    ]
   },
   {
    "nom": "Supplément mayonnaise, ketchup ou moutarde",
    "desc": null,
    "prix": [
     {
      "m": 0.6,
      "l": ""
     }
    ]
   }
  ]
 },
 {
  "id": "petite-restauration",
  "titre": "Petite restauration",
  "note": null,
  "plats": [
   {
    "nom": "Spaghetti bolognaise (préparation maison)",
    "desc": null,
    "prix": [
     {
      "m": 14.5,
      "l": "normal"
     },
     {
      "m": 16.5,
      "l": "maxi"
     }
    ]
   },
   {
    "nom": "Spaghetti carbonara (préparation maison)",
    "desc": null,
    "prix": [
     {
      "m": 14.5,
      "l": "normal"
     },
     {
      "m": 16.5,
      "l": "maxi"
     }
    ]
   },
   {
    "nom": "Penne jambon-fromage",
    "desc": null,
    "prix": [
     {
      "m": 14.5,
      "l": "normal"
     },
     {
      "m": 16.5,
      "l": "maxi"
     }
    ]
   },
   {
    "nom": "Penne aux quatre fromages",
    "desc": null,
    "prix": [
     {
      "m": 15.5,
      "l": "normal"
     },
     {
      "m": 17.5,
      "l": "maxi"
     }
    ]
   },
   {
    "nom": "Penne à la bolognaise (préparation maison)",
    "desc": null,
    "prix": [
     {
      "m": 15.5,
      "l": "normal"
     },
     {
      "m": 17.5,
      "l": "maxi"
     }
    ]
   },
   {
    "nom": "Tagliatelle aux saumons et aux épinards",
    "desc": null,
    "prix": [
     {
      "m": 18.5,
      "l": ""
     }
    ]
   },
   {
    "nom": "Spaghetti au poulet et aux champignons, crème à l’ail",
    "desc": null,
    "prix": [
     {
      "m": 20.5,
      "l": ""
     }
    ]
   },
   {
    "nom": "Croque-monsieur",
    "desc": "Crudités",
    "prix": [
     {
      "m": 13.4,
      "l": ""
     }
    ]
   },
   {
    "nom": "Croque-madame",
    "desc": "Crudités, œuf",
    "prix": [
     {
      "m": 14.7,
      "l": ""
     }
    ]
   },
   {
    "nom": "Croque hawaïen",
    "desc": "Crudités, ananas",
    "prix": [
     {
      "m": 14.7,
      "l": ""
     }
    ]
   },
   {
    "nom": "Toast cannibale",
    "desc": "Américain préparé, salades",
    "prix": [
     {
      "m": 14.7,
      "l": ""
     }
    ]
   },
   {
    "nom": "Omelette aux poivrons et tomates",
    "desc": "Œufs, poivrons, tomates",
    "prix": [
     {
      "m": 13.5,
      "l": ""
     }
    ]
   }
  ]
 },
 {
  "id": "salades",
  "titre": "Salades",
  "note": null,
  "plats": [
   {
    "nom": "Salade aux lardons",
    "desc": "Frisée, crudités, chicons, croûtons, lardons, œuf poché, crème",
    "prix": [
     {
      "m": 16.2,
      "l": ""
     }
    ]
   },
   {
    "nom": "Salade aux lardons roquefort",
    "desc": "Frisée, crudités, chicons, roquefort, lardons, noix, œufs pochés, crème",
    "prix": [
     {
      "m": 17.5,
      "l": ""
     }
    ]
   },
   {
    "nom": "Salade au fromage de chèvre",
    "desc": "Laitue, chicons, croûtons, concombre, dés de fromage de chèvre",
    "prix": [
     {
      "m": 17.5,
      "l": ""
     }
    ]
   },
   {
    "nom": "Salade de poulet pané",
    "desc": "Laitue, poulet, tomate, concombre, oignons",
    "prix": [
     {
      "m": 17.5,
      "l": ""
     }
    ]
   },
   {
    "nom": "Salade italienne",
    "desc": "Laitue, crudités, thon, oignons, mozzarella, olives",
    "prix": [
     {
      "m": 17.0,
      "l": ""
     }
    ]
   },
   {
    "nom": "Salade liégeoise",
    "desc": "Laitue, pomme de terre, croûtons, lardons, haricots, oignons, déglacés au vinaigre de framboise, crème",
    "prix": [
     {
      "m": 17.5,
      "l": ""
     }
    ]
   },
   {
    "nom": "Salade tomates-mozzarella",
    "desc": null,
    "prix": [
     {
      "m": 16.3,
      "l": ""
     }
    ]
   },
   {
    "nom": "Salade grecque",
    "desc": "Tomate, concombre, olive, féta, oignons, origan",
    "prix": [
     {
      "m": 18.2,
      "l": ""
     }
    ]
   }
  ]
 },
 {
  "id": "junior",
  "titre": "Junior",
  "note": null,
  "plats": [
   {
    "nom": "Boulette sauce tomate",
    "desc": null,
    "prix": [
     {
      "m": 10.5,
      "l": ""
     }
    ]
   },
   {
    "nom": "Steak de bœuf",
    "desc": null,
    "prix": [
     {
      "m": 10.5,
      "l": ""
     }
    ]
   },
   {
    "nom": "Steak de poulet",
    "desc": null,
    "prix": [
     {
      "m": 10.5,
      "l": ""
     }
    ]
   },
   {
    "nom": "Nuggets",
    "desc": null,
    "prix": [
     {
      "m": 10.5,
      "l": ""
     }
    ]
   },
   {
    "nom": "Spaghetti bolognaise",
    "desc": "Toutes les pâtes existent en version junior",
    "prix": [
     {
      "m": 10.5,
      "l": ""
     }
    ]
   }
  ]
 },
 {
  "id": "poissons",
  "titre": "Poissons",
  "note": "accompagnement au choix compris",
  "plats": [
   {
    "nom": "Truite meunière",
    "desc": null,
    "prix": [
     {
      "m": 22.5,
      "l": ""
     }
    ]
   },
   {
    "nom": "Truite aux amandes",
    "desc": null,
    "prix": [
     {
      "m": 23.0,
      "l": ""
     }
    ]
   },
   {
    "nom": "Pavé de saumon béarnaise",
    "desc": null,
    "prix": [
     {
      "m": 23.9,
      "l": ""
     }
    ]
   },
   {
    "nom": "Filet de dorade crème basilic",
    "desc": null,
    "prix": [
     {
      "m": 23.9,
      "l": ""
     }
    ]
   },
   {
    "nom": "Saint-Pierre crevettes",
    "desc": null,
    "prix": [
     {
      "m": 26.9,
      "l": ""
     }
    ]
   },
   {
    "nom": "Sole meunière",
    "desc": null,
    "prix": [
     {
      "m": 37.9,
      "l": ""
     }
    ]
   },
   {
    "nom": "Filet de cabillaud crème à l’origan",
    "desc": null,
    "prix": [
     {
      "m": 25.9,
      "l": ""
     }
    ]
   }
  ]
 },
 {
  "id": "moules-jumbo",
  "titre": "Moules Jumbo",
  "note": "en saison, accompagnement compris",
  "plats": [
   {
    "nom": "Marinières",
    "desc": null,
    "prix": [
     {
      "m": 24.9,
      "l": ""
     }
    ]
   },
   {
    "nom": "Ail",
    "desc": null,
    "prix": [
     {
      "m": 26.9,
      "l": ""
     }
    ]
   },
   {
    "nom": "Crème ail",
    "desc": null,
    "prix": [
     {
      "m": 26.9,
      "l": ""
     }
    ]
   },
   {
    "nom": "Vin blanc",
    "desc": null,
    "prix": [
     {
      "m": 25.9,
      "l": ""
     }
    ]
   },
   {
    "nom": "Moules maison",
    "desc": null,
    "prix": [
     {
      "m": 26.9,
      "l": ""
     }
    ]
   },
   {
    "nom": "Curry",
    "desc": null,
    "prix": [
     {
      "m": 27.9,
      "l": ""
     }
    ]
   },
   {
    "nom": "À la diable",
    "desc": null,
    "prix": [
     {
      "m": 26.9,
      "l": ""
     }
    ]
   },
   {
    "nom": "Crème aux lardons",
    "desc": null,
    "prix": [
     {
      "m": 27.9,
      "l": ""
     }
    ]
   }
  ]
 },
 {
  "id": "desserts",
  "titre": "Desserts",
  "note": null,
  "plats": [
   {
    "nom": "Dame blanche",
    "desc": null,
    "prix": [
     {
      "m": 8.5,
      "l": ""
     }
    ]
   },
   {
    "nom": "Coupe fraises maison, en saison",
    "desc": null,
    "prix": [
     {
      "m": 9.5,
      "l": ""
     }
    ]
   },
   {
    "nom": "Dame noire",
    "desc": null,
    "prix": [
     {
      "m": 8.5,
      "l": ""
     }
    ]
   },
   {
    "nom": "Brésilienne",
    "desc": null,
    "prix": [
     {
      "m": 8.5,
      "l": ""
     }
    ]
   },
   {
    "nom": "Sorbet",
    "desc": null,
    "prix": [
     {
      "m": 10.5,
      "l": ""
     }
    ]
   },
   {
    "nom": "Coupe junior",
    "desc": null,
    "prix": [
     {
      "m": 5.0,
      "l": "1 boule"
     },
     {
      "m": 7.0,
      "l": "2 boules"
     }
    ]
   },
   {
    "nom": "Tiramisu maison",
    "desc": null,
    "prix": [
     {
      "m": 8.5,
      "l": ""
     }
    ]
   },
   {
    "nom": "Crêpe Mikado maison",
    "desc": null,
    "prix": [
     {
      "m": 9.5,
      "l": ""
     }
    ]
   },
   {
    "nom": "Crêpe au sucre maison",
    "desc": null,
    "prix": [
     {
      "m": 8.5,
      "l": ""
     }
    ]
   },
   {
    "nom": "Crêpe flambée",
    "desc": null,
    "prix": [
     {
      "m": 11.0,
      "l": ""
     }
    ]
   },
   {
    "nom": "Mousse au chocolat maison",
    "desc": null,
    "prix": [
     {
      "m": 7.5,
      "l": ""
     }
    ]
   },
   {
    "nom": "Profiteroles au chocolat",
    "desc": null,
    "prix": [
     {
      "m": 9.5,
      "l": ""
     }
    ]
   }
  ]
 },
 {
  "id": "boissons",
  "titre": "Boissons",
  "note": "extrait de la carte des boissons",
  "plats": [
   {
    "nom": "Vin maison 75 cl, rouge, blanc ou rosé",
    "desc": null,
    "prix": [
     {
      "m": 21.6,
      "l": ""
     }
    ]
   },
   {
    "nom": "Vin maison",
    "desc": null,
    "prix": [
     {
      "m": 4.0,
      "l": "le verre"
     },
     {
      "m": 7.6,
      "l": "le quart"
     },
     {
      "m": 14.6,
      "l": "le demi"
     },
     {
      "m": 21.6,
      "l": "la bouteille"
     }
    ]
   },
   {
    "nom": "Côte de Blaye (Bordeaux rouge)",
    "desc": null,
    "prix": [
     {
      "m": 29.5,
      "l": ""
     }
    ]
   },
   {
    "nom": "Gigondas (Côtes du Rhône rouge)",
    "desc": null,
    "prix": [
     {
      "m": 38.5,
      "l": ""
     }
    ]
   },
   {
    "nom": "Chablis (Bourgogne blanc)",
    "desc": null,
    "prix": [
     {
      "m": 31.5,
      "l": ""
     }
    ]
   },
   {
    "nom": "Champagne Laurent Perrier 1er cru brut 75 cl",
    "desc": null,
    "prix": [
     {
      "m": 95.0,
      "l": ""
     }
    ]
   },
   {
    "nom": "Cava",
    "desc": null,
    "prix": [
     {
      "m": 8.5,
      "l": ""
     }
    ]
   },
   {
    "nom": "Spritz",
    "desc": null,
    "prix": [
     {
      "m": 8.5,
      "l": ""
     }
    ]
   },
   {
    "nom": "Apéritif maison",
    "desc": null,
    "prix": [
     {
      "m": 8.0,
      "l": ""
     }
    ]
   },
   {
    "nom": "Kir",
    "desc": null,
    "prix": [
     {
      "m": 6.2,
      "l": ""
     }
    ]
   }
  ]
 }
];

const f = new Intl.NumberFormat('fr-BE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
export const euro = (m: number) => `${f.format(m)}\u00a0€`;
export const fourchette = (r: Rubrique) => {
  const t = r.plats.flatMap((p) => p.prix.map((x) => x.m));
  const a = Math.min(...t), b = Math.max(...t);
  return a === b ? euro(a) : `${euro(a)} à ${euro(b)}`;
};
