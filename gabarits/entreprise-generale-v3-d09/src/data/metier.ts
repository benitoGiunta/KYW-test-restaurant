// Aides propres au métier « entreprise générale ».
import { site } from './site';
import { TYPE_DU_SERVICE } from './charger';
import { fr } from '../lib/fr';
import type { Realisation, Service } from './types';

/** Service principal d'une réalisation : `type` porte déjà son libellé court (charger.ts, typeLisible). */
export function serviceDe(r: Realisation): Service | null {
  const id = Object.entries(TYPE_DU_SERVICE).find(([, libelle]) => fr(libelle) === r.type)?.[0];
  return site.services?.find((s) => s.id === id) ?? null;
}

/** Statut lu dans actifs.json (`phase`, jamais le drapeau `avant` des données). */
export const enCours = (src: string) => site.actifs[src]?.phase === 'en_cours';

/** Années d'expérience du fondateur (jamais l'âge de l'entreprise). */
export const experienceFondateur = typeof site.extras.experience_annees === 'number' ? site.extras.experience_annees : null;
export const fondateur = site.equipe?.[0] ?? null;
