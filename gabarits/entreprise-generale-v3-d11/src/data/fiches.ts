// Textes du gabarit d11 (voix franche). Repères par service : matière d'exemples.json, sans fait ajouté.
// `travaux` : uniquement ce que disent le texte de la réalisation et les sujets de ses photos.
import { fr } from '../lib/fr';
const t = (o: Record<string, string[]>) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, v.map((x) => fr(x))]));
export const REPERES = t({
  'construction-neuve': ['Avant la première pelle, arrêtez l’ordre des travaux ; pour le permis, interrogez le service urbanisme de votre commune.', 'Pour chiffrer, apportez les plans s’il y en a et dites ce qui compte le plus pour vous.'],
  renovation: ['Pour chiffrer une rénovation, il faut connaître l’état des murs, l’accès au chantier et ce qui se cache derrière un doublage.', 'Décrivez ce que vous voulez changer : la liste des travaux n’en sera que plus claire.', 'Ouvrir une baie dans un mur porteur demande des poutres et des étais : cette étape se prévoit avant de toucher au mur.'],
  extensions: ['Une annexe se monte souvent à l’extérieur avant d’ouvrir le mur existant, ce qui limite la gêne dans la maison.', 'La façon de vivre sur place pendant les travaux se règle en préparant le chantier.', 'Annexe ou garage, dites-nous où le volume se poserait contre la maison, comment on y accède et ce qu’il faudrait ouvrir dans le mur existant.'],
  'toiture-facade': ['Toit, isolant et bardage se pensent ensemble : montrez-nous l’existant, avec quelques photos, avant de choisir.', 'Sur une toiture plate, isolant et couverture EPDM se décident ensemble ; le bardage, en bois ou en Eternit, termine la façade.', 'Dans votre demande, dites ce qui vous pousse à agir : pièce froide, infiltration ou bardage fatigué.'],
  interieur: ['Pièce par pièce, on note ce que vous voulez garder, déplacer ou refaire.', 'À la fin, faites le tour des pièces et notez par écrit vos remarques.'],
  exterieur: ['Terrasse, allée ou muret : l’accès et les niveaux du terrain décident beaucoup, décrivez-les dans votre demande.', 'Quelques photos du jardin et vos priorités suffisent pour commencer la discussion.', 'Pour un carport ou des abords de piscine, indiquez aussi l’emprise souhaitée et le trajet de l’eau de pluie.'],
});
export const TRAVAUX = t({
  'annexe-bois-terrasse': ['Volume à toit plat', 'Bardage en bois et panneaux gris', 'Baies coulissantes', 'Terrasse en grands carreaux'],
  'annexe-brique-foncee': ['Élévation en blocs contre la maison', 'Structure métallique', 'Parement en brique foncée', 'Baie courbe'],
  'maison-brique-baie-cintree': ['Élévation et façades en brique', 'Arche coffrée et armée', 'Grande baie cintrée', 'Porte d’entrée encadrée de pierre bleue', 'Porte de garage sectionnelle'],
  'batiment-en-pierre': ['Isolation de la façade', 'Parement en pierre', 'Pignon vitré et oculus', 'Porte en bois'],
  'abords-pierre-bleue': ['Pavage en pierre bleue', 'Perron et marches', 'Murets en blocs noirs', 'Caniveau à grille'],
  'salle-de-bain-sous-toiture': ['Douche carrelée avec bande de mosaïque', 'Baignoire sous la pente du toit', 'Meuble vasque en bois suspendu'],
  'garage-et-piscine': ['Terrassement et fouilles', 'Fondations et dalle en béton', 'Élévation du garage en blocs', 'Piscine enterrée et sa plage carrelée'],
  'terrasses-et-allees': ['Terrasses en bois composite ou dallées', 'Mur en gabions', 'Allées et marches en pierre bleue'],
  'combles-amenages': ['Aménagement sous les fenêtres de toit', 'Parquet posé', 'Accès à une salle de bain'],
});
export const TYPES: Record<string, string> = { neuf: 'Neuf', extension: 'Extension', renovation: fr('Rénovation'), interieur: fr('Intérieur') };

