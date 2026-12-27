// Matière des pages intérieures d08 (phase 2b), tirée des seules données du client : netteté et sujets des photos
// (actifs.json brut, le chargeur ne passe pas `nettete`), ordre des photos du dossier, capacités enregistrées,
// conseils d'exemples.json. Aucun fait ajouté : une donnée absente ne produit rien.
import actifsBruts from './client/actifs.json';
import donnees from './client/donnees.json';
import exemples from './client/exemples.json';
import { site } from './site';
import { fr } from '../lib/fr';
import type { Realisation } from './types';

const id = (src: string) => src.split('/').pop()!.replace(/\.\w+$/, '');
const BRUTS = new Map((actifsBruts as any[]).map((a) => [String(a.id ?? id(String(a.fichier))), a]));
const brut = (src: string) => BRUTS.get(id(src));

/** Photo floue (actifs.json `nettete`) : jamais en grand, ni dans le cadre d'une séquence. */
export const floue = (src: string) => brut(src)?.nettete === 'floue';
/** Photo de chantier en cours (actifs.json `phase`). */
export const enCoursBrut = (src: string) => brut(src)?.phase === 'en_cours';
/** Services que la photo montre (actifs.json). */
export const servicesPhoto = (src: string): string[] => brut(src)?.services ?? site.actifs[src]?.services ?? [];

const majuscule = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);
/** Sujet d'une photo en deux temps (intitulé, précision), sans les notes internes (après « ; », entre parenthèses). */
export function sujetEnDeux(src: string): { titre: string; texte: string | null } | null {
  const s = String(brut(src)?.sujet ?? site.actifs[src]?.sujet ?? '').split(';')[0].replace(/\s*\([^)]*\)/g, '').trim();
  if (!s) return null;
  const i = s.indexOf(' : ') > 0 ? s.indexOf(' : ') : s.indexOf(', ');
  if (i < 0) return { titre: fr(majuscule(s)), texte: null };
  const reste = s.slice(i + (s[i + 1] === ':' ? 3 : 2)).trim();
  return { titre: fr(majuscule(s.slice(0, i).trim())), texte: reste ? fr(`${majuscule(reste)}.`) : null };
}

/** Révision 2 : légende d'une photo de fiche = l'ouvrage nommé par le sujet (partie après « : », sans la remarque
 * après « ; », coupée à la première virgule au-delà de 70 caractères). Jamais un état de photo ni un compte. */
export function legendeOuvrage(src: string): string | null {
  let s = String(brut(src)?.sujet ?? site.actifs[src]?.sujet ?? '').split(';')[0].replace(/\s*\([^)]*\)/g, '').trim();
  if (!s || /^avant travaux/i.test(s)) return s ? fr(majuscule(s)) : null;
  if (s.indexOf(' : ') > 0) s = s.slice(s.indexOf(' : ') + 3);
  if (s.length > 70 && s.indexOf(', ') > 0) s = s.slice(0, s.indexOf(', '));
  return fr(majuscule(s.trim()));
}

/** Rang d'une photo dans l'ordre du dossier (donnees.json), pour relire un chantier dans l'ordre où il s'est fait. */
export function ordreDossier(slug: string): (src: string) => number {
  const r = (donnees as any).realisations?.find((x: any) => x.slug === slug);
  const ids: string[] = (r?.photos ?? []).map((p: any) => id(String(p.src ?? p)));
  return (src) => { const k = ids.indexOf(id(src)); return k < 0 ? 99 : k; };
}

/** Services montrés par les photos d'une réalisation, le principal d'abord. */
export function servicesDe(r: Realisation, principal: string | null): string[] {
  const ids = new Set<string>(principal ? [principal] : []);
  for (const p of r.photos ?? []) for (const s of servicesPhoto(p)) ids.add(s);
  return [...ids].filter((s) => site.services?.some((x) => x.id === s));
}

