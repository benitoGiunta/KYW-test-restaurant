// Choix de la direction d14 : les six situations (une par service), les photos retenues (lues dans actifs.json),
// les couvertures des réalisations, les séries de phases vérifiées et l'état d'une photo (une seule fonction).
import { site } from './site';
import { fr } from '../lib/fr';
import { COUVERTURES } from './couvertures';

export interface Situation {
  id: string;       // id du service
  fin: string;      // fin de « j'ai … »
  court: string;    // libellé du choix
  photo: string;
  alt: string;
  position?: string;
  filtre?: string;  // fin affichée dans le filtre des réalisations quand les chantiers du service n'illustrent pas la fin du héros
}

/** Nom court du service sur les boutons du premier écran sous 900 px (le nom complet au-dessus). */
export const NOM_COURT: Record<string, string> = { interieur: 'Intérieur', extensions: 'Extensions', exterieur: 'Extérieur', renovation: 'Rénovation', 'toiture-facade': 'Toiture', 'construction-neuve': 'Construction' };

const P = 'photos/';
const R = 'photos/recadrages/';

/** Ordre de l'avance : la rotation part d'une situation large (annexe, maison), la salle de bain vient en dernier (R12, revue de collection). */
export const SITUATIONS: Situation[] = [
  // Revue b (d14-02) : la première situation s'ouvre sur un ouvrage fini et net (annexe bardée de bois, cadrage vertical
  // pour la colonne pleine hauteur du héros) ; l'annexe en brique encore en gros œuvre passe dans la rangée.
  { id: 'extensions', fin: 'une annexe à construire', court: 'Annexe', photo: `${P}direct-2593.webp`, alt: 'Annexe bardée de bois et de panneaux gris, terrasse claire devant les baies', position: '50% 40%' },
  { id: 'construction-neuve', fin: 'une maison à construire', court: 'Maison', photo: `${P}neuf-07.webp`, alt: 'Façade arrière en brique d’une maison en construction', position: '35% 50%', filtre: 'du gros œuvre à faire' },
  { id: 'renovation', fin: 'un mur à ouvrir', court: 'Mur à ouvrir', photo: `${R}transformation-04.webp`, alt: 'Ouverture d’un mur porteur : poutres métalliques sur étais, pendant le chantier', filtre: 'une grange à rénover' },
  { id: 'toiture-facade', fin: 'une toiture à isoler', court: 'Toiture', photo: `${R}transformation-08.webp`, alt: 'Longère en brique rénovée avec sa toiture neuve en tuiles noires', position: '30% 50%' },
  { id: 'exterieur', fin: 'une terrasse à faire', court: 'Terrasse', photo: `${P}terrasse-02.webp`, alt: 'Terrasse en grandes dalles grises et mur en gabions', position: '40% 50%' },
  { id: 'interieur', fin: 'une salle de bain à refaire', court: 'Salle de bain', photo: `${R}sanitaire-04.webp`, alt: 'Douche carrelée de noir avec une bande de mosaïque' },
].map((s) => ({ ...s, fin: fr(s.fin).replace('salle de bain', 'salle\u00A0de\u00A0bain').replace(/(^| )à /g, '$1à\u00A0'), court: fr(s.court), alt: fr(s.alt), filtre: s.filtre ? fr(s.filtre).replace(/(^| )à /g, '$1à\u00A0') : undefined }));

export const situationDe = (id: string | null | undefined) => SITUATIONS.find((s) => s.id === id) ?? null;
export const serviceParId = (id: string) => site.services?.find((s) => s.id === id) ?? null;

export { COUVERTURES };

/** Les six réalisations de l'accueil (cinq segments, aucune photo du premier écran). */
export const RANGEE = ['salle-de-bain-sous-toiture', 'annexe-brique-foncee', 'batiment-en-pierre', 'terrasses-et-allees', 'maison-brique-baie-cintree', 'garage-et-piscine'];

