// Choix propres à « Numéro direct » : photos retenues, textes de la direction, numéro en deux groupes.
import { site, tel } from './site';
import { fr } from '../lib/fr';
import actifsBruts from './client/actifs.json';
import { grouper } from '../lib/horaires';

/** Actif brut par identifiant (le chargeur ne garde ni `nettete` ni la hauteur source ; recadrages compris). */
const parId = new Map((actifsBruts as { id: string; nettete?: unknown; largeur_max?: number | null; largeur_source?: number | null; hauteur_source?: number | null }[]).map((a) => [a.id, a]));
const brut = (p: string) => parId.get(p.split('/').pop()!.replace(/\.[a-z]+$/, ''));
export const floue = (p: string) => brut(p)?.nettete === 'floue';
/** Rapport largeur / hauteur du fichier source. */
export const ratioDe = (p: string) => { const a = brut(p); return a?.largeur_source && a?.hauteur_source ? a.largeur_source / a.hauteur_source : 4 / 3; };
/** Largeur d'affichage permise : `largeur_max`, et 300 px au plus pour une photo floue (jamais en grand format). */
// Jury final 3 : la photo floue n'est plus réduite à 300 px (vignettes perdues dans le vide) ; elle reste sous sa
// largeur_max, jamais agrandie au-delà de sa source.
export const largeurPermise = (p: string) => brut(p)?.largeur_max ?? 1600;

const ligne = site.horaires?.lignes?.[0] ?? null;
const semaine = site.horaires?.semaine ? grouper(site.horaires.semaine)[0] ?? null : null;
/** Même format que le pied de page (« 8 h – 19 h »). */
export const heuresCourtes = ligne ? `${ligne.jours.replace(/lundi au vendredi/i, 'lun.-ven.')} ${semaine?.heures ?? ligne.heures}` : '';
/** « 0479 » / « 25 26 16 » : la seule coupure permise. */
export const groupes = tel ? [tel.texte.split(/\s/)[0], tel.texte.split(/\s/).slice(1).join('\u00A0')] : [];

