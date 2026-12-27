// Matière propre aux pages intérieures du gabarit d10 (phase 2b). Tout vient des données du client :
// - travaux : relevés dans le texte de la réalisation et les sujets de ses photos (actifs.json), jamais au-delà ;
// - déroulé : intitulés de `methode`, phrases reprises de `exemples.json` (préparer sa demande, préparation du
//   chantier) et de la FAQ, pour ne pas recopier l'accueil ;
// - questions : FAQ générale et `exemples.json` (usage faq ou conseil), deux au plus par service, sans ajout.
import { site } from './site';
import { fondateur } from './metier';
import actifsBruts from './client/actifs.json';
import type { Etape, QR, Realisation } from './types';
import { fr } from '../lib/fr';

/** Photos floues (nettete lue dans actifs.json brut : le chargeur ne la transmet pas). */
const floues = new Set((actifsBruts as { fichier?: string; nettete?: unknown }[]).filter((a) => a.nettete === 'floue').map((a) => String(a.fichier).split('/').pop()));
export const estFloue = (src: string) => floues.has(src.split('/').pop());

/** Photos d'une fiche : nettes d'abord (ordre des données, vue la plus aboutie en tête) ; les floues seulement s'il reste moins de deux nettes. */
export function photosFiche(r: Realisation): string[] {
  const toutes = r.photos ?? [];
  const nettes = toutes.filter((p) => !estFloue(p));
  const liste = nettes.length >= 2 ? nettes : [...nettes, ...toutes.filter((p) => estFloue(p))];
  // Tête de fiche choisie quand la première vue ne montre pas l'ouvrage (terrasses : la table et la pergola, pas le portail).
  const tete = TETE[r.slug];
  return tete && liste.includes(tete) ? [tete, ...liste.filter((x) => x !== tete)] : liste;
}
const TETE: Record<string, string> = { 'terrasses-et-allees': 'photos/terrasse-03.webp', 'combles-amenages': 'photos/renovation-01.webp' };

/** Progression d'un chantier (R5, Sequence.astro) : photos du dossier dans l'ordre du chantier, une annotation par
 *  étape tirée du sujet de la photo (jamais un libellé mécanique). Seulement pour les chantiers suivis en phases. */
const ETAPES: Record<string, [string, string, string][]> = {
  'garage-et-piscine': [
    ['photos/recadrages/garage-piscine-05.webp', 'Terrassement', 'Les fouilles sont ouvertes contre la maison : le garage s’y adosse.'],
    ['photos/garage-piscine-04.webp', 'Fondations', 'Coffrage et ferraillage des fondations, à deux sur le chantier.'],
    ['photos/recadrages/garage-piscine-06.webp', 'Dalle', 'La dalle de béton est coulée avec les attentes d’évacuation.'],
    ['photos/recadrages/garage-piscine-07.webp', 'Élévation', 'Les murs du garage montent en blocs contre la maison.'],
    ['photos/recadrages/garage-piscine-08.webp', 'Piscine et plage', 'La piscine enterrée reçoit sa plage en grands carreaux clairs et son muret en pierre.'],
  ],
  'annexe-brique-foncee': [
    ['photos/annexe-07.webp', 'Gros œuvre', 'Les blocs montent contre la maison, la structure métallique porte les grandes ouvertures.'],
    ['photos/annexe-06.webp', 'Ossature', 'Ossature métallique et blocs : la baie courbe prend sa forme.'],
    ['photos/recadrages/annexe-02.webp', 'Parement', 'La brique foncée habille le volume, les ouvertures donnent sur le jardin.'],
    ['photos/annexe-03.webp', 'Volume d’angle', 'L’annexe se referme en U sur un volume d’angle.'],
    ['photos/annexe-04.webp', 'Côté jardin', 'L’annexe en brique foncée vue depuis le jardin.'],
  ],
  'maison-brique-baie-cintree': [
    ['photos/neuf-04.webp', 'L’arche', 'La grande arche est coffrée et armée avant le bétonnage.'],
    ['photos/neuf-01.webp', 'La baie cintrée', 'Les façades en brique rouge-brun encadrent la baie cintrée.'],
    ['photos/neuf-03.webp', 'L’entrée', 'La porte d’entrée double s’inscrit dans un encadrement en pierre bleue.'],
    ['photos/neuf-07.webp', 'Les baies en retrait', 'Les baies sont posées en retrait sous un porte-à-faux.'],
    ['photos/neuf-02.webp', 'Le pignon', 'Le pignon reçoit la porte de garage sectionnelle.'],
  ],
  'batiment-en-pierre': [
    ['photos/recadrages/transformation-01.webp', 'Avant travaux', 'Une ancienne grange en pierre et brique, le jardin en friche.'],
    ['photos/recadrages/transformation-02.webp', 'Isolation de la façade', 'La façade est isolée par l’extérieur, à deux sur l’échafaudage.'],
    ['photos/recadrages/transformation-03.webp', 'Parement et pignon vitré', 'Le parement en pierre revient, le pignon s’ouvre par un vitrage et un oculus.'],
  ],
  'annexe-bois-terrasse': [
    ['photos/annexe-01.webp', 'Le volume', 'La structure à toit plat et le bardage bois sont posés, les panneaux gris aussi ; les châssis ne le sont pas encore.'],
    ['photos/recadrages/annexe-05.webp', 'Les baies et la terrasse', 'Les baies coulissantes ouvrent l’annexe sur une terrasse en grands carreaux clairs.'],
    ['photos/annexe-08.webp', 'Les finitions', 'Sous-face et angles du bardage en bois clair.'],
  ],
};
export const etapesFiche = (slug: string) => (ETAPES[slug] ?? []).map(([photo, titre, texte]) => ({ photo, titre: fr(titre), texte: fr(texte) }));

