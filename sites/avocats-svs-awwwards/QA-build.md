# QA build : avocats-svs / awwwards (avocat-v1, passe build)

Build : `scripts/build-site.mjs sites/avocats-svs-awwwards` → exit 0, 6 pages, sortie `dist/avocats-svs/awwwards/`.
Serveur local : `serve.mjs dist --port 4502` (arrêté après les captures).
Captures : `shoot.mjs http://127.0.0.1:4502/avocats-svs/awwwards/ --crawl --nav`, 3 dossiers de page (le premier essai a échoué faute de serveur démarré ; seul le second compte).

## Pages et captures

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil | `.shots-avocats-svs-awwwards-build/home/` | `.shots-avocats-svs-awwwards-build/home/planche.png` |
| Matière (`/matieres/`) | `.shots-avocats-svs-awwwards-build/avocats-svs-item/` | `.shots-avocats-svs-awwwards-build/avocats-svs-item/planche.png` |
| 404 | `.shots-avocats-svs-awwwards-build/404/` | `.shots-avocats-svs-awwwards-build/404/planche.png` |

Planches : 1920 × 5280 px, 19 images chacune, 4 colonnes de 480 px.

## Chiffres par page (report.json)

| Mesure | Accueil | Matière | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (color-contrast, serious, 2 nœuds) |
| Contraste à vérifier (axe) | 11 | 18 | 0 |
| LCP bureau / mobile (ms) | 44 / 852 (p.lead) | 116 / 840 (p.lead) | 32 / 240 (p) |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments hors écran (offenders) bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites bureau / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128×20) |
| Clavier : arrêts de focus | 12 | 12 | 3 |
| Clavier : focus non visible / invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Lien d'évitement en premier | non | non | non |
| Clavier bloqué | non | non | non |
| Mouvement réduit : texte caché / animation active | 0 / non | 0 / non | 0 / non |

Remarque : « Lien d'évitement en premier = non » sur les trois pages (valeur `skipLinkFirst` du rapport) ; à confirmer avec le champ `keyboard.stops` si besoin.

## Audit (audit.mjs)

- 5 pages explorées depuis `http://127.0.0.1:4502/avocats-svs/awwwards/`.
- Poids de la page la plus lourde : ~116 Ko (HTML 4, JS 61 gz, CSS 5 gz, polices 36, images 11).
- **FAIL : 0.**
- **WARN : 4**
  - `/avocats-svs/awwwards/matieres/` : phrase répétée 2 fois « Les litiges relèvent en principe du tribunal du travail. »
  - `/avocats-svs/awwwards/matieres/` : phrase répétée 2 fois « Me Philippe Versailles titre de spécialiste dans cette matière (annuai… »
  - site : pas de `robots.txt`
  - site : pas de `sitemap` (sitemap-index.xml est pourtant généré par le build, à vérifier côté audit)

## Journaux

`.logs/avocats-svs-awwwards-build-build.log`, `-shoot.log`, `-audit.log`, `-planche-*.log`.