export const categories = [
  { nom: 'Construire', services: ['construction-neuve', 'extensions'] },
  { nom: 'Rénover', services: ['renovation', 'toiture-facade'] },
  { nom: 'Aménager', services: ['interieur', 'exterieur'] },
];
/** Photo nette montrée en tête de chaque page service (jamais une photo floue). */
export const photosServices: Record<string, string> = {
  'construction-neuve': 'photos/neuf-01.webp',
  extensions: 'photos/recadrages/annexe-02.webp',
  renovation: 'photos/recadrages/transformation-04.webp',
  'toiture-facade': 'photos/recadrages/transformation-02.webp',
  interieur: 'photos/recadrages/sanitaire-05.webp',
  exterieur: 'photos/exterieur-04.webp',
};
/** Cadre de l'accueil (survol des services) : la vue finie la plus nette de chaque service (revue b, d01-06). */
export const photosCadre: Record<string, string> = {
  ...photosServices,
  extensions: 'photos/recadrages/annexe-05.webp',
  renovation: 'photos/recadrages/transformation-03.webp',
  'toiture-facade': 'photos/recadrages/transformation-08.webp',
};
/** Page Contact : une réalisation terminée (l'annexe bardée), jamais une photo de chantier. */
export const photoContact = 'photos/recadrages/annexe-05.webp';
/** Légende du cadre d'accueil : la ligne « inclus » du service que la photo montre (jamais une autre). */
export const legendesCadre: Record<string, string> = {
  'construction-neuve': 'Maçonnerie en blocs, briques, pierre, pierre bleue',
  extensions: 'Annexes',
  renovation: 'Rénovation de grange ou de bâtiments anciens',
  interieur: 'Pose et finitions de carrelage',
  exterieur: 'Pavage et dallage',
};
/** Seconde photo des pages service (corps de « Ce que nous faisons »), nette et autre que celle du héros. */
export const photosCorps: Record<string, string> = {
  'construction-neuve': 'photos/recadrages/garage-piscine-05.webp',
  extensions: 'photos/annexe-06.webp',
  renovation: 'photos/recadrages/transformation-08.webp',
  'toiture-facade': 'photos/direct-2593.webp',
  interieur: 'photos/recadrages/direct-2592.webp',
  exterieur: 'photos/terrasse-02.webp',
};
/** Photo de l'équipe au travail (visages non reconnaissables). */
export const photoEquipe = 'photos/garage-piscine-04.webp';
/** Revue de collection : le cadre ouvre sur la photo du cahier (sanitaire-05, salle de bain sous toiture) ; neuf-01 est le héros de d04. */
// Correction collection (attribution unique des ouvertures) : retour au cahier, sanitaire-05 ; annexe-02 ouvre d14.
export const serviceAuRepos = 'interieur';
export const vedettes = ['batiment-en-pierre', 'terrasses-et-allees', 'annexe-brique-foncee', 'salle-de-bain-sous-toiture', 'garage-et-piscine', 'maison-brique-baie-cintree'];
export const couvertures: Record<string, string> = {
  'salle-de-bain-sous-toiture': 'photos/recadrages/sanitaire-08.webp',
  'terrasses-et-allees': 'photos/terrasse-03.webp',
  'maison-brique-baie-cintree': 'photos/neuf-07.webp',
  'annexe-brique-foncee': 'photos/annexe-04.webp',
  'batiment-en-pierre': 'photos/recadrages/transformation-03.webp',
  'abords-pierre-bleue': 'photos/exterieur-05.webp',
  'garage-et-piscine': 'photos/recadrages/garage-piscine-08.webp',
  'combles-amenages': 'photos/renovation-03.webp',
};
export const couverture = (slug: string, photos: string[] | null) => couvertures[slug] ?? photos?.[0] ?? null;

/** Conseils de préparation par service : matière générique du métier, sans fait sur l'entreprise. */
export const reperes: Record<string, { titre: string; texte: string[] }> = {
  'construction-neuve': { titre: fr('Avant de nous appeler'), texte: [
    fr('Dites-nous où en est votre terrain et ce que vos plans prévoient. Un permis, un croquis ou une simple idée de surface suffisent pour entamer la discussion.'),
    fr('Précisez aussi la matière que vous imaginez : blocs, briques, pierre ou ossature bois. Nous parlerons des fondations et de l’égouttage dès le premier échange.')] },
  renovation: { titre: fr('Pour préparer un bâtiment ancien'), texte: [
    fr('Quelques photos des façades, des planchers et des murs que vous voulez ouvrir aident à cerner les travaux. L’âge approximatif de la maison est utile aussi.'),
    fr('Une ouverture de baie demande de savoir ce que porte le mur : signalez-nous les étages et la toiture qui reposent dessus.')] },
  extensions: { titre: fr('Pour préparer une annexe'), texte: [
    fr('Indiquez l’usage de la pièce en plus, sa place par rapport à la maison et l’accès au jardin pour les matériaux.'),
    fr('Pour un garage, précisez le nombre de véhicules et l’accès depuis la rue. Le permis éventuel se vérifie auprès de votre commune.')] },
  'toiture-facade': { titre: fr('Pour préparer la toiture ou la façade'), texte: [
    fr('Décrivez ce qui vous gêne : une infiltration, une pièce froide, un bardage fatigué. Une photo depuis le jardin montre souvent l’essentiel.'),
    fr('Dites-nous si la toiture est plate ou en pente et si l’intérieur est déjà habité : cela change l’ordre des travaux.')] },
  interieur: { titre: fr('Pour préparer l’intérieur'), texte: [
    fr('Listez les pièces concernées et ce que vous gardez. Pour une salle de bain, la place des arrivées d’eau et des évacuations compte beaucoup.'),
    fr('Sous les toits, mesurez la hauteur disponible sous les poutres : elle décide de l’emplacement d’une douche ou d’une baignoire.')] },
  exterieur: { titre: fr('Pour préparer les abords'), texte: [
    fr('Indiquez la surface approximative, la pente du terrain et l’usage prévu : passage à pied, voiture ou terrasse.'),
    fr('La matière se choisit ensemble : pierre, klinkers ou bois. Une photo de la façade aide à accorder les teintes.'),
    fr('Pour une plage de piscine ou un carport, signalez aussi l’accès depuis la rue et ce qui occupe déjà le terrain : bassin, haies, regards d’égouttage.')] },
};

