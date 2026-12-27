// Matière propre aux pages intérieures (phase 2b) : contexte et travaux de chaque réalisation, tirés de son texte et des
// sujets d'actifs.json ; pour chaque service, une présentation tirée de ses `inclus`, la capacité enregistrée à la BCE
// (garanties de donnees.json) et les questions tirées d'exemples.json. Rien d'autre : aucune commune, année ni durée.
import { fr } from '../lib/fr';
import { p } from './chemin';
import actifs from './client/actifs.json';
import exemples from './client/exemples.json';

/** Photos floues (nettete « floue » dans actifs.json brut : le chargeur ne transmet pas le champ). */
export const FLOUES = new Set((actifs as { fichier: string; nettete: unknown }[]).filter((a) => a.nettete === 'floue').map((a) => a.fichier));

/** Photos sous-exposées (luminance moyenne mesurée 74-107 sur 255) : éclaircies à l'affichage, sans changer le fichier. */
const SOMBRES: Record<string, number> = { 'renovation-03': 1.4, 'renovation-05': 1.4, 'renovation-01': 1.18, 'transformation-02': 1.12, 'transformation-03': 1.12, 'neuf-08': 1.1 };
export const ECLAT: Record<string, number> = Object.fromEntries(Object.entries(SOMBRES).flatMap(([n, v]) => [[p(n), v], [`photos/${n}.webp`, v]]));
type Brut = { fichier: string; nettete: unknown; cadre: string; largeur_max: number; largeur_source: number };
/** Largeur d'affichage maximale d'une photo : largeur_max, 360 px si floue, 240 px si exclue du grand format. */
export function plafond(src: string | null | undefined): number {
  const nom = src?.split('/').pop();
  const a = (actifs as Brut[]).find((x) => x.fichier.split('/').pop() === nom);
  if (!a) return 1200;
  return Math.min(a.largeur_max ?? 1200, a.largeur_source ?? 1200, a.nettete === 'floue' ? 360 : 1200, a.cadre === 'exclure_grand_format' ? 240 : 1200);
}

/** Largeur maximale d'une case 4:3 en `cover` sans agrandir la photo au-delà de son plafond (ratio lu dans actifs.json brut). */
export function largeurCase(src: string | null | undefined): number {
  const nom = src?.split('/').pop();
  const a = (actifs as (Brut & { hauteur_source?: number })[]).find((x) => x.fichier.split('/').pop() === nom);
  const ratio = a?.largeur_source && a?.hauteur_source ? a.largeur_source / a.hauteur_source : 4 / 3;
  return Math.floor(plafond(src) * Math.min(1, 4 / 3 / ratio));
}

/** Rapport largeur / hauteur du fichier source (actifs.json brut) ; 4:3 par défaut. */
export function ratioDe(src: string | null | undefined): number {
  const nom = src?.split('/').pop();
  const a = (actifs as (Brut & { hauteur_source?: number })[]).find((x) => x.fichier.split('/').pop() === nom);
  return a?.largeur_source && a?.hauteur_source ? a.largeur_source / a.hauteur_source : 4 / 3;
}

const ex = (id: string) => fr((exemples as { id: string; matiere: string }[]).find((x) => x.id === id)?.matiere ?? '');

export interface Travail { texte: string; service?: string }
export interface Conseil { titre: string; texte: string }
/** `vignette` : photo de tête bornée à son plafond quand la couverture ne tient pas en grand (révision finale, F1 « sans photo au premier écran »). */
export interface Fiche { contexte: string; travaux: Travail[]; conseil: Conseil; couverture?: string; vignette?: string; duo?: string }

const t = (texte: string, service?: string): Travail => ({ texte: fr(texte), service });
const c = (titre: string, id: string): Conseil => ({ titre: fr(titre), texte: ex(id) });

const RESTER = c('Rester chez soi pendant les travaux ?', 'vivre-pendant-les-travaux');
const PREPARER = c('Avant d’ouvrir le chantier', 'preparation-chantier');

