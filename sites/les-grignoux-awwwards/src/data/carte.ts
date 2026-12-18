// Carte réelle de la Brasserie Sauvenière : PDF « Tarifs au 13/05/2026 » (data/restaurants/les-grignoux/donnees.json).
// Aucun plat inventé ; les boissons sont un extrait non exhaustif (voir `manques`). Généré puis relu à la main.
export interface Plat { nom: string; description: string | null; prix: number; placeholder?: boolean }
export interface Categorie { id: string; nom: string; plats: Plat[] }
export const carte: Categorie[] = [
  {
    "id": "plats-brasserie",
    "nom": "Plats brasserie",
    "plats": [
      {
        "nom": "Croque-monsieur",
        "description": null,
        "prix": 7.5
      },
      {
        "nom": "Croque-monsieur garni",
        "description": "salade de crudités",
        "prix": 10
      },
      {
        "nom": "Pâtes bolognaise",
        "description": null,
        "prix": 16
      },
      {
        "nom": "Pâtes bolognaise enfant",
        "description": null,
        "prix": 11.5
      },
      {
        "nom": "1 boulet à la liégeoise",
        "description": "pommes de terre au four, salade de crudités",
        "prix": 16
      },
      {
        "nom": "2 boulets à la liégeoise",
        "description": "pommes de terre au four, salade de crudités",
        "prix": 19
      },
      {
        "nom": "Supplément pommes de terre",
        "description": null,
        "prix": 3
      }
    ]
  },
  {
    "id": "plats-vegetariens",
    "nom": "Plats végétariens",
    "plats": [
      {
        "nom": "Crostinis de chèvre chaud",
        "description": "fruits secs, salade de crudités",
        "prix": 15
      },
      {
        "nom": "Empanadas légumes et fromage",
        "description": "salade de crudités",
        "prix": 16
      },
      {
        "nom": "Quiche du jour",
        "description": "salade de crudités",
        "prix": 16
      },
      {
        "nom": "Salade composée",
        "description": null,
        "prix": 11
      },
      {
        "nom": "Soupe, pain, beurre",
        "description": null,
        "prix": 6.5
      },
      {
        "nom": "1 boulet végétarien",
        "description": "pommes de terre au four, salade de crudités",
        "prix": 17
      },
      {
        "nom": "2 boulets végétariens",
        "description": "pommes de terre au four, salade de crudités",
        "prix": 20
      }
    ]
  },
  {
    "id": "a-grignoter-et-sucre",
    "nom": "À grignoter et sucré",
    "plats": [
      {
        "nom": "Chips Croky",
        "description": null,
        "prix": 2.2
      },
      {
        "nom": "Portion de gâteau",
        "description": "pâtisseries artisanales",
        "prix": 6
      },
      {
        "nom": "Portion de gâteau + café",
        "description": null,
        "prix": 8.5
      },
      {
        "nom": "Cornetto / Limbo / Magnum",
        "description": "glaces",
        "prix": 3.5
      }
    ]
  },
  {
    "id": "bieres-au-fut",
    "nom": "Bières au fût",
    "plats": [
      {
        "nom": "La Grignoux dorée 5,2 % (25 cl)",
        "description": "bière bio locale brassée pour Les Grignoux",
        "prix": 4.5
      },
      {
        "nom": "Jupiler 5,2 % (25 cl)",
        "description": null,
        "prix": 3.1
      },
      {
        "nom": "Blanche de Hoegaarden 4,9 % (25 cl)",
        "description": null,
        "prix": 4
      },
      {
        "nom": "Curtius Artisanale 7,0 % (25 cl)",
        "description": null,
        "prix": 4.6
      },
      {
        "nom": "Moinette blonde Bio 7,5 % (25 cl)",
        "description": null,
        "prix": 5
      },
      {
        "nom": "Smash Artisanale 6,2 % (25 cl)",
        "description": null,
        "prix": 4.5
      }
    ]
  },
  {
    "id": "bieres-trappistes",
    "nom": "Bières trappistes",
    "plats": [
      {
        "nom": "Chimay bleue 9,0 % (33 cl)",
        "description": null,
        "prix": 5.5
      },
      {
        "nom": "Orval 6,2 % (33 cl)",
        "description": null,
        "prix": 5.8
      },
      {
        "nom": "Rochefort 8 9,2 % (33 cl)",
        "description": null,
        "prix": 5.7
      },
      {
        "nom": "Westmalle triple 9,5 % (33 cl)",
        "description": null,
        "prix": 5.2
      }
    ]
  },
  {
    "id": "boissons-chaudes-et-thes",
    "nom": "Boissons chaudes et thés",
    "plats": [
      {
        "nom": "Café",
        "description": null,
        "prix": 3.1
      },
      {
        "nom": "Cappuccino",
        "description": null,
        "prix": 3.5
      },
      {
        "nom": "Latte macchiato",
        "description": null,
        "prix": 3.9
      },
      {
        "nom": "Latte matcha",
        "description": null,
        "prix": 4.9
      },
      {
        "nom": "Irish coffee",
        "description": null,
        "prix": 8.2
      },
      {
        "nom": "Thés et tisanes (Citron green Bio, Earl Grey Supreme Bio, Jasmine…)",
        "description": null,
        "prix": 3.2
      }
    ]
  },
  {
    "id": "softs-limonades-vins",
    "nom": "Softs, limonades, vins",
    "plats": [
      {
        "nom": "Limonades Isis (citron amer, fleur de sureau, grenade, thé vert) (33 cl)",
        "description": null,
        "prix": 4.8
      },
      {
        "nom": "Thé glacé maison « P’tit Théo » (25 cl)",
        "description": null,
        "prix": 3.5
      },
      {
        "nom": "Jus bio (20 cl)",
        "description": null,
        "prix": 4.5
      },
      {
        "nom": "Vin de la maison, le verre (blanc, rosé, rouge)",
        "description": null,
        "prix": 4.5
      },
      {
        "nom": "Prosecco",
        "description": null,
        "prix": 6.5
      },
      {
        "nom": "Spritz",
        "description": null,
        "prix": 8.5
      },
      {
        "nom": "Péket 30°",
        "description": null,
        "prix": 3.7
      }
    ]
  }
];