/** Ce que les textes et les photos de chaque chantier montrent. */
export const travaux: Record<string, string[]> = {
  'annexe-bois-terrasse': ['Volume à toit plat', 'Bardage en bois et panneaux gris', 'Baies coulissantes', 'Terrasse en grands carreaux clairs'],
  'annexe-brique-foncee': ['Gros œuvre en blocs', 'Structure métallique', 'Baie courbe', 'Parement en brique foncée'],
  'maison-brique-baie-cintree': ['Pignons en blocs', 'Façades en brique', 'Arche coffrée et armée', 'Porte d’entrée encadrée de pierre bleue'],
  'batiment-en-pierre': ['Isolation de la façade', 'Parement en pierre', 'Pignon vitré avec oculus', 'Porte en bois'],
  'abords-pierre-bleue': ['Muret et pavage côté rue', 'Perron et marches en pierre bleue', 'Pavage devant le garage'],
  'salle-de-bain-sous-toiture': ['Douche carrelée avec bande de mosaïque', 'Baignoire sous la pente', 'Meuble vasque en bois'],
  'combles-amenages': ['Palier et salle de bain à double vasque', 'Plaques de plâtre sous la pente', 'Fenêtres de toit et poutre apparente', 'Murs enduits et parquet posé'],
  'garage-et-piscine': ['Terrassement et fouilles', 'Fondations coffrées et ferraillées', 'Dalle de béton et attentes d’évacuation', 'Élévation en blocs et brique', 'Plage de piscine en grands carreaux clairs'],
  'terrasses-et-allees': ['Terrasse en bois composite sur deux niveaux', 'Terrasse en grandes dalles grises', 'Mur en gabions et claustra', 'Allées et marches en pierre bleue'],
};
/** Chantiers dont les photos racontent une progression vérifiée (cadre collant). */
export const sequences: Record<string, { titre: string; texte: string; photo: string }[]> = {
  'batiment-en-pierre': [
    { titre: 'La grange avant les travaux', texte: 'Une grange en pierre et en brique, entourée d’un jardin en friche.', photo: 'photos/recadrages/transformation-01.webp' },
    { titre: 'L’isolation de la façade', texte: 'La façade reçoit son isolation avant le parement en pierre.', photo: 'photos/recadrages/transformation-02.webp' },
    { titre: 'Le pignon ouvert et vitré', texte: 'Le pignon s’ouvre sur une grande surface vitrée et un oculus, avec une porte en bois pour entrer.', photo: 'photos/recadrages/transformation-03.webp' },
  ],
  'maison-brique-baie-cintree': [
    { titre: 'L’arche coffrée et armée', texte: 'Coffrage et armature préparent la grande arche avant sa baie.', photo: 'photos/neuf-04.webp' },
    { titre: 'La baie cintrée en place', texte: 'La baie prend place dans l’arche en brique.', photo: 'photos/neuf-01.webp' },
    { titre: 'L’entrée en pierre bleue', texte: 'La porte d’entrée double reçoit son encadrement de pierre bleue.', photo: 'photos/neuf-03.webp' },
  ],
  'annexe-brique-foncee': [
    { titre: 'La structure contre la maison', texte: 'Le chantier commence par la structure : des murs en blocs et une ossature métallique.', photo: 'photos/annexe-07.webp' },
    { titre: 'Le portique et la baie courbe', texte: 'Un portique métallique et des étais tiennent la baie courbe réservée dans la maçonnerie.', photo: 'photos/annexe-06.webp' },
    { titre: 'La brique foncée', texte: 'La brique foncée habille ensuite les volumes, ouverts sur le jardin avant la pose des menuiseries.', photo: 'photos/recadrages/annexe-02.webp' },
  ],
};

