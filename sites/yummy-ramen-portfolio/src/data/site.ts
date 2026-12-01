// Tout le contenu du site vit ici. Source : data/restaurants/yummy-ramen/donnees.json, dossier.md et photos/index.json.
// Les trous des données réelles sont comblés par des données marquées `placeholder: true` ou laissés vides.
import carteJson from './carte.json';

export type Jour = 'lundi' | 'mardi' | 'mercredi' | 'jeudi' | 'vendredi' | 'samedi' | 'dimanche';

export interface Creneau { ouverture: string; fermeture: string } // 'HH:MM'
export interface Horaire { jour: Jour; creneaux: Creneau[]; note?: string } // creneaux vide = fermé
export interface Plat { nom: string; description: string; prix: string | null; placeholder: boolean }
export interface Categorie { categorie: string; plats: Plat[] }
export interface Avis { texte: string; auteur: string; source: string; date: string; placeholder: boolean }
export interface Photo { src: string; alt: string; largeur: number; hauteur: number; placeholder: boolean }
export interface Reseau { nom: string; url: string }
/** Plat du rouleau : nom, trois mots tirés de la carte, prix. */
export interface PlatRouleau { nom: string; mots: string; prix: string; photo?: string; placeholder: boolean }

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
  email: { valeur: string | null; placeholder: boolean };
  commande: { url: string; plateforme: string; placeholder: boolean }; // commande en ligne (site actuel du client)
  horaires: Horaire[];
  horairesNote: string;
  paiement: string;
  reseaux: Reseau[];
  autresCanaux: string; // Uber Eats, Too Good To Go (recherche web, à confirmer)
  carte: Categorie[];
  note: { google: string; takeaway: string };
  maison: string[]; // paragraphes de présentation tirés du site actuel
  avis: Avis[];
  photos: Photo[];
  valeurs: string[];
  rouleau: { titre: string; note: string; plats: PlatRouleau[] };
  parking: { texte: string; placeholder: boolean };
  sceau: { initiales: string; placeholder: boolean };
  phraseHero: string;
  manifeste: { titre: string; texte: string };
}

const photo = (src: string, alt: string, largeur: number, hauteur: number, placeholder = false): Photo => ({ src, alt, largeur, hauteur, placeholder });
const plat = (nom: string, mots: string, prix: string): PlatRouleau => ({ nom, mots, prix, placeholder: false });
const repas = { ouverture: '12:00', fermeture: '15:30' };
const soir = { ouverture: '18:00', fermeture: '22:30' };
const ouvert = (jour: Jour): Horaire => ({ jour, creneaux: [repas, soir] });