/** Lignes « inclus » d'un service que le texte et les sujets des photos de la réalisation citent (racine de 5 lettres, plus de la moitié des mots). */
export function inclusCites(r: Realisation, service: string): string[] {
  const corpus = [r.texte, ...(r.photos ?? []).map((p) => brut(p)?.sujet)].filter(Boolean).join(' ').toLowerCase();
  const s = site.services?.find((x) => x.id === service);
  // Plus de la moitié des mots pleins de la ligne doivent être cités (« Terrasse en pierre, klinkers ou bois » ne passe
  // pas pour une terrasse en carreaux) : une ligne n'est jamais attribuée sur un seul mot commun.
  return (s?.inclus ?? []).filter((ligne) => {
    const mots = ligne.toLowerCase().split(/[^a-zàâçéèêëîïôûùüœ]+/).filter((m) => m.length >= 5);
    return mots.length > 0 && mots.filter((m) => corpus.includes(m.slice(0, 5))).length * 2 > mots.length;
  });
}

// Capacités enregistrées (garanties de donnees.json) qui couvrent chaque service.
const CAPACITES: Record<string, RegExp> = {
  'construction-neuve': /gros œuvre|entreprise générale/i, extensions: /gros œuvre|menuiserie et vitrerie/i,
  renovation: /gros œuvre|plafonnage|entreprise générale/i, 'toiture-facade': /toiture|menuiserie générale/i,
  interieur: /carrelage|plafonnage|installation|finition/i, exterieur: /pierre naturelle|gros œuvre/i,
};
export function capacites(service: string): { lignes: string[] } | null {
  const c = site.certifications?.find((x) => /capacit/i.test(x.nom));
  const liste = c?.detail?.split(':').slice(1).join(':').split(';').map((x) => x.trim()).filter(Boolean) ?? [];
  const lignes = liste.filter((x) => CAPACITES[service]?.test(x)).map((x) => fr(majuscule(x)));
  return lignes.length ? { lignes } : null;
}

// Conseils d'exemples.json rattachés à un service (matière rédigée du dossier, sans promesse ajoutée).
const CONSEIL_DU_SERVICE: Record<string, string> = {
  // Final 2 (F1 « Bon à savoir » recopié) : un conseil distinct par service, jamais sur les fiches ; extérieur sans
  // conseil (le seul restant, « préparer sa demande », est déjà repris par l'index et le déroulé).
  'construction-neuve': 'preparation-chantier', extensions: 'vivre-pendant-les-travaux', renovation: 'tva-renovation',
  'toiture-facade': 'visite-sur-place', interieur: 'fin-de-chantier',
};
export const exemple = (cle: string): string | null => {
  const x = (exemples as any[]).find((e) => e.id === cle);
  return x?.matiere ? fr(String(x.matiere)) : null;
};
export const conseilDu = (service: string) => (CONSEIL_DU_SERVICE[service] ? exemple(CONSEIL_DU_SERVICE[service]) : null);

/** Déroulé des pages service : l'étape Devis dit ce qui rend le chiffrage précis (exemples.json) plutôt que le slogan. */
export const etapesService = () => (site.methode ?? []).map((e) =>
  /devis/i.test(e.titre) && exemple('preparer-sa-demande')
    ? { ...e, texte: fr('Plans, photos de l’existant et priorités : plus la demande est précise, plus le devis l’est aussi.') }
    : e);

/** Révision 1 (R11, R5) : étapes de chantier vérifiées photo par photo (aucun mot-clé). Le titre nomme la phase, le texte
 * dit ce qu'elle permet ; une photo absente de la table n'entre pas dans une suite. Plusieurs vues d'un même stade : une
 * seule entrée (les autres restent en galerie). Une suite exige trois phases distinctes. */
