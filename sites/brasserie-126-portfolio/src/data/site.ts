// Tout le contenu du site vit ici. Source : data/restaurants/<slug>/donnees.json et photos/index.json.
// Les trous des données réelles sont comblés par des données fictives marquées `placeholder: true` :
// un gabarit les affiche, la revue les signale, le client les remplace.

export type Jour = 'lundi' | 'mardi' | 'mercredi' | 'jeudi' | 'vendredi' | 'samedi' | 'dimanche';

export interface Creneau { ouverture: string; fermeture: string } // 'HH:MM'
export interface Horaire { jour: Jour; creneaux: Creneau[]; note?: string } // creneaux vide = fermé
export interface Plat { nom: string; description: string; prix: string | null; placeholder: boolean }
export interface Categorie { categorie: string; plats: Plat[] }
export interface Menu { nom: string; prix: string; description: string; placeholder: boolean }
export interface Membre { nom: string; role: string; photo?: string; placeholder: boolean }
export interface Avis { texte: string; auteur: string; source: string; date: string; note?: number; placeholder: boolean }
export interface Photo { src: string; alt: string; largeur: number; hauteur: number; placeholder: boolean }
export interface Reseau { nom: string; url: string }

export interface Restaurant {
  slug: string;
  nom: string;
  baseline: string;
  description: string; // meta description par défaut (50 à 160 caractères)
  url: string; // site actuel du client
  typeCuisine: string; // schema.org servesCuisine
  adresse: { rue: string; numero: string; cp: string; commune: string; pays: string };
  geo: { lat: number | null; lon: number | null }; // inconnu au dossier : null, aucune carte ni coordonnée affichée
  telephone: string; // format international
  email: { valeur: string; placeholder: boolean };
  reservation: { outil: string; url: string | null }; // url null : réservation par téléphone seulement
  horaires: Horaire[];
  reseaux: Reseau[];
  carte: Categorie[];
  menus: Menu[];
  histoire: string[]; // un paragraphe par entrée
  equipe: Membre[];
  avis: Avis[];
  photos: Photo[];
  valeurs: string[];
}


const photo = (src: string, alt: string, largeur: number, hauteur: number, placeholder = true): Photo => ({ src, alt, largeur, hauteur, placeholder });

