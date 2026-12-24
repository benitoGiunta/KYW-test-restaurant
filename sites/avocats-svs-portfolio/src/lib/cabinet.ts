import { site } from '../data/site';

export const slugNom = (nom: string) => nom.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, '-');
export const initiales = (nom: string) => nom.split(/\s+/).filter((m) => /^\p{Lu}/u.test(m)).map((m) => m[0]).join('').slice(0, 2);

/** Compositions de l'affiche, en cycle : chiffre à gauche, chiffre à droite, écran partagé (aplat opposé). */
export type Composition = 'gauche' | 'droite' | 'partage';
const COMPOSITIONS: Composition[] = ['gauche', 'droite', 'partage'];

/** Les matières dans l'ordre des affiches, avec numéro, ton alterné, composition et noms. */
export const panneau = site.matieres.map((m, i) => ({
  ...m,
  numero: String(i + 1).padStart(2, '0'),
  ton: (i % 2 ? 'noir' : 'char') as 'noir' | 'char',
  composition: COMPOSITIONS[i % 3],
  noms: m.avocats.map((id) => `Me ${site.avocats.find((v) => v.id === id)!.nom}`),
}));
