// Tout le contenu du site vit ici. Source : data/restaurants/brasserie-francois/{dossier.md,donnees.json,photos/index.json}.
// Une donnée, un drapeau : `placeholder: true` ne vaut que pour le champ qu'il accompagne. Toute donnée non prouvée par
// le dossier est soit absente (null, le composant ne rend rien), soit marquée « illustratif » là où elle s'affiche.
// La carte ci-dessous est la carte réelle transcrite du site actuel (automne 2026) : aucune ligne d'exemple.

export type Jour = 'lundi' | 'mardi' | 'mercredi' | 'jeudi' | 'vendredi' | 'samedi' | 'dimanche';
export type Moment = 'midi' | 'soir'; // services de repas (pilotent la barre d'état et le tableau des horaires)
export type Service = 'carte' | 'boissons'; // onglets de l'ardoise
export type Badge = 'végé' | 'maison' | 'local';

export interface Creneau { ouverture: string; fermeture: string } // 'HH:MM'
export interface Horaire { jour: Jour; creneaux: Creneau[]; note?: string } // creneaux vide = fermé
export interface Plat {
  nom: string;
  description: string; // vide si le dossier ne donne que le nom
  prix: string | null; // null = compris dans le menu
  placeholder: boolean; // le plat lui-même est-il une invention ?
  badges?: Badge[];
  apercu?: string; // photo 4:5 dans public/photos (aperçu flottant / vignette mobile)
}
export interface Categorie {
  categorie: string;
  service: Service;
  exemple: boolean; // catégorie entière composée de lignes d'exemple
  note?: string; // affichée sous le titre de catégorie
  prix?: string; // prix du menu quand les plats n'en ont pas
  plats: Plat[];
}
export interface Menu { nom: string; prix: string; description: string; quand: string; placeholder: boolean }
export interface Note { source: string; valeur: string; nombre: string; aConfirmer: boolean }
export interface Photo { src: string; alt: string; largeur: number; hauteur: number; placeholder: boolean }
export interface Reseau { nom: string; url: string }
export interface Suggestion { jour: string; texte: string; prix: string | null; placeholder: boolean }

export interface Restaurant {
  slug: string;
  nom: string;
  nomLignes: [string, string]; // le nom en deux lignes sur l'ardoise
  baseline: string;
  description: string;
  url: string;
  typeCuisine: string;
  adresse: { rue: string; numero: string; cp: string; commune: string; pays: string };
  acces: { texte: string; placeholder: boolean }[];
  geo: { lat: number; lon: number } | null; // non relevée au dossier : null, la carte s'ouvre sur l'adresse
  telephone: string;
  telephoneBrunch: string;
  email: { valeur: string; placeholder: boolean };
  reservation: { outil: string; url: string; note: string };
  receptions: { texte: string; detail: string };
  horaires: Horaire[];
  reseaux: Reseau[];
  suggestions: Suggestion[]; // lignes de la carte mises en avant à l'ardoise (aucune « suggestion du jour » inventée)
  carte: Categorie[];
  menus: Menu[];
  histoire: string[];
  notes: Note[];
  photos: Photo[];
  motsSalle: string[]; // mots géants empilés de la section salle (tous prouvés par le dossier)
  valeurs: string[];
  paiements: string;
}

const photo = (src: string, alt: string, largeur: number, hauteur: number, placeholder = false): Photo => ({ src, alt, largeur, hauteur, placeholder });

