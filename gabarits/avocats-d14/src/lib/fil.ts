// Jointures entre les fils et les données : texte des FAQ, lien vers l'article du cabinet, liens préremplis.
import { site, memos } from '../data/site';
import { u } from './url';

export const matiere = (id: string) => site.matieres.find((m) => m.id === id)!;
export const noeud = (id: string, i: number) => {
  const f = matiere(id).faq[i];
  return { ...f, i, url: memos.find((m) => m.titre.trim() === f.q.trim())?.url ?? null };
};
export const rdv = (id?: string, voie?: string) =>
  u('/rendez-vous/') + (id ? `?matiere=${id}${voie ? `&voie=${voie}` : ''}` : '');
