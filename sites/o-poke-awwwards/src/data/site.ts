// Contenu d'O'Poké. Source : data/restaurants/o-poke/{donnees.json,dossier.md,photos/index.json}.
// Hypothèses : (1) nom « O'Poké » (donnees.json) ; le logo et le site actuel écrivent « O-Poké » ;
// (2) e-mail absent (non prouvé, retiré) ; (3) aucune histoire, équipe ni composition
// de bowl connues : rien d'inventé, le seul complément est l'espace réservé marqué `placeholder` ;
// (4) « moutarde sucré » du site corrigé en « moutarde sucrée » (accord) ; (5) sur place : non confirmé.
const nb = ' '; // espace insécable
export const eur = (n: number) => `${n.toFixed(2).replace('.', ',')}${nb}€`;

export const site = {
  nom: "O’Poké",
  nomSimple: "O'Poké",
  baseline: 'Poké bowls, bentos et entrées japonaises à Namur',
  description:
    'O’Poké, au Marché Saint-Rémy à Namur : poké bowls dès 15,90 €, bento, gyoza, karaage, takoyaki et onze sauces à 0,80 €. À emporter et en livraison.',
  typeCuisine: ['Poké bowls', 'Bento', 'Cuisine japonaise'],
  adresse: { rue: 'Marché Saint-Rémy', numero: '4', cp: '5000', commune: 'Namur', pays: 'BE' },
  telephone: '+32493998599',
  telephoneLisible: '0493 99 85 99',
  telephoneHref: 'tel:+32493998599',
  email: null as string | null, // non prouvé (donnees.json : null) ; retiré de la maquette
  commanderUrl: 'https://www.takeaway.com/be/menu/o-poke',
  siteActuel: 'https://www.o-poke.be',
  carteUrl: 'https://www.openstreetmap.org/search?query=March%C3%A9%20Saint-R%C3%A9my%204%2C%205000%20Namur',
  tva: 'BE0645706630',
  reseaux: [] as { nom: string; url: string }[],
} as const;

/** Services : mêmes heures chaque jour d'ouverture (donnees.json). */
export const services = {
  midi: { ouverture: '11:30', fermeture: '14:15', lisible: `11${nb}h${nb}30 à 14${nb}h${nb}15` },
  soir: { ouverture: '17:30', fermeture: '21:15', lisible: `17${nb}h${nb}30 à 21${nb}h${nb}15` },
};
export const jours = [
  { nom: 'Lundi', court: 'Lun', en: 'Monday', ouvert: false },
  { nom: 'Mardi', court: 'Mar', en: 'Tuesday', ouvert: false },
  { nom: 'Mercredi', court: 'Mer', en: 'Wednesday', ouvert: true },
  { nom: 'Jeudi', court: 'Jeu', en: 'Thursday', ouvert: true },
  { nom: 'Vendredi', court: 'Ven', en: 'Friday', ouvert: true },
  { nom: 'Samedi', court: 'Sam', en: 'Saturday', ouvert: true },
  { nom: 'Dimanche', court: 'Dim', en: 'Sunday', ouvert: true },
];

export type Plat = { nom: string; detail?: string; prix: number; placeholder?: boolean };
export type Categorie = { id: string; titre: string; plats: Plat[] };

export const bowls = { petit: 15.9, grand: 19.9, bento: 20.9 };

export const carte: Categorie[] = [
  { id: 'bowls', titre: 'Poké bowl et bento', plats: [
    { nom: 'Poké bowl petit', prix: 15.9 },
    { nom: 'Poké bowl grand', prix: 19.9 },
    { nom: 'Bento', prix: 20.9 },
  ] },
  { id: 'entrees', titre: 'Entrées', plats: [
    { nom: 'Karaage', detail: 'poulet frit, 4 pièces', prix: 5.5 },
    { nom: 'Gyoza aux légumes', detail: '6 pièces', prix: 6.5 },
    { nom: 'Gyoza poulet', detail: '6 pièces', prix: 6.5 },
    { nom: 'Gyoza porc', detail: '6 pièces', prix: 6.5 },
    { nom: 'Tempura de crevette', detail: '5 pièces', prix: 6.9 },
    { nom: 'Takoyaki', detail: '5 pièces', prix: 6.9 },
    { nom: 'Nems végétariens au filet de riz', detail: 'sans gluten, 5 pièces', prix: 5.9 },
    { nom: 'Nems au poulet', detail: '3 pièces', prix: 5.9 },
    { nom: 'Brochettes de poulet', detail: '3 pièces', prix: 6.9 },
  ] },
  { id: 'accompagnements', titre: 'Accompagnements', plats: [
    { nom: 'Riz sushi', prix: 3 },
    { nom: 'Riz blanc', detail: 'chaud', prix: 3 },
  ] },
];