export const FICHES: Record<string, Fiche> = {
  'annexe-bois-terrasse': {
    contexte: fr('Un volume à toit plat, ajouté à la maison. Le bardage en bois et les panneaux gris se répondent sur la façade, et des baies coulissantes ouvrent la pièce sur une terrasse en grands carreaux clairs. À l’angle, la sous-face en bois clair finit le toit plat.'),
    travaux: [t('Volume neuf à toit plat', 'extensions'), t('Bardage en bois et panneaux gris', 'toiture-facade'), t('Sous-face en bois clair à l’angle', 'toiture-facade'), t('Baies coulissantes vers la terrasse'), t('Terrasse en grands carreaux clairs', 'exterieur')],
    conseil: RESTER,
  },
  'annexe-brique-foncee': {
    contexte: fr('Une annexe en U, montée contre la maison en blocs autour d’une structure métallique qui porte les grandes ouvertures. Une brique foncée habille ensuite le gros œuvre, avant la pose des menuiseries.'),
    travaux: [t('Fouilles et élévation des murs en blocs', 'construction-neuve'), t('Portique en acier pour les grandes baies', 'extensions'), t('Parement en brique foncée', 'construction-neuve'), t('Volume d’angle ouvert sur le jardin', 'extensions'), t('Ouvertures prêtes pour les menuiseries')],
    conseil: RESTER,
  },
  'maison-brique-baie-cintree': {
    contexte: fr('Une maison neuve en brique rouge-brun, dont la façade se dessine autour d’une grande baie cintrée. L’arche a été coffrée et armée depuis l’échafaudage, avant la pose des menuiseries.'),
    travaux: [t('Pignons en blocs et façades en brique', 'construction-neuve'), t('Arche en brique coffrée et armée', 'construction-neuve'), t('Entrée encadrée de pierre bleue', 'construction-neuve'), t('Baies vitrées en retrait sous un porte-à-faux'), t('Pignon du garage et porte sectionnelle')],
    conseil: PREPARER,
    couverture: 'photos/neuf-01.webp',
  },
  'batiment-en-pierre': {
    contexte: fr('Au départ, une ancienne grange en pierre et en brique. Sa façade a d’abord reçu une isolation, puis un parement en pierre ; un pignon vitré, un oculus et une porte en bois l’ouvrent aujourd’hui. Les abords, encore en terre, restent à aménager autour du bâtiment.'),
    travaux: [t('Isolation de la façade', 'toiture-facade'), t('Parement en pierre', 'renovation'), t('Pignon vitré et oculus', 'renovation'), t('Porte d’entrée en bois', 'renovation')],
    conseil: c('Avant une rénovation', 'tva-renovation'),
    vignette: p('transformation-03'),
  },
  'abords-pierre-bleue': {
    contexte: fr('Côté rue comme devant l’entrée, les abords d’une maison en moellons repris en pierre bleue. Muret, jardinières, allée pavée, perron et accès du garage forment un même ensemble. Partout, la pierre bleue fait le lien entre la rue, la porte en bois et le garage.'),
    travaux: [t('Allée pavée avec caniveau à grille', 'exterieur'), t('Muret en blocs noirs et jardinières', 'exterieur'), t('Perron, marches et palier en pierre bleue', 'exterieur'), t('Pavage en pierre bleue devant le garage', 'exterieur')],
    conseil: c('Avant de chiffrer', 'visite-sur-place'),
  },
  'salle-de-bain-sous-toiture': {
    contexte: fr('Une salle de bain logée sous la pente du toit, éclairée par des fenêtres de toit. Le carrelage noir et une bande de mosaïque relient la douche et le tablier de la baignoire ; un meuble vasque en chêne, suspendu, complète la pièce.'),
    travaux: [t('Douche carrelée de noir, bande de mosaïque', 'interieur'), t('Baignoire sous pente et tablier carrelé', 'interieur'), t('Meuble vasque en chêne suspendu', 'interieur'), t('Pose du carrelage et finitions', 'interieur')],
    conseil: c('À la fin des travaux', 'fin-de-chantier'),
  },
  'garage-et-piscine': {
    contexte: fr('Un garage et une piscine construits à côté d’une maison existante, des premières fouilles jusqu’à la plage du bassin. Fondations, dalle de béton et murs en blocs sont faits sur place par l’équipe.'),
    travaux: [t('Terrassement et implantation', 'construction-neuve'), t('Fondations et dalle de béton', 'construction-neuve'), t('Murs du garage en blocs', 'construction-neuve'), t('Plage de piscine et muret en pierre', 'exterieur')],
    conseil: PREPARER,
    couverture: p('garage-piscine-08'),
  },
  'terrasses-et-allees': {
    contexte: fr('Plusieurs extérieurs réunis : des terrasses en bois composite ou en dalles, un mur en gabions et des allées en pierre bleue. Sous l’escalier et l’allée, une membrane drainante est posée avant la pierre.'),
    travaux: [t('Terrasse en grandes dalles grises', 'exterieur'), t('Mur en gabions, claustra et portail en bois', 'exterieur'), t('Terrasse dallée sous une pergola à lames', 'exterieur'), t('Escaliers et allées en pierre bleue', 'exterieur')],
    conseil: c('Préparer sa demande', 'preparer-sa-demande'),
  },
  'combles-amenages': {
    contexte: fr('Des combles devenus des pièces, éclairées par des fenêtres de toit, la poutre ancienne laissée apparente. Dans une pièce, les murs sont enduits et le parquet stratifié posé ; dans la sous-pente, les plaques de plâtre et la chape attendent encore leur finition. Un palier les dessert et ouvre sur une salle de bain à double vasque.'),
    travaux: [t('Aménagement du grenier', 'interieur'), t('Plaques de plâtre et enduit', 'interieur'), t('Parquet stratifié posé', 'interieur'), t('Fenêtres de toit autour de la poutre', 'interieur')],
    conseil: c('À la fin du chantier', 'fin-de-chantier'),
    vignette: p('renovation-03'),
    duo: p('renovation-01'),
  },
};

