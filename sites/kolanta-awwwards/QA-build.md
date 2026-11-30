# QA build : kolanta / awwwards (phase test)

Statut : INCOMPLET. Build OK, captures interrompues, audit non lancé.

- Build : `scripts/build-site.mjs sites/kolanta-awwwards` exit 0, 5 pages, sortie `dist/kolanta/awwwards/` (journal `.logs/kolanta-awwwards-build-build.log`).
- Serveur 4502 : HTTP 200 sur `/kolanta/awwwards/` (arrêté).
- Captures : `.shots-kolanta-awwwards-build/home/` partiel (d-00 à d-07, h-01 à h-07, k-01 à k-04, m-01 à m-06, r-01/r-02 ; pas de `report.json`). Dossier `kolanta-item/` (carte) non terminé. Run arrêté et relancé ; le run est resté bloqué à « shooting home » sans `report.json`.
- Planches (`scripts/planche.py`) : non produites.
- Audit (`audit.mjs`) : non lancé.
- Chiffres report.json (erreurs console, requêtes en échec, axe, CLS, LCP, débordement, clavier) : indisponibles.
- FAIL / WARN : indisponibles.

Reste à faire : relancer `shoot.mjs` (sortie complète dans `.logs/kolanta-awwwards-build-shoot.log`), puis planches, puis audit.
