// Matière propre à la direction « Cadres emboîtés » : le chantier raconté, les aplats et les plafonds d'affichage.
// Tout vient des données du client ; seuls les couleurs et les repères d'étape sont des choix d'apparence.
import donnees from './client/donnees.json';
import { site } from './site';
import { fr } from '../lib/fr';

export type Aplat = 'sable' | 'beton' | 'piscine' | 'blanc';

/** Nombre de réalisations annoncé par le dossier. */
export const NB_REALISATIONS = 9;
export const SLUG_CHANTIER = 'garage-et-piscine';

const brut = (donnees.realisations as any[]).find((r) => r.slug === SLUG_CHANTIER);
/** Sujet publié de chaque photo du chantier (légende de phase). */
const sujets: Record<string, string> = Object.fromEntries((brut?.photos ?? []).map((p: any) => [p.src, p.sujet]));

export const enCours = (src: string) => site.actifs[src]?.phase === 'en_cours';
/** Les données désignent parfois l'original d'une photo recadrée. */
const fichier = (src: string) => (site.actifs[src] ? src : src.replace('photos/', 'photos/recadrages/'));
const parFichier: Record<string, string> = Object.fromEntries(Object.entries(sujets).map(([k, v]) => [fichier(k), v]));

/** Sujet d'une photo : celui du chantier s'il y en a un, sinon actifs.json, sans les précisions entre parenthèses. */
export const sujet = (src: string) => {
  const s = parFichier[src] ?? site.actifs[src]?.sujet;
  return s ? fr(String(s).replace(/\s*\([^)]*\)/g, '')) : '';
};
/** « en cours de chantier » : seulement pour les photos du chantier raconté (consigne 13), jamais quand le sujet dit
 *  déjà l'état (« avant travaux », « rénové »). Ailleurs la `phase` d'actifs.json contredit des ouvrages posés : rien. */
export const statut = (src: string) =>
  enCours(src) && phases.some((p) => p.src === src) && !/avant travaux|rénov|posée?s?\b/i.test(sujet(src)) ? 'en cours de chantier' : null;
/** Longueur du mot le plus long d'un titre : le corps du titre se cale dessus (aucun mot coupé). */
export const motLong = (t: string) => Math.max(6, ...t.split(/[\s\u00a0'’-]+/).map((m) => m.length));

const APLATS: Aplat[] = ['sable', 'sable', 'beton', 'beton', 'piscine'];
export const chantier = site.realisations?.find((r) => r.slug === SLUG_CHANTIER) ?? null;
export const phases = (chantier?.photos ?? []).map((src, i) => ({ src, aplat: APLATS[i] ?? 'piscine' }));

export const aplatPhoto = (src: string): Aplat => (site.actifs[src]?.phase === 'en_cours' ? 'beton' : 'sable');
export const APLAT_SERVICE: Record<string, Aplat> = {
  'construction-neuve': 'sable', renovation: 'beton', extensions: 'piscine', 'toiture-facade': 'beton', interieur: 'sable', exterieur: 'piscine',
};

/** Largeur d'affichage maximale : `largeur_max` de la photo, et 640 px pour les intérieurs. */
export const largeurMax = (src: string) => {
  const max = site.actifs[src]?.largeur_max ?? 1600;
  return /sanitaire-|renovation-|direct-2592/.test(src) ? Math.min(max, 640) : max;
};

/** Capacités enregistrées à la BCE qui correspondent à un service. */
const MOTIFS: Record<string, RegExp> = {
  'construction-neuve': /gros œuvre|entreprise générale/i, renovation: /menuiserie et vitrerie|entreprise générale/i,
  extensions: /gros œuvre|menuiserie générale/i, 'toiture-facade': /toiture/i, interieur: /plafonnage|carrelage|finition|installation/i,
  exterieur: /carrelage|gros œuvre/i,
};
export const capacitesDe = (idService: string): string[] => {
  const detail = site.certifications?.find((c) => /capacit/i.test(c.nom))?.detail;
  if (!detail || !MOTIFS[idService]) return [];
  return detail.slice(detail.indexOf(':') + 1).split(';').map((x) => x.trim()).filter((x) => MOTIFS[idService].test(x));
};
