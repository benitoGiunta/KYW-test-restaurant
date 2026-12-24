# Révision 2 · SVS Avocats portfolio (révision ciblée F0, F1, F2)

| id | décision | changement | preuve |
|---|---|---|---|
| F0-1 phrase inexacte (Jeunesse) | corrigé | `src/data/site.ts` : « Les mesures judiciaires de protection de la jeunesse relèvent du tribunal de la jeunesse. » | phrase présente sur `/matieres/jeunesse/` à 320, 390, 1440 ; 0 occurrence de l'ancienne dans `dist/` |
| F2-1 intertitres au corps du texte | corrigé | `src/styles/base.css` : `.bloc h2:not(.avocat h2), .six h2` en `--t-m`, interlettrage -0,01em, interligne 1,15, marge basse .75rem | h2 de Honoraires, Contact et Mentions à 20 px (320, 390) et 26 px (1440), marge 12 px ; 0 débordement ; capture Honoraires à 390 et 1440 |

Aucun F1 dans la revue 2. Les noms de `/avocats/` sont exclus de la règle : leur taille (`--t-l`) et leur style ne changent pas.
F3-1 à F3-3 : hors périmètre de cette révision, non traités.

Grep déontologie sur `dist/avocats-svs/portfolio/` : 4 occurrences de « spécialis » (titre sourcé, admis par la revue).
Build : `pnpm build:site` réussi (14 pages). `DESIGN.md` inchangé (aucune décision de design modifiée).