export const site: Restaurant = {
  slug: 'yummy-ramen',
  nom: 'Yummy Ramen',
  baseline: 'Ramen et cuisine japonaise au centre de Namur.',
  description: 'Yummy Ramen, restaurant de ramen à Namur (Rue de Bruxelles 26) : tonkotsu, shoyu, miso, gyoza, menus dès 15,80 €, options végétariennes, à emporter.',
  url: 'https://www.yummyramen.be',
  typeCuisine: 'Cuisine japonaise, ramen',
  adresse: { rue: 'Rue de Bruxelles', numero: '26', cp: '5000', commune: 'Namur', pays: 'BE' },
  geo: { lat: 50.46557, lon: 4.86039 },
  telephone: '+32 81 43 50 06',
  email: { valeur: null, placeholder: true },
  commande: { url: 'https://www.yummyramennamur.be', plateforme: 'yummyramennamur.be', placeholder: true },
  horaires: [
    { jour: 'lundi', creneaux: [], note: 'fermé (sauf jours fériés)' },
    ouvert('mardi'), ouvert('mercredi'), ouvert('jeudi'), ouvert('vendredi'), ouvert('samedi'), ouvert('dimanche'),
  ],
  horairesNote: 'Horaires du site actuel du restaurant ; la carte imprimée annonce 12 h à 15 h et 18 h à 22 h. À confirmer.',
  paiement: 'Visa, espèces, sans contact.',
  reseaux: [{ nom: 'Facebook', url: 'https://www.facebook.com/p/yummy-ramen-100087011527578/' }],
  autresCanaux: 'Uber Eats et Too Good To Go (paniers surprise) : présence relevée sur le web, à confirmer.',
  carte: carteJson as Categorie[],
  note: { google: '4,4 sur 5, 266 avis (Rankeat, mars 2026)', takeaway: '4,5 sur 5, 62 avis (Takeaway)' },
  maison: [
    'Yummy Ramen se présente comme un nouveau restaurant de ramen à Namur, tenu par des chefs expérimentés.',
    'La maison annonce des ingrédients de première qualité, choisis les plus frais possible, et une carte « vegan friendly ».',
  ],
  avis: [
    { texte: 'C’est délicieux et ce fut prêt même à l’avance.', auteur: 'Fanny', source: 'Takeaway', date: '04/10/2026', placeholder: false },
    { texte: 'Un régal, de nouveau ! Livraison rapide.', auteur: 'Dimitri', source: 'Takeaway', date: '04/05/2026', placeholder: false },
    { texte: 'Délicieux, bien chaud, pile poil à l’heure !', auteur: 'Jean-Jacques', source: 'Takeaway', date: '19/04/2026', placeholder: false },
  ],
  photos: [
    photo('/photos/ramen.webp', 'Bol de ramen au nori, œuf mollet et ciboule', 1000, 1000),
    photo('/photos/gyoza.webp', 'Gyozas poêlés dans une assiette blanche (photo illustrative)', 1000, 1000, true),
    photo('/photos/tempura.webp', 'Tempura de crevettes et légumes (photo illustrative)', 1000, 1000, true),
    photo('/photos/yakitori.webp', 'Brochettes yakitori laquées (photo illustrative)', 1000, 1000, true),
  ],
  valeurs: ['Des ingrédients de première qualité, les plus frais possible.', 'Des options végétariennes et vegan.'],
  rouleau: {
    titre: 'Les bols',
    note: 'Douze ramen de la carte, de 9,80 à 16,80 €. La carte complète est sur la page suivante.',
    plats: [
      plat('Tonkotsu ramen', 'ramen tonkotsu', '9,80 €'),
      plat('Shoyu ramen', 'sauce soja', '9,80 €'),
      plat('Miso ramen', 'pâte de miso', '10,80 €'),
      plat('Tokyo shoyu', 'traditionnel, au porc', '11,80 €'),
      plat('Miso épicé', 'épicé, au porc', '12,80 €'),
      plat('Vegi miso', 'légumes japonais', '12,80 €'),
      plat('Karaage ramen', 'poulet frit, gyoza', '13,80 €'),
      plat('Teriyaki miso', 'poulet teriyaki', '13,80 €'),
      plat('Vegi tempura', 'miso, tempura de légumes', '14,80 €'),
      plat('Tan Tan Men', 'takoyaki, crevettes', '15,80 €'),
      plat('Yummy’s special', 'miso, œuf', '15,80 €'),
      plat('Yummy’s signature', 'curry épicé', '16,80 €'),
    ],
  },
  parking: { texte: 'Parking : à confirmer par le restaurant.', placeholder: true },
  sceau: { initiales: 'YR', placeholder: false },
  phraseHero: 'Ramen, nouilles et gyoza à Namur, du mardi au dimanche, midi et soir.',
  manifeste: {
    titre: 'Un bol chaud, de 9,80 à 16,80 €',
    texte: 'Tonkotsu, shoyu, miso : la carte aligne dix-neuf bols de ramen, des nouilles sautées, cinq menus à 15,80 € avec gyoza, kara-age, teriyaki, tempura ou version vegan, et des desserts japonais.',
  },
};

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

/** Jours consécutifs aux mêmes horaires regroupés (« lundi au mercredi ») : un créneau écrit une fois par groupe. */
export const horairesGroupes = (r: Restaurant = site) => {
  const g: { jours: string; texte: string }[] = [];
  let debut = '', fin = '', texte = '', n = 0;
  const pousser = () => { if (debut) g.push({ jours: n === 1 ? debut : `${debut} ${n === 2 ? 'et' : 'au'} ${fin.toLowerCase()}`, texte }); };
  for (const h of r.horaires) {
    const t = horaireTexte(h);
    if (debut && t === texte) { fin = h.jour; n++; continue; }
    pousser(); debut = fin = h.jour; texte = t; n = 1;
  }
  pousser();
  return g;
};

/** Plages d'ouverture extrêmes (pour min/max d'un champ heure), calculées depuis les créneaux. */
export const plageHoraire = (r: Restaurant = site) => {
  const c = r.horaires.flatMap((h) => h.creneaux);
  return { min: c.map((x) => x.ouverture).sort()[0], max: c.map((x) => x.fermeture).sort().at(-1) };
};

/** Téléphone pour href="tel:" (sans espaces). */
export const telHref = (r: Restaurant = site) => `tel:${r.telephone.replace(/\s+/g, '')}`;
