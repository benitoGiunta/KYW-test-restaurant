// d07 : les quatre situations (bandes de couleur) et le champ « besoin » présenté en bandes.
import { parcours } from './site';
import type { Champ } from './types';
import { expertises, expertise, type Expertise } from './metier';

export const SITUATIONS = ['cession', 'acquisition', 'transmission-familiale', 'levee-de-fonds'];
const COULEURS: Record<string, string> = {
  cession: 'cession',
  acquisition: 'acquisition',
  'transmission-familiale': 'familiale',
  'levee-de-fonds': 'levee',
};
export const couleur = (id: string | null) => (id && COULEURS[id]) || 'encre';
export const situations = SITUATIONS.map((id) => expertise(id)).filter(Boolean) as Expertise[];
export const conseil = expertises.filter((x) => !SITUATIONS.includes(x.id));
/** La question d'une expertise, mot pour mot (problemes puis resume). */
export const question = (x: Expertise) => x.problemes?.[0] ?? x.resume ?? x.nom;
/** « Préparation : a, b, c » → temps + liste (découpage à la virgule, sans réécrire les éléments). */
export const temps = (ligne: string) => {
  const [t, ...reste] = ligne.split(/\s*:\s*/);
  const items = reste.join(' ').split(/,\s*/).filter(Boolean).map((s) => s.charAt(0).toUpperCase() + s.slice(1));
  return { titre: t, items };
};

/** Champs d'un parcours, « besoin » en tête et présenté en boutons radio (les quatre premiers en bandes). */
export const champsBandes = (code: 'V1' | 'V2'): Champ[] => {
  const champs = parcours(code)?.formulaire ?? [];
  const besoin = champs.find((c) => c.nom === 'besoin');
  if (!besoin) return champs;
  return [{ ...besoin, libelle: 'Votre situation', type: 'radio' }, ...champs.filter((c) => c !== besoin)];
};
