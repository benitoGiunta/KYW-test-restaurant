# QA build : kolanta / portfolio (passe build, phase test)

Statut : INCOMPLET. Build OK ; captures interrompues (une seule page capturée) ; audit terminé.

## Build
- `scripts/build-site.mjs sites/kolanta-portfolio` : exit 0, 6 pages (404, carte, emporter, histoire, index, reservation), sitemap-index.xml généré. Journal : `.logs/kolanta-portfolio-build-build.log`.

## Captures
- Dossier : `/home/user/KYW-test-restaurant/.shots-kolanta-portfolio-build/`
- Seule la page `home` a des captures (d-00 à d-92, k-01/k-02, h-01 à h-03). Pas de `report.json` pour `home`, donc pas de chiffres console/axe/CLS/LCP extraits.
- Le shoot a été lancé avec `--crawl --nav` et n'a pas encore écrit la fin de son journal au moment de cette note. Les pages carte, emporter, histoire, reservation et 404 ne sont pas capturées.
- Planches (`scripts/planche.py`) : non produites.

## Audit (`audit.mjs`, racine http://127.0.0.1:4501/kolanta/portfolio/)
- FAIL : 0
- WARN : 7
  - `/kolanta/portfolio/` : phrase répétée 4x « 12h00 à 14h30, 18h30 à 22h30 »
  - `/kolanta/portfolio/carte/` : même phrase, 2x
  - `/kolanta/portfolio/emporter/` : même phrase, 2x
  - `/kolanta/portfolio/histoire/` : même phrase, 2x
  - `/kolanta/portfolio/reservation/` : même phrase, 4x
  - site : pas de robots.txt
  - site : pas de sitemap (le sitemap-index.xml existe pourtant dans dist/, à vérifier)
- 5 pages crawlées ; page la plus lourde : `/kolanta/portfolio/` ~1672 KB (HTML 6, JS 61 gz, CSS 7 gz, fonts 54, images 1545 KB).

## Serveur
- `serve.mjs dist --port 4501` arrêté (PID 11300 consigné dans `.logs/serve-portfolio.pid`).

## Reste à faire
- Relancer `shoot.mjs --crawl --nav` jusqu'à `pages shot` dans le journal, puis planches et extraction des report.json.
