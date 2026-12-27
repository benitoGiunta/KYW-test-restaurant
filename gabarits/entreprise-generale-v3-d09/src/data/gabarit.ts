// Réglages propres au gabarit d09 : catégories du cahier, couvertures nettes et finies, sujets sans notes internes.
import type { Site } from './types';
import { fr } from '../lib/fr';
import brut from './client/donnees.json';
import actifsBruts from './client/actifs.json';

export interface Categorie { nom: string; photo: string; position: string; services: string[] }
// Ordre et photos (correction de diversité, planche des heros tour 1) : Aménager ouvre sur terrasse-02 (chantier
// terrasse-gabions de la matrice) ; Construire passe sur neuf-08 pour sortir garage-et-piscine du premier écran.
// Retours EG v3-b (d09-03) : les trois ouvrages finis du cahier, dans l'ordre de la navigation (Construire, Rénover,
// Aménager) : garage et piscine, longère rénovée, terrasse en gabions ; horizon calé au même tiers.
export const VOLETS: Categorie[] = [
  { nom: 'Construire', photo: 'garage-piscine-08', position: '50% 62%', services: ['construction-neuve', 'extensions'] },
  { nom: 'Rénover', photo: 'transformation-08', position: '50% 40%', services: ['renovation', 'toiture-facade'] },
  { nom: 'Aménager', photo: 'terrasse-02', position: '45% 50%', services: ['interieur', 'exterieur'] },
];

// Couverture d'une réalisation : une vue nette, finie quand elle existe, hors des trois photos du premier écran.
const COUVERTURES: Record<string, string> = {
  'annexe-bois-terrasse': 'annexe-05',
  'maison-brique-baie-cintree': 'neuf-01',
  'batiment-en-pierre': 'transformation-03',
  'abords-pierre-bleue': 'exterieur-04',
  'salle-de-bain-sous-toiture': 'sanitaire-08',
  'garage-et-piscine': 'garage-piscine-08',
  'terrasses-et-allees': 'terrasse-03',
  'combles-amenages': 'renovation-03',
  'annexe-brique-foncee': 'annexe-02',
};
// Photo nette par service (neuf-05, sanitaire-06 et annexe-01 sont floues) ; intérieur : sanitaire-05, la pièce entière
// (révision p1 : sanitaire-04, un pan de douche, se lisait mal en grand).
const SERVICES_PHOTOS: Record<string, string> = {
  // Retours EG v3-b (d09-11) : une photo propre à chaque service (rénovation et toiture ne partagent plus la longère).
  'construction-neuve': 'neuf-01', renovation: 'transformation-02', extensions: 'annexe-05',
  'toiture-facade': 'transformation-08', interieur: 'sanitaire-05', exterieur: 'terrasse-03',
};

export function chemin(actifs: Site['actifs'], nom: string): string {
  const recadre = `photos/recadrages/${nom}.webp`;
  return actifs[recadre] ? recadre : `photos/${nom}.webp`;
}

/** Ordre du dossier (chronologique), pour les séquences de chantier. */
export function chronologie(actifs: Site['actifs'], slug: string): string[] {
  const r = (brut as any).realisations.find((x: any) => x.slug === slug);
  return (r?.photos ?? []).map((p: any) => chemin(actifs, p.src.replace(/^.*\/|\.webp$/g, '')));
}

export function ajuster(site: Site): Site {
  for (const a of Object.values(site.actifs)) {
    if (a.sujet) a.sujet = a.sujet.replace(/\s*\(visages non reconnaissables\)/g, '').replace(/,\s*faible lumière/g, '').replace(/,\s*cadrage vertical[^,;]*/g, '');
  }
  for (const r of site.realisations ?? []) {
    const c = COUVERTURES[r.slug] && chemin(site.actifs, COUVERTURES[r.slug]);
    if (c && r.photos?.includes(c)) r.photos = [c, ...r.photos.filter((p) => p !== c)];
  }
  for (const s of site.services ?? []) if (SERVICES_PHOTOS[s.id]) s.photo = chemin(site.actifs, SERVICES_PHOTOS[s.id]);
  return site;
}

