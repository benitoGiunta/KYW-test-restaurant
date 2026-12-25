// Aides du métier « entreprise générale » : types, état et légende des photos, liens service ↔ réalisations.
import { site } from './site';
import type { Realisation, Service } from './types';

export const TYPES: Record<string, string> = {
  neuf: 'Construction neuve', renovation: 'Rénovation', extension: 'Extension', interieur: 'Aménagement intérieur',
};
export const libelleType = (t: string | null) => (t ? TYPES[t] ?? t : null);

/** Réalisation montrée à l'ouverture de l'accueil. */
export const CHANTIER_OUVERTURE = 'maison-brique-baie-cintree';
export const PHOTO_OUVERTURE = 'photos/neuf-01.webp';

/** Statut lu dans actifs.json (`phase`, jamais le drapeau `avant` des données). */
export const enCours = (src: string) => site.actifs[src]?.phase === 'en_cours';
export const sujet = (src: string) => site.actifs[src]?.sujet ?? null;
export const etat = (src: string): string | null => {
  const a = site.actifs[src] as any;
  if (!a || a.phase !== 'en_cours') return null;
  if (/neuf-0[456]/.test(src)) return 'gros œuvre';
  return a.chantier === CHANTIER_OUVERTURE ? 'clos et couvert' : 'en cours';
};
export const legende = (src: string) => [sujet(src), etat(src)].filter(Boolean).join(', ') || null;

/** Largeur d'affichage maximale : `largeur_max` de la photo, 640 px pour les intérieurs. */
export const largeurMax = (src: string) => {
  const interieur = /\/(sanitaire|renovation|direct-2592)/.test(src);
  return Math.min((site.actifs[src] as any)?.largeur_max ?? 1200, interieur ? 640 : 1440);
};

/** Photo d'en-tête : la photo d'ouverture pour sa propre maison ; sinon la première terminée ; sinon celle dont le sujet
 *  dit l'état rénové ou terminé ; sinon la plus large. Jamais une photo « avant travaux » si une autre existe. */
const FINI = /r[ée]nov[ée]e|termin[ée]|achev[ée]/i;
const plusLarge = (ph: string[]) => [...ph].filter((p) => !/^avant/i.test(sujet(p) ?? '')).sort((a, b) => ((site.actifs[b] as any)?.largeur_max ?? 0) - ((site.actifs[a] as any)?.largeur_max ?? 0))[0] ?? null;
export const vignette = (r: Realisation) => {
  const ph = r.photos ?? [];
  const choix = ph.find((p) => p === PHOTO_OUVERTURE) ?? ph.find((p) => !enCours(p)) ?? ph.find((p) => FINI.test(sujet(p) ?? '')) ?? plusLarge(ph) ?? ph[0] ?? null;
  // révision 2 : une vue d'ensemble nettement plus large l'emporte sur une petite photo finie (douche sombre à 700 px, grange à 500 px)
  const large = plusLarge(ph);
  const brute = (p: string) => (site.actifs[p] as any)?.largeur_max ?? 0; // sans le plafond des intérieurs
  return choix && large && brute(large) >= 1.5 * brute(choix) ? large : choix;
};
/** Révision 2 : le sujet d'une photo (actifs.json) découpé en nom d'étape (« Coffrage et armature d'une grande arche »)
 *  et légende (le détail), sans les mentions de description d'image (pelouse, étiquettes, outils, lumière). */
const PARASITE = /pelouse|premier plan|feuilles et outils|étiquettes|film de protection|visages|faible lumière|contre-jour/i;
export const decouper = (src: string): { nom: string; detail: string | null } => {
  const s = (sujet(src) ?? '').split(';')[0].trim();
  const m = s.match(/^(.+?)\s:\s(.+)$/); // espace insécable possible avant les deux-points
  const [nom, reste] = m ? [m[1], m[2]] : [s.split(', ')[0], s.split(', ').slice(1).join(', ')];
  const detail = reste.split(', ').filter((c) => c && !PARASITE.test(c)).join(', ');
  const n = enCours(src) ? nom.replace(/^(\S+) r[ée]nov[ée]e$/i, '$1 en rénovation') : nom; // révision finale 2 : « Grange rénovée » sur une photo en cours
  return { nom: n.replace(/,? ?\(?visages[^)]*\)?/i, '').trim(), detail: detail ? detail[0].toUpperCase() + detail.slice(1) : null };
};
/** Titre court : pas de décalage aux deux bords sous 19 signes (« Votre projet », « Garage et piscine »). */
export const titreCourt = (g: string, d: string) => (g + ' ' + d).length <= 18;
/** Rang d'une photo dans le récit du chantier : avant travaux, pendant, terminé. */
export const rangEtape = (src: string) => (/^avant/i.test(sujet(src) ?? '') ? 0 : enCours(src) && !FINI.test(sujet(src) ?? '') ? 1 : 2);
export const libelleEtape = (src: string) => ['Avant les travaux', 'Pendant le chantier', 'Terminé'][rangEtape(src)];

export const servicesDe = (r: Realisation): Service[] =>
  site.services?.filter((s) => r.photos?.some((p) => site.actifs[p]?.services?.includes(s.id))) ?? [];
export const realisationsDe = (s: Service): Realisation[] =>
  site.realisations?.filter((r) => r.photos?.some((p) => site.actifs[p]?.services?.includes(s.id))) ?? [];

/** Coupe un intitulé en deux moitiés proches (les « deux bords » du titre). */
export const couper = (texte: string): [string, string] => {
  const mots = texte.split(' ');
  let meilleur: [string, string] = [texte, ''];
  let ecart = Infinity;
  for (let i = 1; i < mots.length; i++) {
    const g = mots.slice(0, i).join(' ');
    const d = mots.slice(i).join(' ');
    // une moitié ne finit jamais sur un mot-outil (« Maison en brique à » / « grande baie cintrée »)
    const outil = /^(à|a|de|du|des|en|et|la|le|les|sous|sur|au|aux|un|une|d['’]une?)$/i.test(mots[i - 1]) ? 1000 : 0;
    const score = Math.abs(g.length - d.length) + outil;
    if (score < ecart) { ecart = score; meilleur = [g, d]; }
  }
  return meilleur;
};


/** Années d'expérience du fondateur (jamais l'âge de l'entreprise). */
export const experienceFondateur = typeof site.extras.experience_annees === 'number' ? site.extras.experience_annees : null;
export const fondateur = site.equipe?.[0] ?? null;
