// Toutes les données viennent de data/restaurants/philfa/donnees.json : ce module ne fait que normaliser (fr-BE, typographie).
import d from '../../../../data/restaurants/philfa/donnees.json';

const NB = '\u00A0';
const NNB = '\u202F';

/** Apostrophes typographiques, espaces insécables avant « : » et dans « 2 pers. ». */
export const t = (s: string | null | undefined): string =>
  (s ?? '')
    .replace(/'/g, '’')
    .replace(/ :/g, `${NB}:`)
    .replace(/(\d) (pers\.|pièces|places)/g, `$1${NB}$2`);

const majuscule = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** « 17,00 (2 pers.) / 22,00 (3-4 pers.) » → [{ prix: '17,00 €', note: '2 pers.' }, …] */
export type Prix = { prix: string; note?: string };
export const lirePrix = (brut: string | null): Prix[] =>
  (brut ?? '')
    .split(' / ')
    .map((p) => p.trim())
    .filter(Boolean)
    .map((p) => {
      const m = p.match(/^([\d.,]+)\s*(?:\((.+)\))?$/);
      if (!m) return { prix: t(p) };
      return { prix: `${m[1]}${NB}€`, note: m[2] ? t(m[2]) : undefined };
    });

export const heure = (h: string) => {
  const [hh, mm] = h.split(':');
  return mm === '00' ? `${Number(hh)}${NB}h` : `${Number(hh)}${NB}h${NB}${mm}`;
};
const plage = (p: string) => p.split('-').map(heure).join(' – ');

/* ---------- Identité ---------- */
export const nom = d.nom;
export const adresse = {
  rue: `${d.adresse.rue} ${d.adresse.numero}`,
  ville: `${d.adresse.cp} ${d.adresse.commune}`,
  ligne: `${d.adresse.rue} ${d.adresse.numero}, ${d.adresse.cp} ${d.adresse.commune}`,
  geo: d.geo,
  carte: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${d.nom} ${d.adresse.rue} ${d.adresse.numero} ${d.adresse.cp} ${d.adresse.commune}`)}`,
};
export const telephone = {
  affiche: d.telephone.replace('+32 81 ', '081 ').replace(/ /g, NB),
  lien: `tel:${d.telephone.replace(/\s/g, '')}`,
  international: d.telephone,
};
export const reservation = { url: d.reservation.url, outil: d.reservation.outil };
export const reseaux = [
  d.reseaux.instagram && { nom: 'Instagram', url: d.reseaux.instagram, compte: '@' + d.reseaux.instagram.split('/').filter(Boolean).pop() },
  d.reseaux.facebook && { nom: 'Facebook', url: d.reseaux.facebook, compte: d.reseaux.facebook.split('/').filter(Boolean).pop() },
].filter(Boolean) as { nom: string; url: string; compte: string }[];
export const typeCuisine = d.type_cuisine;
export const positionnement = t(d.positionnement.replace(/\s*\([^)]*\)\s*$/, ''));
export const valeurs = d.valeurs.map(t);

/* ---------- Distinction et histoire ---------- */
const gm = d.presse.find((p) => /gault/i.test(p.media));
export const gaultMillau = gm
  ? { note: gm.titre.match(/(\d+\/20)/)?.[1] ?? '', annee: gm.date.slice(0, 4), url: gm.url, media: gm.media }
  : null;
export const presse = d.presse.map((p) => ({
  media: t(p.media),
  titre: t(p.titre.replace(/\s*\([^)]*\)\s*$/, '')),
  date: p.date.length > 4 ? new Date(p.date).toLocaleDateString('fr-BE', { day: 'numeric', month: 'long', year: 'numeric' }) : p.date,
  url: p.url,
}));
const annees = [...d.histoire.matchAll(/\b(20\d\d)\b/g)].map((m) => m[1]);
export const frise = [
  { annee: annees[0], titre: 'Ouverture', texte: `${d.nom} ouvre ses portes.` },
  { annee: annees[1], titre: 'Rénové et repensé', texte: 'La maison est rénovée et repensée avec son concept actuel.' },
  gaultMillau && { annee: gaultMillau.annee, titre: `Gault&Millau ${gaultMillau.note}`, texte: `Le guide Gault&Millau note la maison ${gaultMillau.note.replace('/', ' sur ')}.` },
].filter(Boolean) as { annee: string; titre: string; texte: string }[];

const cap = d.manques.join(' ').match(/(\d+) places intérieur, (\d+) en terrasse/);
export const capacite = cap ? { salle: Number(cap[1]), terrasse: Number(cap[2]) } : null;
export const services = ['Terrasse', 'Air conditionné'];

