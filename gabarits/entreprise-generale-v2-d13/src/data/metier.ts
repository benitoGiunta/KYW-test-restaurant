// Aides propres au métier « entreprise générale » : libellés des types, photos d'une réalisation, liens service ↔ réalisations.
import { site } from './site';
import type { Realisation, Service } from './types';

export const TYPES: Record<string, string> = {
  neuf: 'Construction neuve', renovation: 'Rénovation', extension: 'Extension', interieur: 'Aménagement intérieur',
};
export const libelleType = (t: string | null) => (t ? TYPES[t] ?? t : null);

/** Statut lu dans actifs.json (`phase`, jamais le drapeau `avant` des données). */
export const enCours = (src: string) => site.actifs[src]?.phase === 'en_cours';
export const sujet = (src: string) => site.actifs[src]?.sujet ?? null;
/** Ce qu'un sujet dit de l'inachevé ou de la scène : gardé dans l'alt, jamais dans la légende visible. */
const SCENE = /non pos|sans menuiserie|à poser|terre nue|abords en terre|en attente|bâch|non jointoy|non recouvert|outils|ouvrier|faible lumière|film de protection|protection|brut|fils au plafond|chape|bonbonne|big bag|étai|contre-jour/i;
/** Un état déjà dit par la légende (fini ou chantier) : pas de suffixe « en cours ». */
const ETAT_DIT = /avant travaux|en cours|gros œuvre|coffrage|construction|élévation|terrassement|fondation|échafaudage|armature|treillis|rénov|posé|terminé|aménagé|enduit|monté/i;
export const legende = (src: string) => {
  // Légende courte qui dit l'ouvrage et le travail fait ; la description complète de l'image reste dans l'alt.
  const brut = sujet(src);
  if (!brut) return enCours(src) ? 'Chantier en cours' : null;
  const tete = brut.split(/\s*;/)[0];
  const [avant, apres] = tete.split(/\s+:\s+/);
  const parts = apres === undefined ? tete.split(/,\s+/).filter((x, k) => k === 0 || !SCENE.test(x))
    : /avant travaux/i.test(avant) ? [`${avant}\u00a0: ${apres.split(/,\s+/)[0]}`] : [avant];
  const s = parts.slice(0, 2).join(', ').replace(/\ben construction\b/, 'en cours de construction');
  return enCours(src) && !ETAT_DIT.test(s) ? `${s}, en cours` : s;
};

/** Couvertures choisies (le résultat, une photo lisible) quand la première photo ne convient pas. */
const COUVERTURES: Record<string, string> = {
  'batiment-en-pierre': 'transformation-03',
  'salle-de-bain-sous-toiture': 'sanitaire-08',
  // JURY final 3 : la vue la plus aboutie en tête (façade et baie cintrée posées ; combles : vue claire, pas la pièce sombre).
  'maison-brique-baie-cintree': 'neuf-01',
  'combles-amenages': 'renovation-01',
};
/** Couverture choisie, sinon première photo terminée de la réalisation, sinon la première. */
export const vignette = (r: Realisation) =>
  (COUVERTURES[r.slug] ? r.photos?.find((p) => p.endsWith(`/${COUVERTURES[r.slug]}.webp`)) : null) ??
  r.photos?.find((p) => !enCours(p)) ?? r.photos?.[0] ?? null;

/** Avant, pendant, après : seulement si les trois états sont dits par les sujets des photos. */
export const etapesDe = (r: Realisation) => {
  const trouve = (re: RegExp) => r.photos?.find((p) => re.test(sujet(p) ?? '')) ?? null;
  const t = [
    { nom: 'Avant', src: trouve(/avant travaux/i) },
    { nom: 'Pendant', src: trouve(/en cours d/i) },
    { nom: 'Après', src: trouve(/rénové|terminé|fini/i) },
  ];
  return t.every((x) => x.src) ? (t as { nom: string; src: string }[]) : null;
};

export const servicesDe = (r: Realisation): Service[] =>
  site.services?.filter((s) => r.photos?.some((p) => site.actifs[p]?.services?.includes(s.id))) ?? [];
export const realisationsDe = (s: Service): Realisation[] =>
  site.realisations?.filter((r) => r.photos?.some((p) => site.actifs[p]?.services?.includes(s.id))) ?? [];

/** Années d'expérience du fondateur (jamais l'âge de l'entreprise). */
export const experienceFondateur = typeof site.extras.experience_annees === 'number' ? site.extras.experience_annees : null;
export const fondateur = site.equipe?.[0] ?? null;
