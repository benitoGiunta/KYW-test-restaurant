// Toutes les données viennent de data/restaurants/casa-mia-vedrin/donnees.json (aucun fait inventé).
import D from '../../../data/restaurants/casa-mia-vedrin/donnees.json';

export const R = D;
export const nom = D.nom; // « Casa Mia »
export const telAffiche = D.telephone; // « 081 21 50 22 »
export const telLien = 'tel:+32' + D.telephone.replace(/\s/g, '').replace(/^0/, '');
export const rue = `${D.adresse.rue} ${D.adresse.numero}`;
export const localite = `${D.adresse.cp} ${D.adresse.commune}`;
export const adresse = `${rue}, ${localite}`;
export const facebook = D.reseaux.facebook;
export const fichePlan = D.reseaux.autre; // fiche Google (g.page)
export const geo = D.geo;

/** Prix au format fr-BE : 9 € ; 12,80 €. */
export function prix(p: number | null | undefined): string {
  if (p == null) return '';
  const s = Number.isInteger(p) ? String(p) : p.toFixed(2).replace('.', ',');
  return `${s}\u00a0€`;
}

/** Heure « 18:00 » → « 18 h », « 13:30 » → « 13 h 30 ». */
function heure(h: string): string {
  const [H, M] = h.split(':');
  return `${Number(H)}\u00a0h${M && M !== '00' ? '\u00a0' + M : ''}`;
}
/** Créneaux « 12:00-13:30, 18:00-22:00 » → ['12 h – 13 h 30', '18 h – 22 h'] ; « fermé » → []. */
export function creneaux(v: string): string[] {
  if (!v || /ferm/i.test(v)) return [];
  return v.split(',').map((c) => c.trim().split('-').map(heure).join('\u00a0–\u00a0'));
}

export const jours = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'] as const;
export const horaires = jours.map((j) => {
  const v = (D.horaires as Record<string, string>)[j];
  const c = creneaux(v);
  const midi = c.find((x) => Number(x.split('\u00a0')[0]) < 16) ?? null;
  const soir = c.find((x) => Number(x.split('\u00a0')[0]) >= 16) ?? null;
  return { jour: j, ferme: c.length === 0, midi, soir };
});
/** Une ligne de résumé, tirée des données. */
export const horairesLigne = (() => {
  const fermes = horaires.filter((h) => h.ferme).map((h) => h.jour);
  const midis = horaires.filter((h) => h.midi);
  const soir = horaires.find((h) => h.soir)?.soir;
  const a = `Du mercredi au dimanche, ${soir}`;
  const b = midis.length ? ` ; aussi à midi le ${midis.map((m) => m.jour).join(', ')} (${midis[0].midi})` : '';
  const c = fermes.length ? ` ; fermé le ${fermes.join(' et le ')}` : '';
  return a + b + c + '.';
})();

export type Plat = { nom: string; description: string; prix: number | null };
export type Famille = { id: string; titre: string; note: string | null; boisson: boolean; plats: Plat[] };

const slug = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const typo = (s: string) => (s ?? '').replace(/'/g, '’').replace(/« /g, '«\u00a0').replace(/ »/g, '\u00a0»').trim();

export const familles: Famille[] = D.carte.map((f: any) => {
  const m = f.categorie.match(/^(?:Boissons : )?([^(]+?)\s*(?:\((.+)\))?$/);
  const titre = m ? m[1].trim() : f.categorie;
  let note: string | null = m && m[2] ? m[2].trim() : null;
  if (note) note = note.charAt(0).toUpperCase() + note.slice(1).replace(/ 2 €/, ' 2\u00a0€');
  return {
    id: slug(titre),
    titre: typo(titre),
    note,
    boisson: f.categorie.startsWith('Boissons'),
    plats: f.plats.map((p: any) => ({ nom: typo(p.nom), description: typo(p.description ?? ''), prix: p.prix })),
  };
});

export function plat(nomCherche: string): Plat {
  for (const f of familles) for (const p of f.plats) if (p.nom === typo(nomCherche)) return p;
  throw new Error(`Plat introuvable dans donnees.json : ${nomCherche}`);
}
export const nbPizzas = familles.find((f) => f.id === 'pizzas')!.plats.length;
export const nbLignes = familles.reduce((s, f) => s + f.plats.length, 0);

export const services: string[] = D.autres_infos.suggestions;
export const paiements: string[] = D.autres_infos.paiements;
