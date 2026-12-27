# Révision 1 · PhilFa raw-skills

Révision ciblée des F1 et F2 de REVUE-1 (aucun F0). Build OK. Vérifications : mini-scripts Playwright sur `dist/` servi, grep dans `dist/`, planche de captures ciblées.

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1-1 | corrigé | sous 390 px, liens sur leur propre ligne ; index de la carte recalé (`site.css`) | à 320/360/375/390, dernier lien à 308/348/363/378 px, aucun défilement horizontal ; index collant à 96 px = bas de l'en-tête |
| F1-2 | corrigé | `bonCadeau` (`site.ts`), lien sur infos et dans le pied (`infos.astro`, `Base.astro`) | lien `/shopping/` sur les 5 pages (2 sur infos) |
| F1-3 | corrigé | transversales et point jaune retirés, sceau posé sur la rue, « Plan schématique » (`infos.astro`, `site.css`) | écart sceau-rue 0, aucun recouvrement du nom de rue ni de la façade (320 à 1440) |
| F1-4 | corrigé | trois chapeaux distincts (`index`, `carte`, `maison.astro`) | ancienne phrase absente des pages |
| F1-5 | corrigé | L'Avenir retiré ; lien Gault&Millau sous la plaque 2025 (`maison.astro`, `site.ts`) | 0 `lavenir` dans les pages, 1 « fiche du guide » sur la maison |
| F2-1 | corrigé | plaque 380 ms, entrée à 120 ms (`site.css`) | captures à 200/300/420 ms : page en place à 300 ms ; à 200 ms la plaque en mouvement couvre encore brièvement du texte |
| F2-2 | corrigé | surtitre « Repères », corps des plaques supprimés, texte du bar (photos 10 et 11), ligne de mots-clés retirée | grep : 0 occurrence des anciens textes |
| F2-3 | corrigé | sceau sur les croquettes au fromage, légende, « Sept assiettes » | liste d'accueil à sept lignes |

F3 non traités (hors du périmètre demandé).
