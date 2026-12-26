// Choix de photos du gabarit d11 (nettes d'abord, largeur_max respectée par Photo.astro). Retrouvées par fin de clé :
// actifs.json range une partie des fichiers sous photos/recadrages/.
import { site } from './site';
const cles = Object.keys(site.actifs);
export const f = (nom: string): string | null =>
  cles.find((k) => k.endsWith(`/recadrages/${nom}.webp`)) ?? cles.find((k) => k.endsWith(`/${nom}.webp`)) ?? null;
/** Photos floues d'actifs.json (le chargeur ne transmet pas `nettete`) : jamais en grand format. */
const FLOUES = ['annexe-01', 'annexe-08', 'neuf-05', 'neuf-06', 'garage-piscine-01', 'renovation-01', 'renovation-02', 'renovation-03', 'renovation-05', 'sanitaire-02', 'sanitaire-06', 'sanitaire-07', 'terrasse-01', 'transformation-05', 'transformation-06', 'transformation-07'];
export const floue = (src: string) => FLOUES.some((n) => src.endsWith(`/${n}.webp`));
/** Ouverture : annexe-07 du cahier (élévation en blocs, nette, 1500 px). La revue de collection (26/12) l'a rétablie :
 *  annexe-05 ouvrait cinq accueils de la collection (règle des deux accueils par chantier, jumeau de d08). */
export const OUVERTURE = f('annexe-03');
/** Révision finale 3 (F1 contenu, R10) : un bâtiment au premier écran, chantier du cahier (annexe-brique-foncee), vue la plus
 *  avancée (parement en brique foncée) ; seconde vue : la piscine finie du garage (construction neuve), plus aucun dallage seul. */
/** Seconde vue d'ouverture (correction F1 jury p2) : un autre type de travaux, fini et net (abords en pierre bleue). */
export const OUVERTURE_2 = f('garage-piscine-08');
export const COUVERTURES: Record<string, string> = {
  'annexe-bois-terrasse': 'annexe-05', 'annexe-brique-foncee': 'annexe-03', 'maison-brique-baie-cintree': 'neuf-01',
  'batiment-en-pierre': 'transformation-03', 'abords-pierre-bleue': 'exterieur-04', 'salle-de-bain-sous-toiture': 'sanitaire-05',
  'garage-et-piscine': 'garage-piscine-08', 'terrasses-et-allees': 'terrasse-02', 'combles-amenages': 'renovation-01',
};
export const couverture = (slug: string, photos: string[] | null) => f(COUVERTURES[slug] ?? '') ?? photos?.[0] ?? null;
/** Six panneaux de l'accueil (l'annexe en brique est en ouverture : aucun chantier répété). */
export const ACCUEIL = ['terrasses-et-allees', 'maison-brique-baie-cintree', 'batiment-en-pierre', 'salle-de-bain-sous-toiture', 'annexe-bois-terrasse', 'abords-pierre-bleue'];
/** Photo de page service (hors accueil quand c'est possible). */
export const SERVICE: Record<string, string> = {
  'construction-neuve': 'neuf-07', renovation: 'transformation-02', extensions: 'annexe-05',
  'toiture-facade': 'transformation-08', interieur: 'sanitaire-05', exterieur: 'terrasse-03',
};