export const equipe = d.equipe.map((p) => ({
  nom: p.nom,
  role: majuscule(t(p.role.replace(/\s*\(([^)]+)\)/, ', en $1'))),
}));

/* ---------- Horaires ---------- */
const JOURS = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'] as const;
const h = d.horaires as Record<string, string>;
const ouverts = JOURS.filter((j) => h[j] && h[j] !== 'fermé');
const fermes = JOURS.filter((j) => !h[j] || h[j] === 'fermé');
const memesHoraires = new Set(ouverts.map((j) => h[j])).size === 1;
const services2 = memesHoraires ? h[ouverts[0]].split(',').map((s) => plage(s.trim())) : [];
export const horaires = {
  memes: memesHoraires,
  jours: `du ${ouverts[0]} au ${ouverts[ouverts.length - 1]}`,
  midi: services2[0],
  soir: services2[1],
  fermes: fermes.length === 2 ? `le ${fermes[1]} et le ${fermes[0]}` : fermes.map((j) => `le ${j}`).join(', '),
  table: JOURS.map((j) => ({ jour: j, valeur: h[j] === 'fermé' ? 'Fermé' : h[j].split(',').map((s) => plage(s.trim())).join(' · ') })),
  ligne: memesHoraires
    ? `${majuscule(`du ${ouverts[0]} au ${ouverts[ouverts.length - 1]}`)}, ${services2.join(' et ')}`
    : '',
  jsonLd: ouverts.flatMap((j) =>
    h[j].split(',').map((s) => {
      const [o, c] = s.trim().split('-');
      return { '@type': 'OpeningHoursSpecification', dayOfWeek: majuscule(({ lundi: 'Monday', mardi: 'Tuesday', mercredi: 'Wednesday', jeudi: 'Thursday', vendredi: 'Friday', samedi: 'Saturday', dimanche: 'Sunday' } as Record<string, string>)[j]), opens: o, closes: c };
    }),
  ),
};

/* ---------- Carte ---------- */
const SIGNATURES = [
  'Croquettes aux crevettes',
  'Foie gras et ses toasts briochés',
  'Cuisses de grenouille beurre à l\'ail et fines herbes',
  'Tartare de bœuf coupé au couteau, salade et frites',
  'Saint-jacques sauce bisque et petits légumes avec du riz basmati',
  'Filet de biche sauce grand veneur, chou vert, champignons, pomme aux airelles, croquettes',
];
const slug = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export type Plat = { nom: string; description?: string; prix: Prix[]; signature: boolean };
export type Rubrique = { id: string; titre: string; sousTitre?: string; plats: Plat[] };
export const carte: Rubrique[] = d.carte.map((c) => {
  const [titre, sous] = c.categorie.split(' : ');
  const m = titre.match(/^(.*?)\s*\((.+)\)$/);
  return {
    id: slug(m ? m[1] : titre),
    titre: t(m ? m[1] : titre),
    sousTitre: t(sous ?? (m ? m[2] : undefined)) || undefined,
    plats: c.plats.map((p) => ({
      nom: t(p.nom),
      description: p.description ? t(p.description) : undefined,
      prix: lirePrix(p.prix),
      signature: SIGNATURES.includes(p.nom),
    })),
  };
});
export const nombreLignes = carte.reduce((n, r) => n + r.plats.length, 0);
export const signatures: Plat[] = SIGNATURES.map((n) => carte.flatMap((r) => r.plats).find((p) => p.nom === t(n))!).filter(Boolean);

/* ---------- Menu du moment ---------- */
const mm = d.menus[0];
const descr = mm.description.replace(/\s*\([^)]*relevé[^)]*\)\s*$/, '');
const etapes = [...descr.matchAll(/(Entrée|Plat|Dessert)\s*:\s*(.+?)(?=\s(?:Entrée|Plat|Dessert)\s*:|$)/g)].map((m) => ({
  etape: m[1],
  choix: m[2].replace(/\.$/, '').split(/,\s*ou\s+/).map((s) => majuscule(t(s.trim()))),
}));
export const menuDuMoment = {
  nom: t(mm.nom.replace(/\s*\(.*\)$/, '')),
  rythme: t(mm.nom.match(/\((.*)\)/)?.[1] ?? ''),
  formules: lirePrix(mm.prix).map((p) => ({ prix: p.prix, note: p.note ? majuscule(p.note.replace(/-/g, ', ').replace(/, ([^,]+)$/, ' et $1')) : '' })),
  etapes,
};
