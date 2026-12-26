// Choix de photos vérifiés à l'œil : jamais une photo floue en grand format, la vue la plus aboutie en couverture.
import type { Site } from './types';

import { p } from './chemin';

const SERVICE: Record<string, string> = {
  'construction-neuve': p('neuf-03'), renovation: p('transformation-02'), extensions: p('annexe-02'),
  'toiture-facade': p('annexe-05'), interieur: p('sanitaire-05'), exterieur: p('exterieur-04'),
};
const COUVERTURE: Record<string, string> = {
  'annexe-bois-terrasse': p('annexe-05'), 'annexe-brique-foncee': p('annexe-02'),
  'maison-brique-baie-cintree': p('neuf-01'), 'batiment-en-pierre': p('transformation-03'),
  'abords-pierre-bleue': p('exterieur-04'), 'salle-de-bain-sous-toiture': p('sanitaire-05'),
  'garage-et-piscine': p('garage-piscine-08'), 'terrasses-et-allees': p('terrasse-02'),
  'combles-amenages': p('renovation-03'),
};
export function selectionner(s: Site): Site {
  for (const x of s.services ?? []) x.photo = SERVICE[x.id] ?? x.photo;
  for (const r of s.realisations ?? []) {
    const c = COUVERTURE[r.slug];
    if (c && r.photos?.includes(c)) r.photos = [c, ...r.photos.filter((p) => p !== c)];
  }
  return s;
}
