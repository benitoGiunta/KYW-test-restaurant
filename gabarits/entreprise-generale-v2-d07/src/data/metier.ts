// Aides propres au métier « entreprise générale » : libellés des types, photos d'une réalisation, liens service ↔ réalisations.
import { legendeCourte as courteSocle } from './legendes';
import { site } from './site';
import type { Realisation, Service } from './types';
import actifsBruts from './client/actifs.json';

/** final3 : ratio de la source (actifs.json brut, le chargeur ne garde pas la hauteur) et largeur de cadre maximale pour
 *  qu'une photo en `cover` dans un cadre de ratio `cadre` ne soit jamais affichée au-delà de sa largeur_max (≤ 640 px
 *  pour un intérieur) : largeur effective = max(l, l / cadre × ratio source). Marge de 3 % (recadrages arrondis). */
const brutes = new Map((actifsBruts as { fichier: string; largeur_source?: number; hauteur_source?: number }[]).map((a) => [a.fichier, a]));
export const ratioSource = (src: string) => { const a = brutes.get(src); return a?.largeur_source && a?.hauteur_source ? a.largeur_source / a.hauteur_source : null; };
export const plafondCadre = (src: string, cadre = 4 / 3, max = 640) => {
  const lm = Math.min(site.actifs[src]?.largeur_max ?? max, max);
  return Math.floor((lm * 0.97) / Math.max(1, (ratioSource(src) ?? cadre) / cadre));
};

export const TYPES: Record<string, string> = {
  neuf: 'Construction neuve', renovation: 'Rénovation', extension: 'Extension', interieur: 'Aménagement intérieur',
};
export const libelleType = (t: string | null) => (t ? TYPES[t] ?? t : null);

/** Statut lu dans actifs.json (`phase`, jamais le drapeau `avant` des données). */
export const enCours = (src: string) => site.actifs[src]?.phase === 'en_cours';
export const sujet = (src: string) => site.actifs[src]?.sujet ?? null;
export const legende = (src: string) => courteSocle(src, sujet(src));

/** Légende affichée (jury 1) : l'état, puis le premier segment du sujet (matériau, ouvrage) ; le sujet complet reste
 *  dans l'attribut alt. Un sujet « Avant travaux » ne reçoit jamais « en cours ». */
export const etatPhoto = (src: string) => (/avant travaux/i.test(sujet(src) ?? '') ? 'Avant travaux' : enCours(src) ? 'En cours' : 'Terminé');
export const legendeCourte = (src: string) => courteSocle(src, sujet(src));

/** Première photo terminée de la réalisation, sinon la première. */
export const vignette = (r: Realisation) => r.photos?.find((p) => !enCours(p)) ?? r.photos?.[0] ?? null;

export const servicesDe = (r: Realisation): Service[] =>
  site.services?.filter((s) => r.photos?.some((p) => site.actifs[p]?.services?.includes(s.id))) ?? [];
export const realisationsDe = (s: Service): Realisation[] =>
  site.realisations?.filter((r) => r.photos?.some((p) => site.actifs[p]?.services?.includes(s.id))) ?? [];

/** Années d'expérience du fondateur (jamais l'âge de l'entreprise). */
export const experienceFondateur = typeof site.extras.experience_annees === 'number' ? site.extras.experience_annees : null;
export const fondateur = site.equipe?.[0] ?? null;
