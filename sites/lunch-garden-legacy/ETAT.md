# ETAT · lunch-garden · legacy · phase 1/3 (18/12/2026)

**Fait** : audit sloplint avant (AUDIT.md), deal (Squeeze 1/3), draw 8194fd, scaffold + stamp, tokens, DESIGN.md (Picks), 9 pages + 404 statiques en français, composants (Nav, Carte Switcher/liste, Horaires, Footer en lettre, Photo), photos client en WebP 640/1280, site.ts, build OK (10 pages) vers dist/lunch-garden/legacy/.
**Reste** : comps c1/c2 (non faites) ; sloplint --render sur le site ; captures et QA ; barre d'action collante en bas (la barre actuelle n'est que le bouton Appeler de la barre de nav, body a padding-bottom 72 px inutilisé) ; rétraction de la nav ; contrôle KywFooter sur toutes les routes (grep) ; preflight.json ; entrée de .hallmark/log.json par `theme.mjs log` ; vérifier fold 1280x800 du hero ; deux slots `.fill` (prix des plats, fonctionnement carte client).
**Décisions** : maquette centrée sur Jambes (hypothèse du dossier) ; langue française, noms de plats d'origine gardés ; aucune réservation inventée, action = carte et téléphone ; plats sans prix quand le site n'en donne pas ; avis Tripadvisor non repris.
**Pièges** : voir data/usage/test-4/lecons-proposees/lunch-garden.md.