export interface QR { q: string; r: string }
export interface PageService { intro: string; capacite: string; preuves: Record<string, string>; questions: QR[]; chantier?: string }
const q = (question: string, id: string): QR => ({ q: fr(question), r: ex(id) });
const VISITE = q('Que préciser avant le chiffrage ?', 'visite-sur-place');

/** preuves : ligne d'`inclus` → slug de la réalisation où ce travail se voit. */
export const SERVICES: Record<string, PageService> = {
  'construction-neuve': {
    chantier: fr('Le terrain d’abord : terrassement, égouttage, puis la dalle. Les murs montent ensuite en blocs, en brique ou en pierre, jusqu’à la toiture.'),
    intro: fr('Une maison, un garage ou un volume à monter depuis le terrain : terrassement, égouttage, dalle, puis murs en blocs, en brique ou en pierre. L’ossature en bois est l’autre voie pour la structure.'),
    capacite: 'gros œuvre',
    preuves: { 'Terrassement de petite envergure, nivellement': 'garage-et-piscine', 'Dalle en béton': 'garage-et-piscine', 'Maçonnerie en blocs, briques, pierre, pierre bleue': 'maison-brique-baie-cintree' },
    questions: [q('Que régler avant le chantier ?', 'preparation-chantier')],
  },
  renovation: {
    chantier: fr('On part de l’existant : ouvertures et reprises dans les murs d’abord, puis l’isolation, les parements et les finitions.'),
    intro: fr('Redonner un usage à une grange ou à un bâtiment ancien, ouvrir une baie dans un mur existant, revoir l’organisation d’une maison : la transformation part de ce qui est déjà construit.'),
    capacite: 'entreprise générale',
    preuves: { 'Rénovation de grange ou de bâtiments anciens': 'batiment-en-pierre', 'Transformations et aménagements': 'combles-amenages' },
    questions: [VISITE, q('Que noter avant de rénover ?', 'tva-renovation')],
  },
  extensions: {
    chantier: fr('Les fondations du nouveau volume, puis le gros œuvre contre la maison ; le raccord à l’existant se fait avant le parement ou le bardage.'),
    intro: fr('Une pièce de plus, une annexe ou un garage contre la maison : le nouveau volume se construit à côté de l’existant, du gros œuvre jusqu’au parement ou au bardage.'),
    capacite: 'gros œuvre',
    preuves: { Annexes: 'annexe-brique-foncee', Garages: 'garage-et-piscine' },
    questions: [q('Peut-on rester chez soi pendant les travaux ?', 'vivre-pendant-les-travaux')],
  },
  'toiture-facade': {
    chantier: fr('La toiture se ferme d’abord, sous membrane EPDM pour un toit plat ; l’isolation suit, puis le bardage en bois ou en Eternit habille les façades.'),
    intro: fr('L’enveloppe du bâtiment : une toiture plate sous membrane EPDM, l’isolation, puis un bardage en bois ou en Eternit pour habiller les façades.'),
    capacite: 'toiture, étanchéité',
    preuves: { 'Toiture plate, couverture EPDM': 'annexe-bois-terrasse', Isolation: 'batiment-en-pierre', 'Bardage bois ou Eternit': 'annexe-bois-terrasse' },
    questions: [VISITE],
  },
  interieur: {
    chantier: fr('Cloisons et faux plafonds d’abord, puis l’isolation et l’enduit des plaques ; le carrelage et les sanitaires viennent en dernier.'),
    intro: fr('Le second œuvre qui rend une pièce habitable : cloisons et faux plafonds, isolation des murs et des sols, carrelage, salle de bain complète, jusqu’au grenier aménagé ou à l’escalier en béton.'),
    capacite: 'plafonnage, cimentage, chape',
    preuves: { 'Pose et finitions de carrelage': 'salle-de-bain-sous-toiture', 'Cloisons, faux plafonds et enduit des plaques': 'combles-amenages', 'Salle de bain, douche italienne, sanitaires et WC': 'salle-de-bain-sous-toiture', 'Aménagement de grenier': 'combles-amenages' },
    questions: [q('Que vérifier à la fin des travaux ?', 'fin-de-chantier')],
  },
  exterieur: {
    chantier: fr('Le terrain se prépare et se draine d’abord ; viennent ensuite les murets et les bordures, puis le pavage, le dallage ou la terrasse.'),
    intro: fr('Ce qui entoure la maison : allées pavées ou dallées, terrasses en pierre, en klinkers ou en bois, murets et murs en gabions, abords de piscine et carport.'),
    capacite: 'carrelage, marbre, pierre naturelle',
    preuves: { 'Pavage et dallage': 'abords-pierre-bleue', 'Terrasse en pierre, klinkers ou bois': 'terrasses-et-allees', 'Murets et murs en gabion': 'terrasses-et-allees', 'Abords de piscine': 'garage-et-piscine' },
    questions: [q('Que préparer pour la demande de devis ?', 'preparer-sa-demande')],
  },
};
