// Trait vectoriel de l'annexe, relevé sur photos/recadrages/annexe-05.webp (1805 × 984, même cadrage que la photo).
// Segments droits calés sur les perspectives, épaisseur constante, aucune cote. Ordre = ordre du tracé au défilement
// (l'annexe d'abord, les maisons du fond en dernier). Pour un autre client : refaire ce fichier.
export const PHOTO = 'photos/recadrages/annexe-05.webp';
export const BOITE = { l: 1805, h: 984 };

export const TRAITS: string[] = [
  // Toiture plate (bord) et bardage
  'M178 378L1020 276L1188 323L1805 272', 'M178 384L1020 290L1191 340L1805 287',
  'M178 378V461L1015 408L1188 433L1703 409', 'M1020 276V408', 'M1191 340V433',
  'M1703 409V778L1805 790', 'M1768 680H1805M1768 680V785',
  // Volume de l'annexe : panneaux et retour
  'M200 459V721L415 737V448', 'M415 737L490 728', 'M480 446V730', 'M355 450V734',
  // Descente d'eau
  'M220 380V458L232 484V702L214 724', 'M232 380V454L246 480V698L226 730',
  // Baies coulissantes et pilier d'angle
  'M490 450L920 429V762L490 728Z', 'M502 463L690 455V729L502 718Z', 'M700 454L773 451V736L700 733Z', 'M783 450L920 443V754L783 743Z', 'M690 455V737M775 450V743',
  'M920 429L997 434V760L920 762', 'M997 435L1095 446V732L997 760', 'M1008 447L1084 455V726L1008 746Z',
  'M1095 446V738',
  // Porte et grand panneau
  'M1188 478L1301 476V747L1188 742Z', 'M1212 481V744', 'M1262 479V745', 'M1095 738L1188 742', 'M1301 747L1703 775', 'M1300 434V476', 'M1492 421V762',
  // Terrasse : contour et joints
  'M0 787L360 738L490 728L920 762L1095 732L1188 742L1301 748L1703 776L1805 790',
  'M0 857L300 908L725 984', 'M0 787V857',
  'M1225 750L485 942', 'M1335 757L780 984', 'M1467 767L1025 984', 'M1585 771L1280 984', 'M1700 779L1527 984',
  // Maison à l'arrière : toiture, égout, pignon, châssis et caissons
  'M765 252L1005 117L1645 0', 'M765 252L1805 104', 'M765 262L1805 116', 'M779 262V322',
  'M848 258V312M856 257V311', 'M872 268L1042 246V283', 'M872 268V302',
  'M1150 232L1367 205V300M1150 232V318M1150 250L1367 224', 'M1388 190L1678 166V279M1388 190V299M1400 232L1668 207M1400 232V298M1668 207V280', 'M1532 219V289',
  // Maison voisine
  'M0 329L262 358', 'M0 394L178 413', 'M20 422H57V504H20ZM106 426H142V506H106Z',
];

// Final 2 : `court` = nom de la partie sur le dessin sous 900 px ; `travaux` = ce qui a été fait sur CETTE partie de
// l'annexe (sujets d'annexe-01, -05, -08 et texte du dossier), au lieu du catalogue du service.
export interface Zone { id: string; service: string; points: string; repere: { x: number; y: number }; court: string; travaux: string[] }
export const ZONES: Zone[] = [
  { id: 'volume', service: 'extensions', points: '200,460 1015,408 1188,433 1703,409 1703,775 1301,747 1188,742 1095,738 920,762 490,728 415,737 200,721', repere: { x: 620, y: 590 }, court: 'Extension', travaux: ['Volume à toit plat', 'Baies coulissantes posées', 'Panneaux gris entre les baies'] },
  { id: 'bardage', service: 'toiture-facade', points: '178,378 1020,276 1188,323 1805,272 1805,790 1703,778 1703,409 1188,433 1015,408 178,461', repere: { x: 1420, y: 355 }, court: 'Toit et bardage', travaux: ['Bord du toit plat', 'Bardage en bois et panneaux gris', 'Sous-face et angle finis en bois clair'] },
  { id: 'terrasse', service: 'exterieur', points: '0,787 360,738 490,728 920,762 1095,732 1188,742 1301,748 1703,776 1805,790 1805,984 725,984 0,857', repere: { x: 1180, y: 870 }, court: 'Terrasse', travaux: ['Terrasse dallée en grands carreaux clairs', 'Posée au pied des baies coulissantes'] },
];
export const enChemin = (points: string) => `M${points.trim().replace(/\s+/g, 'L')}Z`;
