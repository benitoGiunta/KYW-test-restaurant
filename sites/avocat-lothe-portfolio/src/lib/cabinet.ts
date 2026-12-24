import { matieres } from '../data/site';

/** Compositions de l'affiche, en cycle : chiffre à gauche, chiffre à droite, écran partagé (aplat opposé). */
export type Composition = 'gauche' | 'droite' | 'partage';
const COMPOSITIONS: Composition[] = ['gauche', 'droite', 'partage'];

/** Les matières dans l'ordre des affiches, avec numéro, ton alterné et composition. */
export const panneau = matieres.map((m, i) => ({
  ...m,
  numero: String(i + 1).padStart(2, '0'),
  ton: (i % 2 ? 'noir' : 'char') as 'noir' | 'char',
  composition: COMPOSITIONS[i % 3],
}));
