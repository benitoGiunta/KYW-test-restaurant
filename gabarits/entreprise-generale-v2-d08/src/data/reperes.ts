// Repères posés à la main sur chaque photo (coordonnées en % de l'image servie, vérifiées sur planche-contact).
// Les libellés ne reprennent que des mots du sujet de la photo (actifs.json) ou du texte de la réalisation.
export interface Repere { x: number; y: number; t: string; n?: number }
const nom = (src: string) => src.replace(/^.*\//, '').replace(/\.\w+$/, '');

const R: Record<string, Repere[]> = {
  'annexe-01': [{ x: 30, y: 36, t: 'bardage bois' }, { x: 52, y: 58, t: 'baie sans menuiserie' }, { x: 78, y: 68, t: 'panneaux gris' }, { x: 90, y: 90, t: 'terre nue' }],
  'annexe-05': [{ x: 20, y: 39, t: 'bardage bois' }, { x: 42, y: 56, t: 'baies coulissantes posées' }, { x: 74, y: 60, t: 'panneaux gris' }, { x: 86, y: 88, t: 'grands carreaux clairs' }],
  'annexe-08': [{ x: 22, y: 62, t: 'sous-face en bois' }, { x: 43, y: 38, t: 'détail d’angle' }, { x: 82, y: 30, t: 'bardage en bois clair' }],
  'annexe-07': [{ x: 12, y: 66, t: 'terre de fouille' }, { x: 28, y: 41, t: 'structure métallique' }, { x: 80, y: 48, t: 'élévation en blocs' }],
  'annexe-06': [{ x: 22, y: 31.5, t: 'portique métallique' }, { x: 13, y: 45, t: 'murs en blocs' }, { x: 58, y: 54, t: 'étais' }, { x: 73.5, y: 72, t: 'baie courbe en attente' }],
  'annexe-02': [{ x: 9, y: 52, t: 'brique foncée' }, { x: 74, y: 58, t: 'ouvertures sans menuiseries' }, { x: 86, y: 86, t: 'pelouse' }],
  'annexe-03': [{ x: 22, y: 88, t: 'terre nue' }, { x: 45, y: 55, t: 'baies sans menuiseries' }, { x: 66, y: 34, t: 'volume d’angle' }, { x: 89, y: 40, t: 'brique foncée' }],
  'annexe-04': [{ x: 31, y: 52, t: 'menuiseries non posées' }, { x: 49, y: 40, t: 'brique foncée' }, { x: 66, y: 80, t: 'terre nue' }],
  'neuf-05': [{ x: 22, y: 56, t: 'échafaudages' }, { x: 37, y: 40, t: 'façade en brique montée' }, { x: 74, y: 22, t: 'pignons en blocs' }],
  'neuf-04': [{ x: 20, y: 52, t: 'armature' }, { x: 45, y: 34, t: 'coffrage' }, { x: 86, y: 76, t: 'échafaudage' }],
  'neuf-01': [{ x: 12, y: 46, t: 'façade en brique' }, { x: 60, y: 25, t: 'baie cintrée' }, { x: 63, y: 60, t: 'menuiseries posées' }, { x: 86, y: 92, t: 'abords en terre' }],
  'neuf-03': [{ x: 18, y: 44, t: 'façade en brique' }, { x: 52, y: 68, t: 'porte d’entrée double' }, { x: 65, y: 44, t: 'pierre bleue' }, { x: 82, y: 93, t: 'abords en gravier' }],
  'neuf-07': [{ x: 25, y: 68, t: 'baies vitrées en retrait' }, { x: 40, y: 48, t: 'porte-à-faux' }, { x: 62, y: 30, t: 'façade arrière en brique' }, { x: 87, y: 85, t: 'abords en terre' }],
  'neuf-02': [{ x: 46, y: 24, t: 'pignon en brique' }, { x: 56, y: 70, t: 'porte de garage sectionnelle' }, { x: 84, y: 93, t: 'abords en terre' }],
  'transformation-01': [{ x: 22, y: 58, t: 'pierre et brique' }, { x: 50, y: 36, t: 'ancienne grange' }, { x: 80, y: 82, t: 'jardin en friche' }],
  'transformation-02': [{ x: 24, y: 58, t: 'façade en cours d’isolation' }, { x: 40, y: 22, t: 'pignon bâché' }],
  'transformation-03': [{ x: 28, y: 42, t: 'pignon vitré' }, { x: 44, y: 72, t: 'porte bois' }, { x: 65, y: 52, t: 'oculus' }, { x: 81, y: 70, t: 'parement en pierre' }],
  'exterieur-01': [{ x: 19, y: 56, t: 'muret en blocs noirs' }, { x: 39, y: 34, t: 'jardinières' }, { x: 49, y: 76, t: 'caniveau à grille' }, { x: 64, y: 52, t: 'allée pavée' }],
  'exterieur-03': [{ x: 26, y: 76, t: 'marches en pierre bleue' }, { x: 44, y: 18, t: 'porte en bois' }, { x: 66, y: 56, t: 'perron' }],
  'exterieur-04': [{ x: 10, y: 22, t: 'façade en moellons' }, { x: 45, y: 12, t: 'porte en bois' }, { x: 50, y: 66, t: 'marches d’entrée' }, { x: 74, y: 40, t: 'palier en pierre bleue' }],
  'exterieur-05': [{ x: 20, y: 22, t: 'porte de garage' }, { x: 40, y: 75, t: 'pavage en pierre bleue' }, { x: 80, y: 45, t: 'escalier d’entrée' }],
  'sanitaire-06': [{ x: 16, y: 14, t: 'fenêtres de toit' }, { x: 31, y: 84, t: 'baignoire' }, { x: 56, y: 74, t: 'meuble vasque bois' }],
  'sanitaire-05': [{ x: 10, y: 84, t: 'sol en panneaux bruts' }, { x: 40, y: 46, t: 'mosaïque' }, { x: 56, y: 60, t: 'baignoire sous pente' }, { x: 70, y: 76, t: 'tablier en carrelage noir' }],
  'sanitaire-08': [{ x: 22, y: 45, t: 'miroir' }, { x: 30, y: 76, t: 'meuble vasque en chêne' }, { x: 63, y: 62, t: 'mosaïque' }, { x: 75, y: 40, t: 'douche carrelée de noir' }],
  'sanitaire-04': [{ x: 30, y: 46, t: 'douche carrelée de noir' }, { x: 46, y: 30, t: 'bande de mosaïque' }, { x: 58, y: 95, t: 'receveur blanc' }],
  'garage-piscine-05': [{ x: 14, y: 62, t: 'fouilles' }, { x: 42, y: 80, t: 'piquets d’implantation' }, { x: 68, y: 72, t: 'terrassement' }],
  'garage-piscine-04': [{ x: 40, y: 70, t: 'tas de sable' }, { x: 55, y: 48, t: 'bétonnière' }, { x: 84, y: 86, t: 'fondations' }],
  'garage-piscine-06': [{ x: 9, y: 92, t: 'coffrages' }, { x: 37, y: 72, t: 'attentes d’évacuation' }, { x: 62, y: 80, t: 'dalle de béton' }],
  'garage-piscine-07': [{ x: 7, y: 74, t: 'palettes de blocs' }, { x: 28, y: 62, t: 'bétonnière' }, { x: 34, y: 90, t: 'sable' }, { x: 55, y: 48, t: 'mur en blocs' }],
  'garage-piscine-08': [{ x: 12, y: 49, t: 'muret en pierre' }, { x: 32, y: 90, t: 'grands carreaux clairs' }, { x: 54, y: 68, t: 'piscine enterrée' }],
  'terrasse-01': [{ x: 13, y: 56, t: 'salon de jardin' }, { x: 52, y: 66, t: 'deux niveaux' }, { x: 76, y: 88, t: 'pelouse' }],
  'terrasse-02': [{ x: 27, y: 34, t: 'mur en gabions' }, { x: 36, y: 80, t: 'grandes dalles grises' }, { x: 53, y: 34, t: 'portail en bois' }, { x: 82, y: 52, t: 'claustra' }],
  'terrasse-03': [{ x: 24, y: 70, t: 'terrasse dallée' }, { x: 42, y: 16, t: 'pergola à lames' }, { x: 70, y: 52, t: 'table en bois' }],
  'terrasse-05': [{ x: 10, y: 48, t: 'façade en brique' }, { x: 42, y: 68, t: 'dalles de pierre bleue' }, { x: 80, y: 48, t: 'haie' }],
  'terrasse-07': [{ x: 35, y: 82, t: 'allée en pierre bleue' }, { x: 42, y: 52, t: 'escalier' }, { x: 66, y: 36, t: 'murets' }, { x: 84, y: 60, t: 'membrane drainante' }],
  'renovation-01': [{ x: 36, y: 30, t: 'porte ouverte' }, { x: 54, y: 52, t: 'double vasque' }, { x: 56, y: 88, t: 'sol brut' }],
  'renovation-02': [{ x: 30, y: 36, t: 'murs enduits' }, { x: 48, y: 11, t: 'gaine en attente' }, { x: 62, y: 78, t: 'parquet stratifié' }],
  'renovation-03': [{ x: 20, y: 24, t: 'poutre apparente' }, { x: 55, y: 45, t: 'fenêtre de toit' }],
  'renovation-05': [{ x: 28, y: 28, t: 'poutre ancienne' }, { x: 42, y: 45, t: 'fenêtre de toit' }, { x: 62, y: 84, t: 'chape brute' }],
};

export const reperesDe = (src: string): Repere[] => R[nom(src)] ?? [];
/** Un seul repère, choisi par son libellé (grilles de réalisations). */
export const unRepere = (src: string, t: string): Repere[] => reperesDe(src).filter((r) => r.t === t);

/** Accueil, photo du gros œuvre : repères numérotés dans l'ordre du cartouche. `chemin` = coudes du trait (% image). */
export const OUVERTURE = {
  src: 'photos/annexe-06.webp',
  reperes: [
    { x: 22, y: 31.5, t: 'portique métallique', service: 'extensions', inclus: 0, chemin: [[3, 31.5], [3, 'bas'], [12.5, 'bas']] },
    { x: 13, y: 45, t: 'murs en blocs', service: 'construction-neuve', inclus: 3, chemin: [[13, 70], [37.5, 70], [37.5, 'bas']] },
    { x: 58, y: 54, t: 'étais', service: 'renovation', inclus: 2, chemin: [[62.5, 'bas']] },
    { x: 73.5, y: 72, t: 'baie courbe en attente', service: 'renovation', inclus: 1, chemin: [[87.5, 'bas']] },
  ] as { x: number; y: number; t: string; service: string; inclus: number; chemin: [number, number | 'bas'][] }[],
};

/** Page service : numéro du repère = numéro de l'inclus illustré. */
export const SERVICES_PHOTO: Record<string, { src: string; reperes: Repere[] }> = {
  'construction-neuve': { src: 'garage-piscine-06', reperes: [{ x: 37, y: 72, t: 'attentes d’évacuation', n: 2 }, { x: 62, y: 80, t: 'dalle de béton', n: 3 }] },
  renovation: { src: 'transformation-03', reperes: [{ x: 81, y: 70, t: 'parement en pierre', n: 1 }, { x: 28, y: 42, t: 'pignon vitré', n: 2 }] },
  extensions: { src: 'annexe-03', reperes: [{ x: 66, y: 34, t: 'volume d’angle', n: 1 }] },
  'toiture-facade': { src: 'annexe-01', reperes: [{ x: 62, y: 32, t: 'toit plat', n: 1 }, { x: 30, y: 36, t: 'bardage bois', n: 3 }] },
  interieur: { src: 'sanitaire-08', reperes: [{ x: 75, y: 40, t: 'douche carrelée de noir', n: 1 }, { x: 30, y: 76, t: 'meuble vasque en chêne', n: 4 }] },
  exterieur: { src: 'terrasse-02', reperes: [{ x: 36, y: 80, t: 'grandes dalles grises', n: 1 }, { x: 27, y: 34, t: 'mur en gabions', n: 3 }] },
};

/** Grille des neuf réalisations : une photo et un repère par fiche. */
export const VIGNETTES: Record<string, { src: string; t: string }> = {
  'annexe-bois-terrasse': { src: 'annexe-01', t: 'bardage bois' },
  'annexe-brique-foncee': { src: 'annexe-04', t: 'brique foncée' },
  'maison-brique-baie-cintree': { src: 'neuf-04', t: 'coffrage' },
  'batiment-en-pierre': { src: 'transformation-03', t: 'pignon vitré' },
  'abords-pierre-bleue': { src: 'exterieur-04', t: 'marches d’entrée' },
  'salle-de-bain-sous-toiture': { src: 'sanitaire-05', t: 'baignoire sous pente' },
  'garage-et-piscine': { src: 'garage-piscine-08', t: 'piscine enterrée' },
  'terrasses-et-allees': { src: 'terrasse-02', t: 'mur en gabions' },
  'combles-amenages': { src: 'renovation-03', t: 'fenêtre de toit' },
};

/** Capacité entrepreneuriale enregistrée qui correspond à chaque service (termes du registre BCE). */
export const CAPACITES: Record<string, string> = {
  'construction-neuve': 'gros œuvre', renovation: 'entreprise générale', extensions: 'entreprise générale',
  'toiture-facade': 'toiture, étanchéité', interieur: 'finition (peintures et tapisseries)', exterieur: 'carrelage, marbre, pierre naturelle',
};

/** Conseil propre à chaque lot (matière générique du métier, sans fait ajouté). */
export const NOTES: Record<string, string> = {
  'construction-neuve': 'Avant le premier coup de pelle, l’ordre des travaux est arrêté avec vous, ainsi que les démarches à prévoir, comme un permis quand il est requis.',
  renovation: 'Avant de chiffrer une transformation, il faut voir l’existant : l’état des murs, l’accès au chantier, ce qui se cache derrière un doublage.',
  extensions: 'Une annexe se monte souvent dehors avant d’ouvrir le mur existant, ce qui limite la gêne à l’intérieur. La question se règle en préparant le chantier.',
  'toiture-facade': 'Sur une habitation à rénover, un taux de TVA réduit peut s’appliquer : vérifiez les conditions auprès du SPF Finances avant de signer le devis.',
  interieur: 'En fin de chantier, on parcourt les pièces avec vous. Ce qui reste à reprendre est noté, puis traité avant de clore.',
  exterieur: 'Pour chiffrer des abords, rassemblez quelques photos de l’existant, les plans s’il y en a, et ce que vous voulez garder.',
};
