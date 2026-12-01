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
  geo?: { lat: number; lon: number }; // inconnu pour Chez Rouge : rien n'est rendu
  telephone: string; // format international
  email: { valeur: string; placeholder: boolean };
  reservation: { outil: string; url: string };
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

const photo = (src: string, alt: string, largeur: number, hauteur: number): Photo => ({ src, alt, largeur, hauteur, placeholder: false });

export const site: Restaurant = {
  slug: 'chez-rouge',
  nom: 'Chez Rouge',
  baseline: 'Bistrot de quartier',
  description:
    'Chez Rouge, bistrot de quartier à Namur, rue Saint-Jean : carte courte, assiettes généreuses, cuisine ouverte sur la salle, du mardi au samedi midi et soir.',
  url: 'https://www.chezrouge.be',
  typeCuisine: 'Cuisine de bistrot ouverte sur le monde',
  adresse: { rue: 'Rue Saint-Jean', numero: '7', cp: '5000', commune: 'Namur', pays: 'BE' },
  telephone: '+32 81 13 74 73',
  email: { valeur: 'hello@chezrouge.be', placeholder: false },
  reservation: { outil: 'Zenchef', url: 'https://www.chezrouge.be' },
  horaires: [
    { jour: 'lundi', creneaux: [], note: 'bar seulement, cuisine fermée' },
    { jour: 'mardi', creneaux: [{ ouverture: '12:00', fermeture: '14:30' }, { ouverture: '18:00', fermeture: '21:30' }] },
    { jour: 'mercredi', creneaux: [{ ouverture: '12:00', fermeture: '14:30' }, { ouverture: '18:00', fermeture: '21:30' }] },
    { jour: 'jeudi', creneaux: [{ ouverture: '12:00', fermeture: '14:30' }, { ouverture: '18:00', fermeture: '21:30' }] },
    { jour: 'vendredi', creneaux: [{ ouverture: '12:00', fermeture: '14:30' }, { ouverture: '18:00', fermeture: '21:30' }] },
    { jour: 'samedi', creneaux: [{ ouverture: '12:00', fermeture: '14:30' }, { ouverture: '18:00', fermeture: '21:30' }] },
    { jour: 'dimanche', creneaux: [], note: 'bar seulement, cuisine fermée' },
  ],
  reseaux: [{ nom: 'Instagram', url: 'https://www.instagram.com/chez.rouge.namur/' }],
  carte: [
    { categorie: 'À partager', plats: [
      { nom: 'Planche de charcuteries et fromages de chez KAAS', description: '', prix: '17 €', placeholder: false },
      { nom: "Petits gris à l'ail, 6 pièces", description: '', prix: '16 €', placeholder: false },
      { nom: 'Tarama maison, crackers', description: '', prix: '10 €', placeholder: false },
    ] },
    { categorie: 'Entrées', plats: [
      { nom: 'Croquette maison chorizo, parmesan, mayo basilic', description: '1 pièce 9 €, 2 pièces 18 €', prix: '18 €', placeholder: false },
      { nom: 'Hamachi, ajo blanco, piment, pomme', description: '', prix: '19 €', placeholder: false },
      { nom: 'Poireaux, vinaigrette, noix', description: '', prix: '12 €', placeholder: false },
      { nom: 'Foie gras maison, échalote gingembre, toast', description: '', prix: '22 €', placeholder: false },
    ] },
    { categorie: 'Plats', plats: [
      { nom: 'Porc confit, chou et oignons soja, sauce sésame', description: '', prix: '28 €', placeholder: false },
      { nom: 'Saucisse, purée, jus de viande, salade', description: '', prix: '23 €', placeholder: false },
      { nom: 'Pêche du jour, chou-fleur au vadouvan, noisette', description: '', prix: '28 €', placeholder: false },
      { nom: 'Risotto aux champignons, pecorino, noisettes', description: '', prix: '24 €', placeholder: false },
    ] },
    { categorie: 'Desserts', plats: [
      { nom: 'Cake au citron vert, chantilly mascarpone', description: '', prix: '10 €', placeholder: false },
      { nom: 'Cacahuètes caramélisées, chocolat, glace vanille', description: '', prix: '12 €', placeholder: false },
      { nom: 'Affogato comme un tiramisu', description: '', prix: '11 €', placeholder: false },
    ] },
  ],
  menus: [],
  histoire: [
    'Chez Rouge est un bistrot de quartier, au 7 rue Saint-Jean, à Namur. Une carte courte, des assiettes généreuses et, selon Moustique, une cuisine sans frontière où seules les saveurs de caractère ont droit de cité.',
    "Aux fourneaux, Antoine Noel, passé par le Comptoir de l'Eau Vive (Le Vif Weekend, septembre 2026). La cuisine est ouverte sur la salle : on voit travailler la brigade depuis la table.",
    "Le décor tient en peu de choses : une longue banquette en bois, un bardage de menuisier rétroéclairé, des chaises d'écolier. Gault&Millau signale aussi une terrasse ombragée.",
    "Charcuteries et fromages viennent de chez KAAS. Au bar : vins nature et biodynamiques, bières en canette, cocktails et kombucha frais.",
  ],
  equipe: [{ nom: 'Antoine Noel', role: 'Chef', placeholder: false }],
  avis: [
    {
      texte: "Chez Rouge, le bistrot de quartier qu'on aimerait avoir en bas de chez soi",
      auteur: 'Michel Verlinden, 4 étoiles sur 5',
      source: 'Le Vif Weekend',
      date: '2026-09-10',
      placeholder: false,
    },
    {
      texte: 'Chez Rouge à Namur : ce bistrot de quartier qui fait voyager dans l’assiette',
      auteur: 'Éric Boschman',
      source: 'Moustique',
      date: '2026-09-25',
      placeholder: false,
    },
    {
      texte: 'H!P of the Year 2027 pour la Wallonie, avec les mentions New et Terrace',
      auteur: 'Gault&Millau Belgique',
      source: 'Gault&Millau Belgique',
      date: '',
      placeholder: false,
    },
  ],
  photos: [
    photo('/photos/facade-dessin.webp', 'Dessin au trait de la façade de Chez Rouge, rue Saint-Jean à Namur (illustration)', 1100, 1556),
    photo('/photos/logo.webp', 'Logo Chez Rouge : lettrage manuscrit rouge et baseline « Bistrot de quartier »', 900, 900),
    photo('/photos/presse-le-vif.webp', 'Scan de la page du Vif Weekend du 10 septembre 2026 consacrée à Chez Rouge', 1200, 1535),
  ],
  valeurs: [
    'Carte courte, « menu du moment »',
    'Fait maison',
    'Charcuteries et fromages de chez KAAS',
    'Cuisine ouverte sur la salle',
  ],
};

