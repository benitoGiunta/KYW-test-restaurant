// Les cinq situations de la phrase : chacune est un inclus réel d'un service, avec des photos d'une même réalisation
// du service (actifs.json). `max` = largeur d'affichage maximale de la photo, en px.
import { site } from './site';
import actifsBruts from './client/actifs.json';
import { parAboutissement } from './metier';

export interface Situation {
  cle: string; libelle: string; service: string; tete: string[]; realisation: string | null;
  photos: { src: string; max: number }[];
  /** Photo du cadre de réponse (héros) : jamais reprise dans la réponse dessous (JURY-2). */
  hero: string;
}
const p = (nom: string, max = 480) => ({ src: `photos/${nom}.webp`, max });

export const SITUATIONS: Situation[] = [
  { cle: 'salle-de-bain', libelle: 'une salle de bain à refaire', service: 'interieur', tete: ['Salle de bain, douche italienne, sanitaires et WC'],
    realisation: 'salle-de-bain-sous-toiture', hero: 'photos/recadrages/sanitaire-04.webp', photos: [p('recadrages/sanitaire-08'), p('recadrages/sanitaire-05')] },
  { cle: 'grenier', libelle: 'un grenier à aménager', service: 'interieur', tete: ['Aménagement de grenier'],
    realisation: 'combles-amenages', hero: 'photos/recadrages/transformation-07.webp', photos: [p('renovation-01', 360)] },
  { cle: 'annexe', libelle: 'une annexe ou un garage à construire', service: 'extensions', tete: ['Annexes', 'Garages'],
    realisation: 'annexe-brique-foncee', hero: 'photos/annexe-03.webp', photos: [p('annexe-04', 640), p('annexe-07', 640)] },
  { cle: 'terrasse', libelle: 'une terrasse ou des abords', service: 'exterieur', tete: ['Terrasse en pierre, klinkers ou bois'],
    realisation: 'terrasses-et-allees', hero: 'photos/terrasse-01.webp', photos: [p('terrasse-03', 640), p('terrasse-02', 640), p('recadrages/terrasse-07', 640)] },
  { cle: 'mur', libelle: 'un mur à ouvrir', service: 'renovation', tete: ['Ouverture de baies'],
    realisation: null, hero: 'photos/recadrages/transformation-04.webp', photos: [p('recadrages/transformation-08', 640)] },
].filter((s) => site.services?.some((x) => x.id === s.service));

