// Données sourcées : data/restaurants/terrasses-de-crupet/donnees.json, dossier.md, site-actuel/.
// Rien d'inventé : ce qui manque est marqué « à confirmer ».

export const resto = {
  nom: 'Les Terrasses de Crupet',
  baseline: 'Un moment hors du temps au cœur du village.',
  type: 'Brasserie familiale',
  adresse: { rue: 'Rue Basse 13', cp: '5330', commune: 'Crupet (Assesse)' },
  tel: '083 655 111',
  telHref: 'tel:+3283655111',
  email: 'resto@lesterrassesdecrupet.be',
  zenchef: 'https://bookings.zenchef.com/results?rid=367820',
  maps: 'https://www.google.com/maps/search/?api=1&query=Rue+Basse+13%2C+5330+Crupet',
  facebook: 'https://www.facebook.com/profile.php?id=61559320650854',
  instagram: 'https://www.instagram.com/lesterrassesdecrupet/',
};

export const jours = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'];
export const services = [
  { nom: 'Midi', heures: '12h – 14h' },
  { nom: 'Soir', heures: '18h – 22h' },
];

export type Plat = { nom: string; description?: string; prix: string };
export type Categorie = { id: string; titre: string; note?: string; plats: Plat[] };

export const carte: Categorie[] = [
  {
    id: 'a-partager',
    titre: 'À partager',
    plats: [
      { nom: 'Rillettes de truite fumée', prix: '15 €' },
      { nom: 'Petits gris de Warnant au beurre et à l’ail', prix: '17 €' },
      { nom: 'Os à moelle et tartare de bœuf', prix: '15 €' },
      { nom: 'Camembert au four', description: 'miel et thym, avec ses mouillettes', prix: '17 €' },
      { nom: 'La planche des gourmands', description: 'cro-truffe, fondus d’abbaye, pâté en croûte, nuggets de chou-fleur', prix: '24 €' },
    ],
  },
  {
    id: 'entrees',
    titre: 'Entrées',
    plats: [
      { nom: 'Fondus au fromage d’abbaye', description: '2 pièces', prix: '15 €' },
      { nom: 'Foie gras poêlé', description: 'gel de figue, champignons', prix: '19 €' },
      { nom: 'Scampis à la diable', description: '6 pièces', prix: '18 €' },
      { nom: 'Saumon gravlax', description: 'aneth et coulis de petits pois', prix: '17 €' },
    ],
  },
  {
    id: 'plats',
    titre: 'Plats',
    note: 'Générosité du terroir',
    plats: [
      { nom: 'Carbonnade à la bière', description: 'et ses croquettes de pomme de terre', prix: '24 €' },
      { nom: 'Boulettes de saison et frites fraîches', description: 'demandez aux serveurs ce que le chef mijote', prix: '22 €' },
      { nom: 'Poule au riz, le vol-au-vent de Mamy et frites fraîches', prix: '24 €' },
      { nom: 'Crupétois', description: 'burger de poulet croustillant, croquette de fromage', prix: '28 €' },
      { nom: 'Truite façon meunière', prix: '29 €' },
      { nom: 'Pavé de bœuf flambé ou classique', description: 'sauces au choix : champignons, roquefort, béarnaise', prix: '29 €' },
      { nom: 'Steak de chou-fleur', description: 'purée de pommes de terre, haricots et sauce Noilly Prat', prix: '24 €' },
    ],
  },
  {
    id: 'enfants',
    titre: 'Enfants',
    plats: [
      { nom: 'Burger de bœuf, ketchup, frites', prix: '16 €' },
      { nom: 'Filet de poulet rôti, compote maison et frites', prix: '14 €' },
      { nom: 'Coquillettes jambon-fromage', prix: '12 €' },
    ],
  },
  {
    id: 'desserts',
    titre: 'Desserts',
    plats: [
      { nom: 'Le traditionnel moelleux au chocolat', prix: '12 €' },
      { nom: 'La dame blanche maison', prix: '10 €' },
      { nom: 'La crème brûlée', prix: '12 €' },
      { nom: 'Le café gourmand', description: '+4 € pour un Irish gourmand', prix: '14 €' },
    ],
  },
  {
    id: 'cocktails',
    titre: 'Cocktails',
    plats: [
      { nom: 'Cocktail maison', prix: '12 €' },
      { nom: 'Moscow Mule', prix: '12 €' },
      { nom: 'Mojito', prix: '12 €' },
      { nom: 'Saint-Germain Spritz', prix: '12 €' },
      { nom: 'Aperol Spritz', prix: '10 €' },
      { nom: 'Campari Spritz', prix: '10 €' },
    ],
  },
  {
    id: 'bieres',
    titre: 'Bières',
    plats: [
      { nom: 'Cristal 25 cl', description: 'au fût', prix: '3,20 €' },
      { nom: 'Blanche de Namur 25 cl', prix: '3,20 €' },
      { nom: 'Duvel 33 cl', prix: '5,50 €' },
      { nom: 'Chimay bleue 33 cl', prix: '5,60 €' },
      { nom: 'Triple Westmalle 33 cl', prix: '5,80 €' },
      { nom: 'Orval 33 cl', prix: '6,50 €' },
    ],
  },
  {
    id: 'vins',
    titre: 'Vins',
    note: 'Sélection : la carte complète compte plus de quarante références, de la France à l’Italie, dont plusieurs en bio.',
    plats: [
      { nom: 'Vins maison Rouquet’s (Languedoc), au verre', description: 'chardonnay, cinsault rosé, merlot', prix: '6 €' },
      { nom: 'Champagne Michel Rocourt blanc de blancs brut, au verre', prix: '12 €' },
      { nom: 'Corbières « Alice 1820 », la bouteille', description: 'Artisans Partisans, bio', prix: '32 €' },
      { nom: 'Sancerre « Terre de Maimbray », la bouteille', description: 'Domaine P. & N. Reverdy', prix: '56 €' },
    ],
  },
  {
    id: 'chaud',
    titre: 'Cafés et thés',
    note: 'Cafés, thés et tisanes Delahaut.',
    plats: [
      { nom: 'Espresso', prix: '3,50 €' },
      { nom: 'Thé ou tisane', prix: '4 €' },
      { nom: 'Cappuccino italien', prix: '4,50 €' },
      { nom: 'Irish coffee', prix: '10 €' },
    ],
  },
];

export const fetes = [
  { nom: 'Deux services', prix: '37 € ou 44 €', detail: 'plat et dessert, ou entrée et plat' },
  { nom: 'Trois services', prix: '53 € ou 59 €', detail: 'entrée, plat et dessert, ou deux entrées et plat' },
  { nom: 'Quatre services', prix: '69 €', detail: 'deux entrées, plat et dessert ; zakouskis en supplément (3 pièces, 10 €)' },
];