export const categorieDe = (id: string | null | undefined) => VOLETS.find((v) => !!id && v.services.includes(id)) ?? null;
export const nomCategorie = (v: Categorie) => fr(v.nom);

/** État d'une photo, seule source pour toutes les pages : dérivé du sujet d'actifs.json, puis de `phase`. */
export type EtatPhoto = 'Avant travaux' | 'Pendant le chantier' | 'Finitions en cours' | 'Travail fini';
export function etatPhoto(actifs: Site['actifs'], src: string): EtatPhoto {
  const a = actifs[src];
  const sujet = a?.sujet ?? '';
  if (/^avant travaux/i.test(sujet)) return 'Avant travaux';
  if (a?.phase !== 'en_cours') return 'Travail fini';
  if (/menuiseries posées|rénovée|panneaux bruts|parquet[^,;]* posé|film de protection/i.test(sujet)) return 'Finitions en cours';
  return 'Pendant le chantier';
}

/** Travaux réalisés par chantier : seulement ce que disent le texte et les sujets des photos (table vérifiée photo par photo). */
export const TRAVAUX: Record<string, string[]> = {
  'annexe-bois-terrasse': ['Volume à toit plat', 'Bardage en bois et panneaux gris', 'Sous-face et angles en bois clair', 'Baies coulissantes vers la terrasse', 'Terrasse en grands carreaux clairs'],
  'annexe-brique-foncee': ['Élévation en blocs contre la maison', 'Portique métallique et étais pour la baie courbe', 'Volume en U avec un angle de baies', 'Parement en brique foncée'],
  'maison-brique-baie-cintree': ['Pignons en blocs, façades en brique', 'Arche en brique coffrée et armée', 'Grande baie cintrée', 'Porte d’entrée double encadrée de pierre bleue', 'Baies vitrées en retrait sous un porte-à-faux', 'Pignon avec porte de garage sectionnelle'],
  'batiment-en-pierre': ['Ancienne grange en pierre et brique', 'Isolation de la façade', 'Parement en pierre', 'Pignon vitré et oculus', 'Porte en bois'],
  'abords-pierre-bleue': ['Muret en blocs noirs et jardinières côté rue', 'Allée pavée avec caniveau à grille', 'Perron et marches en pierre bleue', 'Palier d’entrée devant une façade en moellons', 'Pavage en pierre bleue devant le garage'],
  'salle-de-bain-sous-toiture': ['Douche carrelée de noir avec bande de mosaïque', 'Baignoire sous pente, tablier carrelé', 'Meuble vasque en chêne suspendu et miroir', 'Salle de bain sous fenêtres de toit'],
  'garage-et-piscine': ['Terrassement et fouilles, implantation', 'Fondations coffrées et ferraillées', 'Dalle de béton avec attentes d’évacuation', 'Murs en blocs', 'Plage de piscine en grands carreaux clairs, muret en pierre'],
  'terrasses-et-allees': ['Terrasse en bois composite sur deux niveaux', 'Terrasse en grandes dalles grises', 'Mur en gabions, claustra et portail en bois', 'Escalier et allée en pierre bleue sur membrane drainante', 'Allée latérale en dalles de pierre bleue'],
  'combles-amenages': ['Pièces sous fenêtres de toit', 'Poutre ancienne laissée apparente', 'Plaques de plâtre et chape', 'Murs enduits et parquet posé', 'Palier ouvert sur une salle de bain à double vasque'],
};

