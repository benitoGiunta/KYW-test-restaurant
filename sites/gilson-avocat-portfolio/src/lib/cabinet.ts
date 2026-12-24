import { avocats, matieres, type Matiere } from '../data/site';

/** Compositions de l'affiche, en cycle : chiffre à gauche, chiffre à droite, écran partagé (aplat opposé). */
export type Composition = 'gauche' | 'droite' | 'partage';
const COMPOSITIONS: Composition[] = ['gauche', 'droite', 'partage'];

// Portrait posé devant le chiffre : un avocat nommé pour la matière, sans reprendre celui du chapitre précédent.
let precedent = '';
const portraitDe = (m: Matiere, i: number) => {
  if (!m.avocats.length) return (precedent = ''), null;
  const ordre = [...m.avocats.slice(i % m.avocats.length), ...m.avocats.slice(0, i % m.avocats.length)];
  const id = ordre.find((x) => x !== precedent) ?? ordre[0];
  precedent = id;
  const a = avocats.find((v) => v.id === id)!;
  return { src: a.photo, nom: `Me\u00a0${a.nom}` };
};

export const panneau = matieres.map((m, i) => ({
  ...m,
  numero: String(i + 1).padStart(2, '0'),
  ton: (i % 2 ? 'noir' : 'char') as 'noir' | 'char',
  composition: COMPOSITIONS[i % 3],
  portrait: portraitDe(m, i),
  personnes: m.avocats.map((id) => avocats.find((v) => v.id === id)!),
  noms: m.avocats.map((id) => `Me\u00a0${avocats.find((v) => v.id === id)!.nom}`),
}));
