// Réglages propres à « Cinq engagements » : teintes, photo de chaque engagement, voix. Les faits viennent de site.ts.
import { site, e } from './site';
import { sujet, enCours, vignette } from './metier';
import actifsBruts from './client/actifs.json';
import type { Realisation } from './types';
import { fr } from '../lib/fr';

export type Teinte = 'sapin' | 'brique' | 'ardoise' | 'ocre' | 'prune';
const TEINTES: Teinte[] = ['sapin', 'brique', 'ardoise', 'ocre', 'prune'];
/** Une photo par engagement, dans l'ordre de donnees.json ; elle l'illustre, elle ne le démontre pas. */
const PHOTOS = [
  'photos/recadrages/transformation-08.webp',
  'photos/terrasse-03.webp',
  'photos/garage-piscine-03.webp',
  'photos/neuf-03.webp',
  'photos/exterieur-04.webp',
];
export const engagements = (site.engagements ?? []).slice(0, 5).map((x, i) => ({
  ...x, rang: i, num: String(i + 1).padStart(2, '0'), teinte: TEINTES[i], photo: PHOTOS[i], ancre: `engagement-${i + 1}`,
}));

export const TEINTE_TYPE: Record<string, Teinte> = { neuf: 'ardoise', renovation: 'brique', extension: 'sapin', interieur: 'prune' };
/** Teinte de l'intercalaire d'un service et engagement affiché en onglet (rang dans donnees.json). */
export const SERVICE: Record<string, { teinte: Teinte; engagement: number }> = {
  'construction-neuve': { teinte: 'ardoise', engagement: 2 },
  renovation: { teinte: 'brique', engagement: 1 },
  extensions: { teinte: 'sapin', engagement: 3 },
  'toiture-facade': { teinte: 'ocre', engagement: 0 },
  interieur: { teinte: 'prune', engagement: 4 },
  exterieur: { teinte: 'sapin', engagement: 0 },
};

/** Réalisations montrées à l'accueil (« Allez voir sur nos chantiers »). */
export const CHOIX_ACCUEIL = ['annexe-bois-terrasse', 'terrasses-et-allees', 'abords-pierre-bleue', 'salle-de-bain-sous-toiture'];
const parSlug = (slug: string) => site.realisations?.find((r) => r.slug === slug);
/** Photos déjà vues à l'accueil : les pages intérieures en montrent d'autres en premier. */
export const PHOTOS_ACCUEIL = new Set<string>([
  ...PHOTOS, ...CHOIX_ACCUEIL.map((s) => { const r = parSlug(s); return r ? vignette(r) : null; }),
].filter((x): x is string => Boolean(x)));
const FLOUES = new Set((actifsBruts as { fichier: string; nettete?: string | number | null }[]).filter((a) => a.nettete === 'floue').map((a) => a.fichier));
const nette = (src: string) => !FLOUES.has(src);
/** Photo d'une réalisation pour une page intérieure : finie, nette et absente de l'accueil si possible. */
export const autreVue = (r: Realisation) =>
  r.photos?.find((p) => !PHOTOS_ACCUEIL.has(p) && !enCours(p) && nette(p))
  ?? r.photos?.find((p) => !PHOTOS_ACCUEIL.has(p) && nette(p))
  ?? r.photos?.find((p) => !PHOTOS_ACCUEIL.has(p) && !enCours(p))
  ?? r.photos?.find((p) => !PHOTOS_ACCUEIL.has(p))
  ?? vignette(r);
/** Photo de l'intercalaire d'un service (nette, absente de l'accueil) ; à défaut, la photo du service. */
export const PHOTO_SERVICE: Record<string, string> = {
  'construction-neuve': 'photos/neuf-04.webp',
  extensions: 'photos/annexe-07.webp',
  'toiture-facade': 'photos/recadrages/transformation-02.webp',
  interieur: 'photos/recadrages/direct-2592.webp',
  exterieur: 'photos/terrasse-02.webp',
};
/** Capacités enregistrées (garanties de donnees.json) qui correspondent à chaque service : début du libellé publié. */
export const CAPACITES_SERVICE: Record<string, string[]> = {
  'construction-neuve': ['gros œuvre', 'entreprise générale'],
  renovation: ['gros œuvre', 'menuiserie et vitrerie', 'entreprise générale'],
  extensions: ['gros œuvre', 'toiture, étanchéité'],
  'toiture-facade': ['toiture, étanchéité', 'menuiserie générale'],
  interieur: ['plafonnage', 'carrelage', 'installation'],
  exterieur: ['gros œuvre', 'carrelage'],
};
/** Capacités publiées : « Enregistrées depuis … » puis la liste, et la source. */
export const capacites = (() => {
  const c = site.certifications?.find((x) => /capacit/i.test(x.nom) && x.detail?.includes(':'));
  if (!c?.detail) return null;
  const [intro, reste] = [c.detail.slice(0, c.detail.indexOf(':')).trim(), c.detail.slice(c.detail.indexOf(':') + 1)];
  return { intro, liste: reste.split(';').map((x) => x.trim()).filter(Boolean), source: c.preuve };
})();
export const capacitesDe = (id: string) =>
  capacites ? capacites.liste.filter((x) => (CAPACITES_SERVICE[id] ?? []).some((d) => x.startsWith(d))) : [];
/** Réponse de la FAQ dont la question contient le motif. */
export const reponse = (motif: RegExp) => site.faq?.find((q) => motif.test(q.q))?.r ?? null;

/** Légende d'une photo : son sujet, et « en cours » quand le chantier n'est pas fini. */
export const legendeCourte = (src: string) => {
  const s = sujet(src);
  return s ? (enCours(src) ? `${s}, en cours` : s) : null;
};

const commune = e.adresse?.commune ?? null;
export const voix = {
  h1: fr(commune ? `Construction et rénovation à ${commune}, avec passion et exigence` : 'Construction et rénovation, avec passion et exigence'),
  sousTitre: fr('Cinq engagements de l’entreprise, chacun illustré par ce qui se fait sur chantier.'),
  action: fr('Décrire mon projet'),
};