export const ETAPES: Record<string, { rang: number; titre: string; texte: string }> = {
  'garage-piscine-04': { rang: 1, titre: 'Fondations', texte: 'Elles portent le garage : leur niveau fixe celui de la dalle et des murs.' },
  'garage-piscine-06': { rang: 2, titre: 'Dalle coulée', texte: 'Les attentes d’évacuation sont posées avant la coulée : l’eau a son chemin sous la dalle.' },
  'garage-piscine-07': { rang: 3, titre: 'Élévation en blocs', texte: 'Les murs montent sur la dalle : ouvertures et hauteur du garage sont alors fixées.' },
  'annexe-06': { rang: 1, titre: 'Structure et murs', texte: 'Le portique métallique reprend la grande ouverture avant que les murs ne montent autour.' },
  'annexe-02': { rang: 2, titre: 'Gros œuvre fermé', texte: 'Volume et parement en place : les menuiseries peuvent être mesurées puis posées.' },
  'neuf-04': { rang: 1, titre: 'Arche coffrée et armée', texte: 'La baie cintrée est coffrée et armée avant la maçonnerie qui la porte.' },
  'neuf-01': { rang: 2, titre: 'Façade et menuiseries', texte: 'Brique et baie cintrée en place, menuiseries posées : la maison est fermée.' },
};
export const etapeDe = (src: string) => ETAPES[id(src)] ?? null;

/** Révision finale (revue de collection, F1 contenu) : un paragraphe propre par service, réécrit à partir de ses seules
 * lignes `services.inclus` (aucun fait ajouté : ni délai, ni prix, ni matériau absent des lignes). Un service absent de
 * la table retombe sur ses lignes jointes en une phrase. Propre au client, comme `trait-annexe.ts`. */
const PRESENTATION: Record<string, string> = {
  'construction-neuve': 'Pour un bâtiment neuf, nous prenons le gros œuvre depuis le terrain : terrassement de petite envergure et nivellement, travaux d’égouttage, puis la dalle en béton. Les murs se montent ensuite en blocs, en briques, en pierre ou en pierre bleue, selon la façade voulue. Nous construisons aussi en ossature bois écologique.',
  renovation: 'Nous rénovons des granges et des bâtiments anciens, et nous ouvrons des baies dans leurs murs existants. À l’intérieur, nous menons ensuite les transformations et les aménagements qui donnent à ces volumes leur nouvel usage.',
  extensions: 'Une annexe ou un garage agrandit la maison sans la quitter. Nous construisons l’un et l’autre du gros œuvre aux parements. Sur nos chantiers : un volume à toit plat bardé de bois, ouvert sur une terrasse dallée, et une annexe en blocs et structure métallique sous un parement de brique foncée.',
  'toiture-facade': 'Sur le toit, nous posons des toitures plates en couverture EPDM. Sur les murs, nous isolons, puis nous habillons la façade d’un bardage en bois ou en Eternit. Sur nos chantiers, ces travaux ferment aussi bien une annexe neuve que la rénovation d’une grange.',
  interieur: 'À l’intérieur, nous prenons la pièce de l’isolation aux finitions : isolation intérieure des murs et des sols, cloisons, faux plafonds et enduit des plaques, puis pose et finitions de carrelage. Nous aménageons des salles de bain, avec douche à l’italienne, sanitaires et WC, des greniers, et nous réalisons des escaliers en béton.',
  exterieur: 'Autour de la maison, nous posons le pavage et le dallage des allées, et des terrasses en pierre, en klinkers ou en bois. Nous montons des murets et des murs en gabion, nous aménageons les abords de piscine et nous construisons des carports.',
};
export const presentationDu = (service: { id: string; inclus: string[] | null }) =>
  PRESENTATION[service.id] ? fr(PRESENTATION[service.id]) : service.inclus?.length ? fr(`${service.inclus.join(', ')}.`) : null;

/** Format réel d'une photo (fichier servi, recadrages compris) : largeur / hauteur. */
const FICHIERS = import.meta.glob<{ default: { width: number; height: number } }>('../photos/**/*.{jpg,jpeg,png,webp,avif}', { eager: true });
export const formatDe = (src: string) => { const m = FICHIERS[`../${src.replace(/^\.?\//, '')}`]?.default; return m ? m.width / m.height : 4 / 3; };

/** Révision finale (revue de collection, F1 et défaut commun 5) : déroulé propre à chaque service. L'étape d'échange dit
 * ce que le visiteur décrit pour CE service (CTA posé dessus, R5) ; les suivantes ordonnent les lignes `inclus` du
 * service (et les ouvrages des réalisations liées), sans durée ni promesse. Les trois étapes générales de la méthode
 * ne restent que sur /services/. */
