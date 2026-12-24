# Révision 2 · BDS Avocats · awwwards

Périmètre : F0, F1, F2 de REVUE-2 (révision ciblée). 2 corrigés, 0 refusé, 0 impossible. F3 non traités (hors périmètre).

| id | décision | changement | preuve |
|---|---|---|---|
| F0-1 lien du code de déontologie | corrigé | `src/pages/mentions.astro` : `https://avocats.be/deontologie` | grep dans `dist/` (page mentions) ; l'adresse répond 200 |
| F1 | aucun | | |
| F2-1 photo tranchée sur portable | corrigé | `src/styles/site.css` : dès 901 px de large et jusqu'à 920 px de haut, héros resserré (h1 à 13svh au plus, texte au corps de base, marges `--space-s`) ; `object-position` de la photo 50% 62% -> 45% (le 62% rognait aussi le haut des têtes les plus hautes) | captures de fenêtre 1280×720, 1366×768, 1440×900, 1920×1080 : visages des deux rangs entiers au premier écran ; haut de la photo à y = 449 / 456 / 415 / 605 ; pas de débordement horizontal à 390, 768, 901, 1024, 1280, 1366, 1440, 1920 |

Build : `pnpm build:site sites/bds-avocats-awwwards` via `scripts/q.sh`, réussi. Rien n'est commité ni publié.

À signaler à la session mère : les variantes `portfolio` et `legacy` du cabinet lient `https://avocats.be/fr/deontologie` (404 selon REVUE-2, non revérifié ici).
