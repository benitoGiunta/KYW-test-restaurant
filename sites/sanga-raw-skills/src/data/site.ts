// Données du site : uniquement tirées de data/restaurants/sanga/donnees.json.
import brut from '../../../../data/restaurants/sanga/donnees.json';

export const nom = brut.nom; // Sanga
export const baseline = brut.baseline; // Le premier restaurant de ramen à Namur
export const adresse = brut.adresse;
export const adresseLigne = `${adresse.rue} ${adresse.numero}, ${adresse.cp} ${adresse.commune}`;
export const geo = brut.geo;
export const telephone = brut.telephone; // 081 24 10 38
export const telHref = 'tel:+3281241038';
export const avisGoogle = brut.avis.google; // { note, nombre }
export const noteFr = (n: number) => String(n).replace('.', ',');

export const prix = (n: number) =>
  new Intl.NumberFormat('fr-BE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n) + '\u00a0€';

// Commande en ligne : donnees.json > reseaux.autre
export const commande = [
  { label: 'Commander sur sanganamur.be', court: 'Commander en ligne', url: 'https://www.sanganamur.be' },
  { label: 'Commander via Takeaway.com', court: 'Takeaway.com', url: 'https://www.sangaramennamur.be' },
];
export const commandePrincipale = commande[0];
export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${geo.lat},${geo.lon}`;

// Horaires : "12:00-14:00, 18:00-22:00" -> [{ de: '12 h', a: '14 h' }, ...]
const h = (t: string) => {
  const [hh, mm] = t.split(':');
  return `${Number(hh)}\u00a0h${mm === '00' ? '' : ' ' + mm}`;
};
export const jours = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'] as const;
export const horaires = jours.map((j) => {
  const v = (brut.horaires as Record<string, string>)[j];
  const ferme = !v || v === 'fermé';
  const services = ferme
    ? []
    : v.split(',').map((s) => {
        const [de, a] = s.trim().split('-');
        return { de: h(de), a: h(a) };
      });
  return { jour: j, ferme, services };
});
export const joursOuverts = horaires.filter((j) => !j.ferme);
const s0 = joursOuverts[0]?.services ?? [];
export const horairesLigne = `Du mardi au dimanche, ${s0.map((s) => `de\u00a0${s.de} à\u00a0${s.a}`).join(' et ')}. Fermé le lundi.`;

// Carte normalisée (casse, œ, mentions « taste » retirées : le choix du bouillon est dit une fois).
const propre = (t: string | null) =>
  t
    ? t
        .replace(/\s+/g, ' ')
        .replace(/Goût du ramen au choix ?/i, '')
        .replace(/Bouillon au choix : Miso taste, Shio taste, Shoyu taste\.?/i, '')
        .replace(/\bdu salade\b/g, 'de la salade')
        .replace(/\bde unagi\b/g, 'd’unagi')
        .replace(/poulet frits de la viande/, 'poulet frit')
        .replace(/oignons vert\b/, 'oignons verts')
        .replace(/\bBoeuf\b/, 'Bœuf')
        .replace(/,? ?5 pièces\.?/, '.')
        .trim()
        .replace(/\s+\.$/, '.')
        .replace(/^\.$/, '')
        .replace(/([^.!?])$/, '$1.')
    : '';
export type Plat = { nom: string; prix: number; description: string; bouillon: boolean; id: string };
const slug = (t: string) =>
  t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/œ/g, 'oe').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const carte = brut.carte.map((c) => ({
  categorie: c.categorie,
  id: slug(c.categorie),
  plats: c.plats.map<Plat>((p) => ({
    nom: p.nom.replace('Ramen Simple', 'Ramen simple'),
    prix: p.prix,
    description: propre(p.description),
    bouillon: /Bouillon au choix/i.test(p.description ?? ''),
    id: slug(p.nom),
  })),
}));
export const nbPlats = carte.reduce((s, c) => s + c.plats.length, 0);
const tous = carte.flatMap((c) => c.plats.map((p) => ({ ...p, categorie: c.categorie })));
export const plat = (nomExact: string) => {
  const p = tous.find((x) => x.nom === nomExact);
  if (!p) throw new Error(`Plat introuvable : ${nomExact}`);
  return p;
};
export const famille = (cat: string) => carte.find((c) => c.categorie === cat)!;
const prixPlats = brut.carte
  .filter((c) => ['Ramen', 'Udon et soba', 'Donburi'].includes(c.categorie))
  .flatMap((c) => c.plats.map((p) => p.prix));
export const prixMin = Math.min(...prixPlats);
export const prixMax = Math.max(...prixPlats);

export const bouillons = ['Miso', 'Shio', 'Shoyu'];

// Extraits d'avis réels (seul l'accent de « à emporter » est rétabli).
export const avis = [0, 3, 4].map((i) => brut.extraits_avis[i]).map((a) => ({
  texte: a.texte.replace('a emporter', 'à emporter'),
  auteur: /blog/.test(a.source) ? 'Une fille sans chichis, blog' : a.source.split(',').pop()!.trim() + ', avis sur Takeaway.com',
}));