const ETAPES_SERVICE: Record<string, [string, string][]> = {
  'construction-neuve': [['Échange', 'Vous décrivez le terrain et le bâtiment voulu ; plans et photos du terrain aident à chiffrer.'], ['Le terrain', 'Terrassement de petite envergure, nivellement et égouttage préparent l’assise.'], ['La dalle', 'La dalle en béton reçoit ensuite les murs.'], ['Les murs', 'Blocs, briques, pierre, pierre bleue ou ossature bois, selon la façade voulue.']],
  renovation: [['Échange', 'Vous décrivez le bâtiment et ce qu’il doit devenir ; quelques photos de l’existant suffisent pour commencer.'], ['La façade', 'Isolée, puis habillée d’un parement en pierre : sur la grange, le bâtiment garde sa silhouette.'], ['Les ouvertures', 'Les baies s’ouvrent dans les murs existants : le pignon de la grange a reçu un grand vitrage.'], ['L’aménagement', 'Sous les combles, sous-pentes fermées en plaques, murs enduits et parquet posé.']],
  extensions: [['Échange', 'Vous décrivez l’annexe ou le garage voulu et sa place contre la maison.'], ['Le gros œuvre', 'Fondations, élévation en blocs et, si le projet le demande, structure métallique.'], ['Le toit et le parement', 'Toit plat, puis bardage bois ou parement de brique.'], ['Les abords', 'Terrasse ou dallage au pied du nouveau volume, quand le projet en prévoit.']],
  'toiture-facade': [['Échange', 'Vous décrivez la toiture ou la façade à reprendre ; une photo de l’état actuel aide à cadrer la demande.'], ['L’isolation', 'Le toit ou les murs sont isolés d’abord : sur la grange, la façade est isolée avant son parement.'], ['La couverture', 'Toiture plate en couverture EPDM.'], ['Le bardage', 'Bardage en bois ou en Eternit pour finir la façade ; sur l’annexe, sous-face et angle en bois clair.']],
  interieur: [['Échange', 'Vous décrivez la pièce, ce qui doit changer et ce qui reste en place.'], ['Le gros du travail', 'Isolation des murs et des sols, cloisons, faux plafonds et enduit des plaques.'], ['Les équipements', 'Douche à l’italienne, sanitaires et WC, escalier en béton, selon le projet.'], ['Les finitions', 'Pose et finitions de carrelage.']],
  exterieur: [['Échange', 'Vous décrivez les abords, les accès et l’usage de la terrasse.'], ['Les murets', 'Murets en blocs ou en pierre, murs en gabion : ils bordent les allées et les terrasses.'], ['Les sols', 'Sur une membrane drainante, pavage, dallage ou pierre bleue ; terrasse en pierre, en klinkers ou en bois.'], ['Les abords', 'Abords de piscine et carport, quand le projet en compte.']],
};
// Retours EG v3 (d08-09, commentaire 1) : jamais de repli sur la méthode générale ; sans étapes propres, pas de déroulé.
export const etapesDu = (service: string) =>
  ETAPES_SERVICE[service] ? ETAPES_SERVICE[service].map(([titre, texte]) => ({ titre: fr(titre), texte: fr(texte), duree: null })) : null;

/** Final 2 (F1 contenu, R6) : le projet de chaque fiche en trois temps (point de départ, travaux faits, résultat), écrit
 * à partir des seuls sujets des photos du chantier (actifs.json) et du texte du dossier : aucun matériau, délai ni
 * étape qui n'y figure. Propre au client, comme `trait-annexe.ts` ; un chantier absent de la table garde son texte. */
