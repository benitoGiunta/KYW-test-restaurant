// Matière propre à la direction « Cadres emboîtés » : le chantier raconté, les aplats et les plafonds d'affichage.
// Tout vient des données du client ; seuls les couleurs et les repères d'étape sont des choix d'apparence.
import { legendeCourte as courteSocle } from './legendes';
import donnees from './client/donnees.json';
import actifsBruts from './client/actifs.json';
import { site } from './site';
import { fr } from '../lib/fr';

export type Aplat = 'sable' | 'beton' | 'piscine' | 'blanc';

/** Nombre de réalisations annoncé par le dossier. */
export const NB_REALISATIONS = 9;
export const SLUG_CHANTIER = 'garage-et-piscine';

const brut = (donnees.realisations as any[]).find((r) => r.slug === SLUG_CHANTIER);
/** Sujet publié de chaque photo du chantier (légende de phase). */
const sujets: Record<string, string> = Object.fromEntries((brut?.photos ?? []).map((p: any) => [p.src, p.sujet]));

export const enCours = (src: string) => site.actifs[src]?.phase === 'en_cours';
/** Les données désignent parfois l'original d'une photo recadrée. */
const fichier = (src: string) => (site.actifs[src] ? src : src.replace('photos/', 'photos/recadrages/'));
const parFichier: Record<string, string> = Object.fromEntries(Object.entries(sujets).map(([k, v]) => [fichier(k), v]));

/** Sujet d'une photo : celui du chantier s'il y en a un, sinon actifs.json, sans les précisions entre parenthèses. */
export const sujet = (src: string) => {
  const s = parFichier[src] ?? site.actifs[src]?.sujet;
  return s ? fr(String(s).replace(/\s*\([^)]*\)/g, '')) : '';
};
/** « en cours de chantier » : seulement pour les photos du chantier raconté (consigne 13), jamais quand le sujet dit
 *  déjà l'état (« avant travaux », « rénové », « en cours d'élévation », jury final 3). */
export const statut = (src: string) =>
  enCours(src) && phases.some((p) => p.src === src) && !/avant travaux|rénov|posée?s?\b|en cours|élévation|fraîchement|en construction/i.test(sujet(src)) ? 'en cours de chantier' : null;