// ── Phase 2b : contenu propre des pages intérieures (matière : textes et sujets du dossier, exemples.json) ──
import { site } from './site';
import type { Etape } from './types';

/** Contexte d'une réalisation, en plus de son texte : seulement ce que disent les sujets de ses photos. */
export const CONTEXTE: Record<string, string> = Object.fromEntries(Object.entries({
  'annexe-bois-terrasse': 'Le volume s’ouvre sur la terrasse par de larges baies coulissantes ; le bardage clair habille la sous-face jusqu’aux angles.',
  'annexe-brique-foncee': 'Un volume en U monté contre la maison : élévation, portique métallique, puis parement, la baie courbe attendant ses menuiseries.',
  'maison-brique-baie-cintree': 'Une maison neuve en brique rouge-brun, de l’arche coffrée sur échafaudage à la façade fermée, menuiseries posées.',
  'batiment-en-pierre': 'Une ancienne grange en pierre et brique, isolée par l’extérieur puis habillée d’un parement en pierre.',
  'abords-pierre-bleue': 'Côté rue, un muret en blocs noirs et une allée pavée ; devant l’entrée, un perron et des marches en pierre bleue.',
  'salle-de-bain-sous-toiture': 'Une salle de bain logée sous la pente du toit, carrelée de noir avec une bande de mosaïque.',
  'garage-et-piscine': 'Un garage en blocs et une piscine enterrée, du terrassement contre la maison jusqu’à la plage en grands carreaux clairs.',
  'terrasses-et-allees': 'Plusieurs extérieurs : une terrasse sur deux niveaux, une terrasse dallée sous pergola, des allées le long des façades.',
  'combles-amenages': 'Sous les fenêtres de toit et la poutre ancienne, les combles deviennent des pièces habitables, avec une salle de bain à double vasque.',
}).map(([k, v]) => [k, fr(v)]));