/** Capacités enregistrées à la BCE (garanties de donnees.json) qui couvrent chaque service. */
export const CAPACITES: Record<string, string[]> = {
  'construction-neuve': ['gros œuvre', 'entreprise générale'],
  renovation: ['gros œuvre', 'menuiserie générale', 'entreprise générale'],
  extensions: ['gros œuvre', 'toiture, étanchéité', 'menuiserie et vitrerie'],
  'toiture-facade': ['toiture, étanchéité', 'menuiserie générale'],
  interieur: ['plafonnage, cimentage, chape', 'carrelage, marbre, pierre naturelle', 'installation sanitaire'],
  exterieur: ['gros œuvre', 'carrelage, marbre, pierre naturelle'],
};

/** Deux repères par service, tirés d'exemples.json (matière du métier, sans fait ajouté). */
export const REPERES: Record<string, { id: string; q: string }[]> = {
  'construction-neuve': [{ id: 'preparation-chantier', q: 'Que régler avant le chantier ?' }, { id: 'preparer-sa-demande', q: 'Que rassembler pour la demande ?' }],
  renovation: [{ id: 'visite-sur-place', q: 'Que préciser avant le chiffrage ?' }, { id: 'tva-renovation', q: 'Que noter avant de rénover ?' }],
  extensions: [{ id: 'vivre-pendant-les-travaux', q: 'Peut-on rester chez soi pendant les travaux ?' }, { id: 'preparation-chantier', q: 'Faut-il un permis ?' }],
  'toiture-facade': [{ id: 'tva-renovation', q: 'Que noter avant de rénover ?' }, { id: 'visite-sur-place', q: 'Que préciser avant le chiffrage ?' }],
  interieur: [{ id: 'visite-sur-place', q: 'Que préciser avant le chiffrage ?' }, { id: 'fin-de-chantier', q: 'Que vérifier à la fin des travaux ?' }],
  exterieur: [{ id: 'preparer-sa-demande', q: 'Que rassembler pour la demande ?' }, { id: 'fin-de-chantier', q: 'Que vérifier à la fin des travaux ?' }],
};

/** Légendes de galerie (R11, révision p1) : seulement ce que le visiteur gagne à savoir (un geste technique), sinon rien. */
const LEGENDES: Record<string, string> = {
  'exterieur-01': 'Caniveau à grille au pied de l’allée', 'terrasse-07': 'Escalier posé sur membrane drainante',
};
export const legende = (src: string) => LEGENDES[src.replace(/^.*\/|\.webp$/g, '')] ?? null;

/** Photos marquées floues dans actifs.json : jamais en grand (consigne « Véracité · Photos »). */
// Le chargeur du socle ne garde pas `nettete` : on la lit dans actifs.json, par identifiant (recadrages compris).
const FLOUES = new Set((actifsBruts as any[]).filter((x) => x.nettete === 'floue').map((x) => x.id as string));
export const estFloue = (_actifs: Site['actifs'], src: string) => FLOUES.has(src.replace(/^.*\/|\.webp$/g, ''));

/** Révision finale (F1) : le chargeur ne garde pas `hauteur_source` ; le ratio réel se lit dans actifs.json brut
 *  (sinon toutes les photos valaient 1,5 et la photo de tête portrait était rognée dans une boîte paysage). */
const RATIOS = new Map((actifsBruts as any[]).filter((x) => x.largeur_source && x.hauteur_source).map((x) => [x.id as string, x.largeur_source / x.hauteur_source]));
export const ratioPhoto = (src: string, repli = 1.5) => RATIOS.get(src.replace(/^.*\/|\.webp$/g, '')) ?? repli;

