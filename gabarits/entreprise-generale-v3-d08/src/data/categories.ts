// Catégories de services (R1) du cahier d08. Aucune catégorie vide.
import { site } from './site';
import { fr } from '../lib/fr';

const GROUPES = [
  { nom: 'Construire', services: ['construction-neuve', 'extensions'] },
  { nom: 'Rénover', services: ['renovation', 'toiture-facade'] },
  { nom: 'Aménager', services: ['interieur', 'exterieur'] },
];
const connus = new Set((site.services ?? []).map((s) => s.id));
export const categories: { nom: string; services: string[] }[] = GROUPES
  .map((g) => ({ nom: fr(g.nom), services: g.services.filter((id) => connus.has(id)) }))
  .filter((g) => g.services.length > 0);
