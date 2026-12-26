// Catégories de services (R1) du cahier d03 : Construire, Rénover, Aménager.
import { site } from './site';
import { fr } from '../lib/fr';

const GROUPES = [
  { nom: 'Construire', ids: ['construction-neuve', 'extensions'] },
  { nom: 'Rénover', ids: ['renovation', 'toiture-facade'] },
  { nom: 'Aménager', ids: ['interieur', 'exterieur'] },
];

export const categories: { nom: string; services: string[] }[] = GROUPES
  .map((g) => ({ nom: fr(g.nom), services: g.ids.filter((id) => site.services?.some((s) => s.id === id)) }))
  .filter((g) => g.services.length > 0);
