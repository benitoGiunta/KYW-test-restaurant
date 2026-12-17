// Tout le contenu du site vit ici. Source : data/restaurants/le-myconos/ (donnees.json, dossier.md, photos/index.json).
// Tout ce qui n'est pas prouvé par le dossier porte `placeholder: true` ou est absent (jamais affiché).
import carteJson from './carte.json';

export type Jour = 'lundi' | 'mardi' | 'mercredi' | 'jeudi' | 'vendredi' | 'samedi' | 'dimanche';

export interface Creneau { ouverture: string; fermeture: string } // 'HH:MM'
export interface Horaire { jour: Jour; creneaux: Creneau[]; note?: string } // creneaux vide = fermé
export interface Plat { nom: string; description: string; prix: string | null; placeholder: boolean }
export interface Categorie { categorie: string; plats: Plat[] }
export interface Menu { nom: string; prix: string; description: string; placeholder: boolean }
export interface Membre { nom: string; role: string; photo?: string; placeholder: boolean }
export interface Avis { texte: string; source: string; placeholder: boolean }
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
  geo: { lat: number; lon: number };
  telephone: string; // format international
  email: { valeur: string; placeholder: boolean };
  reservation: { outil: string; url: string | null };
  horaires: Horaire[];
  annonce: { texte: string; source: string; fermetures: string[]; jusquau: string } | null; // fermetures exceptionnelles annoncées par le site actuel
  reseaux: Reseau[];
  carte: Categorie[];
  menus: Menu[];
  histoire: string[]; // un paragraphe par entrée
  presse: { extrait: string; media: string };
  equipe: Membre[];
  avis: Avis[];
  photos: Photo[];
  valeurs: string[];
}

const photo = (src: string, alt: string, largeur: number, hauteur: number): Photo => ({ src, alt, largeur, hauteur, placeholder: false });
const h = (jour: Jour, ...c: [string, string][]): Horaire => ({ jour, creneaux: c.map(([ouverture, fermeture]) => ({ ouverture, fermeture })) });
const MIDI: [string, string] = ['12:00', '14:30'];

