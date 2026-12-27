// Revue b : ratio largeur / hauteur d'une photo, lu dans actifs.json (pour écrire un sizes juste en object-fit: cover).
import actifs from './client/actifs.json';
const R = new Map((actifs as any[]).map((a) => [String(a.fichier).split('/').pop(), (a.largeur_source ?? 4) / (a.hauteur_source ?? 3)]));
export const ratioDe = (p: string): number => R.get(p.split('/').pop()!) ?? 4 / 3;