/** Photo par chemin (erreur explicite si le chemin n'existe pas : un gabarit ne doit pas pointer dans le vide). */
export function photoDe(src: string): Photo {
  const p = site.photos.find((x) => x.src === src);
  if (!p) throw new Error(`Photo inconnue dans site.ts : ${src}`);
  return p;
}

/** Adresse sur une ligne. */
export const adresseLigne = (r: Restaurant = site) => `${r.adresse.rue} ${r.adresse.numero}, ${r.adresse.cp} ${r.adresse.commune}`;

/** Heure à la française : '19:00' → '19 h', '12:30' → '12 h 30'. */
export const heureFr = (hm: string) => { const [h, m] = hm.split(':'); return `${Number(h)} h${m && m !== '00' ? ` ${m}` : ''}`; };

/** Horaires lisibles : '12 h à 14 h, 19 h à 21 h' ou la note. */
export const horaireTexte = (h: Horaire) =>
  h.creneaux.length ? h.creneaux.map((c) => `${heureFr(c.ouverture)} à ${heureFr(c.fermeture)}`).join(', ') : h.note || 'fermé';

/** Téléphone pour href="tel:" (sans espaces). */
export const telHref = (r: Restaurant = site) => `tel:${r.telephone.replace(/\s+/g, '')}`;

/* ------------------------------------------------------------------------------------------------
   Données propres au gabarit « Cahier », adaptées à Chez Rouge. Source : data/restaurants/chez-rouge/
   (donnees.json, dossier.md). Rien d'inventé : aucun `placeholder: true` dans cette passe.
   ------------------------------------------------------------------------------------------------ */