export const travaux: Record<string, string[]> = Object.fromEntries(Object.entries({
  'annexe-bois-terrasse': ['Volume à toit plat', 'Bardage bois et panneaux gris', 'Baies coulissantes vers la terrasse', 'Terrasse en grands carreaux clairs', 'Sous-face et angles en bois clair'],
  'annexe-brique-foncee': ['Élévation en blocs contre la maison', 'Portique et structure métallique', 'Baie courbe', 'Parement en brique foncée', 'Annexe en U avec un volume d’angle'],
  'maison-brique-baie-cintree': ['Pignons en blocs', 'Façades en brique rouge-brun', 'Arche coffrée et armée pour la baie cintrée', 'Porte d’entrée double encadrée de pierre bleue', 'Baies en retrait sous un porte-à-faux', 'Pignon avec porte de garage sectionnelle'],
  'batiment-en-pierre': ['Transformation d’une ancienne grange en pierre et brique', 'Isolation de la façade', 'Parement en pierre', 'Pignon vitré et oculus', 'Porte en bois'],
  'abords-pierre-bleue': ['Muret en blocs noirs et jardinières côté rue', 'Allée pavée avec caniveau à grille', 'Perron, marches et palier en pierre bleue', 'Pavage en pierre bleue devant le garage'],
  'salle-de-bain-sous-toiture': ['Douche carrelée de noir, bande de mosaïque', 'Baignoire sous pente, tablier carrelé', 'Meuble vasque en chêne suspendu', 'Pièce éclairée par des fenêtres de toit'],
  'garage-et-piscine': ['Terrassement et fouilles contre la maison', 'Fondations coffrées et ferraillées', 'Dalle de béton avec attentes d’évacuation', 'Élévation du garage en blocs et brique', 'Piscine enterrée, plage en grands carreaux clairs et muret en pierre'],
  'terrasses-et-allees': ['Terrasse en bois composite sur deux niveaux', 'Terrasse en grandes dalles grises', 'Mur en gabions, claustra et portail en bois', 'Allées et marches en pierre bleue entre murets'],
  'combles-amenages': ['Pièces sous combles avec fenêtres de toit', 'Murs enduits et plaques de plâtre', 'Parquet stratifié posé', 'Palier ouvrant sur une salle de bain à double vasque'],
}).map(([k, v]) => [k, v.map((t) => fr(t))]));

const TEXTES_ETAPES = [
  'Décrivez ce que vous voulez changer et joignez quelques photos : la liste des travaux n’en sera que plus claire.',
  'Plus la demande est précise, plus le chiffrage poste par poste peut l’être aussi.',
  `Avant l’ouverture du chantier, mieux vaut avoir arrêté l’ordre des travaux et les pièces qui doivent rester utilisables ; ${fondateur?.nom ?? 'le responsable'} est ensuite présent chaque jour sur place.`,
];
/** Déroulé des pages intérieures : mêmes étapes que l'accueil, autres phrases. */
export const etapesPages: Etape[] | null = site.methode?.map((e, i) => ({ ...e, texte: TEXTES_ETAPES[i] ? fr(TEXTES_ETAPES[i]) : e.texte })) ?? null;
/** Révision 2 (F2) : déroulé propre à chaque service. Seule la phrase de l'étape « Devis » change : elle nomme les postes
 *  du service (ses `inclus`, jamais au-delà) ; les deux autres phrases restent celles des données. */
