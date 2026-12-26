// R1, cahier d14 : les six services en trois catégories (Construire, Rénover, Aménager).
import { site } from './site';
import { fr } from '../lib/fr';

const GROUPES: { nom: string; ids: string[] }[] = [
  { nom: 'Construire', ids: ['construction-neuve', 'extensions'] },
  { nom: 'Rénover', ids: ['renovation', 'toiture-facade'] },
  { nom: 'Aménager', ids: ['interieur', 'exterieur'] },
];

export const categories: { nom: string; services: string[] }[] = GROUPES
  .map((g) => ({ nom: fr(g.nom), services: g.ids.filter((id) => site.services?.some((s) => s.id === id)) }))
  .filter((g) => g.services.length > 0);
