// La matière dominante de chaque réalisation et de chaque service : elle donne la teinte de la page.
import { site } from './site';
import { enCours, sujet, vignette } from './metier';
import type { Realisation } from './types';

export type Teinte = 'brique' | 'pierre' | 'bois' | 'carrelage';
export const MATIERES: { id: Teinte; nom: string }[] = [
  { id: 'brique', nom: 'Brique' }, { id: 'pierre', nom: 'Pierre bleue' },
  { id: 'bois', nom: 'Bois' }, { id: 'carrelage', nom: 'Carrelage' },
];
export const nomMatiere = (t: Teinte) => MATIERES.find((m) => m.id === t)!.nom;

const PAR_REALISATION: Record<string, { teinte: Teinte; principale: string }> = {
  'annexe-brique-foncee': { teinte: 'brique', principale: 'photos/annexe-03.webp' },
  'maison-brique-baie-cintree': { teinte: 'brique', principale: 'photos/neuf-01.webp' },
  'abords-pierre-bleue': { teinte: 'pierre', principale: 'photos/exterieur-04.webp' },
  'batiment-en-pierre': { teinte: 'pierre', principale: 'photos/recadrages/transformation-02.webp' },
  'terrasses-et-allees': { teinte: 'pierre', principale: 'photos/terrasse-01.webp' },
  'annexe-bois-terrasse': { teinte: 'bois', principale: 'photos/recadrages/annexe-05.webp' },
  'combles-amenages': { teinte: 'bois', principale: 'photos/renovation-03.webp' },
  'salle-de-bain-sous-toiture': { teinte: 'carrelage', principale: 'photos/recadrages/sanitaire-06.webp' },
  'garage-et-piscine': { teinte: 'carrelage', principale: 'photos/recadrages/garage-piscine-08.webp' },
};
export const teinteRealisation = (r: Realisation): Teinte => PAR_REALISATION[r.slug]?.teinte ?? 'pierre';
export const principale = (r: Realisation) => {
  const p = PAR_REALISATION[r.slug]?.principale;
  return p && r.photos?.includes(p) ? p : vignette(r);
};

const PAR_SERVICE: Record<string, Teinte> = {
  'construction-neuve': 'brique', extensions: 'brique', renovation: 'pierre',
  exterieur: 'bois', 'toiture-facade': 'bois', interieur: 'carrelage',
};
export const teinteService = (id: string): Teinte => PAR_SERVICE[id] ?? 'pierre';

/** Largeur d'affichage maximale : celle de l'actif, 480 px pour une photo floue. */
const actifs = Object.values(import.meta.glob<any>('./client/actifs.json', { eager: true, import: 'default' }))[0] ?? [];
const floues = new Set<string>((Array.isArray(actifs) ? actifs : actifs.photos ?? []).filter((a: any) => a.nettete === 'floue').map((a: any) => a.fichier));
export const largeurMax = (src: string): number => Math.min(site.actifs[src]?.largeur_max ?? 1600, floues.has(src) ? 480 : 1600);
export const largeurs = (src: string): number[] | undefined => (floues.has(src) ? [480] : undefined);

/** Légende : le sujet, et « en cours » quand le chantier n'est pas fini. */
export const legendeVue = (src: string): string | null => {
  const s = sujet(src);
  if (!s) return null;
  return enCours(src) && !/^Avant travaux|en cours|en construction/i.test(s) ? `${s} · en cours` : s;
};
export const realisationDePhoto = (src: string) => site.realisations?.find((r) => r.photos?.includes(src)) ?? null;
export const realisationSlug = (slug: string) => site.realisations?.find((r) => r.slug === slug) ?? null;
