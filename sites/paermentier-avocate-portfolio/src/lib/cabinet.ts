import { avocates, matieres } from '../data/site';

/** Compositions de l'affiche, en cycle : chiffre à gauche, chiffre à droite, écran partagé (aplat opposé). */
export type Composition = 'gauche' | 'droite' | 'partage';
const COMPOSITIONS: Composition[] = ['droite', 'partage', 'gauche'];

/** Les matières dans l'ordre des affiches, avec numéro, ton alterné, composition et avocate. */
export const panneau = matieres.map((m, i) => ({
  ...m,
  numero: String(i + 1).padStart(2, '0'),
  ton: (i % 2 ? 'char' : 'noir') as 'noir' | 'char',
  composition: COMPOSITIONS[i % 3],
  qui: avocates.find((a) => a.id === m.avocate)!,
}));