/** Séries de phases vérifiées à l'œil (même chantier, ordre du travail) : servent à Sequence.astro. */
export const SERIES: Record<string, { titre: string; texte: string; photo: string }[]> = {
  'batiment-en-pierre': [
    { titre: 'Avant les travaux', texte: 'La grange en pierre et en brique, le jardin en friche.', photo: `${R}transformation-01.webp` },
    { titre: 'L’isolation de la façade', texte: 'La façade reçoit son isolant avant d’être habillée.', photo: `${R}transformation-02.webp` },
    { titre: 'Le pignon vitré', texte: 'Le parement en pierre est posé, le pignon s’ouvre à la lumière.', photo: `${R}transformation-03.webp` },
  ],
  'garage-et-piscine': [
    { titre: 'Le terrassement', texte: 'Les fouilles sont ouvertes et l’implantation piquetée.', photo: `${R}garage-piscine-05.webp` },
    { titre: 'La dalle', texte: 'La dalle en béton est coulée, les évacuations en attente.', photo: `${R}garage-piscine-06.webp` },
    { titre: 'La maçonnerie', texte: 'Les murs montent en blocs.', photo: `${R}garage-piscine-07.webp` },
    { titre: 'La piscine', texte: 'La piscine enterrée et sa plage carrelée, terminées.', photo: `${R}garage-piscine-08.webp` },
  ],
  'maison-brique-baie-cintree': [
    { titre: 'Le coffrage de l’arche', texte: 'L’arche en brique est coffrée et armée.', photo: `${P}neuf-04.webp` },
    { titre: 'La façade', texte: 'La brique monte, la porte d’entrée reçoit son encadrement en pierre bleue.', photo: `${P}neuf-03.webp` },
    { titre: 'La baie cintrée', texte: 'Les menuiseries sont posées dans la grande arche.', photo: `${P}neuf-08.webp` },
  ],
};

/** État d'une photo, dérivé de la phase d'actifs.json et du sujet : une seule fonction pour tout le gabarit. */
export function etatPhoto(src: string): 'avant' | 'chantier' | 'fini' {
  const a = site.actifs[src];
  if (/^Avant travaux/i.test(a?.sujet ?? '')) return 'avant';
  return a?.phase === 'fini' ? 'fini' : 'chantier';
}

/** État écrit sous une vue de galerie : seulement s'il est sûr (avant, fini, ou inachevé dit par le sujet) ; sinon
 *  aucune légende (la phase « en_cours » d'actifs.json couvre souvent des ouvrages qui paraissent finis). */
const INACHEVE = /avant travaux|en construction|en cours|gros œuvre|coffrage|sans menuiseries|non posé|non jointo|terre nue|en attente|fouilles|terrassement|élévation|échafaudage|film de protection|bâché|fraîchement|membrane|bruts?\b/i;
export function etatLegende(src: string): 'avant' | 'chantier' | 'fini' | null {
  const a = site.actifs[src];
  if (/^Avant travaux/i.test(a?.sujet ?? '')) return 'avant';
  if (a?.phase === 'fini') return 'fini';
  return INACHEVE.test(a?.sujet ?? '') ? 'chantier' : null;
}

/** Travaux d'une réalisation : seulement ce que son texte et les sujets de ses photos disent. */
export const TRAVAUX: Record<string, string[]> = {
  'annexe-bois-terrasse': ['Volume à toit plat ajouté à la maison', 'Bardage en bois et panneaux gris sur les façades', 'Baies coulissantes vers le jardin', 'Terrasse dallée devant les baies', 'Sous-face en bois aux angles'],
  'annexe-brique-foncee': ['Gros œuvre en blocs', 'Structure métallique et étais pendant la pose', 'Parement en brique foncée', 'Volume en U et volume d’angle côté jardin', 'Ouvertures préparées pour les menuiseries'],
  'maison-brique-baie-cintree': ['Pignons en blocs et façades en brique', 'Arche en brique coffrée et armée', 'Grande baie cintrée', 'Encadrement de porte en pierre bleue', 'Porte de garage sectionnelle en pignon'],
  'batiment-en-pierre': ['Isolation de la façade d’une ancienne grange', 'Parement en pierre', 'Pignon vitré et oculus', 'Porte en bois'],
  'abords-pierre-bleue': ['Pavage en pierre bleue', 'Perron et marches d’entrée en pierre bleue', 'Muret en blocs noirs et jardinières', 'Allée devant la porte de garage et l’escalier'],
  'salle-de-bain-sous-toiture': ['Douche carrelée de noir avec bande de mosaïque', 'Baignoire sous la pente avec tablier carrelé', 'Meuble vasque en bois suspendu', 'Receveur blanc et robinetterie de douche'],
  'garage-et-piscine': ['Terrassement et implantation', 'Coffrage, ferraillage et dalle en béton', 'Élévation du garage en blocs et brique', 'Piscine enterrée et sa plage carrelée'],
  'terrasses-et-allees': ['Terrasse en bois composite sur deux niveaux', 'Terrasses en grandes dalles', 'Mur en gabions et claustra', 'Allées et marches en pierre bleue', 'Membrane drainante sous les allées'],
  'combles-amenages': ['Aménagement des combles sous fenêtres de toit', 'Plaques de plâtre et enduit des sous-pentes', 'Parquet posé', 'Accès vers une salle de bain'],
};
