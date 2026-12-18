import { carte, type Plat } from '../data/carte';
import { euro } from './format';
/** Retrouve un plat par son nom exact dans la carte (l'extrait de l'accueil ne recopie jamais un prix). */
export function trouver(nom: string): { plat: Plat; categorie: string } {
  for (const c of carte) { const p = c.plats.find((x) => x.nom === nom); if (p) return { plat: p, categorie: c.nom }; }
  throw new Error(`Plat introuvable : ${nom}`);
}
export { euro };