/** Récit propre à chaque chantier, limité à ce que ses textes et photos montrent. */
export const recits: Record<string, string> = {
  'annexe-bois-terrasse': 'Le volume ajouté garde un toit plat et mêle deux peaux : des lames de bois et des panneaux gris. De larges baies coulissantes mènent à une terrasse en grands carreaux clairs, de plain-pied avec la nouvelle pièce.',
  'annexe-brique-foncee': 'Le chantier commence par la structure : un portique métallique, des murs en blocs et des étais, avec une baie courbe réservée dans la maçonnerie.',
  'maison-brique-baie-cintree': 'Les pignons montent en blocs, la façade en brique suit sous échafaudage. La grande arche se prépare avec un coffrage et une armature avant de recevoir sa baie. La porte d’entrée double est encadrée de pierre bleue et le pignon accueille la porte du garage.',
  'batiment-en-pierre': 'Au départ, une grange en pierre et en brique entourée d’un jardin en friche. La façade reçoit son isolation, puis le pignon s’ouvre sur une grande surface vitrée et un oculus, avec une porte en bois pour entrer.',
  'abords-pierre-bleue': 'Côté rue, un muret en blocs noirs, des jardinières et une allée pavée avec son caniveau à grille. Devant la maison, un perron et des marches en pierre bleue rejoignent la porte en bois, et le même pavage se prolonge jusqu’à la porte du garage.',
  'salle-de-bain-sous-toiture': 'La pente du toit commande le plan : la baignoire se glisse sous la partie basse, avec un tablier en carrelage noir et mosaïque. La douche reprend les mêmes teintes, et un meuble vasque en chêne suspendu apporte la chaleur du bois sous les poutres et les fenêtres de toit.',
  'combles-amenages': 'L’étage sous toiture devient habitable : un palier dessert les pièces, une salle de bain reçoit une double vasque, et une pièce sous la pente s’éclaire par une fenêtre de toit, sous une poutre laissée apparente. Murs enduits et parquet finissent l’ensemble.',
  'garage-et-piscine': 'Deux ouvrages sur le même terrain : un garage neuf et un bassin, avec les abords qui les relient. Terrassement, fondations coffrées et ferraillées, dalle de béton et élévation en blocs et brique précèdent la plage de la piscine, en grands carreaux clairs bordés d’un muret en pierre.',
  'terrasses-et-allees': 'Deux terrasses, deux matières : du bois composite sur deux niveaux devant la maison, puis de grandes dalles grises bordées d’un mur en gabions, d’un claustra et d’un portail en bois. Une pergola à lames abrite la table, et des allées et des marches en pierre bleue relient le tout au jardin.',
};

