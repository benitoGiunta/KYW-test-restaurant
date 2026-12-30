// Toutes les données viennent de data/restaurants/pizzeria-de-boninne/donnees.json (aucun fait ajouté).
import R from '../../../data/restaurants/pizzeria-de-boninne/donnees.json';

export { R };

/** Typographie fr-BE : œ, apostrophe typographique, espaces fines. */
export const norm = (s: string | null | undefined): string =>
  (s ?? '')
    .replace(/\b([Bb])oeuf/g, '$1œuf')
    .replace(/\b([Oo])eufs?\b/g, (m) => m.replace(/oe/i, (x) => (x[0] === 'O' ? 'Œ' : 'œ')))
    .replace(/'/g, '’')
    .trim();

/** « 11.50 € » → « 11,50 € » (espace insécable). */
export const prix = (p: string | null | undefined): string =>
  p ? p.replace(/(\d+)\.(\d{2})\s*€/g, '$1,$2\u00a0€').replace(/\+(\d)/g, '+\u00a0$1') : '';

export const nom = 'La Dolce Vita';
export const commune = 'Boninne';
export const baseline = R.baseline;
export const adresse = norm(`${R.adresse.rue} ${R.adresse.numero}`);
export const cpCommune = `${R.adresse.cp} ${commune}`;
export const telAffiche = R.telephone;
export const telLien = 'tel:+32' + R.telephone.replace(/\s/g, '').replace(/^0/, '');
export const formulaire = R.reservation.url;
export const facebook = R.reseaux.facebook;
export const instagram = R.reseaux.instagram;
export const geo = R.geo;
export const maps = `https://www.google.com/maps/search/?api=1&query=${R.geo.lat},${R.geo.lon}`;
/** Ancienneté annoncée par la maison (« depuis 12 ans »), gardée en constante. */
export const ANS = 12;

// Horaires : mardi à samedi identiques → une phrase (R15).
const h = R.horaires;
const ouverts = ['mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'] as const;
export const horairesIdentiques = ouverts.every((j) => h[j] === h.mardi);
const fr = (plage: string) =>
  plage.split(',').map((p) => p.trim().replace(/(\d{2}):(\d{2})/g, (_, a, b) => `${+a}\u00a0h${b === '00' ? '' : '\u00a0' + b}`).replace('-', '\u00a0– ')).join(' et ');
export const plages = fr(h.mardi);
export const horairesPhrase = `Du mardi au samedi, ${plages}.`;
export const fermeture = 'Fermé le dimanche et le lundi.';
export const feries = 'Jours fériés : fermé le midi.';
export const horairesLigne = `Mar.–sam. ${plages} · fermé dim. et lun.`;

// Carte sur place (publiée par défaut, voir donnees.json « manques »).
export type Plat = { nom: string; description: string; prix: string; nouveau: boolean; motCle?: string };
export type Famille = { id: string; titre: string; note?: string; plats: Plat[] };
// Softs et Bières forment une seule famille « Boissons » : huit familles, comme les huit parts de la roue.
const boissons = ['Softs', 'Bières'];
const slug = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const titres: Record<string, { titre: string; note?: string }> = {
  'Salades (uniquement en été)': { titre: 'Salades', note: 'Uniquement en été' },
  'Pâtes (spaghetti ou rigatoni)': { titre: 'Pâtes', note: 'Spaghetti ou rigatoni' },
  'Enfants, suppléments et à-côtés': { titre: 'Enfants et à-côtés' },
};
const brutes: Famille[] = R.carte.map((c: any) => {
  const t = titres[c.categorie] ?? { titre: c.categorie };
  return {
    id: slug(t.titre),
    titre: t.titre,
    note: t.note,
    plats: c.plats.map((p: any) => {
      const d = norm(p.description);
      return {
        nom: norm(p.nom),
        description: d.replace(/\s*\(nouveau\)\s*$/i, ''),
        prix: prix(p.prix),
        nouveau: /\(nouveau\)/i.test(d),
      };
    }),
  };
});
const aBoire = brutes.filter((f) => boissons.includes(f.titre));
export const familles: Famille[] = [
  ...brutes.filter((f) => !boissons.includes(f.titre)),
  { id: 'boissons', titre: 'Boissons', note: 'Softs et bières', plats: aBoire.flatMap((f) => f.plats.map((p) => ({ ...p, motCle: f.titre }))) },
];
export const nbPlats = familles.reduce((s, f) => s + f.plats.length, 0);
export const trouve = (famille: string, plat: string): Plat => {
  const f = familles.find((x) => x.id === famille);
  const p = f?.plats.find((x) => x.nom === plat);
  if (!p) throw new Error(`Plat introuvable : ${famille} / ${plat}`);
  return p;
};

// Trois plats de la maison (accueil, sélection de la carte).
export const vedette = trouve('pizzas-au-feu-de-bois', 'La Dolce Vita');
export const signatures = [trouve('pizzas-speciales-au-feu-de-bois', 'Tartufata'), trouve('pates', 'Pistache')];

// Emporter et livraison.
export const canette = '1 canette offerte pour tout plat emporté';
export const emballage = prix('1.50 €');
export const livraison = { frais: prix(R.livraison.frais), paiement: R.livraison.paiement.map((p: string) => (p === 'cash' ? 'espèces' : p)).join(' ou ') };
export const valeurs = R.valeurs.map((v: string) => norm(v.replace(/\s*\(PDF[^)]*\)/, '')));
export const specialites = R.specialites.map(norm);
