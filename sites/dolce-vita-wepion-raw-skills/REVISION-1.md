# Révision 1 · La Dolce Vita (raw-skills)

Liste traitée : F1 et F2 de REVUE-1.md (aucun F0). F3 hors périmètre, sauf F3-6, réglé par F1-c.

| Finding | Décision | Changement (fichier) | Preuve |
|---|---|---|---|
| F1-a | corrigé | Deux intertitres ajoutés au filtre `parasites` (`src/data.js`) | grep dist : 0 « Meilleures qu », 0 « Le plaisir d » |
| F1-b | corrigé | Notes de suppléments (Pizze, Le preferite) et d'accompagnement (Scaloppine, Secondi), mention allergènes en fin de carte (`data.js`, `carte/index.astro`) ; textes repris de `site-actuel` | grep dist carte : les trois présents |
| F1-c | corrigé | Livraison sur accueil, carte (chapeau) et infos ; fidélité sur infos et carte | grep dist ; capture infos 390 |
| F1-d | corrigé | La famille visée s'ouvre au clic, au changement d'ancre et à l'arrivée par ancre | 390 : Pizze ouvert (titre à 220 px, index jusqu'à 216) ; 3 tuiles et `#dolci` ouverts |
| F1-e | corrigé | Au filtre : familles concernées ouvertes, compteurs recalculés ; « Tout » restaure l'état | « Épicé » 390 : 3 plats visibles, « 1 plat » x3 ; retour : 27 plats |
| F1-f | corrigé | `overflow-x: clip` sur `.pied` et `main` (les assiettes de l'accueil débordaient aussi) (`global.css`) | `isMobile`, défilement complet : scrollWidth = 390 et 360 sur les 5 pages |
| F2-a | corrigé | « Appelez pendant le service » avec les heures (accueil, infos) | grep dist |
| F2-b | corrigé | « Les plats de la maison », « Les notes en ligne » | grep dist : anciens titres absents |
| F2-c | corrigé | « Quatre douceurs maison » ; images conservées, légende disant ce qu'elles montrent (`maison/index.astro`) | capture maison 1280 |
| F2-d | corrigé | Filtres sur une ligne défilante en mobile, `scroll-margin-top` 48 px | 390 : en-tête 92 + index 124 px (avant 92 + 170), soit 26 % de 844 |
| F2-e | corrigé | h1 du héros : `clamp(3.25rem, 7.2vw, 7rem)` (`index.astro`) | « Vita, » à 38, 28, 44, 45 px du liseré à 1024, 1280, 1366, 1440 (avant : recouvrement) |

0 erreur JS sur les parcours mesurés. Pas de QA complète.

Hypothèses : les mentions du site actuel (livraison, fidélité, suppléments, allergènes) sont toujours valables ; elles ne figurent pas dans `donnees.json`. La page infos du client annonce une fermeture d'octobre, passée : non reprise.
Sans JavaScript, le filtre et l'index gardent l'ancien comportement sur mobile (familles à ouvrir à la main).