export const site: Restaurant = {
  slug: 'brasserie-francois',
  nom: 'Brasserie François',
  nomLignes: ['Brasserie', 'François'],
  baseline: "L'âme et le décor d'une brasserie parisienne au centre de Namur.",
  description:
    "Brasserie François, brasserie de tradition Place Saint-Aubain à Namur : la carte (moules, huîtres, gibier, choucroutes), le brunch du dimanche, la salle de réceptions et la réservation en ligne.",
  url: 'https://www.brasseriefrancois.be',
  typeCuisine: 'Brasserie française et belge, fruits de mer, moules, gibier de saison',
  adresse: { rue: 'Place Saint-Aubain', numero: '3', cp: '5000', commune: 'Namur', pays: 'BE' },
  acces: [
    { texte: 'Ouvert dès 10 h. Repas de 12 h à 15 h et de 18 h à 23 h (23 h 30 les vendredis et samedis), sans restauration entre 15 h et 18 h.', placeholder: false },
    { texte: 'Salle accessible aux personnes à mobilité réduite, WiFi.', placeholder: false },
  ],
  geo: null,
  telephone: '+32 81 22 11 23',
  telephoneBrunch: '+32 477 69 13 75',
  email: { valeur: 'info@brasseriefrancois.be', placeholder: true },
  reservation: {
    outil: 'Zenchef',
    url: 'https://www.brasseriefrancois.be/page/reservez-en-ligne.html',
    note: "Réservation en ligne jusqu'à 15 personnes ; au-delà, par téléphone. Pas de réservation par e-mail le jour même ni le week-end.",
  },
  receptions: {
    texte: "Une salle de réceptions classée à l'étage, pour boissons, pause-café, cocktail ou repas sur mesure.",
    detail: 'Polychromie et peintures allégoriques du 19e siècle, plafond de sept mètres, 9 m sur 20 m.',
  },
  horaires: [
    { jour: 'lundi', creneaux: [{ ouverture: '12:00', fermeture: '15:00' }, { ouverture: '18:00', fermeture: '23:00' }] },
    { jour: 'mardi', creneaux: [{ ouverture: '12:00', fermeture: '15:00' }, { ouverture: '18:00', fermeture: '23:00' }] },
    { jour: 'mercredi', creneaux: [{ ouverture: '12:00', fermeture: '15:00' }, { ouverture: '18:00', fermeture: '23:00' }] },
    { jour: 'jeudi', creneaux: [{ ouverture: '12:00', fermeture: '15:00' }, { ouverture: '18:00', fermeture: '23:00' }] },
    { jour: 'vendredi', creneaux: [{ ouverture: '12:00', fermeture: '15:00' }, { ouverture: '18:00', fermeture: '23:30' }] },
    { jour: 'samedi', creneaux: [{ ouverture: '12:00', fermeture: '15:00' }, { ouverture: '18:00', fermeture: '23:30' }] },
    { jour: 'dimanche', creneaux: [{ ouverture: '12:00', fermeture: '15:00' }, { ouverture: '18:00', fermeture: '23:00' }], note: 'brunch de 11 h à 15 h' },
  ],
  reseaux: [{ nom: 'Facebook', url: 'https://www.facebook.com/brasseriefrancois' }],
  suggestions: [
    { jour: 'moules', texte: 'Moules de Zélande façon thaï, lait de coco, curry vert, coriandre', prix: '36 €', placeholder: false },
    { jour: 'gibier', texte: 'Civet de biche en cocotte façon grand-mère', prix: '29,50 €', placeholder: false },
    { jour: 'huitres', texte: 'Huîtres Fines de Claire Normande N°3, six pièces', prix: '26 €', placeholder: false },
    { jour: 'choucroute', texte: 'La Choucroute Royale, décembre et janvier', prix: '32 €', placeholder: false },
    { jour: 'boucher', texte: 'Onglet de bœuf, sauce échalotes et vin rouge', prix: '32 €', placeholder: false },
    { jour: 'homarium', texte: 'Demi-homard grillé aux herbes, haricots verts et riz basmati', prix: 'prix du jour', placeholder: false },
    { jour: 'entree', texte: 'Os à moelle, tartare de bœuf et pain toasté', prix: '23 €', placeholder: false },
  ],
  carte: [
    {
      categorie: 'Les choucroutes',
      service: 'carte',
      exemple: false,
      note: 'Servies en décembre et janvier, importées d\'Alsace.',
      plats: [
        { nom: 'La Choucroute Garnie', description: '', prix: '30 €', placeholder: false },
        { nom: 'La Choucroute Royale', description: '', prix: '32 €', placeholder: false },
        { nom: 'La Choucroute Jambonneau', description: '', prix: '34 €', placeholder: false },
        { nom: 'La Choucroute Poisson', description: '', prix: '36 €', placeholder: false },
      ],
    },
    {
      categorie: 'À partager à l\'apéritif',
      service: 'carte',
      exemple: false,
      plats: [
        { nom: 'Terrine de gibier maison', description: 'confit de figues, pain aux noix', prix: '20 €', placeholder: false, badges: ['maison'] },
        { nom: 'Gravlax de saumon', description: 'yaourt au raifort, caviar avruga', prix: '22 €', placeholder: false, apercu: '/photos/apercu-dressage.webp' },
        { nom: 'Boîte de sardines millésimées', description: 'pain toasté', prix: '22 €', placeholder: false },
        { nom: 'Lobster rolls', description: 'mayonnaise de crustacés, pickles', prix: '22 €', placeholder: false },
        { nom: 'Planche de salaisons italiennes', description: '', prix: '26 €', placeholder: false },
      ],
    },
    {
      categorie: 'Huîtres et coquillages',
      service: 'carte',
      exemple: false,
      note: 'Prix pour six ou neuf huîtres.',
      plats: [
        { nom: 'Huîtres creuses Zélande N°3', description: 'servies sur glace pilée, vinaigre à l\'échalote, citron, pain et beurre', prix: '25 € · 38 €', placeholder: false },
        { nom: 'Huîtres Fines de Claire Normande N°3', description: '', prix: '26 € · 39 €', placeholder: false },
        { nom: 'Huîtres Kys Marine N°3', description: '', prix: '30 € · 43 €', placeholder: false },
        { nom: 'Huîtres Gillardeau N°3', description: '', prix: '36 € · 54 €', placeholder: false },
        { nom: 'Bigorneaux (~100 g)', description: '', prix: '8 €', placeholder: false },
        { nom: 'Crevettes royales (6 pièces)', description: '', prix: '9 €', placeholder: false, apercu: '/photos/apercu-gambas.webp' },
      ],
    },
    {
      categorie: 'Les entrées',
      service: 'carte',
      exemple: false,
      plats: [
        { nom: 'Soupe de poissons de roche', description: 'rouille, croûtons, fromage râpé', prix: '20 €', placeholder: false },
        { nom: 'Tête de veau tiède', description: 'sauce gribiche, croûtons', prix: '22 €', placeholder: false },
        { nom: 'Cervelle de veau rôtie', description: 'beurre de câpres', prix: '22 €', placeholder: false },
        { nom: 'Os à moelle', description: 'tartare de bœuf et pain toasté', prix: '23 €', placeholder: false },
        { nom: 'Terrine de foie gras de canard maison', description: 'confit de figues, pain brioché aux raisins', prix: '26 €', placeholder: false, badges: ['maison'] },
        { nom: 'Cassolette de cuisses de grenouille', description: 'bon beurre, ail et persil', prix: '26 €', placeholder: false },
        { nom: 'Fondus au vrai Parmesan', description: 'persil frit', prix: '19 €', placeholder: false, badges: ['végé'] },
        { nom: 'Croquettes aux crevettes grises', description: 'coulis de tomate', prix: '24 €', placeholder: false },
        { nom: 'Panaché de croquettes aux crevettes et fondus au vrai Parmesan', description: '', prix: '22,50 €', placeholder: false },
      ],
    },
    {
      categorie: 'Les salades',
      service: 'carte',
      exemple: false,
      plats: [
        { nom: 'Salade César', description: 'émincé de volaille, anchois mariné, œuf dur, copeaux de parmesan, salade romaine, vinaigrette César', prix: '26 €', placeholder: false },
        { nom: 'Salade au crottin de chèvre', description: 'mesclun, chou blanc, fruits secs, pommes caramélisées, miel, thym, vinaigrette au pain d\'épices', prix: '26 €', placeholder: false },
        { nom: 'Poke bowl nature ou saumon frais et sésame', description: 'avocat, mangue, fève, concombre, carotte, nori ; nature 22 €, saumon 25 €', prix: '22 € / 25 €', placeholder: false },
        { nom: 'Salade de falafels, houmous', description: 'baies de grenade, pain pitta (mesclun, feta, tzatziki)', prix: '23 €', placeholder: false, badges: ['végé'] },
      ],
    },
    {
      categorie: 'Les moules',
      service: 'carte',
      exemple: false,
      note: 'Moules de Zélande en saison, cinq préparations.',
      plats: [
        { nom: 'Marinières', description: '', prix: '34 €', placeholder: false, apercu: '/photos/apercu-moules.webp' },
        { nom: 'Vin blanc', description: '', prix: '36 €', placeholder: false },
        { nom: 'Beurre à l\'ail', description: '', prix: '36 €', placeholder: false },
        { nom: 'Façon thaï', description: 'lait de coco, curry vert, légumes croquants, coriandre fraîche', prix: '36 €', placeholder: false },
        { nom: 'Bruxelloise', description: 'bisque de homard, crème', prix: '36 €', placeholder: false },
      ],
    },
    {
      categorie: 'Italianissimo',
      service: 'carte',
      exemple: false,
      plats: [
        { nom: 'Linguine à la bolognaise', description: '', prix: '23 €', placeholder: false },
        { nom: 'Rigatoni, sauté de bœuf', description: 'champignons sauvages, jus de veau', prix: '25 €', placeholder: false },
        { nom: 'Pappardelles aux vongoles', description: '', prix: '26 €', placeholder: false },
      ],
    },
    {
      categorie: 'Les poissons et crustacés',
      service: 'carte',
      exemple: false,
      note: 'Homarium : demi-homard au prix du jour.',
      plats: [
        { nom: 'Aile de raie au beurre de câpres', description: '', prix: '33 €', placeholder: false },
        { nom: 'Bar entier en papillon, grillé', description: 'herbes fraîches, sauce vierge', prix: '34 €', placeholder: false, apercu: '/photos/apercu-poisson.webp' },
        { nom: 'Duo de solettes meunière', description: '', prix: '38 €', placeholder: false },
        { nom: 'Demi-homard grillé aux herbes', description: 'haricots verts et riz basmati', prix: 'prix du jour', placeholder: false },
        { nom: 'Demi-homard en Belle-Vue', description: 'sauce cocktail et crudités', prix: 'prix du jour', placeholder: false },
      ],
    },
    {
      categorie: 'Les gibiers',
      service: 'carte',
      exemple: false,
      note: 'Carte de gibier de l\'automne 2026.',
      plats: [
        { nom: 'Civet de biche en cocotte façon grand-mère', description: 'oignons grelots, champignons, lardons', prix: '29,50 €', placeholder: false },
        { nom: 'Râble de lièvre Arlequin', description: 'chou aux lardons, pommes aux airelles, poire au vin rouge, pommes amandines', prix: '43 €', placeholder: false },
        { nom: 'Filet de chevreuil', description: 'champignons sauvages, poire au vin rouge, purée de céleri-rave, poivrade au cassis, pommes amandines', prix: '45 €', placeholder: false },
      ],
    },
    {
      categorie: 'Le coin du boucher',
      service: 'carte',
      exemple: false,
      plats: [
        { nom: 'Pavé de bœuf de « La Boucherie de la Ferme » à Pondrôme, sauce au choix', description: '', prix: '32 €', placeholder: false, apercu: '/photos/apercu-boeuf.webp', badges: ['local'] },
        { nom: 'Onglet de bœuf, sauce échalotes et vin rouge', description: '', prix: '32 €', placeholder: false },
        { nom: 'Filet pur de bœuf flambé au cognac, crème de poivre noir', description: '', prix: '43 €', placeholder: false },
      ],
    },
    {
      categorie: 'Boissons',
      service: 'boissons',
      exemple: false,
      note: 'Extraits : la carte complète des vins et des alcools se consulte sur place.',
      plats: [
        { nom: 'Carlsberg 25 cl', description: '', prix: '4,50 €', placeholder: false },
        { nom: 'La Houppe au fût 25 cl (bière artisanale de Namur)', description: '', prix: '6 €', placeholder: false, badges: ['local'] },
        { nom: 'Duvel', description: '', prix: '6,50 €', placeholder: false },
        { nom: 'Orval', description: '', prix: '7 €', placeholder: false },
        { nom: 'Hugo', description: '', prix: '12 €', placeholder: false },
        { nom: 'Spritz', description: '', prix: '12 €', placeholder: false },
        { nom: 'Vin maison (blanc, rosé, rouge)', description: '', prix: '6 € le verre / 20 € les 75 cl', placeholder: false },
        { nom: 'Gin de Namur', description: '', prix: '13 €', placeholder: false, badges: ['local'] },
        { nom: 'Lagavulin 16 ans', description: '', prix: '19 €', placeholder: false },
      ],
    },  ],
  menus: [
    { nom: 'Brunch adulte', prix: '75 €', quand: 'Dimanche, de 11 h à 15 h', description: "Buffet sucré-salé, chaud et froid, à volonté. Bulles à l'accueil, vins, cafés et softs compris. 80 € dès le 1er janvier 2027.", placeholder: false },
    { nom: 'Brunch adolescent, 12 à 16 ans', prix: '50 €', quand: 'Dimanche, de 11 h à 15 h', description: 'Le même buffet, au tarif adapté aux générations. 55 € dès le 1er janvier 2027.', placeholder: false },
    { nom: 'Brunch enfant, 6 à 11 ans', prix: '25 €', quand: 'Dimanche, de 11 h à 15 h', description: "Le même buffet, dans la salle de l'étage ; environ une centaine de places.", placeholder: false },
  ],
  histoire: [
    "La Brasserie François est installée Place Saint-Aubain, au cœur de Namur. Son décor a été refaçonné à la faveur des inspirations puisées dans les plus prestigieux établissements de la ville-lumière : on y vient pour l'authenticité d'une brasserie parisienne.",
    "La carte réunit des plats de tradition, réalisés sur place par l'équipe en cuisine. Les fournisseurs sont choisis de préférence en province de Namur, auprès de producteurs locaux ; le bœuf vient de La Boucherie de la Ferme, à Pondrôme.",
    "Les moules de Zélande se dégustent en saison, de la marinière à la façon thaï. Un homarium complète l'assortiment, et en décembre et janvier les choucroutes arrivent d'Alsace en quatre versions.",
    "À l'étage, la salle de réceptions classée accueille le brunch du dimanche, les réunions et les repas de groupe. En bas, la terrasse compte trois cabanons de plage chauffés.",
  ],
  notes: [
    { source: 'Petit Futé', valeur: '4,5 / 5', nombre: '26 avis', aConfirmer: true },
    { source: 'Google, via Sluurpy', valeur: '4,2 / 5', nombre: 'nombre inconnu', aConfirmer: true },
  ],
  photos: [
    photo('/photos/plat-desserts.webp', 'Assiette de desserts : verrine, bille de fruits rouges et financier', 1024, 680),
    photo('/photos/plat-poisson.webp', 'Filet de poisson, tomates anciennes et mâche, vue du dessus', 1024, 680),
    photo('/photos/plat-gambas.webp', 'Gambas sur assiette sombre, vue du dessus', 1024, 680),
    photo('/photos/plat-passe.webp', 'Passe en cuisine : un plat en feuilleté, un cuisinier en arrière-plan', 1024, 680),
    photo('/photos/plat-boeuf.webp', 'Deux pièces de bœuf crues sur une plaque', 1024, 680),
    photo('/photos/plat-moules.webp', 'Casseroles de moules, vue du dessus', 1024, 680),
    photo('/photos/plat-saumon.webp', 'Assiette de saumon mariné dressée sur une table de la salle, banquette, verres et poivrier', 1024, 680),
    photo('/photos/plat-dressage.webp', "Dressage d'une assiette de saumon en cuisine, les mains du cuisinier", 1024, 680),
    photo('/photos/salle-receptions.webp', "La salle de réceptions à l'étage : plafond peint et doré, chaises alignées", 900, 360),
    photo('/photos/terrasse.webp', 'La terrasse : mur de pierre, tables en bois et parasols', 900, 360),
    photo('/photos/logo.webp', 'Logo doré de la Brasserie François, Namur', 360, 288),
  ],
  motsSalle: ['Salle', 'Terrasse', 'Cabanons'],
  valeurs: ['Cuisine faite maison, sur place', 'Fournisseurs de préférence en province de Namur', 'Carte renouvelée tous les six mois'],
  paiements: 'Maestro, Mastercard, Visa, Mister Cash, tickets-restaurant',
};

