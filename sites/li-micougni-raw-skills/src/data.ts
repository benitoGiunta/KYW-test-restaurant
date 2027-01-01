// Toutes les données viennent de data/restaurants/li-micougni/donnees.json (aucun fait inventé).
import d from '../../../data/restaurants/li-micougni/donnees.json';

export const nom: string = d.nom;
export const adresse = d.adresse;
export const geo = d.geo;
export const email: string = d.email;
export const reseaux = d.reseaux;
export const reservationUrl: string = d.reservation.url;
export const valeurs: string[] = d.valeurs;

// Téléphone : +32 470 59 75 96 → format belge national 0470 59 75 96.
export const telIntl = d.telephone.replace(/\s/g, '');
export const tel = d.telephone.replace(/^\+32\s?/, '0');

// Horaires : seuls lundi (fermé), mardi dès 17 h et dimanche jusqu'à 17 h sont sûrs ; une phrase (R14, R15).
export const horaires = 'Ouvert à partir du mardi 17 h, jusqu’au dimanche 17 h. Fermé le lundi. Pour les heures de service, appelez-nous.';

// Normalisation : espace insécable avant €, minuscule initiale des descriptions, guillemets fr.
const nb = (s: string) => s.replace(/ €/g, '\u00a0€').replace(/(\d) g\b/g, '$1\u00a0g').replace(/ %/g, '\u00a0%');
export const prix = (p: string | null) => (p ? nb(p) : null);
const slug = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\([^)]*\)/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// Dédoublonne « +2 € par boule supplémentaire ; +2 € par boule supplémentaire ».
const desc = (s: string | null) => {
  if (!s) return null;
  const parts = [...new Set(s.split(' ; ').map((x) => x.trim()))];
  return nb(parts.join(' ; '));
};

export interface Plat { nom: string; description: string | null; prix: string | null }
export interface Rubrique { id: string; titre: string; court: string; note?: string; plats: Plat[] }

const courts: Record<string, string> = {
  'Les ardoises à partager': 'Ardoises', 'À grignoter': 'À grignoter', 'Les entrées': 'Entrées', 'Les plats': 'Plats',
  'Les pâtes': 'Pâtes', 'Les salades': 'Salades', 'Les grillades (cuites au charbon de bois)': 'Grillades',
  'Sauces maison': 'Sauces', 'Suppléments': 'Suppléments', 'Desserts': 'Desserts',
};

export const carte: Rubrique[] = d.carte.map((c: any) => {
  const m = c.categorie.match(/^(.*?)\s*\((.*)\)$/);
  return {
    id: slug(c.categorie),
    titre: m ? m[1] : c.categorie,
    note: m ? m[2].replace(/^./, (x: string) => x.toUpperCase()) : undefined,
    court: courts[c.categorie] ?? c.categorie,
    plats: c.plats.map((p: any) => ({ nom: nb(p.nom), description: desc(p.description), prix: prix(p.prix) })),
  };
});

export const rubrique = (id: string) => carte.find((r) => r.id === id)!;
export const plat = (id: string, nomPlat: string) => rubrique(id).plats.find((p) => p.nom.startsWith(nomPlat))!;

export const menus = d.menus.map((m: any) => ({ nom: m.nom.replace(/\s*\(.*\)$/, ''), prix: prix(m.prix), description: m.description }));
export const menuEnfant = menus.find((m) => m.nom === 'Menu enfant')!;

export const lignesCarte = carte.reduce((n, r) => n + r.plats.length, 0);
