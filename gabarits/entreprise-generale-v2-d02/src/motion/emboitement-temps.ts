// Partition de l'emboîtement (bureau, html.motion) en vh de défilement : repos d'ouverture, puis une photo qui
// s'ouvre tous les 30 vh (20 vh d'ouverture, 10 vh de repos), puis repos final. 5 photos : 15 + 4 × 30 + 15 = 150 vh
// (révision 1 : 245 → 200 vh ; révision 2 : 150 vh, avec arrêt magnétique sur chaque repos).
export const T0 = 15;
export const PAS = 30;
export const OUVERTURE = 20;
export const FIN = 15;

/** Course totale de la section épinglée, en vh, pour n photos. */
export const course = (n: number) => T0 + Math.max(0, n - 1) * PAS + FIN;
/** Début de l'ouverture de la photo d'indice k (k ≥ 1, 0 = première photo). */
export const debut = (k: number) => T0 + (k - 1) * PAS;
/** Milieu du repos de la photo d'indice k : position où elle est pleine et sa légende active. */
export const repos = (k: number) => (k === 0 ? 0 : debut(k) + OUVERTURE + (PAS - OUVERTURE) / 2);
/** Photo active à la position t (vh) : la légende bascule à mi-ouverture. */
export const active = (t: number, n: number) => {
  let a = 0;
  for (let k = 1; k < n; k++) if (t >= debut(k) + OUVERTURE / 2) a = k;
  return a;
};
