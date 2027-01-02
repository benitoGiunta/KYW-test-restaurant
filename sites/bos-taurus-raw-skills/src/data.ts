// Toutes les données viennent de data/restaurants/bos-taurus/donnees.json (lu au build).
import brut from '../../../data/restaurants/bos-taurus/donnees.json';

const nbsp = '\u00a0';
// Normalisation fr-BE : apostrophe typographique, œ, espaces insécables.
export const typo = (s: string) =>
  s
    .replace(/'/g, '’')
    .replace(/([bB])oeuf/g, '$1œuf')
    .replace(/(\d) (g|kg|€)\b/g, `$1${nbsp}$2`)
    .replace(/ €/g, `${nbsp}€`);

export const R = brut;
export const nom = brut.nom;
export const telAffiche = brut.telephone;
export const telLien = `tel:+32${brut.telephone.replace(/\s/g, '').replace(/^0/, '')}`;
export const email = brut.email;
export const reservation = brut.reservation.url;
export const bonsCadeaux = `${brut.site_actuel}/bons-d-achats/`;
export const facebook = brut.reseaux.facebook;
export const instagram = brut.reseaux.instagram;
export const adresse = `${brut.adresse.rue} ${brut.adresse.numero}`;
export const commune = `${brut.adresse.cp} ${brut.adresse.commune}`;
export const itineraire = `https://www.google.com/maps/dir/?api=1&destination=${brut.geo.lat},${brut.geo.lon}`;

export const prix = (p: number) =>
  `${p.toLocaleString('fr-BE', { minimumFractionDigits: Number.isInteger(p) ? 0 : 2, maximumFractionDigits: 2 })}${nbsp}€`;

// Heures : « 18:00 » → « 18 h »
const h = (t: string) => {
  const [hh, mm] = t.split(':');
  return `${Number(hh)}${nbsp}h${mm === '00' ? '' : nbsp + mm}`;
};
const jours = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'] as const;
export const horaires = jours.map((j) => {
  const v = (brut.horaires as Record<string, string>)[j];
  const ferme = !v || v === 'fermé';
  return { jour: j, ferme, plage: ferme ? null : v.split('-').map((x) => h(x.trim())).join(' à ') };
});
const ouverts = horaires.filter((x) => !x.ferme);
const memesHeures = ouverts.every((x) => x.plage === ouverts[0]?.plage);
// Jours ouverts consécutifs (mardi → samedi) : une phrase suffit (R15).
export const horairesPhrase = memesHeures && ouverts.length
  ? `Du ${ouverts[0].jour} au ${ouverts[ouverts.length - 1].jour}, de ${ouverts[0].plage}`
  : null;
export const joursFermes = horaires.filter((x) => x.ferme).map((x) => x.jour);
export const horairesLigne = horairesPhrase
  ? `${horairesPhrase.replace(/^Du/, 'Du')}. Fermé le ${joursFermes.join(' et le ')}`
  : '';

export type Plat = { nom: string; description: string | null; prix: number | null };
export const rubriques = brut.carte.map((c, i) => {
  const [base, sous] = c.categorie.split(' - ');
  return {
    id: ['partager', 'plats', 'sauces', 'suggestions-partager', 'exception', 'chef'][i] ?? `rubrique-${i}`,
    // Le sous-titre client « À partager… ou pas » doublonne la première rubrique.
    titre: typo(sous ? sous.replace('À partager… ou pas', 'Charcuteries et entrées') : base),
    surtitre: sous ? typo(base) : null,
    plats: c.plats.map((p) => ({ nom: typo(p.nom), description: p.description ? typo(p.description) : null, prix: p.prix })) as Plat[],
  };
});
export const nbLignes = rubriques.reduce((s, r) => s + r.plats.length, 0);
const trouve = (motif: RegExp) => rubriques.flatMap((r) => r.plats).find((p) => motif.test(p.nom))!;
export const plats = {
  croquettes: trouve(/croquettes de bœuf/i),
  burger: trouve(/Burger de Wagyu/i),
  salers: trouve(/Filet pur de Salers/i),
  himmerland: trouve(/Côte à l’os Himmerland/i),
  rubia: trouve(/Côte à l’os Rubia/i),
  kagoshima: trouve(/Kagoshima/i),
  tagliata: trouve(/Tagliata/i),
};
// Provenances tirées des noms de la carte : « (Pays) » ou « (origine Région, Pays) ».
export const provenances = rubriques
  .flatMap((r) => r.plats)
  .map((p) => {
    const m = p.nom.match(/\(([^)]+)\)/) || (p.description ?? '').match(/\(origine ([^)]+)\)/);
    if (!m) return null;
    const lieu = m[1].replace(/^origine /, '');
    if (!/^\p{Lu}/u.test(lieu)) return null; // parenthèse d'ingrédients, pas une provenance
    const piece = p.nom.replace(/\s*\([^)]+\)/, '').replace(/,.*$/, '').replace(/\s\d+\sg$/, '');
    return { lieu, piece };
  })
  .filter(Boolean) as { lieu: string; piece: string }[];
