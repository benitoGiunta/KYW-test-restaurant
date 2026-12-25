// Questions des pages de service (jury 2) : uniquement la FAQ de donnees.json, sans engagement ni aide fiscale ajoutés
// (consigne du cahier : champ « aides » vide, aucune visite, permis ou réception promis hors dossier).
import type { IdPartie } from './parties';
import type { QR } from './types';
import { site } from './site';

const f = (motif: RegExp) => site.faq?.find((x) => motif.test(x.q)) ?? null;
const garder = (...l: (QR | null)[]) => l.filter((x): x is QR => Boolean(x));
// Revue de collection (F2) : « devis gratuit » répété 8 fois ; la question vit sur l'accueil et la page devis (étapes),
// les services reprennent les trois autres questions du dossier, deux par page.
const travaux = f(/quels travaux/i), suivi = f(/suit le chantier/i), zone = f(/où intervenez/i);

export const QUESTIONS: Record<IdPartie, QR[]> = {
  toiture: garder(travaux, zone),
  murs: garder(suivi, zone),
  interieur: garder(suivi, travaux),
  dalle: garder(travaux, suivi),
  terrasse: garder(travaux, zone),
  annexe: garder(suivi, zone),
};
