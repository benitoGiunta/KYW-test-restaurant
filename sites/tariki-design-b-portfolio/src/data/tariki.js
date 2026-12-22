// Données Tariki — transcrites de data/restaurants/tariki/donnees.json (aucun ajout).
export const resto = {
  nom: 'Tariki',
  arabe: 'طريقي',
  sens: 'mon chemin',
  baseline: 'De notre route… jusqu’à votre table.',
  cuisine: 'Cuisine levantine au feu de bois',
  adresse: { rue: 'Rue de l’Ouvrage 2', ville: '5000 Namur' },
  telephone: '+32 492 92 18 39',
  telHref: 'tel:+32492921839',
  email: 'info@tarikirestaurant.be',
  reservation: 'https://www.tarikirestaurant.be#reservation',
  instagram: 'https://www.instagram.com/tariki.restaurant',
  maps: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Tariki, Rue de l’Ouvrage 2, 5000 Namur'),
};

// Horaires : [jour, services]. index JS getDay() : 0 = dimanche.
export const horaires = [
  { jour: 'Lundi', court: 'Lun', services: [['18:00', '21:00']] },
  { jour: 'Mardi', court: 'Mar', services: [['18:00', '21:00']] },
  { jour: 'Mercredi', court: 'Mer', services: [['11:30', '14:00'], ['18:00', '21:00']] },
  { jour: 'Jeudi', court: 'Jeu', services: [['11:30', '14:00'], ['18:00', '21:00']] },
  { jour: 'Vendredi', court: 'Ven', services: [['11:30', '14:00'], ['18:00', '21:00']] },
  { jour: 'Samedi', court: 'Sam', services: [['11:30', '14:00'], ['18:00', '21:00']] },
  { jour: 'Dimanche', court: 'Dim', services: [] },
];

export const carteSoir = [
  {
    id: 'grignoter', titre: 'À grignoter', note: 'Pour ouvrir l’appétit',
    plats: [
      ['Noix de cajou fumées', 'Épices du Levant', 4],
      ['Olives Kalamata', 'Agrumes, persil', 4],
      ['Expérience épicée', 'Piments turşu, beurre cumin-harissa, pickles de légumes', 6],
      ['Bagel de Jérusalem', 'Huile d’olive, zaatar', 5],
    ],
  },
  {
    id: 'partager', titre: 'À partager', note: 'Les mezzés, au centre de la table',
    plats: [
      ['Houmous', 'Pois chiches, tahini, aromates', 9],
      ['Labneh', 'Ail confit, zaatar, huile d’olive', 9],
      ['Muhammara x Stracciatella', 'Poivron rouge rôti, stracciatella, tomates fraîches', 13],
      ['Mutabal', 'Aubergines fumées, sésame, grains de grenade', 9],
      ['Rakakat', 'Feta, menthe, miel chaud (4 pcs)', 10],
      ['Fatayer', 'Chaussons d’épinards acidulés (3 pcs)', 11],
      ['Halloumi', 'Halloumi grillé, parmesan, citron, dukkah', 11],
      ['Falafel', 'Tahini, pickles (4 pcs)', 10],
      ['Kebbeh', 'Mélasse de grenade, pistaches (3 pcs)', 12],
    ],
  },
  {
    id: 'feu', titre: 'Au feu de bois', note: 'Charbon, flamme ouverte',
    plats: [
      ['Kefta', 'Agneau, shakshouka, bawaz, légumes grillés', 19],
      ['Tawook', 'Poulet, toum, sauce Tariki, légumes grillés', 17],
      ['Magret de canard', 'Jus réduit à la grenade, salade d’herbes fraîches', 32],
      ['Maquereau', 'Tahini à l’oignon caramélisé, salade d’herbes fraîches', 26],
      ['Brocoli rôti', 'Tarator, huile d’Alep, pignons de pin', 18],
    ],
  },
  {
    id: 'accompagnements', titre: 'Accompagnements', note: null,
    plats: [
      ['Batata Harra', 'Grenailles dorées, relevées, citronnées', 8],
      ['Salade Fatoush', 'Légumes croquants, tuile au thym, vinaigrette sumac', 8],
    ],
  },
  {
    id: 'desserts', titre: 'Desserts', note: null,
    plats: [
      ['Glace Ashta', 'Confiture de rose, barbe à papa', 9],
      ['Baklava pistache', 'Pistache croustillante, glacée et fondante', 11],
    ],
  },
];

export const sandwichs = [
  ['Tawook', 'Poulet, toum, sauce Tariki, pickles de légumes', 9],
  ['Tawook épicé', 'Poulet, spicy toum, sauce Tariki, pickles de légumes', 9],
  ['Falafel', 'Falafels croustillants, tahini, pickles de légumes', 9],
];

export const formuleMidi = {
  nom: 'Formule midi',
  prix: 17,
  etapes: [
    ['Un sandwich', 'Tawook, Tawook épicé ou Falafel'],
    ['Un accompagnement', 'Houmous, Mutabal, Salade Fatoush ou Batata Harra'],
    ['Une pièce de baklava', 'Pour finir'],
  ],
};

export const debutVoyage = {
  nom: 'Le début du voyage',
  description: 'Sélection de mezzés à partager avant les grillades : Houmous, Rakakat, Halloumi, Falafel.',
  prix: 18,
  conditions: 'par personne, le soir, minimum 2 personnes',
};

export const route = [
  { lieu: 'Syrie', texte: 'Là où le chemin commence.' },
  { lieu: 'Liban', texte: 'Une route qui passe.' },
  { lieu: 'Turquie', texte: 'Traversée.' },
  { lieu: 'Grèce', texte: 'Traversée.' },
  { lieu: 'Belgique', texte: 'Un foyer : Bayti.' },
];

export const presse = {
  media: 'Moustique',
  date: '11 septembre 2026',
  titre: 'Restaurants à Namur : 14 bonnes adresses recommandées par Éric Boschman',
  url: 'https://www.moustique.be/tendances/2026/09/11/restaurants-a-namur-14-bonnes-adresses-recommandees-par-eric-boschman-KSBTVPGC4BC5FJJNIZBNYJKQ4I/',
};

export const prix = (n) => `${n} €`;
