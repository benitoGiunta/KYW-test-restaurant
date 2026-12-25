// Point d'entrée unique des données. Tout composant importe `site` d'ici, jamais donnees.json directement.
// - Si src/data/client/donnees.json existe (étape « socle » du workflow), il est chargé par charger() avec
//   actifs.json et fiche.json ; sinon les données neutres de demo.ts servent au build du socle.
// - `fr()` est appliquée une fois à toutes les chaînes (frProfond) : un composant n'a pas à la rappeler.
// - Un champ inconnu vaut null : le composant qui l'affiche disparaît ou se recompose.
import { frProfond, de, telHref, telAffiche } from '../lib/fr';
import { charger } from './charger';
import { demo } from './demo';
import type { Site, Parcours } from './types';

export type * from './types';

const client = import.meta.glob<Record<string, any>>('./client/*.json', { eager: true, import: 'default' });
const donnees = client['./client/donnees.json'];
const brut: Site = donnees ? charger(donnees, client['./client/actifs.json'], client['./client/fiche.json']) : demo;

export const site: Site = frProfond(brut);
// d14 (JURY-2, F0) : les données ne donnent que des horaires de bureau du lundi au vendredi. Aucune semaine calculée
// (elle affichait « samedi et dimanche fermé ») ni statut d'ouverture (il supposait aussi les jours fériés fermés).
if (site.horaires?.lignes) {
  const h = (t: string) => t.replace(/0?(\d{1,2}):(\d{2})/g, (_, a, m) => (m === '00' ? `${a}\u00a0h` : `${a}\u00a0h\u00a0${m}`));
  site.horaires = { ...site.horaires, semaine: null, mention: site.horaires.mention ?? null, // « Horaires de bureau. » retiré (JURY final3 : remplissage)
    lignes: site.horaires.lignes.map((l) => ({ jours: /^du /i.test(l.jours) ? l.jours : `Du ${l.jours}`, heures: h(l.heures) })) };
}
export const e = site.entreprise;

/** Adresse sur une ligne, sans les morceaux inconnus ; null si rien n'est connu. */
export function adresseLigne(): string | null {
  const a = e.adresse;
  if (!a) return null;
  const ville = [a.cp, a.commune].filter(Boolean).join('\u00A0');
  return [a.rue, ville].filter(Boolean).join(', ') || null;
}

/** Parcours par code (V1…V7) ; null s'il n'existe pas. */
export const parcours = (code: string): Parcours | null => site.parcours?.find((p) => p.code === code) ?? null;
/** Le parcours essentiel qui porte un formulaire (devis, rendez-vous, réservation), sinon le premier qui en a un. */
export const parcoursPrincipal = (): Parcours | null =>
  site.parcours?.find((p) => p.essentiel && p.formulaire) ?? site.parcours?.find((p) => p.formulaire) ?? null;
/** Vrai si l'en-tête doit porter « Appeler » (V1 ou V3 essentiel, et un numéro connu). */
export const appelerEnTete = (): boolean => Boolean(e.telephone && site.parcours?.some((p) => p.essentiel && (p.code === 'V1' || p.code === 'V3')));

export const tel = e.telephone ? { href: telHref(e.telephone), texte: telAffiche(e.telephone) } : null;

/** « Atelier Socle, rénovation à Namur » : base des titres et descriptions, avec élision (de(), jamais `de ${nom}`). */
export const accroche = [e.nom, [e.metier, e.adresse?.commune ? `à ${e.adresse.commune}` : null].filter(Boolean).join(' ')].filter(Boolean).join(', ');
export const deNom = de(e.nom);
