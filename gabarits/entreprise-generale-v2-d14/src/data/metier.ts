// Aides propres au métier « entreprise générale » : libellés des types, photos d'une réalisation, liens service ↔ réalisations.
import { legendeCourte as courteSocle } from './legendes';
import { site } from './site';
import type { Realisation, Service } from './types';
import actifsBruts from './client/actifs.json';

export const TYPES: Record<string, string> = {
  neuf: 'Construction neuve', renovation: 'Rénovation', extension: 'Extension', interieur: 'Aménagement intérieur', exterieur: 'Extérieurs',
};
export const libelleType = (t: string | null) => (t ? TYPES[t] ?? t : null);

/** Statut lu dans actifs.json (`phase`, jamais le drapeau `avant` des données). */
export const enCours = (src: string) => site.actifs[src]?.phase === 'en_cours';
export const sujet = (src: string) => site.actifs[src]?.sujet ?? null;
/** Légende courte : avant le « ; », puis coupée à la dernière virgule avant 60 signes (le sujet entier reste dans l'alt). */
export const court = (src: string) => courteSocle(src, sujet(src));
export const legende = (src: string) => courteSocle(src, sujet(src));

/** Aboutissement d'une vue (revue de collection) : 0 travail fini, 1 ouvrage fini d'après le sujet, 2 chantier visible,
 *  3 avant travaux ; +2 si la photo est floue, +1 pour un détail. `phase` vaut souvent `en_cours` sur une vue finie. */
const INACHEVE = /avant travaux|en cours|en construction|échafaud|gros œuvre|coffrage|sans menuiserie|non posé|bâch|armature|fouilles|terrassement|étai|treillis|dalle de béton/i;
const FLOUES = new Set((actifsBruts as { fichier: string; nettete?: unknown }[]).filter((a) => a.nettete === 'floue').map((a) => a.fichier.split('/').pop()!));
export const rangAbouti = (src: string) => {
  const s = sujet(src) ?? '';
  const base = /^avant travaux/i.test(s) ? 3 : !enCours(src) ? 0 : INACHEVE.test(s) ? 2 : 1;
  return base + (FLOUES.has(src.split('/').pop()!) ? 2 : 0) + (/^détail|gros plan/i.test(s) ? 1 : 0);
};
/** Photos de la plus aboutie à la moins aboutie (tri stable : l'ordre des données départage). */
export const parAboutissement = (photos: string[]) => [...photos].sort((a, b) => rangAbouti(a) - rangAbouti(b));

/** Couverture : la vue la plus aboutie de la réalisation. */
export const vignette = (r: Realisation) => parAboutissement(r.photos ?? [])[0] ?? null;

export const servicesDe = (r: Realisation): Service[] =>
  site.services?.filter((s) => r.photos?.some((p) => site.actifs[p]?.services?.includes(s.id))) ?? [];
/** Famille d'affichage (JURY-2) : un chantier « rénovation » dont les photos ne montrent que le service extérieur
 *  (terrasses, allées, abords) est rangé sous « Extérieurs », pas à côté d'une grange. */
export const famille = (r: Realisation): string | null => {
  const s = servicesDe(r);
  return r.type === 'renovation' && s.length > 0 && s.every((x) => x.id === 'exterieur') ? 'exterieur' : r.type;
};
export const realisationsDe = (s: Service): Realisation[] =>
  site.realisations?.filter((r) => r.photos?.some((p) => site.actifs[p]?.services?.includes(s.id))) ?? [];

/** Années d'expérience du fondateur (jamais l'âge de l'entreprise). */
export const experienceFondateur = typeof site.extras.experience_annees === 'number' ? site.extras.experience_annees : null;
export const fondateur = site.equipe?.[0] ?? null;