/** Les onze sauces, dans l'ordre de la carte. `bg`/`fg` : la couleur de la sauce et le texte qui la lit (AA). */
export type Sauce = { nom: string; gout?: string; piquant?: string; nouveau?: boolean; bg: string; fg: string; prix: number };
export const sauces: Sauce[] = [
  { nom: 'Tériyaki', gout: 'soja sucré', bg: '#3B1E11', fg: '#F7E8D4', prix: 0.8 },
  { nom: 'Maison', gout: 'moutarde sucrée', bg: '#DDA51C', fg: '#1F1505', prix: 0.8 },
  { nom: 'Goma sésame', gout: 'salé, vinaigré', bg: '#E9E0CC', fg: '#231A12', prix: 0.8 },
  { nom: 'Guacamole', bg: '#6D8A2E', fg: '#0F1A05', prix: 0.8 },
  { nom: 'Wasabi yuzu', gout: 'salé', piquant: 'peu piquant', bg: '#CAD86C', fg: '#1C2306', prix: 0.8 },
  { nom: 'Soja ponzu', gout: 'soja salé, citronné', bg: '#8A4B14', fg: '#FFF3E0', prix: 0.8 },
  { nom: 'Chilli', piquant: 'très très piquant', bg: '#B3141B', fg: '#FFEDE6', prix: 0.8 },
  { nom: 'Aïoli', nouveau: true, bg: '#F3E9C6', fg: '#2A2208', prix: 0.8 },
  { nom: 'Sweet chilli', gout: 'sucré', piquant: 'peu piquant', bg: '#E4572E', fg: '#1F0A04', prix: 0.8 },
  { nom: 'Spicy mayo', piquant: 'peu piquant', bg: '#F0A06B', fg: '#2A1206', prix: 0.8 },
  { nom: 'Aigre-douce', bg: '#E2707A', fg: '#2B0A0E', prix: 0.8 },
];

export const boissons: Categorie[] = [
  { id: 'boissons', titre: 'Boissons', plats: [
    { nom: 'Fanta Exotic', detail: '33 cl', prix: 2.9 },
    { nom: 'Coca-Cola Zero', detail: '33 cl', prix: 2.9 },
    { nom: 'Tropico', detail: '33 cl', prix: 2.9 },
    { nom: 'Sprite', detail: '33 cl', prix: 2.9 },
    { nom: 'Ice-tea pêche', detail: '33 cl', prix: 2.9 },
    { nom: 'Ice-tea original', detail: '33 cl', prix: 2.9 },
    { nom: 'Ice-tea green', detail: '33 cl', prix: 2.9 },
    { nom: 'Arizona thé vert et miel', detail: '50 cl', prix: 3.9 },
    { nom: 'Eau plate Spa', detail: '50 cl', prix: 3 },
  ] },
  { id: 'mangajo', titre: 'Mangajo', plats: [
    { nom: 'Grenade et thé vert', detail: '25 cl', prix: 4 },
    { nom: 'Citron et thé vert', detail: '25 cl', prix: 4 },
    { nom: 'Raisins rouges et thé rooibos', detail: '25 cl', prix: 4 },
  ] },
  { id: 'asiatiques', titre: 'Boissons asiatiques', plats: [
    { nom: 'Pokka thé glacé au litchi', detail: '33 cl', prix: 3.9 },
    { nom: 'Pokka thé glacé au melon', detail: '33 cl', prix: 3.9 },
    { nom: 'Jus de litchi', detail: '33 cl', prix: 3.9 },
    { nom: 'Arizona thé vert et miel (carte asiatique)', detail: '50 cl', prix: 3.8 },
  ] },
];

export const entreesAccueil = 'karaage, gyoza, takoyaki, tempura de crevette, nems, brochettes de poulet';

/** Avis : seul chiffre fourni par le site actuel (page /review), clients Takeaway.com. */
export const avis = {
  note: 5,
  nombre: 276,
  source: 'page avis du site actuel, clients Takeaway.com',
  extrait: { texte: 'Incroyable', auteur: 'Héloïse', date: '7 août 2026' },
};

export const apropos = {
  placeholder: true,
  texte: `Le restaurant n’a pas encore transmis son histoire ni présenté son équipe. Cet espace accueillera le mot de la maison dès qu’il sera écrit.`,
};

export const credits = {
  photos: 'logo et bandeau fournis par la page de commande du restaurant (image générique de plateforme, illustrative)',
  polices: 'Bricolage Grotesque (Google Fonts, OFL) et Switzer (Fontshare)',
  outils: 'Astro, GSAP et Lenis',
};