/** Légendes de galerie : le travail visible et son état, jamais une description de l'image seule (R11). */
export const LEGENDES: Record<string, string> = Object.fromEntries(Object.entries({
  'annexe-01': 'Bardage posé, baies encore sans menuiserie', 'annexe-08': 'Angle du bardage et de la sous-face',
  'annexe-07': 'Élévation en blocs et structure métallique', 'annexe-06': 'Portique métallique, baie courbe en attente',
  'annexe-02': 'Gros œuvre terminé, ouvertures vers le jardin', 'annexe-04': 'Parement en brique foncée côté jardin', 'annexe-03': 'Volume d’angle en brique foncée',
  'neuf-05': 'Pignons en blocs, façade en brique montée', 'neuf-04': 'Coffrage et armature de l’arche', 'neuf-01': 'Baie cintrée, menuiseries posées',
  'neuf-03': 'Porte d’entrée encadrée de pierre bleue', 'neuf-07': 'Façade arrière, baies en retrait sous le porte-à-faux', 'neuf-02': 'Pignon et porte de garage sectionnelle',
  'transformation-01': 'La grange avant travaux', 'transformation-02': 'Isolation de la façade en cours',
  'exterieur-01': 'Muret, jardinières et allée pavée côté rue', 'exterieur-03': 'Perron et marches en pierre bleue', 'exterieur-05': 'Pavage devant le garage et l’escalier d’entrée',
  'sanitaire-06': 'Baignoire et meuble vasque sous les fenêtres de toit', 'sanitaire-05': 'Tablier de baignoire en carrelage noir et mosaïque', 'sanitaire-08': 'Meuble vasque en chêne suspendu près de la douche', 'sanitaire-04': 'Douche carrelée de noir, bande de mosaïque',
  'garage-piscine-05': 'Terrassement et fouilles', 'garage-piscine-04': 'Fondations', 'garage-piscine-06': 'Dalle coulée, évacuations en attente', 'garage-piscine-07': 'Élévation des murs en blocs',
  'terrasse-01': 'Terrasse en bois composite sur deux niveaux', 'terrasse-03': 'Terrasse dallée sous pergola à lames', 'terrasse-07': 'Escalier et allée entre murets', 'terrasse-05': 'Allée latérale le long de la façade',
  'renovation-03': 'Combles ouverts jusqu’à la charpente', 'transformation-08': 'Longère en brique : toiture neuve en tuiles noires et fenêtres de toit',
  'transformation-04': 'Ouverture d’un mur porteur : poutres métalliques sur étais', 'renovation-05': 'Plaques posées sous la pente', 'renovation-02': 'Parquet posé, murs enduits',
}).map(([k, v]) => [k, fr(v)]));
export const legende = (src: string) => LEGENDES[src.replace(/^.*\//, '').replace(/\.webp$/, '')] ?? null;
/** État d'une photo (correction F0 jury p1) : lu dans le sujet d'actifs.json avant la phase, qui se trompe souvent.
 * « Avant travaux » si le sujet le dit ; « En cours » si le sujet montre l'inachevé ; « Terminé » seulement pour une
 * photo `fini` sans motif d'inachevé ; sinon aucun état (jamais un état affirmé sans preuve). */
const INACHEVE = /en construction|en cours|sans menuiser|non pos|gros œuvre|en attente|bâch|plâtre|élévation|coffrage|terrassement|fondations|coulée|échafaud|treillis|membrane|enduits|fils au|cartons|étais/i;
/** Photos dont la vue contredit la phase (murs bruts sous la poutre : aucun « Terminé »). */
const SANS_ETAT = ['renovation-03'];
export const ETATS = { avant: fr('Avant travaux'), cours: fr('Pendant les travaux'), fini: fr('Après travaux') };
export const etat = (src: string): string | null => {
  const a = site.actifs[src]; if (!a) return null;
  if (SANS_ETAT.some((n) => src.endsWith(`/${n}.webp`))) return null;
  const sujet = a.sujet ?? '';
  if (/^avant travaux/i.test(sujet)) return ETATS.avant;
  if (INACHEVE.test(sujet)) return ETATS.cours;
  return a.phase === 'fini' ? ETATS.fini : null;
};
/** Rang chronologique : avant, en cours, sans état, terminé. */
export const rangEtat = (src: string) => ({ [ETATS.avant]: 0, [ETATS.cours]: 1, [ETATS.fini]: 3 } as Record<string, number>)[etat(src) ?? ''] ?? 2;

/** Progressions de chantier en Sequence.astro (R5, correction jury p1), dans l'ordre du chantier ; textes tirés des
 * sujets d'actifs.json, sans fait ajouté. L'état ouvre le titre de l'étape. */
type Pas = [photo: string, titre: string, texte: string];
export const SEQUENCES: Record<string, Pas[]> = {
  'batiment-en-pierre': [
    ['transformation-01', 'Avant : la grange', 'Une ancienne grange en pierre et brique, au milieu d’un jardin en friche.'],
    ['transformation-02', 'L’isolation', 'La façade est isolée par l’extérieur avant de recevoir son habillage.'],
    ['transformation-03', 'Le parement', 'Le parement en pierre revient, avec le pignon vitré, l’oculus et la porte en bois.'],
  ],
  'garage-et-piscine': [
    ['garage-piscine-05', 'Le terrassement', 'Les fouilles s’ouvrent contre la maison, l’implantation piquetée.'],
    ['garage-piscine-06', 'La dalle', 'La dalle de béton est coulée, les évacuations attendent leur raccord.'],
    ['garage-piscine-07', 'L’élévation', 'Les murs du garage montent en blocs.'],
    ['garage-piscine-08', 'Après : la piscine', 'La piscine enterrée reçoit sa plage en grands carreaux clairs et son muret en pierre.'],
  ],
  'annexe-brique-foncee': [
    ['annexe-07', 'L’élévation', 'Les blocs montent contre la maison, autour d’une structure métallique.'],
    ['annexe-06', 'Le portique', 'Un portique métallique porte la grande ouverture ; la baie courbe attend.'],
    ['annexe-02', 'Le volume fermé', 'Le gros œuvre du volume en U est terminé, ouvertures vers le jardin.'],
    ['annexe-04', 'Le parement', 'La brique foncée habille le volume côté jardin ; les menuiseries restent à poser.'],
  ],
};
/** Photos de tête sous-exposées : relevées en CSS (correction F3 jury p1). */
export const SOMBRES = ['renovation-01', 'transformation-03', 'transformation-02', 'renovation-03', 'annexe-04'];

/** Déroulé des pages intérieures : intitulés du dossier, une phrase propre par étape (exemples.json, sans fait). */
const TEXTES_ETAPES = [
  'Vous décrivez les travaux, plans et photos à l’appui ; nous vous conseillons sur la suite.',
  'Un chiffrage clair et détaillé, poste par poste.',
  'Le travail est contrôlé et validé étape après étape.',
];
export const ETAPES_PAGE: Etape[] = (site.methode ?? []).map((m, i) => ({ ...m, texte: TEXTES_ETAPES[i] ? fr(TEXTES_ETAPES[i]) : m.texte }));
/** Déroulé propre à un service (correction F2 jury p2) : échange et chantier écrits par service, sans recopier
 * « Comprend » ; seuls faits : conseil, chiffrage poste par poste, Eric Depasse présent chaque jour (dossier). */
const ECHANGE: Record<string, string> = {
  'construction-neuve': 'Vous apportez vos plans ou votre idée de maison ; nous regardons avec vous l’ordre des travaux.',
  renovation: 'Vous décrivez le bâtiment et ce qui doit changer ; nous vous conseillons sur ce qui peut rester.',
  extensions: 'Vous dites où le volume se poserait contre la maison ; nous vous conseillons sur l’accès et l’ouverture du mur.',
  'toiture-facade': 'Vous montrez l’existant en quelques photos ; couverture, isolant et bardage se décident ensemble.',
  interieur: 'Pièce par pièce, vous dites ce qui reste et ce qui change ; nous vous conseillons sur l’ordre des travaux.',
  exterieur: 'Vous décrivez le terrain, ses niveaux et ses accès ; nous vous conseillons sur les matériaux.',
};
const CHANTIER: Record<string, string> = {
  'construction-neuve': 'Terrassement, égouttage, dalle puis maçonnerie : Eric Depasse est sur place chaque jour, chaque étape est contrôlée et validée.',
  renovation: 'Grange, bâtiment ancien ou ouverture de baie : Eric Depasse est sur place chaque jour, le travail est contrôlé et validé étape après étape.',
  extensions: 'Annexe ou garage, le volume monte contre la maison ; Eric Depasse, sur place chaque jour, contrôle et valide chaque étape.',
  'toiture-facade': 'Couverture EPDM, isolation, bardage : Eric Depasse est sur place chaque jour et chaque étape est contrôlée et validée.',
  interieur: 'Cloisons, carrelage, sanitaires : Eric Depasse est sur place chaque jour, le travail est contrôlé et validé étape après étape.',
  exterieur: 'Pavage, terrasse, murets : Eric Depasse est sur place chaque jour, chaque étape est contrôlée et validée.',
};
export const etapesService = (id: string): Etape[] => ETAPES_PAGE.map((e, i) => {
  const t = i === 0 ? ECHANGE[id] : i === ETAPES_PAGE.length - 1 ? CHANTIER[id] : null;
  return t ? { ...e, texte: fr(t) } : e;
});
/** Intertitre de chaque repère « Avant de commencer » (correction F2 jury p2), dans l'ordre de REPERES. */
/** d11-04 : repères déjà dits par le déroulé du service, retirés de « Avant de commencer » (index). */
export const REPERES_REDITS: Record<string, number[]> = { renovation: [0, 2], extensions: [0], interieur: [0, 1] };
export const TITRES_REPERES: Record<string, string[]> = {
  'construction-neuve': ['Le permis', 'Le chiffrage'], renovation: ['L’existant', 'Vos priorités', 'Les murs porteurs'],
  extensions: ['L’ordre du chantier', 'Vivre sur place', 'L’implantation'], 'toiture-facade': ['Tout ensemble', 'Toiture plate', 'Ce qui vous pousse'],
  interieur: ['Pièce par pièce', 'La réception'], exterieur: ['Le terrain', 'Pour commencer', 'Carport et piscine'],
};

/** Questions par service : réponses du dossier (faq) ou d'exemples.json réécrits. Deux au plus. */
const duDossier = (q: string) => site.faq?.find((x) => x.q === q) ?? null;
const QR = {
  suivi: duDossier('Qui suit le chantier ?'),
  zone: duDossier('Où intervenez-vous ?'),
  vivre: { q: fr('Peut-on rester chez soi pendant les travaux ?'), r: fr('Cela dépend du chantier : on en parle en préparant les travaux, quand l’ordre des interventions est fixé. Ce qui touche une pièce de vie se planifie pour limiter la gêne.') },
  tva: { q: fr('Que noter avant de rénover ?'), r: fr('Avant une rénovation, notez ce que vous voulez garder, ce qui doit changer et ce qui vous gêne aujourd’hui. Quelques photos des pièces concernées aident à cadrer la demande.') },
  devis: { q: fr('Que préparer pour le devis ?'), r: fr('Les plans s’il y en a, quelques photos de l’existant et vos priorités. Plus la demande est précise, plus le chiffrage poste par poste l’est aussi.') },
};
/** Une question propre à chaque métier (F2 contenu, jury final) : faits du dossier (capacités enregistrées, suivi
 * quotidien) et ouvrages visibles sur les photos des chantiers ; aucune durée, aucun prix. */
const PROPRES: Record<string, { q: string; r: string }> = {
  'construction-neuve': { q: 'Le gros œuvre seul, ou toute la maison ?', r: 'Les deux. Fondations, dalle et murs, ou la maison jusqu’aux finitions : toiture, menuiserie, carrelage, chauffage, sanitaire et électricité, avec un seul interlocuteur.' },
  renovation: { q: 'Peut-on ouvrir un mur porteur ?', r: 'Oui, l’entreprise en a déjà ouvert : poutres métalliques posées sur étais avant de toucher au mur. L’ouverture de baies fait partie de ses travaux de rénovation.' },
  extensions: { q: 'Comment l’extension rejoint-elle la maison ?', r: 'Le nouveau volume monte contre la façade existante ; l’accès du chantier et l’ouverture du mur qui reliera les pièces se décident dès le premier échange.' },
  'toiture-facade': { q: 'Toiture, isolation et façade en une fois ?', r: 'Oui : toiture plate en EPDM, isolation et bardage en bois ou en Eternit sont tous dans les travaux de l’entreprise, qui les suit comme un seul chantier.' },
  interieur: { q: 'Qui coordonne les métiers à l’intérieur ?', r: 'Une seule entreprise coordonne carrelage, sanitaire, chauffage et électricité : vous n’avez qu’un interlocuteur pour toute la pièce.' },
  exterieur: { q: 'Quels matériaux pour une allée ou une terrasse ?', r: 'Pierre bleue, pavés, grands carreaux, terrasse en bois : nos chantiers en montrent plusieurs. Le choix suit le terrain, ses niveaux et l’usage de chaque surface.' },
};
const choix: Record<string, (keyof typeof QR)[]> = {
  'construction-neuve': ['devis'], renovation: ['vivre'], extensions: ['zone'],
  'toiture-facade': ['suivi'], interieur: ['vivre'], exterieur: ['zone'],
};
export const questions = (id: string) => [...(PROPRES[id] ? [{ q: fr(PROPRES[id].q), r: fr(PROPRES[id].r) }] : []), ...(choix[id] ?? []).map((k) => QR[k])].filter((x): x is { q: string; r: string } => !!x);
/** Pièces à joindre, propres à chaque service (appel final des fiches service). */
export const PIECES: Record<string, string> = {
  'construction-neuve': 'Vos plans ou le permis, même provisoires, suffisent pour commencer.',
  renovation: 'Quelques photos du bâtiment tel qu’il est et ce que vous voulez garder suffisent pour commencer.',
  extensions: 'Une photo de la façade concernée et l’emplacement voulu suffisent pour commencer.',
  'toiture-facade': 'Des photos de la toiture et des façades, vues du sol, suffisent pour commencer.',
  interieur: 'La liste des pièces et quelques photos suffisent pour commencer.',
  exterieur: 'Des photos du terrain et les surfaces à couvrir suffisent pour commencer.',
};
/** d11-05 : appel contextualisé en tête de réalisation, par service. */
export const PROJET: Record<string, string> = {
  'construction-neuve': 'Un projet de construction ?', renovation: 'Une rénovation en vue ?', extensions: 'Un projet d’annexe ?',
  'toiture-facade': 'Une toiture ou une façade à refaire ?', interieur: 'Une pièce à aménager ?', exterieur: 'Des abords à aménager ?',
};
/** d11-06 : sous le titre d'une page service, une phrase qui dit le bénéfice ou le cas d'usage, sans reprendre un mot
 * du titre ; faits du dossier (capacités, suivi), d'exemples.json et des sujets des photos, sans promesse ajoutée. */
export const BENEFICES: Record<string, string> = {
  'construction-neuve': 'Des fondations aux murs, ou jusqu’aux finitions : une seule entreprise suit toute la maison.',
  renovation: 'Redonner vie à une grange ou à un bâtiment ancien, ouvrir une baie dans un mur porteur.',
  extensions: 'Agrandir sans déménager : le volume monte contre la maison, du terrassement au raccord avec l’existant.',
  'toiture-facade': 'Pièce froide, infiltration ou bardage fatigué : couverture EPDM, isolant et bardage se décident ensemble.',
  interieur: 'De la salle de bain au grenier, pièce par pièce, avec une seule entreprise pour tous les métiers.',
  exterieur: 'Terrasse, allée, murets ou abords de piscine : des surfaces qui suivent les niveaux de votre terrain.',
};
/** d11-06 : quand « Comprend » ne fait que redire le sous-titre (deux éléments au plus), la case devient
 * « Pour quels projets », avec des projets tirés des chantiers du service (TRAVAUX, sujets des photos). */
export const PROJETS_TYPES: Record<string, string[]> = {
  extensions: ['Annexe à toit plat', 'Annexe en brique', 'Grande baie vers le jardin', 'Garage'],
};
/** d11-04, selon le commentaire 1 de DECISIONS.md : un déroulé propre au service, tiré de ce qui se passe réellement
 * sur ses chantiers (inclus, SEQUENCES, REPERES, PROPRES). Sans matière propre au service, pas de déroulé. */
export const DEROULES: Record<string, { titre: string; texte: string }[]> = {
  'construction-neuve': [
    { titre: 'Le terrassement', texte: 'Les fouilles s’ouvrent, le terrain est nivelé et l’implantation piquetée.' },
    { titre: 'L’égouttage et la dalle', texte: 'Les évacuations sont posées, puis la dalle de béton est coulée.' },
    { titre: 'La maçonnerie', texte: 'Les murs montent en blocs, brique, pierre ou pierre bleue, ou en ossature bois.' },
  ],
  extensions: [
    { titre: 'L’élévation', texte: 'Le volume se monte à l’extérieur, contre la maison : blocs, et structure métallique pour une grande ouverture.' },
    { titre: 'Le volume fermé', texte: 'Le gros œuvre terminé, le parement habille le volume : brique, bardage bois ou panneaux.' },
    { titre: 'Le raccord', texte: 'Une fois le volume monté, le mur existant s’ouvre pour relier les nouvelles pièces à la maison.' },
  ],
  renovation: [
    { titre: 'L’existant', texte: 'État des murs, accès au chantier, ce qui se cache derrière un doublage : tout se relève avant de chiffrer.' },
    { titre: 'Les murs porteurs', texte: 'Pour ouvrir une baie, les poutres métalliques se posent sur étais avant de toucher au mur.' },
    { titre: 'L’enveloppe', texte: 'Sur un bâtiment ancien, la façade peut être isolée par l’extérieur avant de retrouver son parement en pierre.' },
  ],
  interieur: [
    { titre: 'Pièce par pièce', texte: 'On note ce que vous voulez garder, déplacer ou refaire.' },
    { titre: 'Tous les métiers', texte: 'Cloisons, carrelage, sanitaire, chauffage et électricité : chaque pièce est contrôlée avant de passer à la suivante.' },
    { titre: 'La réception', texte: 'À la fin, vous faites le tour des pièces et notez vos remarques par écrit.' },
  ],
};
