// Toutes les données viennent de data/restaurants/coulisses-de-namur/donnees.json (aucun fait inventé).
import brut from '../../../../data/restaurants/coulisses-de-namur/donnees.json';

export const d = brut as any;

/** Typographie fr-BE : apostrophe courbe, espaces insécables dans « », « 12:00 » → « 12 h ». */
export const propre = (s: string | null | undefined) =>
  (s ?? '')
    .replace(/'/g, '’')
    .replace(/«\s*/g, '«\u00a0')
    .replace(/\s*»/g, '\u00a0»')
    .replace(/\boeu/g, 'œu')
    .replace(/\s+€/g, '\u00a0€');

const heure = (h: string) => {
  const [hh, mm] = h.trim().split(':');
  return mm === '00' ? `${Number(hh)} h` : `${Number(hh)} h ${mm}`;
};

export const adresse = `${d.adresse.rue} ${d.adresse.numero}, ${d.adresse.cp} ${d.adresse.commune}`;
export const tel = d.telephone.replace(/\//, ' ').replace(/\./g, ' ');
export const telHref = 'tel:+32' + d.telephone.replace(/\D/g, '').replace(/^0/, '');
export const reservation: string = d.reservation.url;
export const facebook: string | null = d.reseaux.facebook;
export const itineraire = `https://www.google.com/maps/dir/?api=1&destination=${d.geo.lat},${d.geo.lon}`;

const jours = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
const services = (j: string) => (d.horaires[j] as string).split(',').filter((p) => /\d/.test(p)).map((p) => p.trim().split('-').map(heure).join(' – '));
const ouverts = jours.filter((j) => services(j).length);
const fermes = jours.filter((j) => !services(j).length);
const memes = ouverts.every((j) => services(j).join() === services(ouverts[0]).join());
// R15 : jours identiques → une phrase (le tableau ne sert que si les jours diffèrent).
export const horairesPhrase = memes
  ? `Du ${ouverts[0]} au ${ouverts[ouverts.length - 1]}, ${services(ouverts[0]).join(' et ')}. Fermé ${fermes.slice().reverse().join(' et ')}. Jours fériés : service du soir uniquement.`
  : ouverts.map((j) => `${j} : ${services(j).join(', ')}`).join(' ; ');
export const horairesLigne = memes
  ? `Mar.–sam. · ${services(ouverts[0]).join(' / ')} · fériés : soir seulement`
  : horairesPhrase;
export const horairesSchema = ouverts.flatMap((j) =>
  (d.horaires[j] as string).split(',').map((p) => {
    const [opens, closes] = p.trim().split('-');
    return { '@type': 'OpeningHoursSpecification', dayOfWeek: j[0].toUpperCase() + j.slice(1), opens, closes };
  }),
);
const en: Record<string, string> = { Lundi: 'Monday', Mardi: 'Tuesday', Mercredi: 'Wednesday', Jeudi: 'Thursday', Vendredi: 'Friday', Samedi: 'Saturday', Dimanche: 'Sunday' };
horairesSchema.forEach((h) => (h.dayOfWeek = en[h.dayOfWeek]));

export type Plat = { nom: string; description: string | null; prix: string | null };
export type Rubrique = { categorie: string; plats: Plat[] };
export const carte: Rubrique[] = d.carte.map((r: Rubrique) => ({
  categorie: propre(r.categorie),
  plats: r.plats.map((p) => ({ nom: propre(p.nom), description: p.description ? propre(p.description) : null, prix: p.prix ? propre(p.prix) : null })),
}));
export const rubrique = (debut: string) => carte.find((r) => r.categorie.startsWith(debut))!;
export const trouve = (motif: RegExp) => carte.flatMap((r) => r.plats).find((p) => motif.test(p.nom))!;

// Formules : on écarte les menus de Noël (édition passée, date de build postérieure au 24/12/2025).
export const formules = (d.menus as any[])
  .filter((m) => !/no[eë]l/i.test(m.nom))
  .map((m) => ({ nom: propre(m.nom), prix: propre(m.prix), description: propre(m.description.replace(/\s*\(page[^)]*\)/g, '').replace(/\s*;\s*détail.*$/, '')) }));

export const avis = (d.extraits_avis as any[]).map((a) => ({ texte: propre(a.texte).replace(/^L accueil les repas/, 'L’accueil, les repas'), auteur: propre(a.source.replace(/.*auteur : /, '').replace(/\)$/, '')), date: a.date }));
export const valeurs: string[] = (d.valeurs as string[]).map((v) => propre(v.replace(/\s*\([^)]*\)/g, '')));
