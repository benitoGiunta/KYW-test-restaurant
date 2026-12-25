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
// Jury final 2 : transformation-02 est dite « même type de bâtiment » dans donnees.json et « la grange » dans
// actifs.json ; retirée de la série du bâtiment en pierre tant que le client n'a pas confirmé (a-demander-au-client.md).
for (const r of site.realisations ?? []) if (r.photos) r.photos = r.photos.filter((p) => !/transformation-02\.webp$/.test(p));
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
