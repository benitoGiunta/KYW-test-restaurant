// Les trois catégories du cahier d02 : chacune a sa couleur d'aplat (sable, gris, canard), reprise par les cadres, les
// têtes de colonnes et les bordures des pages intérieures.
import { site } from './site';
import { fr } from '../lib/fr';

export type Teinte = 'sable' | 'gris' | 'canard';

const GROUPES: { nom: string; teinte: Teinte; ids: string[] }[] = [
  { nom: 'Construire', teinte: 'sable', ids: ['construction-neuve', 'extensions'] },
  { nom: 'Rénover', teinte: 'gris', ids: ['renovation', 'toiture-facade'] },
  { nom: 'Aménager', teinte: 'canard', ids: ['interieur', 'exterieur'] },
];

export const categories = GROUPES
  .map((g) => ({ nom: fr(g.nom), teinte: g.teinte, services: g.ids.filter((id) => site.services?.some((s) => s.id === id)) }))
  .filter((g) => g.services.length > 0);

export const teinteDe = (idService: string | null | undefined): Teinte =>
  categories.find((c) => c.services.includes(idService ?? ''))?.teinte ?? 'sable';
