// R1 (cahier d13) : les six services du client en trois catégories.
import { fr } from '../lib/fr';

export const categories: { nom: string; services: string[] }[] = [
  { nom: fr('Construire'), services: ['construction-neuve', 'extensions'] },
  { nom: fr('Rénover'), services: ['renovation', 'toiture-facade'] },
  { nom: fr('Aménager'), services: ['interieur', 'exterieur'] },
];
