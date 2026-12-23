import { site, affiches, memos } from '../data/site';

export const slugNom = (nom: string) => nom.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, '-');
export const initiales = (nom: string) => nom.split(/\s+/).filter((m) => /^\p{Lu}/u.test(m)).map((m) => m[0]).join('').slice(0, 2);

/** Les matières dans l'ordre des affiches, avec numéro, ton alterné et noms (aucun nom si la liste est vide). */
export const panneau = affiches.map((a, i) => {
  const m = site.matieres.find((x) => x.id === a.id)!;
  return {
    ...m,
    court: a.court,
    numero: String(i + 1).padStart(2, '0'),
    ton: (i % 2 ? 'noir' : 'char') as 'noir' | 'char',
    situation: m.situations[a.situation],
    noms: m.avocats.map((id) => `Me ${site.avocats.find((v) => v.id === id)!.nom}`),
    memos: memos.filter((x) => x.matiere === a.id),
    publications: site.publications.filter((p) => p.matiere === a.id),
  };
});