/** Phrase « J'ai … » de chaque inclus (pages service). */
export const PHRASES_INCLUS: Record<string, string> = {
  'Terrassement de petite envergure, nivellement': 'un terrain à niveler',
  'Travaux d’égouttage': 'un égouttage à poser', "Travaux d'égouttage": 'un égouttage à poser',
  'Dalle en béton': 'une dalle en béton à couler',
  'Maçonnerie en blocs, briques, pierre, pierre bleue': 'des murs à maçonner',
  'Ossature bois écologique': 'une ossature bois à monter',
  'Rénovation de grange ou de bâtiments anciens': 'un bâtiment ancien à rénover',
  'Ouverture de baies': 'une baie à ouvrir',
  'Transformations et aménagements': 'des pièces à transformer',
  'Annexes': 'une annexe à construire', 'Garages': 'un garage à construire',
  'Toiture plate, couverture EPDM': 'une toiture plate à couvrir',
  'Isolation': 'une façade à isoler',
  'Bardage bois ou Eternit': 'un bardage à placer',
  'Pose et finitions de carrelage': 'un carrelage à poser',
  'Cloisons, faux plafonds et enduit des plaques': 'des cloisons à monter',
  'Isolation intérieure des murs et des sols': 'des murs et des sols à isoler',
  'Salle de bain, douche italienne, sanitaires et WC': 'une salle de bain à refaire',
  'Aménagement de grenier': 'un grenier à aménager',
  'Escalier en béton': 'un escalier en béton à faire',
  'Pavage et dallage': 'un pavage à poser',
  'Terrasse en pierre, klinkers ou bois': 'une terrasse à créer',
  'Murets et murs en gabion': 'un muret à monter',
  'Abords de piscine': 'des abords de piscine à aménager',
  'Carport': 'un carport à installer',
};
/** `fr()` a pu changer les espaces et apostrophes : comparaison normalisée. */
const norme = (s: string) => s.replace(/[’']/g, "'").replace(/\s+/g, ' ');
export const phraseInclus = (i: string) => Object.entries(PHRASES_INCLUS).find(([k]) => norme(k) === norme(i))?.[1] ?? null;

/** Capacités enregistrées (détail de la garantie BCE), rattachées à un service par mot-clé. */
const CLES: Record<string, RegExp> = {
  'construction-neuve': /gros œuvre/i, renovation: /entreprise générale|menuiserie générale/i, extensions: /gros œuvre|entreprise générale/i,
  'toiture-facade': /toiture/i, interieur: /plafonnage|carrelage|finition|installation/i, exterieur: /carrelage/i,
};
export const capacites: string[] = (site.certifications?.find((c) => /capacit/i.test(c.nom))?.detail ?? '')
  .split(':').slice(1).join(':').split(';').map((x) => x.trim()).filter(Boolean).map((x) => x.charAt(0).toUpperCase() + x.slice(1));
export const capacitesDe = (service: string) => capacites.filter((c) => CLES[service]?.test(c));

/** Largeur maximale d'affichage d'une photo (intérieurs : jamais agrandis). */
const LARGEUR_MAX = new Map((actifsBruts as { fichier: string; largeur_max?: number }[]).map((a) => [a.fichier.split('/').pop()!, a.largeur_max ?? 9999]));
/** Plafond du gabarit, borné par `largeur_max` d'actifs.json (consigne : jamais agrandie). */
export const maxDe = (src: string) => Math.min(/renovation-/.test(src) ? 360 : /sanitaire-|direct-2592/.test(src) ? 480 : 640, LARGEUR_MAX.get(src.split('/').pop()!) ?? 9999);
/** Moment de la photo : le sujet « Avant travaux » passe avant la phase d'actifs.json. Une photo `en_cours` n'est jamais
 *  « travail fini » (consigne du cahier, JURY final3) : un ouvrage « rénové » dont le sujet dit un reste (abords en terre)
 *  est en « finitions en cours » ; le gros œuvre (fouilles, fondations, dalle coulée, coffrage) est « pendant le chantier ». */
const GROS_OEUVRE = /en construction|en cours|gros œuvre|sans menuiseries|non posé|étais|non jointoy|bâché|élévation|terrassement|fouilles|fondation|coulée|coffrage|treillis|ferraillage|armature|implantation/i;
export const moment = (src: string) => {
  const s = site.actifs[src]?.sujet ?? '';
  if (/^avant travaux/i.test(s)) return 'avant travaux';
  if (site.actifs[src]?.phase !== 'en_cours') return 'travail fini';
  return GROS_OEUVRE.test(s.split(';')[0]) ? 'pendant le chantier' : 'finitions en cours';
};
export const MOMENTS = ['avant travaux', 'pendant le chantier', 'finitions en cours', 'travail fini'];
/** Largeur maximale en fiche : intérieurs au plafond du gabarit (≤ 640), extérieurs jusqu'à largeur_max d'actifs.json. */
export const maxFiche = (src: string) => /renovation-|sanitaire-|direct-2592|transformation-0[57]/.test(src) ? maxDe(src) : Math.min(1600, LARGEUR_MAX.get(src.split('/').pop()!) ?? 9999);
/** Inclus des services d'un chantier qu'au moins une photo montre (indices sur le sujet, actifs.json). */
export const inclusVus = (inclus: string[], photos: string[]) => inclus.filter((i) => {
  const indice = INDICES.find(([k]) => k.test(norme(i)))?.[1];
  return !!indice && photos.some((p) => indice.test(norme(site.actifs[p]?.sujet ?? '')));
});
export const minuscule = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

/** Indices (sur le sujet des photos, actifs.json) qui montrent un inclus : page service, photo sous la phrase. */
const INDICES: [RegExp, RegExp][] = [
  [/terrassement/i, /terrassement|fouilles/i], [/égouttage/i, /évacuation/i], [/dalle/i, /dalle de béton|treillis/i],
  [/maçonnerie/i, /élévation|blocs/i], [/grange|anciens/i, /grange/i], [/baies/i, /ouverture d'un mur|mur porteur/i],
  [/transformations/i, /grange rénovée|combles/i], [/^annexes$/i, /^annexe/i], [/^garages$/i, /garage/i],
  [/toiture plate/i, /toit plat/i], [/^isolation$/i, /isolation/i], [/bardage/i, /bardage|bardée/i],
  [/carrelage/i, /carrel/i], [/cloisons/i, /plaques de plâtre|murs enduits/i], [/salle de bain/i, /douche|baignoire/i],
  [/grenier/i, /sous combles|sous-pente|combles/i], [/pavage/i, /pavage/i], [/terrasse/i, /^terrasse/i],
  [/gabion|murets/i, /gabion|muret/i], [/piscine/i, /piscine/i],
];
/** Fichiers flous (le chargeur ne transmet pas `nettete`) : nom de fichier seul, recadrages compris. */
const floues = new Set((actifsBruts as { fichier: string; nettete?: unknown }[]).filter((a) => a.nettete === 'floue').map((a) => a.fichier.split('/').pop()!));
/** Première photo nette (fini d'abord) d'un service dont le sujet montre l'inclus, ou null. */
export const photoInclus = (inclus: string, photos: string[]) => {
  const indice = INDICES.find(([i]) => i.test(norme(inclus)))?.[1];
  if (!indice) return null;
  const ok = photos.filter((p) => indice.test(norme(site.actifs[p]?.sujet ?? '')) && !floues.has(p.split('/').pop()!));
  return parAboutissement(ok)[0] ?? null;
};
/** Année d'inscription lue dans le détail BCE (« … depuis le 1/8/2010 »), ou null. */
const bce = site.certifications?.find((c) => /BCE/.test(c.nom))?.detail ?? '';
export const anneeBce = bce.match(/depuis le [^,;]*?(\d{4})/)?.[1] ?? null;
