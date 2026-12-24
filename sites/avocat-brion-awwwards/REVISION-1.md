# Révision 1 · avocat-brion awwwards

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F0-1 | corrigé | crédit « Source : site du cabinet, auteur non précisé. » (`data/site.ts`, `mentions.astro`) | grep dist : 0 « photo : cabinet » |
| F0-2 | corrigé | `situations: []` pour la famille, liste vide non rendue (`site.ts`, `matieres.astro`) | grep dist : 0 « Médiation familiale », « Conflits entre parents » |
| F1-1 | corrigé | ancre suivie après la transition, position gardée au retour (`engine/index.ts`, `scroll.ts`, `astro.ts`) ; ligne visée soulignée (`.simple li:target`) | 10 liens à 1440 et 390 : cible à 16 px du haut ; retour : 1500 → 1512 (1440), 1463 (390) |
| F1-2 | corrigé | `data-reveal` retiré de `.index` et `.registre` (`index.astro`) | Tab sans défilement : 10/10 liens de matières |
| F1-3 | corrigé | situations en liste à filet sans case (`matieres.astro`) | 0 `.fiche .case` |
| F2-1 | corrigé | flèche à la place des cases de l'index ; plume retirée, case du pied paraphée une fois (`Case.astro`, `Footer.astro`, `accord.ts`, `site.css`) | captures index 1440 et pied 390 |
| F2-2 | corrigé | « Page introuvable » + phrase claire, case retirée (`404.astro`) | grep dist |
| F2-3 | corrigé | « sauf de rares exceptions, elle ne peut être produite en justice » (source `deontologie.txt`) ; lede du cabinet (`site.ts`, `cabinet.astro`) | grep dist |
| F2-4 | corrigé | `.petit`, légende, pied, mise en garde et note à `--t-body` | tailles mesurées ≥ 17 px, 6 pages × 2 largeurs |
| F2-5 | corrigé | `.lien { min-height: 44px }` | 0 lien `.lien` sous 44 px |
| F2-6 | corrigé | nav masquée seulement sous `.js`, bouton Menu masqué sans JS (`site.css`) | sans JS 390 et 320 : 3 liens visibles, débordement 0 |

F3 non traités (hors liste). 0 erreur console, 0 débordement. `DESIGN.md` mis à jour.

À signaler à Benito (inchangé) : adresse BCE différente de celle du site actuel ; auteur et licence de la photo inconnus.