export const site: Restaurant = {
  slug: 'brasserie-126',
  nom: 'Brasserie 126',
  baseline: 'Brasserie française et méditerranéenne à Namur, avec terrasse privative.',
  description:
    'Brasserie 126 à Namur (Jambes) : cuisine française et méditerranéenne, viandes grillées, grande terrasse privative à l’arrière et cuisine ouverte.',
  url: 'https://brasserie126.resto1.click',
  typeCuisine: 'Brasserie française et méditerranéenne, viandes grillées',
  adresse: { rue: 'Avenue du Bourgmestre Jean Materne', numero: '126', cp: '5100', commune: 'Namur (Jambes)', pays: 'BE' },
  geo: { lat: null, lon: null }, // inconnu au dossier
  telephone: '+32 478 60 75 05',
  email: { valeur: 'brasserie0126@gmail.com', placeholder: false }, // affiché par le site actuel
  reservation: { outil: 'téléphone', url: null },
  horaires: [
    { jour: 'lundi', creneaux: [], note: 'fermé' },
    { jour: 'mardi', creneaux: [{ ouverture: '12:00', fermeture: '14:30' }, { ouverture: '18:00', fermeture: '20:30' }] },
    { jour: 'mercredi', creneaux: [{ ouverture: '12:00', fermeture: '14:30' }, { ouverture: '18:00', fermeture: '20:30' }] },
    { jour: 'jeudi', creneaux: [{ ouverture: '12:00', fermeture: '14:30' }, { ouverture: '18:00', fermeture: '20:30' }] },
    { jour: 'vendredi', creneaux: [{ ouverture: '12:00', fermeture: '14:30' }, { ouverture: '18:00', fermeture: '20:30' }] },
    { jour: 'samedi', creneaux: [{ ouverture: '12:00', fermeture: '14:30' }, { ouverture: '18:00', fermeture: '20:30' }] },
    { jour: 'dimanche', creneaux: [{ ouverture: '12:00', fermeture: '14:30' }], note: 'midi seulement' },
  ],
  reseaux: [{ nom: 'Facebook', url: 'https://www.facebook.com/126lugardelgeo' }],
  // Carte inconnue : aucun plat ni prix inventé dans la partie « réelle ». Les repères viennent du site actuel.
  carte: [
    {
      categorie: 'Les repères de la maison',
      plats: [
        { nom: 'Viandes grillées', description: 'la spécialité de la maison', prix: null, placeholder: false },
        { nom: 'Suggestions chaque semaine', description: 'à découvrir sur place', prix: null, placeholder: false },
        { nom: 'Poisson le vendredi', description: '', prix: null, placeholder: false },
        { nom: 'Cuisine non-stop de 14 h 30 à 18 h', description: 'sauf grillades et fritures', prix: null, placeholder: false },
        { nom: 'Cocktails et tapas', description: 'au chalet, au fond de la terrasse', prix: null, placeholder: false },
      ],
    },
  ],
  menus: [],
  histoire: [
    'Del et Geo vous accueillent dans un cadre atypique : une ancienne maison de maître, rénovée par leurs soins.',
    'À l’arrière, une grande terrasse privative, d’un calme rare. En salle, la cuisine est ouverte : les curieux peuvent regarder.',
    'La maison est spécialisée dans les viandes grillées. Des suggestions arrivent chaque semaine, et le vendredi, c’est poisson.',
    'La cuisine ne s’arrête pas à 14 h 30 : elle reste non-stop jusqu’à 18 h, hors grillades et fritures. Au fond de la terrasse, le chalet accueille STUDIO126 le vendredi et le samedi, et KARAOKE126 une à deux fois par mois.',
  ],
  equipe: [
    { nom: 'Del', role: 'Accueille les convives, avec Geo', placeholder: false },
    { nom: 'Geo', role: 'Accueille les convives, avec Del', placeholder: false },
  ],
  avis: [], // aucun extrait daté et sourcé au dossier : voir avisExemples (illustratifs)
  photos: [
    photo('/photos/charcuterie-vin.webp', 'Assiette de charcuterie et roquette, verre de vin rouge, convives à table', 851, 315, false),
    photo('/photos/terrasse-jardin.webp', 'Table en bois sous la verdure, chaises pliantes et fleurs, ardoise du jour', 1200, 800),
    photo('/photos/ruelle-guirlandes.webp', 'Ruelle pavée éclairée de guirlandes lumineuses à la tombée de la nuit', 1200, 800),
    photo('/photos/table-bois.webp', 'Longue table en bois, tasse de café et fenêtres sur la rue', 1200, 800),
    photo('/photos/terrasses-rouges.webp', 'Angle de rue, façade en briques et terrasses aux parasols rouges', 1200, 800),
    photo('/photos/bol-salade.webp', 'Bol de salade colorée posé sur une planche en bois, vue de dessus', 1200, 800),
    photo('/photos/planche-legumes.webp', 'Oignon rouge, panais, herbes et poivres sur une planche à découper', 1200, 800),
    photo('/photos/citrons-biscuits.webp', 'Citrons, narcisses et biscuits dans un bol sur une table sombre', 1200, 800),
    photo('/photos/cafe-comptoir.webp', 'Tasse de café sur un comptoir en bois, cloche de service et tickets', 1200, 800),
    photo('/photos/framboises.webp', 'Tasse de framboises sur une table en bois', 1200, 800),
    photo('/photos/bol-fraises.webp', 'Bol de yaourt, flocons et fraises fraîches', 1200, 800),
  ],
  valeurs: ['Cuisine ouverte', 'Viandes grillées', 'Terrasse privative', 'Maison rénovée par ses exploitants'],
};

