// Contenu Loco (Loco Lunch), Namur. Source : data/restaurants/loco-lunch/ (donnees.json, dossier.md, photos/).
// Hypothèses : (1) aucun avis ni note affichés (inconnus ou tiers non confirmés) ; (2) aucun plat fini photographié :
// les photos de cuisine illustrent le travail, pas les recettes ; (3) aucune date d'ouverture ; (4) horaires du site client
// (Petit Futé indique 14 h 30, non retenu) ; (5) aucun parking ni accès inventé ; (6) pas de soupes (absentes de la carte).
export const site = {
  name: 'Loco',
  enseigne: 'Loco Lunch',
  url: 'https://kyw-test-restaurant.vercel.app',
  description: 'Chez Loco, au centre de Namur, quinze recettes maison en wrap, sandwich ou salade à emporter, du lundi au vendredi de 11 h à 14 h.',
  telephone: '081/24.10.21',
  telephoneHref: '+3281241021',
  email: 'info@loco-lunch.be',
  facebook: 'https://www.facebook.com/loconamur',
  instagram: 'https://www.instagram.com/loco_lunch',
  siteClient: 'https://www.loco-lunch.be',
  plan: 'https://www.openstreetmap.org/?mlat=50.4667453&mlon=4.8600365#map=18/50.4667453/4.8600365',
  reservationUrl: null as string | null,
  heureLimite: '11 h',
  adresse: { rue: 'Rue de Bruxelles', numero: '80', cp: '5000', commune: 'Namur' },
  geo: { lat: 50.4667453, lon: 4.8600365 },
  horaires: [
    { jour: 'Lundi', h: '11 h à 14 h' }, { jour: 'Mardi', h: '11 h à 14 h' }, { jour: 'Mercredi', h: '11 h à 14 h' },
    { jour: 'Jeudi', h: '11 h à 14 h' }, { jour: 'Vendredi', h: '11 h à 14 h' }, { jour: 'Samedi', h: 'Fermé' }, { jour: 'Dimanche', h: 'Fermé' },
  ],
};

export type Tuile = 'rose' | 'vert' | 'jaune' | 'brique' | 'bleu' | 'orange' | 'noir';
export interface Plat { nom: string; description: string; placeholder?: boolean }
export interface Palier { id: string; titre: string; wrap: number; sandwich: number; salade: number; tuile: Tuile; plats: Plat[] }

export const paliers: Palier[] = [
  { id: 'p1', titre: 'Les classiques', wrap: 5.5, sandwich: 6.5, salade: 9.5, tuile: 'rose', plats: [
    { nom: 'Club', description: 'Jambon blanc, gouda, sauce tartare, cornichons, œuf, crudités de saison, salade' },
    { nom: 'Bollywood', description: 'Houmous de pois chiche, huile pimentée, pois chiches soufflés au zaatar, crudités de saison, salade' },
    { nom: 'Eataly', description: 'Mozzarella, parmesan, émulsion de roquette, tomates séchées, olives noires, spaghettis croquants, roquette' },
    { nom: 'Tonton', description: 'Thon, mayonnaise aux herbes, œuf, crudités de saison, salade' },
    { nom: 'Pain de viande maison', description: 'Pain de viande maison, sauce tartare, crudités de saison, salade' },
  ] },
  { id: 'p2', titre: 'Les arrangés', wrap: 6.5, sandwich: 7.5, salade: 10.5, tuile: 'vert', plats: [
    { nom: 'Caesar', description: 'Poulet grillé, parmesan, sauce yogourt, oignon rouge, tomate (été), chou blanc (hiver), crumble de bacon, iceberg' },
    { nom: 'Campagnard', description: 'Pain de viande maison, sauce moutarde, granola, pomme, miel, roquette' },
    { nom: 'T’chin T’chin', description: 'Poulet grillé, sauce curry rouge, pickles carotte et chou blanc, crumble thaï, noix de cajou, iceberg' },
    { nom: 'Dalocobert', description: 'Pain de viande maison, gouda, sauce tartare, crudités de saison, salade' },
    { nom: 'Pince-moi', description: 'Crabe aux œufs mimosas, feuilles de citrus, oignons frits, crudités de saison, salade' },
  ] },
  { id: 'p3', titre: 'Les fous', wrap: 7, sandwich: 8, salade: 11, tuile: 'jaune', plats: [
    { nom: 'New-yorkais', description: 'Chips de parme, cheddar, sauce poivre noir, oignon rouge, tomate (été), chou blanc (hiver), oignons frits, iceberg' },
    { nom: 'Rokt Laks', description: 'Saumon fumé, cream cheese safrané, pomme, aneth, salade' },
    { nom: 'El Magnifico', description: 'Poulet grillé, cheddar, guacamole, pimiento, oignon rouge, tacos, iceberg' },
    { nom: 'Pouli Crousty', description: 'Poulet pané, sauce tartare, crudités de saison, salade' },
    { nom: 'Patati Patata', description: 'Chèvre frais, patate douce, granola, miel, salade' },
  ] },
];

export const business = {
  titre: 'Business lunch et événements',
  texte: 'Assortiments de sandwichs, wraps et desserts pour réunions, colloques et événements, à partir de 5 personnes. Commande par e-mail au plus tard la veille à 14 h. Livraison possible.',
};
export const suggestions = 'Une ardoise de suggestions de saison complète la carte et change au fil de l’année. Pour l’hiver, Loco annonce le gorgo cuillère et le pulled pork.';

export const valeurs = ['Local, des produits le plus près possible', 'Fait maison, « made in Loco »', 'Convivial', 'Original', 'Un peu fou'];

export const equipe = [
  { nom: 'Antoine', role: 'Prépare les plats' },
  { nom: 'Clément', role: 'Prépare les plats' },
];

export const tous = paliers.flatMap((p) => p.plats.map((pl) => ({ ...pl, tuile: p.tuile, palier: p })));

const nf = new Intl.NumberFormat('fr-BE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
/** 5.5 → « 5,50 € » (espace insécable). */
export const euro = (n: number) => (Number.isInteger(n) ? `${n} €` : `${nf.format(n).replace('.', ',')} €`);
