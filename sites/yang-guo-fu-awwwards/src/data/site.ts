// Contenu de Yang Guo Fu. Source : data/restaurants/yang-guo-fu/{donnees.json,dossier.md} (recherche du 01/12/2026).
// Hypothèses : (1) horaires du site actuel, dimanche non communiqué, donc affiché « nous appeler » ;
// (2) aucun prix hors bol au poids : les bouillons et sauces n'affichent aucun prix ;
// (3) aucune réservation de table connue : l'action principale est d'appeler ; la commande en ligne est le lien du client ;
// (4) histoire, fondateurs, équipe, avis : inconnus, rien d'inventé ; la page « Le malatang » parle du plat, pas de la maison ;
// (5) numéro retenu : 081 60 08 89 (site et Tripadvisor), pas celui de restaurants.json.
export const restaurant = {
  nom: 'Yang Guo Fu',
  nomLong: 'Yangguofu Malatang Namur',
  sinogrammes: '楊國福',
  cuisine: 'Malatang à composer au poids',
  description: 'Malatang à composer au poids, rue Saint-Jacques à Namur : un bol, une pince, quatre bouillons dont deux vegan, six sauces.',
  adresse: { rue: 'Rue Saint-Jacques 30', cp: '5000', ville: 'Namur' },
  telephone: '081 60 08 89',
  telHref: 'tel:+3281600889',
  commandeUrl: 'https://yangguofubelgium.be/online_order/',
  siteClient: 'https://yangguofubelgium.be',
  planUrl: 'https://www.openstreetmap.org/search?query=Rue%20Saint-Jacques%2030%2C%205000%20Namur',
  prix: { par100g: 3.49, minimumG: 400 },
  paiement: 'Visa, Mastercard, sans contact, espèces',
  wifi: true,
  horaires: [
    { jour: 'Lundi', plages: ['12 h à 15 h', '18 h à 22 h'] },
    { jour: 'Mardi', plages: ['12 h à 15 h', '18 h à 22 h'] },
    { jour: 'Mercredi', plages: ['12 h à 15 h', '18 h à 22 h'] },
    { jour: 'Jeudi', plages: ['12 h à 15 h', '18 h à 22 h'] },
    { jour: 'Vendredi', plages: ['12 h à 15 h', '18 h à 22 h'] },
    { jour: 'Samedi', plages: ['12 h à 15 h', '18 h à 22 h'] },
    { jour: 'Dimanche', plages: [] as string[] },
  ],
} as const;

export const minimumEuros = (restaurant.prix.par100g * restaurant.prix.minimumG) / 100; // 13,96

export const gestes = [
  { n: 1, titre: 'Un bol', verbe: 'Prendre', texte: 'Vous prenez un bol et une pince.' },
  { n: 2, titre: 'Des ingrédients', verbe: 'Piocher', texte: 'Vous choisissez vos ingrédients à la pince, puis vos boissons. Le bol est pesé : 3,49 € les 100 g.' },
  { n: 3, titre: 'Une saveur', verbe: 'Choisir', texte: 'Vous choisissez le bouillon qui cuira votre bol, avec son niveau d’épices pour le bouillon d’os de bœuf.' },
  { n: 4, titre: 'Une sauce', verbe: 'Composer', texte: 'Vous préparez votre sauce, parmi six compositions.' },
] as const;

export type Bouillon = { nom: string; han: string; note: string; vegan: boolean; photo: 'os' | 'tomate' | 'pimente' | 'tomyum' };
export const bouillons: Bouillon[] = [
  { nom: 'Bouillon d’os de bœuf aux herbes', han: '经典草本骨汤', note: 'Le classique. Léger, moyen ou extra épicé.', vegan: false, photo: 'os' },
  { nom: 'Bouillon de tomates aigre-doux', han: '酸甜番茄汤', note: 'Aigre-doux.', vegan: true, photo: 'tomate' },
  { nom: 'Mélange pimenté au beurre de cacahuète', han: '石磨醇香麻辣拌', note: 'Légèrement épicé.', vegan: true, photo: 'pimente' },
  { nom: 'Tom yum épicé et acidulé', han: '酸辣冬阴功', note: 'Légèrement épicé.', vegan: false, photo: 'tomyum' },
];

export const sauces = [
  { nom: 'Sauce classique', han: '国福力荐百搭招牌味碟', compo: 'Petits piments, sauce cacahuète et sésame, huile de piment, coriandre, sucre. Se marie avec tous les bouillons.' },
  { nom: 'Aigre et épicé', han: '秘制酸辣风味碟', compo: 'Sauce cacahuète et sésame, huile de piment, petits piments.' },
  { nom: 'Saveur du Sichuan', han: '吃嘛嘛香味碟', compo: 'Sauce cacahuète et sésame, coriandre, huile de sésame, huile de piment, oignons verts, petits piments.' },
  { nom: 'Pour le bouillon de tomates', han: '番茄风味碟', compo: 'Ail, coriandre, huile de piment, huile de sésame.' },
  { nom: 'Pour le bouillon d’os de bœuf', han: '骨汤搭档味碟', compo: 'Sauce cacahuète et sésame, sauce huître, oignons verts, petits piments, huile de piment.' },
  { nom: 'Sauce spéciale maison', han: '拌你左右味碟', compo: 'Sauce cacahuète et sésame, huile de piment.' },
];

/** Plats pour le JSON-LD et les contrôles : seule la formule au poids a un prix. */
export const plats = [
  { nom: 'Bol de malatang au poids', description: 'Ingrédients choisis à la pince, bouillon au choix, sauce à composer. Minimum 400 g.', prix: 3.49, unite: '100 g', categorie: 'Formule', placeholder: false },
  ...bouillons.map((b) => ({ nom: b.nom, description: b.note, prix: null as number | null, unite: '', categorie: 'Bouillons', placeholder: false })),
  ...sauces.map((s) => ({ nom: s.nom, description: s.compo, prix: null as number | null, unite: '', categorie: 'Sauces', placeholder: false })),
];
export const equipe: never[] = []; // inconnue : aucune équipe affichée
export const histoire: never[] = []; // inconnue : voir page « Le malatang »
