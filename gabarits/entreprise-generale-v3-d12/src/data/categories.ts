// R1 : les six services en trois catégories (consigne du cahier d12).
import type { Categorie } from '../components/Services.astro';

export const categories: Categorie[] = [
  { id: 'construire', titre: 'Construire', services: ['construction-neuve', 'extensions'] },
  { id: 'renover', titre: 'Rénover', services: ['renovation', 'toiture-facade'] },
  { id: 'amenager', titre: 'Aménager', services: ['interieur', 'exterieur'] },
];