/** Longueur du mot le plus long d'un titre : le corps du titre se cale dessus (aucun mot coupé). */
export const motLong = (t: string) => Math.max(6, ...t.split(/[\s\u00a0'’-]+/).map((m) => m.length));

/** Code des phases (révision collection, revu au jury final 3) : réservé aux photos, le même partout. L'état vient
 *  de la `phase` d'actifs.json (consigne 14) ; le sujet ne sert qu'à reconnaître l'avant travaux et le gros œuvre.
 *  sable = terrain, avant travaux, fouilles et fondations ; béton = gros œuvre et chantier en cours ; eau = ouvrage
 *  fini et finitions intérieures en cours (une pièce peinte et équipée n'est jamais dite « gros œuvre »). */
export const CODE: Record<'sable' | 'beton' | 'piscine', string> = { sable: 'Terrain et fondations', beton: 'Gros œuvre', piscine: 'Ouvrage fini' };
const GROS_OEUVRE = /terrassement|fouilles|fondation|gros œuvre|blocs|coffrage|ferraillage|armature|treillis|dalle|élévation|échafaudage|en construction|étais|portique|bétonnière/;
const INTERIEUR = /salle de bain|combles|sous-pente|pièce|cuisine|sol en carrelage|meuble|baignoire|douche/;
const phaseActif = (src: string) => site.actifs[src]?.phase ?? site.actifs[fichier(src)]?.phase ?? null;
const sujetBrut = (src: string) => (site.actifs[src]?.sujet ?? sujet(src)).toLowerCase();
/** Libellé d'état d'une photo (jury final 3) : « Avant travaux », « Gros œuvre », « Chantier en cours », « Finitions
 *  en cours » (intérieur `en_cours`) ou « Ouvrage fini » (seulement si actifs.json dit `fini`). */
export const libellePhase = (src: string): string => {
  const s = sujetBrut(src);
  if (/avant travaux/.test(s)) return 'Avant travaux';
  if (phaseActif(src) === 'fini') return 'Ouvrage fini';
  if (GROS_OEUVRE.test(s)) return /terrassement|fouilles|fondation/.test(s) ? 'Terrain et fondations' : 'Gros œuvre';
  return INTERIEUR.test(s) ? 'Finitions' : 'Pendant le chantier';
};
export const codePhase = (src: string): Aplat => {
  const s = sujetBrut(src);
  if (/avant travaux|terrassement|fouilles|fondation/.test(s)) return 'sable';
  if (phaseActif(src) === 'fini') return 'piscine';
  if (GROS_OEUVRE.test(s)) return 'beton';
  return INTERIEUR.test(s) ? 'piscine' : 'beton';
};
export const chantier = site.realisations?.find((r) => r.slug === SLUG_CHANTIER) ?? null;
export const phases = (chantier?.photos ?? []).map((src) => ({ src, aplat: codePhase(src) }));
/** Étapes de la scène d'accueil : seulement les photos assez grandes pour remplir la case (largeur_max ≥ 1000 px) ;
 *  la photo des fondations (600 px) reste sur la fiche du chantier, où elle se montre à sa taille. */
export const scene = phases.filter((p) => largeurMax(p.src) >= 1000);
/** Nom court de chaque étape de la scène, tiré du sujet de sa photo. */
export const repere = (src: string) => {
  const s = sujet(src).toLowerCase();
  return /piscine/.test(s) ? 'Piscine' : /terrassement|fouilles/.test(s) ? 'Fouilles' : /dalle/.test(s) ? 'Dalle' : /mur/.test(s) ? 'Murs' : /fondation/.test(s) ? 'Fondations' : legende(src);
};
/** Aplat d'une photo : son code de phase. */
export const aplatPhoto = codePhase;

/** Format (largeur / hauteur) du fichier, lu dans actifs.json (le socle ne garde pas la hauteur). */
const FORMATS: Record<string, number> = Object.fromEntries((actifsBruts as any[]).filter((a) => a.largeur_source && a.hauteur_source).map((a) => [a.fichier, a.largeur_source / a.hauteur_source]));
export const format = (src: string) => FORMATS[src] ?? FORMATS[fichier(src)] ?? 1.6;

/** Largeur d'affichage maximale : `largeur_max` de la photo, et 640 px pour les intérieurs. */
export function largeurMax(src: string) {
  const max = site.actifs[src]?.largeur_max ?? 1600;
  return /sanitaire-|renovation-|direct-2592/.test(src) ? Math.min(max, 640) : max;
}

/** Capacités enregistrées à la BCE qui correspondent à un service. */
const MOTIFS: Record<string, RegExp> = {
  'construction-neuve': /gros œuvre|entreprise générale/i, renovation: /menuiserie et vitrerie|entreprise générale/i,
  extensions: /gros œuvre|menuiserie générale/i, 'toiture-facade': /toiture/i, interieur: /plafonnage|carrelage|finition|installation/i,
  exterieur: /carrelage|gros œuvre/i,
};
export const capacitesDe = (idService: string): string[] => {
  const detail = site.certifications?.find((c) => /capacit/i.test(c.nom))?.detail;
  if (!detail || !MOTIFS[idService]) return [];
  return detail.slice(detail.indexOf(':') + 1).split(';').map((x) => x.trim()).filter((x) => MOTIFS[idService].test(x));
};

/** Récit de chaque chantier (révision 2) : départ, travaux, résultat, rédigés à partir du texte et des sujets des
 *  photos du dossier, sans rien ajouter. Une ligne sans matière n'existe pas (pas de photo d'avant = pas de départ). */
export const RECITS: Record<string, { depart?: string; travaux: string; resultat: string }> = {
  'annexe-bois-terrasse': { depart: 'Le volume à toit plat est monté, bardé de bois et de panneaux gris ; les menuiseries restent à poser.', travaux: 'Bardage bois, panneaux gris, baies vitrées et terrasse en dalles claires.', resultat: 'Une annexe à toit plat qui s\'ouvre par ses baies sur une terrasse dallée.' },
  'annexe-brique-foncee': { depart: 'Le gros œuvre : des blocs sur une ossature métallique, avec une baie courbe.', travaux: 'Blocs et structure métallique, puis parement en brique foncée et ouvertures vers le jardin.', resultat: 'Un volume d\'angle en brique foncée, ouvert sur le jardin.' },
  'maison-brique-baie-cintree': { depart: 'La maison monte sous échafaudage.', travaux: 'Façades en brique, arche coffrée et armée pour la grande baie, porte d\'entrée encadrée de pierre, baies en retrait, pignon avec porte de garage.', resultat: 'Une façade en brique percée d\'une grande baie cintrée.' },
  'batiment-en-pierre': { depart: 'Une ancienne grange en pierre et brique, au fond d\'un jardin en friche.', travaux: 'Isolation de la façade, puis un parement neuf en pierre ; le haut du pignon devient une grande verrière sous la charpente.', resultat: 'Un pignon en pierre percé d\'un oculus et d\'une porte en bois, sous la verrière ; les abords restent à aménager.' },
  'abords-pierre-bleue': { travaux: 'Côté rue, un muret et un pavage ; devant la façade, un perron, des marches d\'entrée et un pavage, le tout en pierre bleue.', resultat: 'Des abords en pierre bleue, du trottoir à la porte d\'entrée : muret, pavage, perron et marches assortis.' },
  'salle-de-bain-sous-toiture': { travaux: 'Sous la pente, la baignoire reçoit un tablier en carrelage noir ; la douche, un receveur blanc et une bande de mosaïque ; le meuble en chêne est suspendu sous un miroir.', resultat: 'Une salle de bain complète, logée sous la toiture.' },
  'garage-et-piscine': { depart: 'Terrassement et fouilles contre la maison.', travaux: 'Fondations, dalle de béton coulée avec ses évacuations, puis mur en blocs.', resultat: 'Une piscine bordée d\'une plage en dalles claires.' },
  'terrasses-et-allees': { travaux: 'Terrasses en bois composite ou dallées, mur en gabions avec claustra, allées et marches en pierre bleue.', resultat: 'Des terrasses et des allées en pierre bleue autour de la maison.' },
  'combles-amenages': { travaux: 'Un palier ouvre sur une salle de bain à double vasque ; la sous-pente garde sa poutre ancienne sous la fenêtre de toit ; la pièce enduite reçoit un parquet stratifié.', resultat: 'Une pièce sous pente, parquetée et éclairée par ses fenêtres de toit.' },
};

/** Photo de couverture (révision 2) : l'ouvrage fini, jamais « avant travaux », une fouille ou un détail : la première
 *  photo dont le sujet ne dit pas le chantier (la `phase` d'actifs.json n'est pas fiable), sinon la dernière. */
export const couverture = (r: { photos?: string[] | null }): string | null => {
  const ph = r.photos ?? [];
  // Jury final 2 : « en construction », « sans menuiserie » et « terre nue » disent aussi l'inachevé (annexe-01).
  const finies = ph.filter((p) => !/avant travaux|détail|chantier|fouilles|terrassement|gros œuvre|en cours|en construction|sans menuiserie|terre nue|coffrage|ouvriers|dalle|élévation|non posée/i.test(sujet(p)));
  // Passe défauts communs : une photo « fini » d'actifs.json passe d'abord quand le chantier en a une.
  return ph.find((p) => !enCours(p)) ?? finies[0] ?? ph.at(-1) ?? null;
};
/** Légende courte visible (révision 2) : le premier membre du sujet (lieu, poste) ; la description entière reste en alt. */
export const legende = (src: string) => fr(courteSocle(src, site.actifs[src]?.sujet) ?? sujet(src));

/** Suite photographique d'UNE réalisation (jury final 3, consigne 5) : la première réalisation de la liste, hors
 *  exclusions, qui a au moins deux photos assez grandes (≥ 500 px) dans deux états différents ; ses photos restent
 *  dans l'ordre du dossier. */
export const suiteDe = (liste: { slug: string; photos?: string[] | null }[], exclure: string[] = []) => {
  for (const r of liste) {
    if (exclure.includes(r.slug)) continue;
    const ph = [...new Set(r.photos ?? [])].filter((p) => largeurMax(p) >= 500);
    if (ph.length >= 2 && new Set(ph.map(libellePhase)).size >= 2) return r;
  }
  return null;
};
/** Comparaisons avant/après vérifiées à l'œil (même pignon, même point de vue, jury final 3) : chantier → [avant, après]. */
export const SERIES: Record<string, [string, string]> = { 'batiment-en-pierre': ['photos/recadrages/transformation-01.webp', 'photos/recadrages/transformation-03.webp'] };
