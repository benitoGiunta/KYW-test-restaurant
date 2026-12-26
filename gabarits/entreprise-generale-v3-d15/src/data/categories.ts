// Trois catégories du cahier d15 (R1) : Construire, Rénover, Aménager. L'ordre suit la descente du panneau, de ce qui
// sera caché (fouilles, dalle, maçonnerie, isolation) jusqu'à ce qui se voit (salle de bain, abords).
import { site } from './site';

const GROUPES = [
  { nom: 'Construire', services: ['construction-neuve', 'extensions'] },
  { nom: 'Rénover', services: ['renovation', 'toiture-facade'] },
  { nom: 'Aménager', services: ['interieur', 'exterieur'] },
];

export const categories: { nom: string; services: string[] }[] = GROUPES
  .map((g) => ({ nom: g.nom, services: g.services.filter((id) => site.services?.some((s) => s.id === id)) }))
  .filter((g) => g.services.length > 0);
