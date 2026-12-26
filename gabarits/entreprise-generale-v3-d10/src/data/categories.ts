// Catégories du gabarit d10 (R1) : de part et d'autre de la porte. Aucune catégorie vide.
import { site } from './site';

const GROUPES = [
  { nom: 'Dehors', services: ['construction-neuve', 'extensions', 'toiture-facade', 'exterieur'] },
  { nom: 'Dedans', services: ['renovation', 'interieur'] },
];
const connus = new Set((site.services ?? []).map((s) => s.id));
export const categories = GROUPES.map((g) => ({ nom: g.nom, services: g.services.filter((id) => connus.has(id)) })).filter((g) => g.services.length > 0);
// Révision 2 (F1) : un seul classement partout, celui du seuil de l'accueil (la rénovation est Dedans).
const DEUX_COTES = new Set<string>();
export const coteDe = (idService: string | null | undefined): string | null =>
  DEUX_COTES.has(idService ?? '') ? 'Dehors et dedans' : categories.find((c) => c.services.includes(idService ?? ''))?.nom ?? null;
/** Côté d'une réalisation : celui de son service principal (même classement que le seuil et la page du service). */
export const coteRealisation = (idService: string | null | undefined): string | null => coteDe(idService);
export function coteParPhotos(r: { photos?: string[] | null }): string | null {
  const ids = new Set((r.photos ?? []).flatMap((p) => site.actifs[p]?.services ?? []).filter((id) => !DEUX_COTES.has(id)));
  const cotes = new Set(categories.filter((c) => c.services.some((id) => ids.has(id))).map((c) => c.nom));
  return cotes.size === 1 ? [...cotes][0] : cotes.size > 1 ? 'Dehors et dedans' : null;
}
