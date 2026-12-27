// Rapport largeur / hauteur du fichier source d'une photo (actifs.json brut), pour calculer `sizes` d'une image en
// cover : largeur peinte = largeur de boîte × max(1, format de la photo / format de la boîte) (retours EG v3-b, d06-02).
import actifs from './client/actifs.json';

type Brut = { fichier: string; largeur_source?: number; hauteur_source?: number };
const FORMATS = new Map<string, number>();
for (const a of actifs as Brut[]) {
  if (a.largeur_source && a.hauteur_source) FORMATS.set(a.fichier.split('/').pop()!, a.largeur_source / a.hauteur_source);
}
export const format = (src: string | null | undefined): number => FORMATS.get(src?.split('/').pop() ?? '') ?? 4 / 3;
