// Repères posés à la main sur chaque photo (coordonnées en % de l'image servie, vérifiées sur planche-contact).
// Les libellés ne reprennent que des mots du sujet de la photo (actifs.json) ou du texte de la réalisation.
export interface Repere { x: number; y: number; t: string; n?: number }
const nom = (src: string) => src.replace(/^.*\//, '').replace(/\.\w+$/, '');

const R: Record<string, Repere[]> = {
  'annexe-01': [{ x: 30, y: 36, t: 'bardage bois' }, { x: 52, y: 58, t: 'baie sans menuiserie' }, { x: 62, y: 32, t: 'toit plat' }, { x: 78, y: 68, t: 'panneaux gris' }],
  'annexe-05': [{ x: 20, y: 39, t: 'bardage bois' }, { x: 42, y: 56, t: 'baies coulissantes posées' }, { x: 74, y: 60, t: 'panneaux gris' }, { x: 86, y: 88, t: 'grands carreaux clairs' }],
  'annexe-08': [{ x: 22, y: 62, t: 'sous-face en bois' }, { x: 43, y: 38, t: 'détail d’angle' }, { x: 82, y: 30, t: 'bardage en bois clair' }],
  'annexe-07': [{ x: 28, y: 41, t: 'structure métallique' }, { x: 80, y: 48, t: 'élévation en blocs' }],
  'annexe-06': [{ x: 22, y: 31.5, t: 'portique métallique' }, { x: 13, y: 45, t: 'murs en blocs' }, { x: 58, y: 54, t: 'étais' }, { x: 73.5, y: 72, t: 'baie courbe en attente' }],
  'annexe-02': [{ x: 9, y: 52, t: 'parement en brique foncée' }, { x: 74, y: 58, t: 'ouvertures sans menuiseries' }],
  'annexe-03': [{ x: 45, y: 55, t: 'baies sans menuiseries' }, { x: 66, y: 34, t: 'volume d’angle' }, { x: 89, y: 40, t: 'parement en brique foncée' }],
  'annexe-04': [{ x: 31, y: 52, t: 'menuiseries non posées' }, { x: 49, y: 40, t: 'parement en brique foncée' }],
  'neuf-05': [{ x: 22, y: 56, t: 'échafaudages' }, { x: 37, y: 40, t: 'façade en brique montée' }, { x: 74, y: 22, t: 'pignons en blocs' }],
  'neuf-04': [{ x: 20, y: 52, t: 'armature' }, { x: 45, y: 34, t: 'coffrage' }, { x: 86, y: 76, t: 'échafaudage' }],
  'neuf-01': [{ x: 12, y: 46, t: 'façade en brique' }, { x: 60, y: 25, t: 'baie cintrée' }, { x: 63, y: 60, t: 'menuiseries posées' }],
  'neuf-03': [{ x: 18, y: 44, t: 'façade en brique' }, { x: 52, y: 68, t: 'porte d’entrée double' }, { x: 65, y: 44, t: 'pierre bleue' }],
  'neuf-07': [{ x: 25, y: 68, t: 'baies vitrées en retrait' }, { x: 40, y: 48, t: 'porte-à-faux' }, { x: 62, y: 30, t: 'façade arrière en brique' }],
  'neuf-02': [{ x: 46, y: 24, t: 'pignon en brique' }, { x: 56, y: 70, t: 'porte de garage sectionnelle' }],
  'transformation-01': [{ x: 22, y: 58, t: 'pierre et brique' }, { x: 50, y: 36, t: 'ancienne grange' }],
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
  'garage-piscine-04': [{ x: 84, y: 86, t: 'fondations' }],
  'garage-piscine-06': [{ x: 9, y: 92, t: 'coffrages' }, { x: 37, y: 72, t: 'attentes d’évacuation' }, { x: 62, y: 80, t: 'dalle de béton' }],
  'garage-piscine-07': [{ x: 55, y: 48, t: 'mur en blocs' }],
  'garage-piscine-08': [{ x: 12, y: 49, t: 'muret en pierre' }, { x: 32, y: 90, t: 'grands carreaux clairs' }, { x: 54, y: 68, t: 'piscine enterrée' }],
  'terrasse-01': [{ x: 52, y: 66, t: 'terrasse en bois composite sur deux niveaux' }],
  'terrasse-02': [{ x: 27, y: 34, t: 'mur en gabions' }, { x: 36, y: 80, t: 'grandes dalles grises' }, { x: 53, y: 34, t: 'portail en bois' }, { x: 82, y: 52, t: 'claustra' }],
  'terrasse-03': [{ x: 24, y: 70, t: 'terrasse dallée' }, { x: 42, y: 16, t: 'pergola à lames' }],
  'terrasse-05': [{ x: 10, y: 48, t: 'façade en brique' }, { x: 42, y: 68, t: 'dalles de pierre bleue' }],
  'terrasse-07': [{ x: 35, y: 82, t: 'allée en pierre bleue' }, { x: 42, y: 52, t: 'escalier' }, { x: 66, y: 36, t: 'murets' }, { x: 84, y: 60, t: 'membrane drainante' }],
  'renovation-01': [{ x: 54, y: 52, t: 'double vasque' }, { x: 56, y: 88, t: 'sol brut' }],
  'renovation-02': [{ x: 30, y: 36, t: 'murs enduits' }, { x: 48, y: 11, t: 'gaine en attente' }, { x: 62, y: 78, t: 'parquet stratifié' }],
  'renovation-03': [{ x: 20, y: 24, t: 'poutre apparente' }, { x: 55, y: 45, t: 'fenêtre de toit' }],
  'renovation-05': [{ x: 28, y: 28, t: 'poutre ancienne' }, { x: 42, y: 45, t: 'fenêtre de toit' }, { x: 62, y: 84, t: 'chape brute' }],
};

/** Titre de chaque chantier d'une réalisation qui en regroupe plusieurs (mots des sujets d'actifs.json). */
export const CHANTIERS: Record<string, string> = {
  'terrasse-composite': 'terrasse en bois composite sur deux niveaux',
  'terrasse-gabions': 'terrasse en grandes dalles et mur en gabions',
  'jardin-avant-escalier': 'escalier et allée en pierre bleue entre murets',
  'allee-brique-orange': 'allée latérale en dalles de pierre bleue',
};

export const reperesDe = (src: string): Repere[] => R[nom(src)] ?? [];
/** Un seul repère, choisi par son libellé (grilles de réalisations). */
export const unRepere = (src: string, t: string): Repere[] => reperesDe(src).filter((r) => r.t === t);

/** Accueil, photo du gros œuvre : repères numérotés dans l'ordre du cartouche. `chemin` = coudes du trait (% image). */
export const OUVERTURE = {
  // Revue de collection : ouverture sur annexe-06 comme le prévoit le cahier (annexe-05 est la photo d'ouverture de d04).
  src: 'photos/annexe-06.webp',
  ratio: 1920 / 1200,
  statut: 'Gros œuvre d’une annexe en brique foncée : blocs et structure métallique, avant le parement.',
  // Révision final3 : ordre du cahier (portique, murs, étai, baie) ; une phrase par repère (à quoi sert l'ouvrage,
  // ce que le client y gagne : matière générique du métier, sans fait ajouté) ; la baie courbe nommée par ce qu'on voit.
  reperes: [
    { x: 35, y: 42, t: 'portique métallique', service: 'extensions', inclus: 0, chemin: [], role: 'Le portique porte le toit au-dessus des grandes ouvertures : la façade peut s’ouvrir largement sans mur porteur au milieu.' },
    { x: 85, y: 45, t: 'murs en blocs', service: 'construction-neuve', inclus: 3, chemin: [], role: 'Les murs en blocs forment la structure de l’annexe ; le parement en brique foncée vient ensuite les habiller.' },
    { x: 57, y: 47, t: 'étais', service: 'extensions', inclus: 0, chemin: [], role: 'Les étais soutiennent la structure le temps que l’ensemble prenne ; ils partent dès que l’ouvrage tient seul.' },
    { x: 71, y: 69.5, t: 'assise de la baie courbe', service: 'construction-neuve', inclus: 3, chemin: [], role: 'La rangée courbe de blocs posée au sol trace la future baie arrondie, avant que les murs ne montent autour.' },
  ] as { x: number; y: number; t: string; service: string; inclus: number; chemin: [number, number | 'bas'][]; role: string }[],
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

/** Autres photos repérées de chaque lot (numéro du repère = numéro du poste illustré). */
export const SERVICES_PLUS: Record<string, { src: string; reperes: Repere[] }[]> = {
  'construction-neuve': [{ src: 'garage-piscine-05', reperes: [{ x: 14, y: 62, t: 'fouilles', n: 1 }] }, { src: 'garage-piscine-07', reperes: [{ x: 55, y: 48, t: 'mur en blocs', n: 4 }] }],
  renovation: [{ src: 'transformation-01', reperes: [{ x: 50, y: 36, t: 'ancienne grange', n: 1 }] }, { src: 'transformation-02', reperes: [{ x: 24, y: 58, t: 'façade en cours d’isolation', n: 3 }] }],
  extensions: [{ src: 'annexe-07', reperes: [{ x: 28, y: 41, t: 'structure métallique', n: 1 }] }, { src: 'annexe-05', reperes: [{ x: 42, y: 56, t: 'baies coulissantes posées', n: 1 }] }],
  'toiture-facade': [{ src: 'transformation-02', reperes: [{ x: 24, y: 58, t: 'façade en cours d’isolation', n: 2 }] }, { src: 'annexe-08', reperes: [{ x: 82, y: 30, t: 'bardage en bois clair', n: 3 }] }],
  interieur: [{ src: 'sanitaire-05', reperes: [{ x: 70, y: 76, t: 'tablier en carrelage noir', n: 1 }, { x: 56, y: 60, t: 'baignoire sous pente', n: 4 }] }, { src: 'renovation-03', reperes: [{ x: 55, y: 45, t: 'fenêtre de toit', n: 5 }] }],
  exterieur: [{ src: 'exterieur-05', reperes: [{ x: 40, y: 75, t: 'pavage en pierre bleue', n: 1 }] }, { src: 'exterieur-01', reperes: [{ x: 19, y: 56, t: 'muret en blocs noirs', n: 3 }] }, { src: 'garage-piscine-08', reperes: [{ x: 32, y: 90, t: 'grands carreaux clairs', n: 4 }] }],
};

/** Postes de chaque chantier : seuls les postes que son texte ou ses photos montrent (service, rang de l'inclus). */
export const POSTES: Record<string, [string, number][]> = {
  'annexe-bois-terrasse': [['extensions', 0], ['toiture-facade', 0], ['toiture-facade', 2], ['exterieur', 0]],
  'annexe-brique-foncee': [['extensions', 0], ['construction-neuve', 3]],
  'maison-brique-baie-cintree': [['construction-neuve', 3]],
  'batiment-en-pierre': [['renovation', 0], ['toiture-facade', 1]],
  'abords-pierre-bleue': [['exterieur', 0], ['exterieur', 2]],
  'salle-de-bain-sous-toiture': [['interieur', 0], ['interieur', 3]],
  'garage-et-piscine': [['construction-neuve', 0], ['construction-neuve', 2], ['construction-neuve', 3], ['extensions', 1], ['exterieur', 3]],
  'terrasses-et-allees': [['exterieur', 0], ['exterieur', 1], ['exterieur', 2]],
  'combles-amenages': [['interieur', 4]],
};

/** Grille des neuf réalisations : une photo et un repère par fiche. */
export const VIGNETTES: Record<string, { src: string; t: string }> = {
  'annexe-bois-terrasse': { src: 'annexe-05', t: 'baies coulissantes posées' },
  'annexe-brique-foncee': { src: 'annexe-04', t: 'parement en brique foncée' },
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
  // Révision final3 : ce qui se vérifie avant de chiffrer, pour chaque lot (plus de formule de registre).
  'construction-neuve': 'Avant de chiffrer une construction, il faut le permis quand il est requis, le relevé du terrain et l’accès des engins : la nature du sol décide des fondations.',
  renovation: 'Avant de chiffrer une transformation, il faut voir l’existant : l’état des murs, l’accès au chantier, ce qui se cache derrière un doublage.',
  extensions: 'Une annexe se monte souvent dehors avant d’ouvrir le mur existant, ce qui limite la gêne à l’intérieur ; on regarde d’abord comment la raccorder à la maison.',
  'toiture-facade': 'Avant de chiffrer une toiture ou une façade, on regarde la charpente, l’état de la couverture et ce que l’isolation doit atteindre.',
  interieur: 'Avant de chiffrer un intérieur, on mesure les pièces, on repère les arrivées d’eau et d’électricité et l’état des murs à reprendre.',
  exterieur: 'Pour chiffrer des abords, rassemblez quelques photos de l’existant, les plans s’il y en a, et ce que vous voulez garder.',
};


/** Photos du même chantier (actifs.json, champ `chantier`) absentes de la liste de la réalisation : la fiche les ajoute. */
export const PHOTOS_PLUS: Record<string, string[]> = {
  // Révision final3 : la fiche « Garage et piscine » montrait la piscine mais aucun garage.
  'garage-et-piscine': ['photos/garage-piscine-03.webp'],
};