export interface LigneSommaire { nom: string; prix: string | null; origine?: string; originePlaceholder?: boolean; placeholder: boolean }
export interface CategorieSommaire { categorie: string; note?: string; sansPrix?: boolean; lignes: LigneSommaire[] }
export interface PhraseEquipe { texte: string; placeholder: boolean }

const ligne = (nom: string, prix: string | null, origine?: string): LigneSommaire => ({ nom, prix, origine, originePlaceholder: false, placeholder: false });

export const cahier = {
  saison: 'carte du moment',
  /** Trois lignes tracées à la main : trois plats réels de la carte (croquette, saucisse, affogato, dossier.md § matière à site). */
  menuDuJour: {
    joursMidi: [2, 3, 4, 5, 6], // getDay() : mardi à samedi (restauration, site.horaires)
    tamponDefaut: 'du mardi au samedi',
    lignes: [
      { service: 'Entrée', texte: 'Croquette chorizo, parmesan', placeholder: false },
      { service: 'Plat', texte: 'Saucisse, purée, jus de viande', placeholder: false },
      { service: 'Dessert', texte: 'Affogato comme un tiramisu', placeholder: false },
    ],
    prix: [
      { libelle: 'croquettes, 2 pièces', prix: '18 €', placeholder: false },
      { libelle: 'saucisse purée', prix: '23 €', placeholder: false },
      { libelle: 'affogato', prix: '11 €', placeholder: false },
    ],
    placeholder: false,
  },
  /** Sommaire de la carte : 14 plats du site /menu, puis le bar (boissons citées par Le Vif et Gault&Millau). */
  sommaire: [
    { categorie: 'À partager', lignes: [
      ligne('Planche de charcuteries et fromages', '17 €', 'de chez KAAS'),
      ligne("Petits gris à l'ail, 6 pièces", '16 €'),
      ligne('Tarama maison, crackers', '10 €'),
    ] },
    { categorie: 'Entrées', lignes: [
      ligne('Croquette maison chorizo, parmesan, mayo basilic', '18 €', '9 € la pièce, 18 € les deux'),
      ligne('Hamachi, ajo blanco, piment, pomme', '19 €'),
      ligne('Poireaux, vinaigrette, noix', '12 €'),
      ligne('Foie gras maison, échalote gingembre, toast', '22 €'),
    ] },
    { categorie: 'Plats', lignes: [
      ligne('Porc confit, chou et oignons soja, sauce sésame', '28 €'),
      ligne('Saucisse, purée, jus de viande, salade', '23 €', 'un plat phare'),
      ligne('Pêche du jour, chou-fleur au vadouvan, noisette', '28 €'),
      ligne('Risotto aux champignons, pecorino, noisettes', '24 €'),
    ] },
    { categorie: 'Desserts', lignes: [
      ligne('Cake au citron vert, chantilly mascarpone', '10 €'),
      ligne('Cacahuètes caramélisées, chocolat, glace vanille', '12 €'),
      ligne('Affogato comme un tiramisu', '11 €', 'le dernier mot du repas'),
    ] },
    { categorie: 'Au bar', sansPrix: true, note: 'Boissons citées par la presse. Les prix du bar ne sont pas publiés, sauf le vin du Vif.', lignes: [
      ligne('Vins nature et biodynamiques', null),
      ligne("Pépin Orange, Alsace, en bouteille", '46 €', 'cité par Le Vif Weekend'),
      ligne('Bières en canette : Surréaliste, Borinage, iLLeGaaL', null),
      ligne('Cocktails', null),
      ligne('Kombucha frais', null),
    ] },
  ] as CategorieSommaire[],
  /** Carte postale : reformulée à la troisième personne à partir du dossier ; aucune phrase prêtée au restaurant. */
  postale: {
    titre: 'Un mot de la maison',
    signataire: 'Chez Rouge',
    lignes: [
      "Un bistrot de quartier, rue Saint-Jean, à Namur. Une carte courte et des assiettes généreuses.",
      "Une longue banquette en bois, des chaises d'écolier, la cuisine ouverte sur la salle.",
      'Au bar, des vins nature, des bières en canette, des cocktails et du kombucha frais.',
    ],
    placeholder: false,
  },
  equipePhrases: [
    { texte: "Aux fourneaux. Passé par le Comptoir de l'Eau Vive.", placeholder: false },
  ] as PhraseEquipe[],
};
