// Toutes les données viennent de donnees.json (copie de data/restaurants/zorba-jambes/donnees.json).
import d from './donnees.json';

const nbsp = '\u00a0';
// Normalisation fr-BE : tzatziki, tirets de fourchette, « à », espaces insécables avant €.
const norm = (s: string) =>
  (s || '')
    .replace(/Tzaziki/g, 'Tzatziki').replace(/tzaziki/g, 'tzatziki')
    .replace(/\s*\(selon la carte\)/g, '')
    .replace(/(\d)\s*-\s*(\d)/g, '$1 à $2')
    .replace(/ €/g, nbsp + '€');
const prixFr = (p: string) => norm(p).replace(/(\d) \/ (\d)/g, '$1' + nbsp + '/ ' + '$2');

export const nom = d.nom;
export const baseline = d.baseline;
export const adresse = d.adresse;
export const geo = d.geo;
export const email = d.email;
export const facebook = d.reseaux.facebook;
export const telIntl = d.telephone.replace(/\s/g, '');
export const telAff = '081 30 31 98';
export const adresseLigne = `${d.adresse.rue} ${d.adresse.numero}, ${d.adresse.cp} ${d.adresse.commune}`;
export const histoire = d.histoire;
export const equipe = d.equipe[0].nom;
export const valeurs = d.valeurs;
export const specialites = d.specialites;
export const evenement = d.menus[0];

const slug = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export type Plat = { nom: string; description: string; prix: string; vegetarien?: boolean };
export type Famille = { id: string; titre: string; note?: string; plats: Plat[] };
export const carte: Famille[] = d.carte.map((c: any) => ({
  id: slug(c.categorie),
  titre: c.categorie,
  note: c.note ? norm(c.note) : undefined,
  plats: c.plats.map((p: any) => ({ nom: norm(p.nom), description: norm(p.description || '').replace(/^idem$/, ''), prix: prixFr(p.prix), vegetarien: !!p.vegetarien })),
}));
export const nbLignes = carte.reduce((n, c) => n + c.plats.length, 0);
export const trouve = (famille: string, nomPlat: string) => carte.find((c) => c.titre === famille)!.plats.find((p) => p.nom === nomPlat)!;

// Horaires : valeurs réelles de donnees.json, format fr-BE.
const h = (s: string) => s.replace(/(\d{2}):(\d{2})/g, (_, a, b) => `${+a}${nbsp}h${b === '00' ? '' : nbsp + b}`).replace(/-/g, ' à ');
const jours = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'] as const;
export const horaires = jours.map((j) => {
  const v = (d.horaires as any)[j] as string;
  if (v === 'fermé') return { jour: j, ferme: true, midi: '', soir: '' };
  const [midi, soir] = v.split(',').map((x) => h(x.trim()));
  return { jour: j, ferme: false, midi, soir };
});
export const horairesLigne = `Midi 11${nbsp}h${nbsp}30 à 14${nbsp}h, soir 18 à 22${nbsp}h · fermé le mardi`;
