// Aides propres au métier « entreprise générale ».
import { site } from './site';
import { TYPE_DU_SERVICE } from './charger';
import { fr } from '../lib/fr';
import type { Realisation, Service } from './types';

/** Service principal d'une réalisation : `type` porte déjà son libellé court (charger.ts, typeLisible). */
// Révision 2 (F1 classement) : le bâtiment en pierre est un chantier d'enveloppe (isolation de façade, parement, pignon
// vitré : deux photos sur trois citent toiture-façade) ; il se range sous ce service, côté Dehors, sur toutes ses pages.
const PRINCIPAL: Record<string, string> = { 'batiment-en-pierre': 'toiture-facade' };
export function serviceDe(r: Realisation): Service | null {
  if (PRINCIPAL[r.slug]) return site.services?.find((s) => s.id === PRINCIPAL[r.slug]) ?? null;
  const parNom = site.services?.find((s) => s.nom === r.type);
  if (parNom) return parNom;
  const id = Object.entries(TYPE_DU_SERVICE).find(([, libelle]) => fr(libelle) === r.type)?.[0];
  return site.services?.find((s) => s.id === id) ?? null;
}
/** Révision final2 (F1) : un chantier peut relever de plusieurs services. Principal d'abord, puis chaque service que
 *  la moitié au moins de ses photos citent (actifs.json, au moins deux photos), jamais au-delà des données. */
export function servicesDe(r: Realisation): Service[] {
  const principal = serviceDe(r);
  const vues = r.photos ?? [];
  const score = new Map<string, number>();
  for (const p of vues) for (const id of site.actifs[p]?.services ?? []) score.set(id, (score.get(id) ?? 0) + 1);
  const autres = [...score.entries()].filter(([id, n]) => id !== principal?.id && n >= 2 && n >= vues.length / 2).sort((a, b) => b[1] - a[1])
    .map(([id]) => site.services?.find((s) => s.id === id)).filter((s): s is Service => !!s);
  return [...(principal ? [principal] : []), ...autres];
}
// Un seul nom par métier (révision 1) : la carte d'une réalisation porte le nom complet du service, comme sa page.
for (const r of site.realisations ?? []) { const s = serviceDe(r); if (s) r.type = s.nom; }

/** Statut lu dans actifs.json (`phase`, jamais le drapeau `avant` des données). */
export const enCours = (src: string) => site.actifs[src]?.phase === 'en_cours';

/** Années d'expérience du fondateur (jamais l'âge de l'entreprise). */
export const experienceFondateur = typeof site.extras.experience_annees === 'number' ? site.extras.experience_annees : null;
export const fondateur = site.equipe?.[0] ?? null;
