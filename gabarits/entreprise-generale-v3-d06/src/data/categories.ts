// Catégories de services (R1) : les trois intercalaires, dans l'ordre des aplats de l'accueil. La couleur d'une
// catégorie suit partout (aplats, liseré des vignettes, tête des pages service et réalisation).
import { site } from './site';
import { serviceDe } from './metier';
import type { Realisation, Service } from './types';

export type IdCategorie = 'renover' | 'construire' | 'amenager';
export interface Categorie { id: IdCategorie; nom: string; services: string[]; photo: string; position?: string; haut?: boolean }

export const CATEGORIES: Categorie[] = [
  { id: 'renover', nom: 'Rénover', services: ['renovation', 'toiture-facade'], photo: 'photos/recadrages/transformation-08.webp', position: '88% 50%', haut: true },
  { id: 'construire', nom: 'Construire', services: ['construction-neuve', 'extensions'], photo: 'photos/neuf-01.webp', position: '62% 40%' }, // retours EG v3-b (d06-01) : la façade à baie cintrée entière
  { id: 'amenager', nom: 'Aménager', services: ['interieur', 'exterieur'], photo: 'photos/terrasse-03.webp', position: '55% 50%' },
];

/** Photos de tête montrant de la terre au pied : recadrées par le haut (`cadre-45--haut`). */
export const RECADRE_HAUT = new Set(['photos/recadrages/transformation-08.webp', 'photos/neuf-08.webp', 'photos/neuf-07.webp', 'photos/recadrages/transformation-03.webp', 'photos/recadrages/annexe-02.webp', 'photos/neuf-01.webp', 'photos/neuf-03.webp']);

/** Photo de chaque service hors accueil (nette, sans reprendre les trois photos des aplats). */
export const PHOTO_SERVICE: Record<string, string> = {
  renovation: 'photos/recadrages/transformation-08.webp',
  'toiture-facade': 'photos/recadrages/transformation-02.webp',
  'construction-neuve': 'photos/neuf-07.webp',
  extensions: 'photos/recadrages/annexe-02.webp',
  interieur: 'photos/recadrages/direct-2592.webp',
  exterieur: 'photos/exterieur-04.webp',
};

export const serviceParId = (id: string): Service | null => site.services?.find((s) => s.id === id) ?? null;
export const categorieDuService = (id: string | null | undefined): Categorie =>
  CATEGORIES.find((c) => id && c.services.includes(id)) ?? CATEGORIES[0];
export const categorieDeRealisation = (r: Realisation): Categorie => categorieDuService(serviceDe(r)?.id);

/** Liseré de catégorie posé sur les vignettes d'une rangée (cible le lien de la carte). */
export const liseres = (): string => (site.realisations ?? [])
  .map((r) => `.rangee__lien[href$="/realisations/${r.slug}/"] img{border-bottom:10px solid var(--cat-${categorieDeRealisation(r).id})}`)
  .join('');

/** Photos sous-exposées du dossier : éclaircies à l'affichage (filtre CSS, aucun fichier retouché). */
export const ECLAIRCIR = new Set(['photos/renovation-01.webp', 'photos/renovation-03.webp', 'photos/renovation-05.webp']);
/** Photos voilées (terrasse-03) ou ternes : contraste et saturation relevés à l'affichage (filtre CSS). */
export const AVIVER = new Set(['photos/recadrages/transformation-08.webp', 'photos/terrasse-03.webp', 'photos/terrasse-01.webp', 'photos/terrasse-02.webp', 'photos/recadrages/transformation-02.webp']);
