// Catégories de services (R1), calculées depuis les segments de fiche-metier.json portés par services[].segment.
// Libellés courts des segments : neuf-sur-plan « Construction neuve », extension « Extensions », reno-globale
// « Rénovation et transformations », renov-energetique « Toiture et isolation », artisan-tous-travaux « Aménagements
// intérieurs ». Un service sans segment (aménagements extérieurs) va aux abords. Aucune catégorie vide.
import { site } from './site';
import { fr } from '../lib/fr';

const GROUPES: { nom: string; segments: (string | null)[] }[] = [
  { nom: 'Construire et agrandir', segments: ['neuf-sur-plan', 'extension', 'cle-sur-porte'] },
  { nom: 'Rénover et isoler', segments: ['reno-globale', 'renov-energetique', 'artisan-tous-travaux', 'patrimoine-haut-de-gamme'] },
  { nom: 'Aménager les abords', segments: [null] },
];

export const categories: { nom: string; services: string[] }[] = GROUPES
  .map((g) => ({ nom: fr(g.nom), services: (site.services ?? []).filter((s) => g.segments.includes(s.segment)).map((s) => s.id) }))
  .filter((g) => g.services.length > 0);
