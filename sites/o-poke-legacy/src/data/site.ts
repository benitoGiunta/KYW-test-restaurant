// Données O-Poké : data/restaurants/o-poke/donnees.json et site-actuel (o-poke.be). Rien d'inventé ici.
// Les espaces insécables (U+00A0) sont écrites en   pour rester lisibles.
const E = ' €';

export const resto = {
  nom: 'O-Poké',
  adresse: { rue: 'Marché Saint-Rémy', numero: '4', cp: '5000', commune: 'Namur' },
  // Téléphone : restaurants.json (absent du site d'origine), à vérifier avec le client.
  tel: '+32493998599',
  telAffiche: '+32 493 99 85 99',
  commande: 'https://www.takeaway.com/be/menu/o-poke?pemid=mini',
  tva: 'BE0645706630',
  maps: 'https://www.google.com/maps/search/?api=1&query=March%C3%A9+Saint-R%C3%A9my+4+5000+Namur',
  // Pages légales : liens d'origine, gardés tels quels.
  legal: [
    { t: 'Conditions d’utilisation', href: 'https://www.o-poke.be/terms' },
    { t: 'Déclaration de confidentialité', href: 'https://www.o-poke.be/privacystatement' },
    { t: 'Politique d’utilisation des cookies', href: 'https://www.o-poke.be/cookiestatement' },
  ],
  avisInfo: 'https://www.takeaway.com/be/klantenservice/artikel/hoe-beoordeel-ik-mijn-bestelling',
};

export const horaires = [
  { jour: 'Lundi', ferme: true, creneaux: [] as string[] },
  { jour: 'Mardi', ferme: true, creneaux: [] as string[] },
  ...['Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'].map((jour) => ({
    jour,
    ferme: false,
    creneaux: ['11:30 à 14:15', '17:30 à 21:15'],
  })),
];

type Plat = { nom: string; detail?: string; prix: string };

export const bowls = [
  { taille: 'Petit', prix: `15,90${E}`, num: '15,90' },
  { taille: 'Grand', prix: `19,90${E}`, num: '19,90' },
];
export const bento = { nom: 'Bento', prix: `20,90${E}` };

export const entrees: Plat[] = [
  { nom: 'Karaage', detail: 'poulet frit, 4 pièces', prix: `5,50${E}` },
  { nom: 'Gyoza aux légumes', detail: '6 pièces', prix: `6,50${E}` },
  { nom: 'Gyoza poulet', detail: '6 pièces', prix: `6,50${E}` },
  { nom: 'Gyoza porc', detail: '6 pièces', prix: `6,50${E}` },
  { nom: 'Tempura crevette', detail: '5 pièces', prix: `6,90${E}` },
  { nom: 'Takoyaki', detail: '5 pièces', prix: `6,90${E}` },
  { nom: 'Nems végétarien au filet de riz', detail: 'sans gluten, 5 pièces', prix: `5,90${E}` },
  { nom: 'Nems au poulet', detail: '3 pièces', prix: `5,90${E}` },
  { nom: 'Brochettes de poulet', detail: '3 pièces', prix: `6,90${E}` },
];

export const accompagnements: Plat[] = [
  { nom: 'Riz sushi', prix: `3,00${E}` },
  { nom: 'Riz blanc', detail: 'chaud', prix: `3,00${E}` },
];

export const prixSauce = `0,80${E}`;
export const sauces = [
  { nom: 'Tériyaki', detail: 'soja sucré' },
  { nom: 'Maison', detail: 'moutarde sucré' },
  { nom: 'Goma sésame', detail: 'salé vinaigré' },
  { nom: 'Guacamole' },
  { nom: 'Wasabi yuzu', detail: 'peu piquant et salé' },
  { nom: 'Soja ponzu', detail: 'soja salé citronné' },
  { nom: 'Chilli', detail: 'très très piquant' },
  { nom: 'Aïoli', detail: 'nouveau' },
  { nom: 'Sweet chilli', detail: 'peu piquant et sucré' },
  { nom: 'Spicy mayo', detail: 'peu piquant' },
  { nom: 'Aigre-douce' },
];

export const boissons = {
  classiques: [
    { nom: 'Fanta Exotic', detail: '33 cl', prix: `2,90${E}` },
    { nom: 'Coca-Cola Zero', detail: '33 cl', prix: `2,90${E}` },
    { nom: 'Tropico', detail: '33 cl', prix: `2,90${E}` },
    { nom: 'Sprite', detail: '33 cl', prix: `2,90${E}` },
    { nom: 'Ice-tea pêche', detail: '33 cl', prix: `2,90${E}` },
    { nom: 'Ice-tea original', detail: '33 cl', prix: `2,90${E}` },
    { nom: 'Ice-tea green', detail: '33 cl', prix: `2,90${E}` },
    { nom: 'Arizona original thé vert et miel', detail: '50 cl', prix: `3,90${E}` },
    { nom: 'Eau plate Spa', detail: '50 cl', prix: `3,00${E}` },
  ] as Plat[],
  mangajo: [
    { nom: 'Grenade et thé vert', detail: '25 cl', prix: `4,00${E}` },
    { nom: 'Citron et thé vert', detail: '25 cl', prix: `4,00${E}` },
    { nom: 'Raisins rouges et thé rooibos', detail: '25 cl', prix: `4,00${E}` },
  ] as Plat[],
  asiatiques: [
    { nom: 'Pokka thé glacé au litchi', detail: '33 cl', prix: `3,90${E}` },
    { nom: 'Pokka thé glacé au melon', detail: '33 cl', prix: `3,90${E}` },
    { nom: 'Jus de litchi', detail: '33 cl', prix: `3,90${E}` },
    { nom: 'Arizona original thé vert et miel', detail: '50 cl', prix: `3,80${E}` },
  ] as Plat[],
};

// Index de la carte (hero) : ancre, libellé, prix d'appel (le plus bas, ou le seul).
export const index = [
  { href: '#bowls', nom: 'Poké bowl', prix: `dès 15,90${E}` },
  { href: '#bowls', nom: 'Bento', prix: `20,90${E}` },
  { href: '#entrees', nom: 'Entrées', prix: `dès 5,50${E}` },
  { href: '#riz-sauces', nom: 'Accompagnements', prix: `3,00${E}` },
  { href: '#riz-sauces', nom: 'Sauces', prix: `0,80${E}` },
  { href: '#boissons', nom: 'Boissons', prix: `dès 2,90${E}` },
  { href: '#boissons', nom: 'Mangajo', prix: `4,00${E}` },
  { href: '#boissons', nom: 'Boissons asiatiques', prix: `dès 3,80${E}` },
];

// Avis du site d'origine (o-poke.be/review), repris mot pour mot avec attribution. À vérifier avec le client.
export const avis = {
  resume: '5 étoiles sur 276 avis',
  precision: 'Tous les commentaires proviennent de clients Takeaway.com ayant commandé sur O-Poké.',
  liste: [
    { auteur: 'Héloïse', date: '7 aoû 2026', texte: 'Incroyable' },
    { auteur: 'Solène', date: '8 jui 2026', texte: 'Oubli de boissons' },
  ],
};
