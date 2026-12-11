# ETAT · atelier-terroirs legacy · phase 3 sur 3

## Fait (phase 2)
Nav : menu popover (burger 44 px, aria-expanded, Échap), marque réduite au téléphone. Contrôles : huit états (`.btn`, chips, tuiles, champs), un seul primaire pêche (compteur, « Voir la carte » et envoi de réservation en contour). Formulaires réservation et contact : labels visibles, `novalidate`, validation au blur puis à l'input, message « Rien n’a été envoyé » (`src/scripts/site.js`), select natif des couverts. Horaires : jour courant. Tuiles cliquables, rubrique de carte choisie. Hero : bande photo dans le premier écran (`svh`), contour `--pad-x` safe-area. Contrastes mesurés : bordure de champ remontée à oklch 72 % (3,3:1). Reduced motion : règle globale `base.css` + fondu seul du menu. sloplint hero (render, 4 tailles) : 0 REFLEX, seul reste FAIL 34 (faux positif connu : `base.css` porte `overflow-x: clip`). Contrôle Playwright : 0 débordement à 320/375/768/1280/1920 sur 9 pages, 0 bouton replié, 0 cible sous 44 px à 375, 0 erreur console. Build OK (`dist/atelier-terroirs/legacy/`), noindex et pied KYW sur les 9 pages, aucun tiret cadratin.

## Reste (phase 3)
Sweep final, RAPPORT.md, entrée du journal `.hallmark/log.json`, `pnpm index`, commit de `dist/`. Captures complètes par l'agent « captures » (non faites ici). Vérifier au rendu : listes des pages `evenements`, `salles`, `plats-a-emporter` (tuiles et liens étirés non contrôlés visuellement), WARN 49 « Composer mon menu des Fêtes » (libellé long, `nowrap` posé, vérifier à 320).

## Pièges
- `pattern` HTML : Astro supprime les backslashes, et le mode `v` du navigateur refuse `()` ou `-` non échappés dans une classe : motif sans caractère spécial (`[0-9+ .]{8,}`).
- Pas d'outil Agent : revue hero faite en `self`, à confirmer par la revue.
- Le serveur de dev est arrêté (PID 12984 tué).

## Hypothèses
- Pas d'état ouvert/fermé (coupures de service inconnues) ; couverts 1 à 20 toujours sans source (à vérifier) ; reveal absent par choix du thème Squeeze.

## Phase 3
QA : prix des tuiles nowrap, contraste pied KYW, build OK, index régénéré. Restent : sloplint complet, finish review, journal `.hallmark/log.json`, DESIGN.md 72 cases, WARN og/robots (voir RAPPORT.md).