/** Crédits des photos libres (placeholders), source Unsplash via Lorem Picsum. */
export const credits = [
  { fichier: 'terrasse-jardin', auteur: 'Linh Nguyen', url: 'https://unsplash.com/photos/oFAVqfTSby8' },
  { fichier: 'ruelle-guirlandes', auteur: 'Matthew Skinner', url: 'https://unsplash.com/photos/t05kfHeygbE' },
  { fichier: 'table-bois', auteur: 'Luke Chesser', url: 'https://unsplash.com/photos/KR2mdHJ5qMg' },
  { fichier: 'terrasses-rouges', auteur: 'Bonnie Meisels', url: 'https://unsplash.com/photos/Y5uyOoct2pg' },
  { fichier: 'bol-salade', auteur: 'Monstruo Estudio', url: 'https://unsplash.com/photos/lQy6mHZ7fYk' },
  { fichier: 'planche-legumes', auteur: 'Webvilla', url: 'https://unsplash.com/photos/hv1MrBzGGNY' },
  { fichier: 'citrons-biscuits', auteur: 'Olenka Kotyk', url: 'https://unsplash.com/photos/eqsEZNCm4-c' },
  { fichier: 'cafe-comptoir', auteur: 'Carli Jean', url: 'https://unsplash.com/photos/UWRqlJcDCXA' },
  { fichier: 'framboises', auteur: 'Glen Carrie', url: 'https://unsplash.com/photos/FjjUVn_KHLU' },
  { fichier: 'bol-fraises', auteur: 'Jeffrey Deng', url: 'https://unsplash.com/photos/h6t2dbYgDuc' },
];

/** Photo par chemin (erreur explicite si le chemin n'existe pas : un gabarit ne doit pas pointer dans le vide). */
export function photoDe(src: string): Photo {
  const p = site.photos.find((x) => x.src === src);
  if (!p) throw new Error(`Photo inconnue dans site.ts : ${src}`);
  return p;
}

/** Adresse sur une ligne. */
export const adresseLigne = (r: Restaurant = site) => `${r.adresse.rue} ${r.adresse.numero}, ${r.adresse.cp} ${r.adresse.commune}`;

/** Horaires lisibles : '12:00 à 14:00, 19:00 à 21:00' ou la note. */
export const horaireTexte = (h: Horaire) =>
  h.creneaux.length ? h.creneaux.map((c) => `${c.ouverture} à ${c.fermeture}`).join(', ') : h.note || 'fermé';

/** Téléphone pour href="tel:" (sans espaces). */
export const telHref = (r: Restaurant = site) => `tel:${r.telephone.replace(/\s+/g, '')}`;

// ---------------------------------------------------------------------------------------------
// Contenu propre au gabarit « Guinguette » (adapté à Brasserie 126). Tout ce qui n'est pas prouvé par
// dossier.md porte `placeholder: true` et une marque visible là où il s'affiche.
// ---------------------------------------------------------------------------------------------

export type ObjetId = 'frites' | 'fourchette' | 'verre' | 'parasol' | 'bouteille' | 'citron';
export interface Objet { id: ObjetId; label: string; x: number; y: number; r: number; taille: number; mobile: boolean; mx?: number }
export interface Tirage { src: string; alt: string; x: number; y: number; r: number; legende: string; placeholder: boolean }
export interface AvisExemple { texte: string; note: number; r: number; placeholder: true }
export interface Picto { categorie: string; picto: ObjetId }

