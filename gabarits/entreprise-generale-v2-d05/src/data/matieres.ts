// La matière dominante de chaque réalisation et de chaque service : elle donne la teinte de la page.
import { site } from './site';
import { enCours, sujet, vignette } from './metier';
import type { Realisation } from './types';

export type Teinte = 'brique' | 'pierre' | 'bois' | 'carrelage' | 'bloc';
export const MATIERES: { id: Teinte; nom: string }[] = [
  { id: 'brique', nom: 'Brique' }, { id: 'pierre', nom: 'Pierre' },
  { id: 'bois', nom: 'Bois' }, { id: 'carrelage', nom: 'Plâtre et carrelage' },
  // Révision 1 : catégorie neutre pour le gros œuvre en blocs et béton (garage et piscine), plutôt qu'une matière fausse.
  { id: 'bloc', nom: 'Blocs et béton' },
];
export const nomMatiere = (t: Teinte) => MATIERES.find((m) => m.id === t)!.nom;

// Revue de collection : couvertures sur l'ouvrage fini (grange rénovée, douche finie) ou le plus avancé (annexe-02).
const PAR_REALISATION: Record<string, { teinte: Teinte; principale: string }> = {
  'annexe-brique-foncee': { teinte: 'brique', principale: 'photos/recadrages/annexe-02.webp' },
  'maison-brique-baie-cintree': { teinte: 'brique', principale: 'photos/neuf-01.webp' },
  'abords-pierre-bleue': { teinte: 'pierre', principale: 'photos/exterieur-04.webp' },
  'batiment-en-pierre': { teinte: 'pierre', principale: 'photos/recadrages/transformation-03.webp' },
  'terrasses-et-allees': { teinte: 'pierre', principale: 'photos/recadrages/terrasse-05.webp' },
  'annexe-bois-terrasse': { teinte: 'bois', principale: 'photos/recadrages/annexe-05.webp' },
  // Jury final 3 : les combles (murs enduits, plaques) rejoignent la salle de bain sous « Plâtre et carrelage ».
  'combles-amenages': { teinte: 'carrelage', principale: 'photos/renovation-01.webp' },
  'salle-de-bain-sous-toiture': { teinte: 'carrelage', principale: 'photos/recadrages/sanitaire-04.webp' },
  // Jury final 3 : « Blocs et béton » montré par le mur en blocs, pas par la piscine finie.
  'garage-et-piscine': { teinte: 'bloc', principale: 'photos/recadrages/garage-piscine-07.webp' },
};
export const teinteRealisation = (r: Realisation): Teinte => PAR_REALISATION[r.slug]?.teinte ?? 'pierre';
export const principale = (r: Realisation) => {
  const p = PAR_REALISATION[r.slug]?.principale;
  return p && r.photos?.includes(p) ? p : vignette(r);
};

const PAR_SERVICE: Record<string, Teinte> = {
  'construction-neuve': 'brique', extensions: 'brique', renovation: 'pierre',
  exterieur: 'pierre', 'toiture-facade': 'brique', interieur: 'carrelage',
};
export const teinteService = (id: string): Teinte => PAR_SERVICE[id] ?? 'pierre';

// Révision 2 : deux matières quand les photos les montrent toutes les deux (la teinte reste celle de la première).
const LIBELLE: Record<string, string> = {
  extensions: 'Brique et bois', 'combles-amenages': 'Plâtre', 'salle-de-bain-sous-toiture': 'Carrelage',
  // Jury final 3 : le service se titre par ses travaux, pas par une matière qu'il ne montre pas.
  'toiture-facade': 'Toiture et bardage',
};
export const libelleMatiere = (cle: string, t: Teinte) => LIBELLE[cle] ?? nomMatiere(t);

/** Révision 2 : gros plan de la matière (photo du dossier) intercalé dans les pages de service. */
export const GROS_PLAN: Record<Teinte, string> = {
  brique: 'photos/neuf-04.webp', pierre: 'photos/recadrages/transformation-06.webp', bois: 'photos/annexe-08.webp',
  carrelage: 'photos/recadrages/transformation-05.webp', bloc: 'photos/garage-piscine-04.webp',
};

/** État d'une photo pour la fiche : le sujet prime sur `phase` (« Avant travaux », « rénovée »). */
export type Etat = 'avant' | 'pendant' | 'fini';
export const etatVue = (src: string): Etat => {
  const s = sujet(src) ?? '';
  if (/^Avant travaux/i.test(s)) return 'avant';
  if (/\brénov[ée]e?s?\b|\bterminé/i.test(s)) return 'fini';
  return enCours(src) ? 'pendant' : 'fini';
};

/** Largeur d'affichage maximale : celle de l'actif, 480 px pour une photo floue. */
const actifs = Object.values(import.meta.glob<any>('./client/actifs.json', { eager: true, import: 'default' }))[0] ?? [];
const floues = new Set<string>((Array.isArray(actifs) ? actifs : actifs.photos ?? []).filter((a: any) => a.nettete === 'floue').map((a: any) => a.fichier));
/** Photos d'intérieur : 640 px au plus (consigne du cahier). */
const interieur = (src: string) => /(^|\/)(sanitaire-|renovation-|direct-2592)/.test(src);
export const largeurMax = (src: string): number => Math.min(site.actifs[src]?.largeur_max ?? 1600, floues.has(src) ? 480 : 1600, interieur(src) ? 640 : 1600);
export const largeurs = (src: string): number[] | undefined => (floues.has(src) ? [480] : interieur(src) ? [240, 400, 640] : undefined);

/** Légende : le sujet, et « en cours » quand le chantier n'est pas fini. */
export const legendeVue = (src: string): string | null => {
  const s = sujet(src);
  if (!s) return null;
  return etatVue(src) === 'pendant' && !/en cours|en construction/i.test(s) ? `${s} · en cours` : s;
};
export const realisationDePhoto = (src: string) => site.realisations?.find((r) => r.photos?.includes(src)) ?? null;
export const realisationSlug = (slug: string) => site.realisations?.find((r) => r.slug === slug) ?? null;
