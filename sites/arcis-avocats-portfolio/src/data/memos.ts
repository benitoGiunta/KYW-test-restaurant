// Titres portés par les pavés et la mosaïque : les matières du cabinet et les publications de Me Preumont.
import { matieres, publications } from './site';
import { u } from '../lib/url';

export interface Memo { id: string; matiere: string; type: 'matiere' | 'publication'; titre: string; url: string; annee?: string }

export const memos: Memo[] = [
  ...matieres.map((m) => ({ id: `m-${m.id}`, matiere: m.id, type: 'matiere' as const, titre: m.nom, url: u(`/matieres/#${m.id}`) })),
  ...publications.map((p) => ({ id: `p-${p.n}`, matiere: 'publications', type: 'publication' as const, titre: p.titre, url: u(`/publications/#p-${p.n}`), annee: p.annee })),
];
