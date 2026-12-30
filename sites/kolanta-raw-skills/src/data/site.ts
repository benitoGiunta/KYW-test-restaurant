// Toutes les données viennent de data/restaurants/kolanta/donnees.json (seule source de faits).
// Normalisation fr-BE : prix « 18,90 € », heures « 12 h – 14 h 30 », œ.
import d from '../../../../data/restaurants/kolanta/donnees.json';

export const nom = d.nom; // « Ko Lanta »
export const baseline = d.baseline;
export const tel = d.telephone; // « +32 81 13 88 53 »
export const telHref = 'tel:' + d.telephone.replace(/\s/g, '');
export const telLocal = '081 13 88 53';
export const adresse = d.adresse;
export const adresseLigne = `${d.adresse.rue} ${d.adresse.numero}, ${d.adresse.cp} Wépion`;
export const geo = d.geo;
export const reseaux = d.reseaux;
export const maps = `https://www.google.com/maps/search/?api=1&query=${d.geo.lat},${d.geo.lon}`;

const oe = (s: string) => s.replace(/«\s*/g, '«\u00a0').replace(/\s*»/g, '\u00a0»').replace(/\bboeuf/gi, (m) => (m[0] === 'B' ? 'Bœuf' : 'bœuf')).replace(/\bBoeufs\b/, 'Bœufs').replace(/\baux bœuf\b/, 'au bœuf')
  // Fautes du site client corrigées à l'affichage (prix et noms thaïs inchangés).
  .replace(/Nouilles thaïs\b/g, 'Nouilles thaïes').replace(/aux gingembres/g, 'au gingembre').replace(/aux coriandres/g, 'à la coriandre')
  .replace(/Coquilles St-Jacques sauté(?!e)/g, 'Coquilles Saint-Jacques sautées').replace(/St-Jacques/g, 'Saint-Jacques')
  .replace(/aigre douce/g, 'aigre-douce').replace(/(\d) gr\b/g, '$1 g');
export const prix = (n: number) => n.toFixed(2).replace('.', ',') + '\u00a0€';
const heure = (h: string) => {
  const [hh, mm] = h.split(':');
  return `${Number(hh)}\u00a0h${mm === '00' ? '' : '\u00a0' + mm}`;
};
const creneau = (c: string) => c.split('-').map(heure).join(' à ');

// Horaires : seul le mardi diffère (fermé). Phrase, pas de tableau (R15).
export const jours = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'] as const;
export const semaine = jours.map((j) => {
  const v = (d.horaires as Record<string, string>)[j];
  const ferme = !v || v === 'fermé';
  return { jour: j, court: j.slice(0, 3), ferme, creneaux: ferme ? [] : v.split(',').map((s) => creneau(s.trim())) };
});
const ouverts = semaine.filter((j) => !j.ferme);
const fermes = semaine.filter((j) => j.ferme).map((j) => j.jour);
export const creneaux = ouverts[0]?.creneaux ?? [];
export const horairesPhrase = `Tous les jours sauf le ${fermes.join(' et le ')}, de ${creneaux.join(' et de ')}.`;
export const horairesCourt = `Fermé le ${fermes.join(', ')} · ${creneaux.join(' et ')}`;

// Carte : numéro séparé du nom, piment conservé.
export type Plat = { num: string; nom: string; description: string | null; prix: number; piment: number };
const plat = (p: any): Plat => {
  const m = String(p.nom).match(/^(\d+a?)\.\s*(.*)$/);
  return { num: m ? m[1] : '', nom: oe(m ? m[2] : p.nom), description: p.description ? oe(p.description) : null, prix: p.prix, piment: p.piment ?? 0 };
};
const cat = (i: number) => (d.carte as any[])[i].plats.map(plat) as Plat[];
const tous = (d.carte as any[]).flatMap((c) => c.plats.map(plat)) as Plat[];
export const parNum = (n: string) => tous.find((p) => p.num === n)!;
export const nbPlats = tous.length;

// Matrice préparation × protéine (catégories Poulets, Bœufs, Scampis, Canards).
const proteines = [
  { cle: 'poulet', titre: 'Poulet', plats: cat(3) },
  { cle: 'boeuf', titre: 'Bœuf', plats: cat(4) },
  { cle: 'scampi', titre: 'Scampi', plats: cat(5) },
  { cle: 'canard', titre: 'Canard', plats: cat(6) },
];
const preparations = ['Massaman', 'Kaeng Daeng', 'Kaeng Kiowan', 'Khing thaï', 'Kratiem prik thaï', 'Med Mamuong', 'Tah khrai'];
export const matrice = {
  proteines: proteines.map((p) => p.titre),
  lignes: preparations.map((prep) => {
    const cases = proteines.map((pr) => pr.plats.find((x) => x.nom.toLowerCase().startsWith(prep.toLowerCase())) ?? null);
    const ref = cases.find(Boolean)!;
    return { prep, description: ref.description, piment: ref.piment, cases };
  }),
};
const dansMatrice = new Set(matrice.lignes.flatMap((l) => l.cases.filter(Boolean).map((c) => c!.num)));
const hors = (pl: Plat[]) => pl.filter((p) => !dansMatrice.has(p.num));
const divers = cat(7);

export const rubriques = [
  { id: 'potages', titre: 'Potages', plats: cat(0), photo: '13-plat-potage' },
  { id: 'entrees-froides', titre: 'Entrées froides', plats: cat(1) },
  { id: 'entrees-chaudes', titre: 'Entrées chaudes', plats: cat(2).filter((p) => p.num !== '12'), photo: '08-plat-rouleaux' },
  { id: 'currys', titre: 'Currys et sautés', plats: [] as Plat[], matrice: true },
  { id: 'autres', titre: 'Bœuf, scampi et canard, autrement', court: 'Autres plats', plats: [...hors(cat(4)), ...hors(cat(5)), ...hors(cat(6))], photo: '12-plat-scampis-legumes' },
  { id: 'mer', titre: 'De la mer', plats: divers.filter((p) => Number.parseInt(p.num) >= 45 && Number.parseInt(p.num) <= 48) },
  { id: 'nouilles-riz', titre: 'Nouilles et riz', plats: divers.filter((p) => /^(49|50)/.test(p.num)) },
  { id: 'legumes', titre: 'Légumes', plats: divers.filter((p) => /^5[1-3]a$/.test(p.num)) },
];
export const vedette = parNum('12'); // Assortiment « Ko Lanta »

export const menus = d.menus.map((m) => ({ nom: m.nom, prix: m.prix, services: m.description.split(';').map((s) => oe(s.trim())) }));
export const specialites = d.specialites.map(oe);
