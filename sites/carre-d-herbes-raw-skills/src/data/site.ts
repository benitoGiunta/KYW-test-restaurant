// Toutes les données viennent de data/restaurants/carre-d-herbes/donnees.json (aucune invention).
// Gault&Millau (13,5 ou 14) et la note Google (non vérifiée) ne sont pas affichés (R14).

export const site = {
  nom: "Carré d’herbes",
  baseline: 'Cuisine sincère et raffinée, entre Namur et Profondeville',
  rue: 'Chaussée de Dinant',
  numero: '780',
  cp: '5100',
  commune: 'Wépion',
  communeLong: 'Wépion (Namur)',
  geo: { lat: 50.4278025, lon: 4.8672569 },
  telAffiche: '081 34 48 19',
  telLien: 'tel:+3281344819',
  reservationUrl: 'https://carredherbes.be/reservations/',
  facebook: 'https://www.facebook.com/profile.php?id=100092685321462',
  itineraire: 'https://www.google.com/maps/search/?api=1&query=50.4278025%2C4.8672569',
  reservationPhrase: 'Les réservations se prennent par téléphone, du mercredi au dimanche à partir de 10 h.',
  horairesLigne: 'Jeudi à samedi midi et soir · dimanche midi · fermé lundi, mardi et mercredi',
};

export type Service = { midi: string | null; soir: string | null };
export const semaine: { jour: string; court: string; s: Service }[] = [
  { jour: 'Lundi', court: 'Lun', s: { midi: null, soir: null } },
  { jour: 'Mardi', court: 'Mar', s: { midi: null, soir: null } },
  { jour: 'Mercredi', court: 'Mer', s: { midi: null, soir: null } },
  { jour: 'Jeudi', court: 'Jeu', s: { midi: '12 h – 16 h', soir: '19 h – minuit' } },
  { jour: 'Vendredi', court: 'Ven', s: { midi: '12 h – 16 h', soir: '19 h – minuit' } },
  { jour: 'Samedi', court: 'Sam', s: { midi: '12 h – 16 h', soir: '19 h – minuit' } },
  { jour: 'Dimanche', court: 'Dim', s: { midi: '12 h – 16 h', soir: null } },
];
export const derniereCommande = 'Dernière prise de commande : 13 h 15 à midi, 20 h 15 le soir.';

export const lunch = {
  nom: 'Lunch en 2 assiettes',
  prix: '38 €',
  avecDessert: '48 €',
  texte: "Entrée et plat annoncés de vive voix, selon l’inspiration du chef.",
  conditions: 'Dessert à commander en début de repas. Midis et jeudi soir, sur réservation, sauf dimanche et jours fériés. Formule non modifiable, servie pour l’ensemble des convives d’une même table.',
};

export const menus = [
  { assiettes: 2, nom: 'Lunch', prix: '38 €', accord: null, detail: 'Entrée, plat', plats: ['Entrée', 'Plat'] },
  { assiettes: 3, nom: 'Menu en 3 assiettes', prix: '55 €', accord: '69 €', detail: 'Entrée, plat, dessert', plats: ['Foie gras', 'Biche', 'Dessert'] },
  { assiettes: 4, nom: 'Menu en 4 assiettes', prix: '68 €', accord: '89 €', detail: 'Deux entrées, plat, dessert', plats: ['Foie gras', 'Saint-Jacques', 'Plat', 'Dessert'] },
  { assiettes: 5, nom: 'Menu en 5 assiettes', prix: '85 €', accord: '113 €', detail: 'Trois entrées, plat, dessert', plats: ['Foie gras', 'Saint-Jacques', 'Ris de veau', 'Plat', 'Dessert'] },
];

// Poisson : plat au choix à la place de la biche, menus en 4 et 5 assiettes (source : site du restaurant).
export const poisson = { nom: 'Poisson', menu: 'menus en 4 et 5 assiettes', description: 'Pêche du jour, farce fine aux herbes, trompettes de la mort, lard confit, céleri-rave, beurre nantais' };

export const conditionsTable = 'Allergies, intolérances et régimes (végétarien, etc.) sont à signaler à la réservation. Les régimes vegan et sans lactose ne peuvent pas être suivis. Selon arrivage et produits du marché, la composition des plats peut être modifiée.';

export type Plat = { nom: string; description: string; prix?: string };
export const menuBase: Plat[] = [
  { nom: 'Foie gras', description: 'Foie gras de canard cuit au torchon, pommes Royal Gala, anguille fumée à la flamme, pain brioché au charbon végétal' },
  { nom: 'Biche', description: 'Biche en deux préparations : le rôti cuit basse température et la gigue confite en effilochée, focaccia, morbier, échalotes, carottes rolls, sauce à la Leffe brune' },
];
export const desserts: Plat[] = [
  { nom: 'Poire', description: 'Poire, crumble, fromage blanc, glace chocolat blanc et vanille, toffee miso' },
  { nom: 'Dame blanche à notre façon', description: '' },
  { nom: 'Sabayon au Champagne', description: 'Gratiné, fruit et glace du moment' },
  { nom: 'Île flottante revisitée', description: 'Marmelade de rhubarbe et framboises, crème anglaise vanillée' },
];
export const ajouts: (Plat & { menu: string })[] = [
  { menu: '4 et 5 assiettes', nom: 'Saint-Jacques', description: 'Os à moelle gratiné, noix de Saint-Jacques snackée, bœuf Aubrac fumé, huile verte au poireau, espuma tartufata' },
  { menu: '5 assiettes', nom: 'Ris de veau', description: "Ris de veau croustillant, coque d’oignon, girolles, guanciale, crème d’Isigny, persil, parmesan" },
];
export const fromages = { nom: 'Assiette de fromages affinés', supplement: '15 €', remplacement: '7 €' };

export const bonCadeau = 'Un chèque de valeur définie ou deux menus au choix, valable 6 mois sauf le samedi soir, à retirer au restaurant, paiement en espèces.';

export const avis = {
  texte: 'Un cadre très agréable, un service au top et des plats succulents. Merci pour cette jolie découverte et à bientôt.',
  auteur: 'Stéphane Materne',
};

export const parcours = ['Éric Briffard', "Les Forges du Pont d’Oye", 'La Table des Guilloux', "L’Air du Temps"];
export const equipe = [
  { nom: 'Damien Herbay', role: 'Au fourneau' },
  { nom: 'Anne-Sophie Gevaert-Herbay', role: 'En salle' },
];
export const valeurs = ['Produits locaux de saison', 'Tout est fait maison', "Un carré potager d’aromates"];
export const presse = [
  { media: 'Gault&Millau Belgique', titre: "La fiche du Carré d’herbes", url: 'https://be.gaultmillau.com/restaurant/carre-d-herbes?locale=fr-BE' },
  { media: 'Passion Gastronomie, 2017', titre: "Restaurant Le Carré d’herbes à Wépion", url: 'https://www.passiongastronomie.be/2017/05/restaurant-carredherbes-wepion/' },
];