const PROJET: Record<string, [string, string, string]> = {
  'annexe-bois-terrasse': ['Un volume à toit plat à ouvrir par de grandes baies sur le jardin.', 'Le bardage en bois et les panneaux gris sont posés avant les menuiseries ; la sous-face et l’angle du bardage sont finis en bois clair. Les baies coulissantes viennent ensuite, puis la terrasse en grands carreaux clairs.', 'L’annexe terminée s’ouvre par ses baies coulissantes sur sa terrasse dallée.'],
  'annexe-brique-foncee': ['Une annexe à monter contre la maison, avec une grande ouverture courbe.', 'Après la fouille, les murs montent en blocs autour d’un portique métallique qui reprend la grande baie ; des étais tiennent l’ouverture pendant le gros œuvre. Un parement en brique foncée habille ensuite le volume en U.', 'Gros œuvre terminé : le volume est fermé et parementé, les menuiseries restent à poser.'],
  'maison-brique-baie-cintree': ['Une maison neuve en brique, avec une grande baie cintrée en façade.', 'Pignons en blocs et façades en brique montent sous échafaudage ; l’arche de la baie est coffrée et armée avant la maçonnerie qui la porte. Suivent la porte d’entrée double encadrée de pierre bleue, les baies en retrait sous un porte-à-faux à l’arrière et la porte de garage sectionnelle du pignon.', 'La maison est fermée : menuiseries posées, abords encore en terre.'],
  'batiment-en-pierre': ['Une ancienne grange en pierre et en brique, au milieu d’un jardin en friche.', 'La façade est isolée, puis reçoit un parement en pierre ; le pignon s’ouvre sur un grand vitrage, avec un oculus et une porte en bois.', 'La grange garde sa silhouette et prend un pignon vitré ; les abords restent à faire.'],
  'abords-pierre-bleue': ['Les abords d’une maison : le côté rue, l’entrée et l’accès au garage.', 'Côté rue, un muret en blocs noirs avec jardinières borde une allée pavée et son caniveau à grille. Devant la porte, perron, marches et palier sont posés en pierre bleue ; le pavage en pierre bleue continue jusqu’à la porte de garage.', 'De la rue à la porte d’entrée, l’allée, les marches et le pavage se suivent en pierre bleue.'],
  'salle-de-bain-sous-toiture': ['Une salle de bain à loger sous la toiture, entre les pentes et les fenêtres de toit.', 'La baignoire prend place sous la pente, avec un tablier en carrelage noir et mosaïque ; la douche est carrelée de noir, avec une bande de mosaïque et un receveur blanc. Un meuble vasque en chêne suspendu et son miroir complètent la pièce.', 'Sanitaires et carrelage posés ; le sol en panneaux bruts attend sa finition.'],
  'garage-et-piscine': ['Un garage à construire contre la maison, et la plage d’une piscine enterrée.', 'Terrassement et fouilles d’abord, piquets d’implantation en place ; puis les fondations, la dalle coulée avec ses attentes d’évacuation et l’élévation des murs en blocs. Autour de la piscine, la plage est posée en grands carreaux clairs, bordée d’un muret en pierre.', 'Le garage monte sur sa dalle ; la piscine a sa plage finie.'],
  'terrasses-et-allees': ['Des jardins autour de maisons en brique, chacun avec sa terrasse et ses passages.', 'Une terrasse en bois composite sur deux niveaux ; une autre en grandes dalles grises, fermée par un mur en gabions, un claustra et un portail en bois. Escaliers et allées en pierre bleue sont posés entre murets, sur une membrane drainante.', 'Terrasses finies, dont une sous une pergola à lames, et une allée latérale en dalles de pierre bleue entre la façade et la haie.'],
  'combles-amenages': ['Des combles sous fenêtres de toit et poutres anciennes, à transformer en pièces de vie.', 'Les sous-pentes sont fermées en plaques de plâtre sur une chape ; les murs sont ensuite enduits et le parquet stratifié posé. Un palier dessert les pièces et s’ouvre sur une salle de bain à double vasque.', 'Des pièces sous fenêtres de toit, poutres gardées apparentes, avec un accès direct à la salle de bain.'],
};
export const projetDe = (slug: string) => (PROJET[slug] ? PROJET[slug].map((t) => fr(t)) as [string, string, string] : null);

/** Final 3 (F0, F1 contenu) : les travaux réalisés de chaque fiche, une phrase propre par service et par chantier,
 * écrite d'après les seuls sujets des photos du chantier (actifs.json) et le texte du dossier ; jamais une ligne du
 * catalogue d'un service ni une légende recopiée. Ordre : service principal d'abord. Propre au client. */