export const guinguette = {
  /** Titre et slogan du hero : formules du site actuel (« Del et Geo vous accueillent », baseline réelle). */
  heroTitre: ['Chez Del', 'et Geo'],
  slogan: { texte: 'brasserie française et méditerranéenne', placeholder: false },
  objets: [
    { id: 'parasol', label: 'Parasol dessiné au trait', x: 6, y: 10, r: -12, taille: 150, mobile: true, mx: 4 },
    { id: 'verre', label: 'Verre à pied dessiné au trait', x: 84, y: 8, r: 10, taille: 110, mobile: false },
    { id: 'frites', label: 'Cornet de frites dessiné au trait', x: 10, y: 66, r: 8, taille: 130, mobile: true, mx: 40 },
    { id: 'fourchette', label: 'Fourchette dessinée au trait', x: 30, y: 78, r: -40, taille: 120, mobile: false },
    { id: 'bouteille', label: 'Bouteille dessinée au trait', x: 80, y: 60, r: 14, taille: 140, mobile: true, mx: 74 },
    { id: 'citron', label: 'Citron coupé dessiné au trait', x: 62, y: 82, r: -6, taille: 90, mobile: false },
  ] as Objet[],
  /** La table : 10 tirages à cadre blanc (photos libres, illustratives, légendes neutres). */
  tirages: [
    { src: '/photos/terrasse-jardin.webp', alt: 'Table en bois sous la verdure, chaises pliantes et fleurs, ardoise du jour', x: 6, y: 5, r: -7, legende: 'Sous la verdure', placeholder: true },
    { src: '/photos/ruelle-guirlandes.webp', alt: 'Ruelle pavée éclairée de guirlandes lumineuses à la tombée de la nuit', x: 28, y: 3, r: 5, legende: 'Guirlandes du soir', placeholder: true },
    { src: '/photos/planche-legumes.webp', alt: 'Oignon rouge, panais, herbes et poivres sur une planche à découper', x: 52, y: 5, r: -3, legende: 'Sur la planche', placeholder: true },
    { src: '/photos/terrasses-rouges.webp', alt: 'Angle de rue, façade en briques et terrasses aux parasols rouges', x: 76, y: 6, r: 8, legende: 'Parasols rouges', placeholder: true },
    { src: '/photos/table-bois.webp', alt: 'Longue table en bois, tasse de café et fenêtres sur la rue', x: 14, y: 27, r: 4, legende: 'Longue table', placeholder: true },
    { src: '/photos/bol-salade.webp', alt: 'Bol de salade colorée posé sur une planche en bois, vue de dessus', x: 66, y: 28, r: -5, legende: 'Salade du jour', placeholder: true },
    { src: '/photos/citrons-biscuits.webp', alt: 'Citrons, narcisses et biscuits dans un bol sur une table sombre', x: 4, y: 50, r: 6, legende: 'Citrons et biscuits', placeholder: true },
    { src: '/photos/cafe-comptoir.webp', alt: 'Tasse de café sur un comptoir en bois, cloche de service et tickets', x: 27, y: 52, r: -9, legende: 'Au comptoir', placeholder: true },
    { src: '/photos/framboises.webp', alt: 'Tasse de framboises sur une table en bois', x: 52, y: 50, r: 4, legende: 'Framboises', placeholder: true },
    { src: '/photos/bol-fraises.webp', alt: 'Bol de yaourt, flocons et fraises fraîches', x: 76, y: 53, r: -6, legende: 'Fraises', placeholder: true },
  ] as Tirage[],
  pictos: [
    { categorie: 'Les repères', picto: 'fourchette' },
    { categorie: 'Pour commencer', picto: 'citron' },
    { categorie: 'Sur le grill', picto: 'frites' },
    { categorie: 'Desserts', picto: 'parasol' },
    { categorie: 'À boire en terrasse', picto: 'bouteille' },
  ] as Picto[],
  /** Carte d'exemple : entièrement fictive (la carte et les prix du restaurant sont inconnus). */
  carteExemple: [
    {
      categorie: 'Pour commencer',
      plats: [
        { nom: 'Planche apéritive', description: 'charcuteries, fromages, pickles', prix: '22 €', placeholder: true, vege: false },
        { nom: 'Tapas de la maison', description: 'assortiment à partager', prix: '16 €', placeholder: true, vege: false },
        { nom: 'Tomates, burrata, huile d’olive', description: 'basilic, pain grillé', prix: '13 €', placeholder: true, vege: true },
        { nom: 'Soupe froide de courgette', description: 'menthe, feta', prix: '9 €', placeholder: true, vege: true },
      ],
    },
    {
      categorie: 'Sur le grill',
      plats: [
        { nom: 'Côte de bœuf à partager', description: 'frites fraîches, salade, sauce du jour', prix: '58 €', placeholder: true, vege: false },
        { nom: 'Entrecôte grillée', description: 'frites, salade', prix: '26 €', placeholder: true, vege: false },
        { nom: 'Brochette d’agneau', description: 'taboulé, yaourt aux herbes', prix: '22 €', placeholder: true, vege: false },
        { nom: 'Poisson du vendredi', description: 'selon l’arrivage', prix: '24 €', placeholder: true, vege: false },
        { nom: 'Légumes grillés et halloumi', description: 'citron, graines', prix: '18 €', placeholder: true, vege: true },
      ],
    },
    {
      categorie: 'Desserts',
      plats: [
        { nom: 'Fondue au chocolat', description: 'fruits de saison', prix: '9 €', placeholder: true, vege: true },
        { nom: 'Dame blanche', description: 'chocolat chaud, chantilly', prix: '8 €', placeholder: true, vege: true },
        { nom: 'Tarte du jour', description: 'selon le marché', prix: '7 €', placeholder: true, vege: true },
      ],
    },
    {
      categorie: 'À boire en terrasse',
      plats: [
        { nom: 'Cocktail de la maison', description: 'au chalet', prix: '10 €', placeholder: true, vege: true },
        { nom: 'Bière de la région', description: '33 cl', prix: '5 €', placeholder: true, vege: true },
        { nom: 'Verre de vin', description: 'blanc, rosé ou rouge', prix: '6 €', placeholder: true, vege: true },
        { nom: 'Limonade maison', description: 'citron, menthe', prix: '4,5 €', placeholder: true, vege: true },
      ],
    },
  ] as (Categorie & { plats: (Plat & { vege: boolean })[] })[],
  /** Avis d'exemple : sans nom ni source, étiquetés « Exemple d'avis » à l'écran. */
  avisExemples: [
    { texte: 'Une terrasse tranquille derrière la maison, on y est resté bien plus longtemps que prévu.', note: 5, r: -4, placeholder: true },
    { texte: 'La viande est bien grillée et l’accueil est chaleureux. On reviendra.', note: 5, r: 3, placeholder: true },
    { texte: 'On voit la cuisine travailler, ça donne confiance et ça donne faim.', note: 5, r: -2, placeholder: true },
    { texte: 'Un vendredi au chalet, des cocktails et de la bonne humeur.', note: 5, r: 5, placeholder: true },
  ] as AvisExemple[],
  /** Terrasse (réelle : grande, privative, calme) ; détails chiffrés inconnus → illustratifs. */
  terrasse: {
    texte: 'À l’arrière de l’ancienne maison de maître, une grande terrasse privative, d’un calme rare. Au fond, le chalet.',
    exemple: {
      texte: 'Exemple de texte : nombre de couverts, ombrage et accès restent à confirmer avec la maison.',
      points: ['Couverts en terrasse*', 'Parasols et plaids*', 'Enfants bienvenus*', 'Chiens admis*'],
    },
  },
  /** Le chalet : faits du site actuel. */
  chalet: [
    { nom: 'STUDIO126', quand: 'le vendredi et le samedi' },
    { nom: 'KARAOKE126', quand: 'une à deux fois par mois' },
  ],
  manifeste: {
    titre: ['Viandes grillées,', 'cuisine ouverte'],
    motItalique: 'ouverte',
    texte: 'Une ancienne maison de maître rénovée par Del et Geo, une cuisine que l’on peut regarder travailler, des grillades, et à l’arrière une terrasse d’un calme rare.',
  },
  finale: 'À table !',
};

/** Vrai si l'heure donnée (HH:MM) est dans un créneau. */
export const estOuvert = (h: Horaire, hhmm: string) => h.creneaux.some((c) => c.ouverture <= hhmm && hhmm < c.fermeture);