export const site: Restaurant = {
  slug: 'le-myconos',
  nom: 'Le Myconos',
  baseline: 'Restaurant grec au cœur du vieux Namur',
  description: 'Le Myconos, restaurant grec au cœur du vieux Namur : mézès, grillades et agneau, cuisine simple et fraîche, terrasse rue de la Halle.',
  url: 'http://le-myconos.be/',
  typeCuisine: 'Cuisine grecque',
  adresse: { rue: 'Rue de la Halle', numero: '8', cp: '5000', commune: 'Namur', pays: 'BE' },
  geo: { lat: 50.4628556, lon: 4.8653821 },
  telephone: '+32 81 23 19 18',
  email: { valeur: '', placeholder: true }, // inconnu au dossier : jamais affiché
  reservation: { outil: 'téléphone, pendant les heures d’ouverture', url: null },
  horaires: [
    h('lundi', MIDI, ['18:00', '22:00']),
    h('mardi', MIDI, ['18:00', '22:00']),
    { jour: 'mercredi', creneaux: [], note: 'fermé' },
    h('jeudi', ['18:00', '22:00']),
    h('vendredi', MIDI, ['18:00', '22:30']),
    h('samedi', MIDI, ['18:00', '22:30']),
    h('dimanche', MIDI, ['18:00', '22:00']),
  ],
  annonce: {
    texte: 'Fermé les 23, 24, 25, 30 et 31 décembre et le 1er janvier 2027.',
    source: 'annonce du site actuel du restaurant, relevée le 17/12/2026',
    fermetures: ['2026-12-23', '2026-12-24', '2026-12-25', '2026-12-30', '2026-12-31', '2027-01-01'],
    jusquau: '2027-01-01',
  },
  reseaux: [{ nom: 'Facebook', url: 'https://www.facebook.com/pages/Le-Myconos/199770383385499' }],
  carte: carteJson as Categorie[],
  menus: [
    {
      nom: 'Menu groupes 40 €',
      prix: '40 € par personne',
      description: 'Pour les groupes de 15 personnes ou plus. Apéritif Myconos ou cocktail sans alcool maison ; au choix plateau du chef, gigot d’agneau flambé au Metaxá, trio de filets de poissons grillés, mézès en plat ou mijoté d’agneau à la feta ; tartufo glacé vanille et moka ; digestif du patron ; demi-litre de vin de la maison par personne ou équivalent en softs.',
      placeholder: false,
    },
    {
      nom: 'Menu groupes 55 €',
      prix: '55 € par personne',
      description: 'Pour les groupes de 15 personnes ou plus. Apéritif ; entrée au choix (dolmas, bourékias ou mézès d’entrées) ; plat au choix (plateau du chef, gigot d’agneau flambé, brochette de poulet, pavé de saumon, mijoté d’agneau) ; tartufo glacé ; café, décaféiné, infusion ou thé ; digestif du patron ; demi-litre de vin de la maison par personne.',
      placeholder: false,
    },
  ],
  histoire: [
    'Le Myconos s’est installé au 8, rue de la Halle, en plein piétonnier du vieux Namur. Takis, de son nom complet Panagiotis Grigoropoulos, arrivé en Belgique à vingt ans, a repris le commerce en 1986, peu après l’aménagement du piétonnier.',
    'Ses enfants, Vangelis et Alexandra, travaillent en cuisine. La carte a peu changé au fil des années : grillades, mézès, moussaka maison.',
    'Les dolmas et les loukanikas, des merguez d’agneau, sont faits maison. Le gigot d’agneau est flambé au cognac grec et se partage à partir de deux couverts.',
    'La cuisine est grecque, simple et fraîche, dans un cadre familial et authentique : une salle en brique et, dehors, les tables à nappes bleues de la terrasse.',
  ],
  presse: {
    extrait: 'On ne casse plus la vaisselle au Myconos. Mais on y retrouve toujours le généreux soleil de Grèce dans les mezzes et les grillades.',
    media: 'Presse locale, extrait reproduit sur le site du restaurant (média et date non précisés)',
  },
  equipe: [
    { nom: 'Takis', role: 'Patron, aux commandes de la maison depuis 1986', placeholder: false },
    { nom: 'Vangelis', role: 'En cuisine', placeholder: false },
    { nom: 'Alexandra', role: 'En cuisine', placeholder: false },
  ],
  avis: [
    { texte: 'Le meilleur restaurant grec de la région !', source: 'Trouve Ton Resto', placeholder: false },
    { texte: 'Super bon et pour un rapport qualité/quantité/prix au top !', source: 'Sluurpy', placeholder: false },
    { texte: 'Les cuissons sont parfaites, le service courtois, attentionné et rapide.', source: 'Sluurpy', placeholder: false },
    { texte: 'Toujours été satisfaite, ambiance familiale.', source: 'Trouve Ton Resto', placeholder: false },
    { texte: 'Bon resto, un peu sombre, personnel compétent et accessible, nombreuses tables.', source: 'Sluurpy', placeholder: false },
  ],
  photos: [
    photo('/photos/facade-terrasse.webp', 'Façade avec l’enseigne « Le Myconos » et la terrasse dressée aux nappes bleues', 800, 533),
    photo('/photos/salle-entree.webp', 'Salle intérieure en brique, tables dressées, lumière chaude', 1200, 1200),
    photo('/photos/salle-brique.webp', 'Salle intérieure aux murs de brique et aux tables dressées', 800, 600),
    photo('/photos/terrasse-ruelle.webp', 'Terrasse dans la ruelle piétonne, parasol et tables à nappes bleues', 800, 600),
    photo('/photos/terrasse-parasol.webp', 'Terrasse piétonne, parasol et rangée de tables', 800, 600),
    photo('/photos/terrasse-parasol-bis.webp', 'Terrasse et parasol dans la rue de la Halle', 800, 516),
    photo('/photos/terrasse-fleurs.webp', 'Terrasse, parasol et fleurs', 800, 516),
    photo('/photos/rue-jardinieres.webp', 'Rue de la Halle, tables de terrasse et jardinières fleuries', 800, 516),
  ],
  valeurs: ['Cuisine grecque simple et fraîche', 'Cadre familial et authentique', 'Dolmas et loukanikas faits maison'],
};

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


/** Vrai si l'heure donnée (HH:MM) est dans un créneau. */
export const estOuvert = (h: Horaire, hhmm: string) => h.creneaux.some((c) => c.ouverture <= hhmm && hhmm < c.fermeture);

// ---------------------------------------------------------------------------------------------
// Contenu propre au gabarit « Guinguette », adapté au Myconos.
// ---------------------------------------------------------------------------------------------

