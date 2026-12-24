# Révision 1 · Englebert legacy (révision ciblée : F0, F1, F2)

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F0-1 | corrigé | « Avocat : Jacques Englebert, avocat au barreau de Namur. » (`mentions-legales.astro`) | build ; page servie à 1440 et 390 |
| F1-1 | corrigé | phrase d'assurance à la voix du cabinet, bloc Hébergement retiré (`mentions-legales.astro`) | grep `dist/` : ni « Glucône » ni « indique disposer » |
| F1-2 | corrigé | une seule liste complète de 13 termes sous le h1, paragraphe supprimé (`site.ts`, `droit-de-l-information.astro`) | 13 étiquettes mesurées |
| F2-1 | corrigé (repli) | « Lire ces textes sur le site actuel (englebert.info) » (`Liste.astro`) ; la source ne donne pas d'URL par article | build |
| F2-2 | corrigé | lien vers la charte RGPD et conservation 10 ans du dossier client (`vie-privee.astro`, `site.ts`) ; source : `charte-rgpd-englebert.txt` | build |
| F2-3 | corrigé | opinion du 23 mars 2026 rétablie (`site.ts`) | première ligne de `/nos-opinions/` |
| F2-4 | corrigé | « Jacques Englebert, avocat au barreau de Namur. » (`Pied.astro`) | texte mesuré sur les pages contrôlées |
| F2-5 | corrigé | section « Trois matières » retirée ; l'ancre `#matieres` du menu vise la liste du héros ; h2 « Le cabinet » et citation passée en h2 (titres des trois entrées en h3) à `--text-section` (`index.astro`, `page.css`, `DESIGN.md`) | capture 390 ; ancre à 559 px (1440) et 393 px (390) ; sloplint accueil 0 FAIL, 0 REFLEX, 0 WARN |
| F2-6 | corrigé | Schibsted Grotesk en woff2 dans le site, liens Google retirés (`Base.astro`, `page.css`, `src/assets/fonts/`) | police chargée, 0 requête externe sur les pages contrôlées |

F3 non traités (hors périmètre). Pas de QA complète.

À signaler au cabinet : fournir les URL article par article des publications.
