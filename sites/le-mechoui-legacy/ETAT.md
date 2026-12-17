# ETAT · Le Méchoui legacy · fin de la phase 1 (construction-1)

**Fait** : audit (AUDIT.md, before.txt) ; deal/draw/scaffold, thème Ink ; comps c1/c2, c1 choisi ; DESIGN.md ; pages index, avis, contact, mentions-legales, 404 ; données (`site.ts`, `carte.json` reprise du portfolio, apostrophes typographiques) ; build `pnpm build:site sites/le-mechoui-legacy` OK (5 pages) ; Switcher de la carte (script minimal) ; entrée du journal `.hallmark/log.json`.

**Reste (phases 2 et 3)** : motion (un reveal au plus, états de nav et boutons), nav mobile à vérifier à 375, QA navigateur, sloplint --render avec --url (la passe statique sur dist/ signale 26a et 34 faute de CSS inline ; 456 mots contre 450 : la carte entière compte, à waiver), RAPPORT.md, sweep des gates jugées.

**Décisions** : Ink (teal proche du client) ; Index-First gardé, Counter/edge-aligned/mast tirés, Marquee Hero écarté ; routes `avis` et `mentions-legales` au lieu de `review` et `colofon` ; Mentions légales dans le pied, hors nav ; fixe 081 73 96 06 non affiché (à confirmer) ; e-mail et horaires absents (2 slots `.fill` : horaires, responsable de publication) ; avis 5/5 sur 752 repris du site d'origine, à valider ; Tripadvisor non repris ; commande = lien vers le-mechoui.be.

**Pièges** : q.sh refuse une variable shell dans le chemin du script (hook), utiliser des chemins absolus ; la commande photos de theme.mjs écrase le journal q.sh du même nom (un nom par appel pour garder les crédits) ; un format Python `%` casse sur « 100 % ».