/** Photo par chemin (erreur explicite si le chemin n'existe pas). */
export function photoDe(src: string): Photo {
  const p = site.photos.find((x) => x.src === src);
  if (!p) throw new Error(`Photo inconnue dans site.ts : ${src}`);
  return p;
}

export const adresseLigne = (r: Restaurant = site) => `${r.adresse.rue} ${r.adresse.numero}, ${r.adresse.cp} ${r.adresse.commune}`;
export const horaireTexte = (h: Horaire) => (h.creneaux.length ? h.creneaux.map((c) => `${c.ouverture} à ${c.fermeture}`).join(', ') : h.note || 'fermé');
export const telHref = (r: Restaurant = site, brunch = false) => `tel:${(brunch ? r.telephoneBrunch : r.telephone).replace(/\s+/g, '')}`;
/** Lien de carte : coordonnées si connues, sinon recherche sur l'adresse. */
export const carteUrl = (r: Restaurant = site) =>
  r.geo
    ? `https://www.openstreetmap.org/?mlat=${r.geo.lat}&mlon=${r.geo.lon}#map=18/${r.geo.lat}/${r.geo.lon}`
    : `https://www.openstreetmap.org/search?query=${encodeURIComponent(adresseLigne(r))}`;
export const carteDe = (service: Service) => site.carte.filter((c) => c.service === service);
/** Créneau d'un service pour un jour : 'midi' = ouverture avant 15:00. */
export const creneauService = (h: Horaire, s: Moment) => h.creneaux.find((c) => (s === 'midi' ? c.ouverture < '15:00' : c.ouverture >= '15:00')) || null;
/** Libellé statique des services (repli sans JS de la barre d'état). */
export const servicesTexte = () => 'Ouvert 7 jours sur 7 : repas de 12 h à 15 h et dès 18 h, brunch le dimanche';