/** Matière d'exemples.json (formulée sans rien ajouter de ce qu'elle interdit), une réponse par sujet. */
const Q = {
  visite: fr('Avant de chiffrer, il faut connaître la maison : l’état des murs, l’accès au chantier, ce qui se trouve derrière un doublage. Décrivez ce que vous voulez changer et joignez quelques photos : la liste des travaux n’en sera que plus claire.'),
  fin: fr('À la fin d’un chantier, faites le tour des pièces et des façades et notez par écrit vos remarques avant de considérer les travaux comme terminés.'),
  permis: { q: fr('Faut-il un permis ?'), r: fr('Cela dépend des travaux : le service urbanisme de votre commune vous dit si un permis est nécessaire.') },
  demande: { q: fr('Que joindre à la demande ?'), r: fr('Les plans s’il y en a, quelques photos de l’existant et vos priorités. Plus la demande est précise, plus le chiffrage poste par poste peut l’être aussi.') },
  tva: { q: fr('Que noter avant de rénover ?'), r: fr('Avant une rénovation, notez ce que vous voulez garder, ce qui doit changer et ce qui vous gêne aujourd’hui. Quelques photos des pièces concernées aident à cadrer la demande.') },
  rester: { q: fr('Peut-on rester chez soi pendant les travaux ?'), r: fr('Cela dépend du chantier : une annexe se monte souvent à l’extérieur avant d’ouvrir le mur existant, ce qui limite la gêne. La question se règle au moment de préparer le chantier.') },
};
/** Questions propres à chaque service (deux au plus, page service). */
export const questionsService: Record<string, { q: string; r: string }[]> = {
  'construction-neuve': [Q.permis, Q.demande],
  renovation: [Q.tva],
  extensions: [Q.rester, Q.permis],
  'toiture-facade': [Q.demande],
  interieur: [Q.demande],
  exterieur: [Q.demande],
};
/** Une seule question par fiche de chantier, choisie par service (la ligne commune permise). */
export const questionFiche: Record<string, { q: string; r: string }> = {
  'construction-neuve': Q.permis, renovation: Q.tva, extensions: Q.rester,
  'toiture-facade': Q.demande, interieur: Q.demande, exterieur: Q.demande,
};
/** Déroulé des pages service : la méthode du client, prolongée par la visite et le tour de fin. */
export const etapesPage = (site.methode ?? []).map((m) => ({
  ...m,
  texte: m.titre === 'Échange' ? fr(`${m.texte ?? ''} ${Q.visite}`.trim()) : m.titre === 'Chantier' ? fr(`${m.texte ?? ''} ${Q.fin}`.trim()) : m.texte,
}));
/** Jury final 3 : Devis et Chantier propres à chaque service (méthode du client + inclus du service, rien d'autre). */
const portee: Record<string, [string, string]> = {
  'construction-neuve': ['du terrassement à la maçonnerie', 'des fondations à l’élévation des murs'],
  extensions: ['pour l’annexe comme pour le garage', 'de la dalle de l’annexe ou du garage à sa finition'],
  renovation: ['de l’ouverture d’une baie à la transformation d’une grange', 'dans la grange ou le bâtiment ancien'],
  'toiture-facade': ['pour la toiture plate en EPDM, l’isolation ou le bardage', 'de l’isolation au bardage'],
  interieur: ['du carrelage aux cloisons et faux plafonds', 'de l’isolation des murs et des sols aux finitions de la salle de bain'],
  exterieur: ['du pavage aux murets et aux abords de piscine', 'de la terrasse au carport'],
};
export const etapesService = (id: string) => etapesPage.map((m) => {
  const p = portee[id];
  if (!p) return m;
  if (m.titre === 'Devis') return { ...m, texte: fr(`Un devis gratuit, clair et détaillé, ${p[0]}.`) };
  if (m.titre === 'Chantier') return { ...m, texte: fr(`Eric Depasse est présent chaque jour sur le chantier, ${p[1]} : un travail contrôlé et validé étape après étape.`) };
  return m;
});
/** Légende d'une vue de fiche : rang, état, sujet (une autre information que les légendes de l'accueil). */
export const legende = (p: string, i: number, n: number) => {
  const a = site.actifs[p];
  const etat = a?.phase === 'fini' ? 'ouvrage fini' : a?.phase === 'en_cours' ? 'en cours de chantier' : null;
  return { rang: etat ? fr(etat.replace(/^./, (c) => c.toUpperCase())) : null, sujet: a?.sujet ? fr(a.sujet.replace(/\s*\([^)]*\)/g, '')) : null };
};