const TRAVAUX: Record<string, [string, string][]> = {
  'annexe-bois-terrasse': [
    ['extensions', 'Un volume à toit plat ajouté à la maison, ouvert sur le jardin par de grandes baies coulissantes.'],
    ['toiture-facade', 'Le bardage en bois et les panneaux gris, avec la sous-face et l’angle finis en bois clair.'],
    ['exterieur', 'La terrasse en dalles claires, de plain-pied devant les baies.'],
  ],
  'annexe-brique-foncee': [
    ['extensions', 'Une annexe en U contre la maison, avec une grande ouverture courbe sur le jardin.'],
    ['construction-neuve', 'Le gros œuvre : murs en blocs autour d’un portique métallique, puis le parement en brique foncée.'],
  ],
  'maison-brique-baie-cintree': [
    ['construction-neuve', 'Une maison neuve en blocs et en brique : l’arche de la grande baie coffrée et armée sur place, l’entrée encadrée de pierre, les baies arrière en retrait et le pignon du garage.'],
  ],
  'batiment-en-pierre': [
    ['renovation', 'Une ancienne grange transformée, qui garde sa silhouette et s’ouvre par un pignon vitré.'],
    ['toiture-facade', 'La façade isolée, puis habillée d’un parement en pierre.'],
  ],
  'abords-pierre-bleue': [
    ['exterieur', 'Côté rue, un muret en blocs noirs avec jardinières et une allée pavée ; devant la maison, perron, marches et pavage en pierre bleue jusqu’au garage.'],
  ],
  'salle-de-bain-sous-toiture': [
    ['interieur', 'Une salle de bain logée sous la pente : baignoire à tablier noir et mosaïque, douche carrelée de noir, meuble vasque en chêne suspendu.'],
  ],
  'garage-et-piscine': [
    ['construction-neuve', 'Le garage contre la maison : terrassement, fondations, dalle en béton avec ses évacuations, puis les murs en blocs.'],
    ['exterieur', 'La plage de la piscine enterrée, en grandes dalles claires.'],
  ],
  'terrasses-et-allees': [
    ['exterieur', 'Une terrasse en bois composite sur deux niveaux, une autre en dalles grises fermée par un mur en gabions et un claustra, et des escaliers et allées en pierre bleue.'],
  ],
  'combles-amenages': [
    ['renovation', 'Des combles sous poutres anciennes transformés en pièces de vie, avec un palier qui dessert une salle de bain.'],
    ['interieur', 'Sous-pentes fermées en plaques, murs enduits et parquet posé sous les fenêtres de toit.'],
  ],
};
export const travauxDe = (slug: string) => TRAVAUX[slug]?.map(([id, t]) => ({ id, texte: fr(t) })) ?? null;

/** Retours EG v3-b (d08-08) : galerie d'une fiche dans l'ordre du chantier, l'ouvrage le plus avancé en dernier ;
 * légende réduite à la phase (sujet d'actifs.json), sans le nom du chantier. Hors table : vues en cours d'abord. */
const ORDRE_GALERIE: Record<string, string[]> = { 'annexe-brique-foncee': ['annexe-07', 'annexe-06', 'annexe-03', 'annexe-02'] };
const PHASE: Record<string, string> = { 'annexe-07': 'Élévation en blocs', 'annexe-06': 'Portique en acier', 'annexe-03': 'Parement posé', 'annexe-02': 'Volume en U fermé' };
export const ordonnerGalerie = (slug: string, photos: string[]) => photos.map((p, i) => ({ p, i })).sort((a, b) => {
  const o = ORDRE_GALERIE[slug];
  const ra = o ? (o.indexOf(id(a.p)) + 1 || 99) : (enCoursBrut(a.p) ? 0 : 1);
  const rb = o ? (o.indexOf(id(b.p)) + 1 || 99) : (enCoursBrut(b.p) ? 0 : 1);
  return ra - rb || a.i - b.i;
}).map((x) => x.p);
export const legendePhase = (src: string) => (PHASE[id(src)] ? fr(PHASE[id(src)]) : legendeOuvrage(src));