/** Étapes de chantier (révision p1, R11) : le geste technique de chaque vue, tiré des sujets d'actifs.json et de TRAVAUX. */
export const ETAPES: Record<string, { titre: string; texte: string }> = {
  'annexe-07': { titre: 'Les murs montent contre la maison', texte: 'Les blocs et la structure métallique s’élèvent ensemble, raccordés à l’habitation existante.' },
  'annexe-06': { titre: 'Un portique pour une grande baie', texte: 'L’acier reprend les charges et laisse la façade s’ouvrir largement sur le jardin.' },
  'annexe-02': { titre: 'La brique foncée habille le volume', texte: 'Le parement donne à l’annexe sa teinte, autour d’un plan en U.' },
  'annexe-03': { titre: 'L’angle prend forme', texte: 'Les baies sont réparties sur deux façades pour faire entrer la lumière de plusieurs côtés.' },
  'annexe-04': { titre: 'Côté jardin', texte: 'Le toit plat garde la maison d’origine dégagée.' },
  'neuf-04': { titre: 'L’arche coffrée et armée', texte: 'La grande arche en brique est montée sur un coffrage, avec son armature.' },
  'neuf-01': { titre: 'La baie cintrée', texte: 'Le coffrage retiré, l’arche reçoit ses menuiseries.' },
  'neuf-03': { titre: 'L’entrée', texte: 'Une porte double encadrée de pierre bleue.' },
  'neuf-07': { titre: 'La façade arrière', texte: 'Les baies vitrées sont posées en retrait, sous un porte-à-faux.' },
  'neuf-02': { titre: 'Le pignon du garage', texte: 'Une porte sectionnelle dans le pignon en brique.' },
  'transformation-01': { titre: 'Avant travaux', texte: 'Une ancienne grange en pierre et brique.' },
  'transformation-02': { titre: 'L’isolation de la façade', texte: 'La façade est isolée avant de recevoir son parement.' },
  'transformation-03': { titre: 'Le parement en pierre', texte: 'Pignon vitré, oculus et porte en bois sur la façade isolée.' },
  'garage-piscine-05': { titre: 'Terrassement et implantation', texte: 'Les fouilles sont ouvertes contre la maison, l’implantation piquetée.' },
  'garage-piscine-04': { titre: 'Les fondations', texte: 'Coffrées et ferraillées sur place.' },
  'garage-piscine-06': { titre: 'La dalle', texte: 'Le béton est coulé avec les attentes d’évacuation déjà en place.' },
  'garage-piscine-07': { titre: 'Les murs en blocs', texte: 'L’élévation démarre sur la dalle.' },
  'garage-piscine-08': { titre: 'La piscine terminée', texte: 'Plage en grands carreaux clairs et muret en pierre.' },
};
/** Textes de la fiche annexe-brique-foncee (révision p2) : d'autres phrases que l'accueil, tirées des sujets d'actifs.json. */
export const ETAPES_FICHE: Record<string, { titre: string; texte: string }> = {
  'annexe-07': { titre: 'Élévation contre l’habitation', texte: 'Les blocs montent en même temps que l’ossature métallique, au ras de la maison existante, la terre de fouille encore autour.' },
  'annexe-06': { titre: 'Le portique rouge', texte: 'Un portique en acier posé sur étais encadre l’ouverture réservée à la future baie courbe.' },
  'annexe-02': { titre: 'Le volume en U fermé', texte: 'Gros œuvre terminé : la brique foncée court sur les trois côtés du U et les ouvertures attendent leurs menuiseries.' },
  'annexe-03': { titre: 'Deux façades ouvertes', texte: 'À l’angle du volume, les baies se suivent d’une façade à l’autre.' },
  'annexe-04': { titre: 'Vu du jardin', texte: 'Le volume bas, couvert d’un toit plat, reste sous la ligne de la maison d’origine.' },
};
export const etapeDe = (src: string) => ETAPES[src.replace(/^.*\/|\.webp$/g, '')] ?? null;

/** Révision final3 (F1 design) : cadre de séquence au rapport médian de ses photos (actifs.json brut) et jamais plus
 *  large que la plus grande largeur_max de la série ; posé en variables sur un enveloppant `.seq-cadre`. */
