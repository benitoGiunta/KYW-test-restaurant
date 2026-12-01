// Contenu de Yummy Ramen (variante awwwards). Source : data/restaurants/yummy-ramen/{dossier.md,donnees.json}.
// Hypothèses (phase 1) :
//  - Adresse : Rue de Bruxelles 26, 5000 Namur (site, carte, Rankeat) ; le Rue Grande 87 Dinant de restaurants.json est le siège BCE, écarté.
//  - Horaires du site (12:00-15:30, 18:00-22:30, fermé le lundi) ; la carte imprimée dit 12-15 h / 18-22 h : à confirmer par téléphone.
//  - Téléphone : +32 81 43 50 06 (la carte imprimée écrit 081/435 006).
//  - E-mail public inconnu : aucun mailto. Aucune réservation en ligne : téléphone, commande en ligne du client.
//  - Histoire et équipe inconnues : aucune invention, un bloc `placeholder: true` signale le manque.
//  - Photos : 01 (ramen) est réelle ; 02 à 04 ont l'aspect de photos de banque d'images, origine à confirmer (marquées ci-dessous).
import carte from './carte.json';

export const site = {
  nom: 'Yummy Ramen',
  description: 'Yummy Ramen, ramen japonais au centre de Namur, Rue de Bruxelles 26 : tonkotsu dès 9,80 €, menus A à E à 15,80 €, options végétariennes.',
  typeCuisine: 'Japonaise, ramen',
  adresse: { rue: 'Rue de Bruxelles', numero: '26', cp: '5000', commune: 'Namur', pays: 'BE' },
  geo: { lat: 50.46557, lon: 4.86039 },
  telephone: '+32 81 43 50 06',
  telephoneHref: 'tel:+3281435006',
  telephoneLisible: '081 43 50 06',
  commandeUrl: 'https://www.yummyramennamur.be',
  facebookUrl: 'https://www.facebook.com/p/yummy-ramen-100087011527578/',
  planUrl: 'https://www.openstreetmap.org/?mlat=50.46557&mlon=4.86039#map=18/50.46557/4.86039',
  siteActuel: 'https://www.yummyramen.be',
  paiement: 'Visa, espèces, sans contact',
  note: { google: { valeur: '4,4', nombre: 266 }, takeaway: { valeur: '4,5', nombre: 62 } },
} as const;

/** Deux services par jour, du mardi au dimanche (donnees.json). */
export const services = [
  { id: 'midi', libelle: 'Midi', debut: '12:00', fin: '15:30', lisible: '12 h à 15 h 30' },
  { id: 'soir', libelle: 'Soir', debut: '18:00', fin: '22:30', lisible: '18 h à 22 h 30' },
] as const;
export const joursSchema = ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'] as const;
export const jours = [
  { jour: 'Lundi', ferme: true, mention: 'fermé, sauf jours fériés' },
  ...['Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'].map((jour) => ({ jour, ferme: false, mention: '' })),
] as const;

export type Plat = { nom: string; prix: number; note: 'végétarien' | 'épicé' | null; placeholder?: boolean };
export type Categorie = { id: string; titre: string; plats: Plat[] };
export const categories = carte as Categorie[];
export const categorie = (id: string) => categories.find((c) => c.id === id)!;
export const prix = (n: number) => n.toFixed(2).replace('.', ',') + ' €';

/** Menus A à E : ramen + accompagnement, 15,80 € (le prix est celui de la carte). */
export const menus = categorie('menus').plats.map((p) => {
  const [lettre, reste] = p.nom.split(' : ');
  return { lettre, nom: reste.replace(/^Ramen \+ /, '').replace(/ Set$/, ''), prix: p.prix };
});

/** Les quatre bols qui portent l'accueil (noms et prix de la carte). */
export const bolsPhares = ['Tonkotsu ramen', 'Shoyu ramen', 'Miso ramen', 'Spécial ramen curry épicé (Yummy’s signature ramen)'];

/** Extraits d'avis réels du site client (page Takeaway du restaurant). */
export const avis = {
  texte: 'Délicieux, bien chaud, pile poil à l’heure !',
  auteur: 'Jean-Jacques',
  date: '19 avril 2026',
  source: 'avis Takeaway, relevé sur yummyramennamur.be',
};

/** Histoire : seul ce que le site du client affirme. */
export const histoire = {
  paragraphes: [
    'Yummy Ramen se présente comme un nouveau restaurant de ramen à Namur. Il occupe le 26 de la Rue de Bruxelles, à deux pas du centre.',
    'La maison annonce des chefs expérimentés et des ingrédients de première qualité, les plus frais possible. Au comptoir comme à table, tout tourne autour du bol : bouillon tonkotsu, shoyu ou miso, jusqu’au curry épicé de la maison.',
    'La carte laisse aussi une vraie place aux végétariens : le restaurant se dit « Vegan Friendly ». On y boit du saké, des bières japonaises, de la ramune et du whisky japonais.',
  ],
  manque: { placeholder: true, texte: 'Les fondateurs, l’année d’ouverture et l’équipe ne sont pas publics : le restaurant pourra les renseigner ici.' },
};

export const photos = [
  { cle: 'ramen', fichier: '01-ramen-signature.jpg', alt: 'Un bol de ramen garni de nori, d’un œuf mollet et de ciboule, bouillon sombre.', credit: 'photos : Yummy Ramen' },
  { cle: 'gyoza', fichier: '02-gyoza.jpg', alt: 'Des gyoza poêlés dans une assiette blanche.', credit: 'photos : Yummy Ramen (origine à confirmer)', placeholder: true },
  { cle: 'tempura', fichier: '03-tempura.jpg', alt: 'Des tempuras de crevettes et de légumes dorés.', credit: 'photos : Yummy Ramen (origine à confirmer)', placeholder: true },
  { cle: 'yakitori', fichier: '04-yakitori.jpg', alt: 'Des brochettes de yakitori laquées.', credit: 'photos : Yummy Ramen (origine à confirmer)', placeholder: true },
] as const;
