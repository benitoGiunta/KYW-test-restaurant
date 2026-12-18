import { carte, type Plat } from '../data/site';
/** Premier plat de la carte portant ce nom exact (prix et description viennent de donnees.json). */
export const plat = (nom: string, min = 0): Plat => {
  const tous = carte.flatMap((c) => c.plats).filter((p) => p.nom === nom && p.prix >= min);
  if (!tous.length) throw new Error(`Plat introuvable : ${nom}`);
  return tous[0];
};