export function cadreSequence(actifs: Site['actifs'], photos: string[]): string {
  const rs = photos.map((p) => ratioPhoto(p, 1.33)).sort((a, b) => a - b);
  // Série mêlée (portrait et paysage, écart > 1,6) : rapport moyen géométrique, chaque vue garde ~2/3 du cadre.
  const rc = !rs.length ? 1.33 : rs[rs.length - 1] / rs[0] > 1.6 ? Math.sqrt(rs[0] * rs[rs.length - 1]) : rs[Math.floor((rs.length - 1) / 2)];
  const lc = Math.max(...photos.map((p) => actifs[p]?.largeur_max ?? 1600), 300);
  return `--rc: ${rc.toFixed(3)}; --lc: ${lc}px`;
}

// Retours EG v3-b (d09-05) : déroulé propre à chaque service (étapes tirées de ses lignes « inclus » et des chantiers
// du dossier, rédigées pour ce client) ; jamais le « Échange · Devis · Chantier » général. Sans entrée : pas de déroulé.
const E: Record<string, [string, string][]> = {
  'construction-neuve': [['Échange', 'Vous décrivez le terrain et le bâtiment voulu ; plans et photos du terrain aident à chiffrer.'], ['Le terrain', 'Terrassement de petite envergure, nivellement et égouttage préparent l’assise.'], ['La dalle', 'La dalle en béton reçoit ensuite les murs.'], ['Les murs', 'Blocs, briques, pierre, pierre bleue ou ossature bois, selon la façade voulue.']],
  renovation: [['Échange', 'Vous décrivez le bâtiment et ce qu’il doit devenir ; quelques photos de l’existant suffisent pour commencer.'], ['La façade', 'Isolée, puis habillée d’un parement en pierre : sur la grange, le bâtiment garde sa silhouette.'], ['Les ouvertures', 'Les baies s’ouvrent dans les murs existants : le pignon de la grange a reçu un grand vitrage.'], ['L’aménagement', 'Sous les combles, sous-pentes fermées en plaques, murs enduits et parquet posé.']],
  extensions: [['Échange', 'Vous décrivez l’annexe ou le garage voulu et sa place contre la maison.'], ['Le gros œuvre', 'Fondations, élévation en blocs et, si le projet le demande, structure métallique.'], ['Le toit et le parement', 'Toit plat, puis bardage bois ou parement de brique.'], ['Les abords', 'Terrasse ou dallage au pied du nouveau volume, quand le projet en prévoit.']],
  'toiture-facade': [['Échange', 'Vous décrivez la toiture ou la façade à reprendre ; une photo de l’état actuel aide à cadrer la demande.'], ['L’isolation', 'Le toit ou les murs sont isolés d’abord : sur la grange, la façade est isolée avant son parement.'], ['La couverture', 'Toiture plate en couverture EPDM.'], ['Le bardage', 'Bardage en bois ou en Eternit pour finir la façade ; sur l’annexe, sous-face et angle en bois clair.']],
  interieur: [['Échange', 'Vous décrivez la pièce, ce qui doit changer et ce qui reste en place.'], ['Le gros du travail', 'Isolation des murs et des sols, cloisons, faux plafonds et enduit des plaques.'], ['Les équipements', 'Douche à l’italienne, sanitaires et WC, escalier en béton, selon le projet.'], ['Les finitions', 'Pose et finitions de carrelage.']],
  exterieur: [['Échange', 'Vous décrivez les abords, les accès et l’usage de la terrasse.'], ['Les murets', 'Murets en blocs ou en pierre, murs en gabion : ils bordent les allées et les terrasses.'], ['Les sols', 'Sur une membrane drainante, pavage, dallage ou pierre bleue ; terrasse en pierre, en klinkers ou en bois.'], ['Les abords', 'Abords de piscine et carport, quand le projet en compte.']],
};
export const etapesDu = (service: string) => (E[service] ? E[service].map(([titre, texte]) => ({ titre: fr(titre), texte: fr(texte), duree: null })) : null);
