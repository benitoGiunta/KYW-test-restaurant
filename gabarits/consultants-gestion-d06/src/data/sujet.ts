// Texte alternatif d'un portrait : le `sujet` d'actifs.json, avec l'élision (« d’Olivier »).
import { site } from './site';
export const sujet = (photo: string | null): string | undefined =>
  (photo ? site.actifs[photo]?.sujet : null)?.replace(/\bde (?=[AEIOUÉÈ])/g, 'd’') ?? undefined;
