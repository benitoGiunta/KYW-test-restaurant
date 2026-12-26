// Catégories de services du cahier d11 (R1). Aucune catégorie vide.
import { site } from './site';
import { fr } from '../lib/fr';
const GROUPES = [
  { nom: 'Construire', services: ['construction-neuve', 'extensions'] },
  { nom: 'Rénover', services: ['renovation', 'toiture-facade'] },
  { nom: 'Aménager', services: ['interieur', 'exterieur'] },
];
export const categories: { nom: string; services: string[] }[] = GROUPES
  .map((g) => ({ nom: fr(g.nom), services: g.services.filter((id) => site.services?.some((s) => s.id === id)) }))
  .filter((g) => g.services.length > 0);