export type ObjetId = 'brochette' | 'fourchette' | 'verre' | 'parasol' | 'bouteille' | 'citron';
export interface Objet { id: ObjetId; label: string; x: number; y: number; r: number; taille: number; mobile: boolean; mx?: number }
export interface Tirage { src: string; alt: string; x: number; y: number; r: number; legende: string; placeholder: boolean }
export interface Picto { categorie: string; picto: ObjetId }

const alt = (src: string) => site.photos.find((p) => p.src === src)!.alt;
const sel = (i: number[], n = 5): Categorie[] => i.map((k) => ({ categorie: site.carte[k].categorie, plats: site.carte[k].plats.slice(0, n) }));

export const guinguette = {
  /** Titre et slogan du hero. Titre tiré de l'extrait de presse (« le généreux soleil de Grèce »). */
  heroTitre: ['Le soleil', 'de Grèce'],
  slogan: { texte: 'mézès, grillades et nappes bleues, rue de la Halle', placeholder: false },
  objets: [
    { id: 'parasol', label: 'Parasol dessiné au trait', x: 6, y: 10, r: -12, taille: 150, mobile: true, mx: 4 },
    { id: 'verre', label: 'Verre à pied dessiné au trait', x: 84, y: 8, r: 10, taille: 110, mobile: false },
    { id: 'brochette', label: 'Brochette dessinée au trait', x: 10, y: 66, r: 8, taille: 130, mobile: true, mx: 40 },
    { id: 'fourchette', label: 'Fourchette dessinée au trait', x: 30, y: 78, r: -40, taille: 120, mobile: false },
    { id: 'bouteille', label: 'Bouteille dessinée au trait', x: 80, y: 60, r: 14, taille: 140, mobile: true, mx: 74 },
    { id: 'citron', label: 'Citron coupé dessiné au trait', x: 62, y: 82, r: -6, taille: 90, mobile: false },
  ] as Objet[],
  /** La table : 8 tirages (les 8 photos exploitables du dossier), positions en % et rotation. */
  tirages: [
    { src: '/photos/facade-terrasse.webp', x: 4, y: 6, r: -6, legende: 'La façade' },
    { src: '/photos/terrasse-ruelle.webp', x: 28, y: 3, r: 5, legende: 'La ruelle piétonne' },
    { src: '/photos/salle-entree.webp', x: 52, y: 5, r: -3, legende: 'La salle' },
    { src: '/photos/terrasse-parasol.webp', x: 76, y: 8, r: 7, legende: 'Sous le parasol' },
    { src: '/photos/salle-brique.webp', x: 10, y: 46, r: 4, legende: 'Les murs de brique' },
    { src: '/photos/terrasse-fleurs.webp', x: 34, y: 50, r: -8, legende: 'Les fleurs' },
    { src: '/photos/rue-jardinieres.webp', x: 58, y: 46, r: 5, legende: 'Rue de la Halle' },
    { src: '/photos/terrasse-parasol-bis.webp', x: 80, y: 52, r: -5, legende: 'La terrasse' },
  ].map((t) => ({ ...t, alt: alt(t.src), placeholder: false })) as Tirage[],
  /** Pictogramme au trait par catégorie de carte (préfixe de catégorie). */
  pictos: [
    { categorie: 'Salades', picto: 'citron' },
    { categorie: 'Entrées', picto: 'citron' },
    { categorie: 'Brochettes', picto: 'brochette' },
    { categorie: 'Rôtis', picto: 'fourchette' },
    { categorie: 'Grillades', picto: 'brochette' },
    { categorie: 'Mijotés', picto: 'fourchette' },
    { categorie: 'Spécialités', picto: 'fourchette' },
    { categorie: 'Enfants', picto: 'parasol' },
    { categorie: 'Apéritifs', picto: 'verre' },
    { categorie: 'Vins', picto: 'bouteille' },
  ] as Picto[],
  /** Sélection de l'accueil (la carte complète est sur /carte/). */
  carteAccueil: sel([0, 2, 3, 4]),
  /** Terrasse : prouvée par les photos et le dossier ; places, saison et horaires propres : inconnus, jamais affichés. */
  terrasse: { connue: true, placeholder: false },
  /** Manifeste : phrases tirées du dossier. */
  manifeste: {
    titre: ['Simple, frais', 'et familial'],
    motItalique: 'familial',
    texte: 'Une cuisine grecque simple et fraîche, dans un cadre familial et authentique. Les dolmas et les loukanikas sont faits maison, le gigot d’agneau est flambé au cognac grec.',
  },
  finale: 'Kalí órexi !',
};

