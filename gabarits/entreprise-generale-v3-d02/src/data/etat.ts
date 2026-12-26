// État d'une photo, dérivé du sujet et de la phase d'actifs.json : une seule fonction pour toutes les pages et le tri.
import { site } from './site';

export type Etat = 'avant' | 'chantier' | 'finitions' | 'fini';

export function etatPhoto(src: string): Etat {
  const a = site.actifs[src];
  const sujet = a?.sujet ?? '';
  if (/^Avant travaux/i.test(sujet)) return 'avant';
  if (a?.phase === 'fini') return 'fini';
  if (/menuiseries posées|sol en panneaux bruts|rénovée|à poser|attentes électriques/i.test(sujet)) return 'finitions';
  return 'chantier';
}

export const floue = (src: string) => FLOUES.has(src.replace(/^.*\//, '').replace(/\.webp$/, ''));
// Actifs notés flous dans actifs.json (champ `nettete`, que le chargeur ne transmet pas) : jamais en grand format.
const FLOUES = new Set([
  'annexe-01', 'annexe-08', 'garage-piscine-01', 'neuf-05', 'neuf-06', 'renovation-01', 'renovation-02', 'renovation-03',
  'renovation-05', 'sanitaire-02', 'sanitaire-06', 'sanitaire-07', 'terrasse-01',
]);
