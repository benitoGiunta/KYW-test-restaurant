// Choix de photos vérifiés à l'œil (planche) : chaque photo cite le service dans actifs.json, aucune floue.
// Un chantier en cours n'est jamais présenté comme fini (phase lue dans actifs.json).
import { site } from './site';
import type { Realisation } from './types';

const f = (n: string) => Object.keys(site.actifs).find((k) => k.endsWith(`/${n}.webp`)) ?? `photos/${n}.webp`;

/** Bande de la ligne ouverte (accueil). Rénovation et toiture n'ont que deux ou trois vues nettes. */
export const BANDE: Record<string, string[]> = {
  'construction-neuve': ['neuf-08', 'neuf-07', 'garage-piscine-03'].map(f),
  extensions: ['annexe-06', 'annexe-04', 'annexe-05'].map(f),
  renovation: ['transformation-04', 'transformation-01'].map(f),
  'toiture-facade': ['transformation-02', 'transformation-08'].map(f),
  interieur: ['direct-2592', 'sanitaire-08'].map(f),
  exterieur: ['exterieur-04', 'terrasse-02', 'exterieur-01'].map(f),
};

/** Vignette de chaque famille dans la table de l'accueil (une par famille, aucune déjà sur l'accueil hors bandes). */
export const FAMILLE: Record<string, string> = {
  Construire: f('neuf-03'),
  'Rénover': f('transformation-08'),
  'Aménager': f('exterieur-05'),
};

/** Vue d'en-tête de la page de chaque service (services[].photo est flou pour deux services). */
export const TETE: Record<string, string> = {
  'construction-neuve': f('neuf-01'),
  extensions: f('annexe-05'),
  renovation: f('transformation-03'),
  'toiture-facade': f('transformation-08'),
  interieur: f('direct-2592'),
  exterieur: f('exterieur-04'),
};

/** Ligne « inclus » → photo qui montre ce travail. Sans photo vérifiée, la ligne ne s'ouvre pas. */
export const PHOTO_INCLUS: Record<string, Record<number, string>> = {
  'construction-neuve': { 0: f('garage-piscine-05'), 2: f('garage-piscine-06'), 3: f('garage-piscine-07') },
  renovation: { 1: f('transformation-04') },
  extensions: { 0: f('annexe-02'), 1: f('garage-piscine-03') },
  'toiture-facade': { 1: f('transformation-02') },
  // « Carreler » (sanitaire-04) retiré : même douche que sanitaire-08 (jury final, doublon).
  interieur: { 3: f('sanitaire-08') },
  exterieur: { 0: f('exterieur-05'), 1: f('terrasse-03'), 2: f('terrasse-02'), 3: f('garage-piscine-08') },
};

/** Couverture des six réalisations de l'accueil, hors des photos des bandes. */
// Revue b (d03-06) : une pièce maîtresse finie (l'annexe bardée) et quatre vignettes ; la maison à baie cintrée par sa
// façade aux menuiseries posées, plus sous échafaudage.
export const ACCUEIL: Record<string, string> = {
  'annexe-bois-terrasse': f('annexe-05'),
  'maison-brique-baie-cintree': f('neuf-01'),
  'batiment-en-pierre': f('transformation-03'),
  'salle-de-bain-sous-toiture': f('sanitaire-05'),
  'garage-et-piscine': f('garage-piscine-08'),
};

/** Vues floues écartées partout (cahier) ; terrasse-01 est floue aussi. */
export const EXCLUES = new Set(['neuf-05', 'sanitaire-06', 'annexe-01', 'annexe-08', 'terrasse-01'].map(f));
/** Photos montrables d'une réalisation, dans l'ordre des données. */
export const vues = (r: Realisation) => (r.photos ?? []).filter((p) => !EXCLUES.has(p));

/** Première photo montrable d'une réalisation qui n'est pas déjà sur la page. */
/** Couverture : la vue qui montre ce que dit le titre (pièce entière, ouvrage fini) avant les autres. */
const PREFEREE: Record<string, string> = { 'salle-de-bain-sous-toiture': f('sanitaire-05'), 'garage-et-piscine': f('garage-piscine-08') };
export const couverture = (r: Realisation, prises: string[]) => [PREFEREE[r.slug], ...vues(r)].filter(Boolean).find((p) => !prises.includes(p)) ?? vues(r)[0] ?? '';

export { f as photo };
