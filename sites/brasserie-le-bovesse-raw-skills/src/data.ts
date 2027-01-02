// Toutes les données viennent de data/restaurants/brasserie-le-bovesse/donnees.json (aucun fait ajouté ici).
import brut from '../../../data/restaurants/brasserie-le-bovesse/donnees.json';

const d: any = brut;

// Normalisation typographique (R11) : œ, casse, espaces insécables avant €.
const norme = (s: string | null | undefined) =>
  (s ?? '')
    .replace(/\b([Bb])oeuf/g, '$1œuf')
    .replace(/\b([Oo])eufs?\b/g, (m) => m.replace(/^([Oo])e/, (_, o) => (o === 'O' ? 'Œ' : 'œ')))
    .replace(/'/g, '’')
    .replace(/\+\/-\s?/g, '± ')
    .replace(/(\d) ?€/g, '$1\u00a0€')
    .replace(/ gr\b/g, '\u00a0g')
    .trim();

export const nom: string = d.nom; // « Brasserie Le Bovesse »
export const nomCourt = 'Le Bovesse';
export const adresse = d.adresse as { rue: string; numero: string; cp: string; commune: string };
export const adresseLigne = `${adresse.rue} ${adresse.numero}, ${adresse.cp} Namur (Jambes)`;
export const geo = { lat: d.geo.lat as number, lon: d.geo.lon as number };
export const telInter: string = d.telephone; // +32 81 30 76 65
export const telAffiche = '081 30 76 65';
export const telHref = `tel:${telInter.replace(/\s/g, '')}`;
export const email: string = d.email;
export const reservation: string = d.reservation.url;
export const facebook: string = d.reseaux.facebook;
export const instagram: string = d.reseaux.instagram;
export const instagramPseudo = '@brasserie_le_bovesse';
export const carteUrlPlan = `https://www.openstreetmap.org/search?query=${encodeURIComponent(`${adresse.rue} ${adresse.numero}, ${adresse.cp} Namur`)}`;

// Horaires : « 09:00-23:00 » → « 9 h – 23 h », « 00:00 » → « minuit ».
const heure = (h: string) => {
  const [hh, mm] = h.split(':').map(Number);
  if (hh === 0 && mm === 0) return 'minuit';
  return mm ? `${hh} h ${String(mm).padStart(2, '0')}` : `${hh} h`;
};
const plage = (p: string) => p.split('-').map(heure).join(' à ');
const jours = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'] as const;
export const horaires = jours.map((j) => ({ jour: j, plage: plage(d.horaires[j]), brut: d.horaires[j] as string }));
export const horaireFeries = plage(d.horaires.jours_feries);
export const horairesPhrase = 'Tous les jours dès 9 h, jusqu’à 23 h (minuit le vendredi et le samedi)';
const en = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
export const horairesSchema = horaires.map((h, i) => {
  const [o, c] = h.brut.split('-');
  return { '@type': 'OpeningHoursSpecification', dayOfWeek: en[i], opens: o, closes: c === '00:00' ? '23:59' : c };
});

// Carte : rubriques de donnees.json, normalisées.
export type Plat = { nom: string; prix: string; description: string };
export type Rubrique = { id: string; titre: string; precision: string; plats: Plat[] };
const slug = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const carte: Rubrique[] = d.carte.map((r: any) => {
  const m = String(r.categorie).match(/^([^(]+?)\s*(?:\((.+)\))?$/);
  let titre = norme(m?.[1] ?? r.categorie);
  let precision = norme(m?.[2] ?? '');
  if (/^Boissons/.test(titre)) { titre = 'Boissons'; precision = 'une sélection de la carte des boissons'; }
  if (/^Moules Jumbo/.test(titre)) { titre = 'Moules Jumbo'; precision = 'en saison, accompagnement compris'; }
  return {
    id: slug(titre).split('-').slice(0, 2).join('-'),
    titre,
    precision: precision ? precision.charAt(0).toLowerCase() + precision.slice(1) : '',
    plats: r.plats.map((p: any) => ({ nom: norme(p.nom), prix: norme(p.prix), description: norme(p.description) })),
  };
});
export const nbPlats = carte.reduce((s, r) => s + r.plats.length, 0);
export const trouver = (n: string) => carte.flatMap((r) => r.plats).find((p) => p.nom.startsWith(n));

// Menu des fêtes : affiché seulement en décembre (date de build, R14).
export const menuFetes = d.menus?.[0]
  ? { nom: 'Menu des fêtes', prix: norme(d.menus[0].prix), services: ['Kir ou apéritif maison', 'Terrine de marcassin, confiture d’oignons et toasts grillés', 'Brochettes de biche sauce poivre vert, légumes et gratin dauphinois', 'Bûche de Noël', 'Café ou thé offert par la maison'] }
  : null;
export const afficherFetes = new Date().getMonth() === 11 && !!menuFetes;

export const specialites: string[] = d.specialites.map(norme);
export const valeurs = {
  maison: ['bolognaise', 'boulettes', 'tiramisu', 'mousse au chocolat', 'crêpes'],
  viande: 'Aloyau Bleu Blanc Belge',
};