const POSTES: Record<string, string> = {
  'construction-neuve': 'Le chiffrage suit les postes du gros œuvre : terrassement, égouttage, dalle, maçonnerie ou ossature bois.',
  extensions: 'Le chiffrage suit les postes de l’ouvrage : fondations, élévation, toiture et raccord au mur de la maison.',
  'toiture-facade': 'Le chiffrage suit les postes de l’enveloppe : couverture EPDM, isolation, bardage bois ou Eternit.',
  exterieur: 'Le chiffrage suit les postes des abords : pavage ou dallage, terrasse, murets, gabions.',
  renovation: 'Le chiffrage suit les postes de la transformation : ce qui reste, ce qui s’ouvre, ce qui se refait.',
  interieur: 'Le chiffrage suit les postes de la pièce : cloisons, isolation, carrelage, sanitaires.',
};
// Révision final2 (F2) : l'étape « Échange » nomme aussi ce qu'il faut décrire pour CE service (matière de
// exemples.json « visite-sur-place » : état des murs, accès au chantier, ce qui se trouve derrière un doublage).
const ECHANGE: Record<string, string> = {
  'construction-neuve': 'Joignez vos plans s’il y en a et décrivez le terrain : l’accès au chantier compte dans la liste des travaux.',
  extensions: 'Décrivez le volume voulu et joignez quelques photos du mur de la maison contre lequel il viendra.',
  'toiture-facade': 'Décrivez l’état de la toiture et des murs, photos à l’appui : c’est ce qui fixe la liste des travaux.',
  exterieur: 'Décrivez les abords à refaire et l’accès au chantier ; quelques photos suffisent pour commencer.',
  renovation: 'Décrivez ce que vous voulez transformer et joignez quelques photos : l’état des murs compte avant de chiffrer.',
  interieur: 'Décrivez les pièces concernées et, si vous le savez, ce qui se trouve derrière un doublage ; joignez quelques photos.',
};
export const etapesService = (id: string): Etape[] | null =>
  etapesPages?.map((e, i) => (i === 1 && POSTES[id] ? { ...e, texte: fr(POSTES[id]) } : i === 0 && ECHANGE[id] ? { ...e, texte: fr(ECHANGE[id]) } : e)) ?? null;

/** Conseil de préparation (exemples.json, usage conseil), pour les appels de fin de page. */
export const conseilDemande = fr('Pour une demande utile, rassemblez les plans s’il y en a, quelques photos de l’existant et vos priorités.');

const faq = (debut: string) => site.faq?.find((x) => x.q.startsWith(debut)) ?? null;
const FIN: QR = { q: 'Que faire à la fin du chantier ?', r: 'À la fin d’un chantier, faites le tour des pièces et des façades et notez par écrit vos remarques avant de considérer les travaux comme terminés.' };
const RESTER: QR = { q: 'Peut-on rester chez soi pendant les travaux ?', r: 'Une annexe se monte souvent à l’extérieur avant d’ouvrir le mur existant, ce qui limite la gêne pour ceux qui restent dans la maison.' };
const TVA: QR = { q: 'Que noter avant de rénover ?', r: 'Avant une rénovation, notez ce que vous voulez garder, ce qui doit changer et ce qui vous gêne aujourd’hui. Quelques photos des pièces concernées aident à cadrer la demande.' };
const QUI = faq('Qui suit');
const OU = faq('Où intervenez');
const brut: Record<string, (QR | null)[]> = {
  'construction-neuve': [QUI, OU],
  extensions: [RESTER, QUI],
  'toiture-facade': [OU, QUI],
  renovation: [TVA, FIN],
  interieur: [FIN, OU],
  exterieur: [QUI, OU],
};
export const questionsService = (id: string): QR[] => (brut[id] ?? []).filter((x): x is QR => !!x).slice(0, 2).map((x) => ({ q: fr(x.q), r: fr(x.r) }));

// Travaux par service (page service et index /services/, révision final3 : mêmes listes partout).
export const INCLUS: Record<string, string[]> = {
  extensions: ['Annexes en blocs et parement de brique, ou bardées de bois, à toit plat', 'Grandes baies et portiques en structure métallique', 'Garages adossés à la maison, des fondations à l’élévation'],
};

/** d10-02 + commentaire 1 (27/12/2026) : plus de déroulé générique « Échange · Devis · Chantier » sur les pages service.
 *  La section garde seulement ce qui est propre au service : ce qu'il faut décrire (ECHANGE) et les postes que suit le
 *  chiffrage (POSTES, tirés des `inclus`). Sans matière propre : null (la page garde son bloc d'appel final). */
export const preparationService = (id: string): { decrire: string; chiffrer: string } | null =>
  ECHANGE[id] && POSTES[id] ? { decrire: fr(ECHANGE[id]), chiffrer: fr(POSTES[id]) } : null;
