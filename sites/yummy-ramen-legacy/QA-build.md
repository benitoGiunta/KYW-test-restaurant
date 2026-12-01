# QA build — yummy-ramen / legacy (passe build, phase test)

Source : `dist/yummy-ramen/legacy/`, servie en local (`.claude/skills/awwwards/scripts/serve.mjs`, port 4503, arrêté après usage).
Build : `scripts/build-site.mjs sites/yummy-ramen-legacy` : exit 0, 2 pages (index, 404), journal `.logs/yummy-ramen-legacy-build-build.log`.
Crawl audit : 1 page explorée (la page d'accueil, aucun lien interne suivi par le crawl). Shoot `--nav` : aucun lien cliquable trouvé.

## Pages

| Page | Captures | Planche |
|---|---|---|
| Accueil `/yummy-ramen/legacy/` | `/home/user/KYW-test-restaurant/.shots-yummy-ramen-legacy-build/home/` (d-*, h-*, k-*, m-*, r-*, report.json) | `/home/user/KYW-test-restaurant/.shots-yummy-ramen-legacy-build/home/planche.png` |
| 404 (`__shoot-missing-page-…`) | `/home/user/KYW-test-restaurant/.shots-yummy-ramen-legacy-build/404/` | `/home/user/KYW-test-restaurant/.shots-yummy-ramen-legacy-build/404/planche.png` |

Journal shoot : `.logs/yummy-ramen-legacy-build-shoot.log`. Journal audit : `.logs/yummy-ramen-legacy-build-audit.log`.

## Chiffres (report.json)

| Indicateur | Accueil | 404 |
|---|---|---|
| Erreurs console | 1 : « Failed to load resource: 404 » (desktop, URL non précisée par le rapport) | 0 |
| Requêtes en échec | 0 | 0 |
| Axe, violations | 0 | 1 (`color-contrast`, serious, 2 nœuds) |
| Axe, contrastes à vérifier | 90 | 0 |
| LCP desktop / mobile (ms) | 820 / 1260 (élément : img) | 40 / 232 (élément : p) |
| CLS desktop / mobile | 0,003 / 0,004 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non |
| Éléments hors cadre (offenders) desktop / mobile | 0 / 0 | 0 / 0 |
| Cibles tactiles petites desktop | 5 (ex. « Voir la carte imprimée 2024 » 190×19, « 081 43 50 06 » 84×19, « Facebook » 68×19) | 1 (« la page d'accueil » 128×20) |
| Cibles tactiles petites mobile | 1 (« YUMMY RAMEN » 82×20) | 1 (« la page d'accueil » 128×20) |
| Canvas GL (glOn / glHidden) | faux / aucun | faux / aucun |
| FPS défilement desktop / mobile | 60 / 61 | 60 / 61 |
| Temps de chargement (loadMs) desktop / mobile | 818 / 1566 | 32 / 413 |
| Clavier : focus invisible / sans focus visible / bloqué | 0 / 0 / non | 0 / 0 / non |
| Clavier : lien d'évitement en premier | non | non |
| Clavier : arrêts de tabulation | 12 (lien « Aller au contenu », navigation, COMMANDER, APPELER, bouton RAMEN, carte imprimée) | 3 (dont « focus left the page ») |
| Survol : pas de changement visible / couleur seule | 2 / 3 (h-01 « Commander en ligne », h-03 « Yummy Ramen » ; h-02 « Appeler », h-04 « Carte », h-05 « Commander ») | 2 / 0 (h-01, h-02) |
| Survol : éléments recouverts | 0 | 0 |

Remarque : « Aller au contenu » est le premier arrêt clavier de l'accueil, mais `skipLinkFirst` vaut `false` dans le rapport.

## Audit (audit.mjs, site entier)

- **FAIL : 0.**
- **WARN : 14.** Principaux : `robots.txt` absent ; `sitemap` absent ; phrase répétée 6 fois (« 12:00 à 15:30 18:00 à 22:30 ») ; 4 polices `ttf/otf` servies (à convertir en woff2) ; fonts 375 Ko (variante trop lourde) ; page la plus lourde ~1109 Ko (images 723 Ko, JS 1 Ko gz, CSS 4 Ko gz).
- Journal complet : `.logs/yummy-ramen-legacy-build-audit.log`.

## Problèmes d'outil constatés

- `scripts/planche.py` : ses options `--colonnes` et `--largeur` sont lues avec un `zip` sur `argv` mais leurs valeurs (`4`, `480`) restent dans la liste des images (`ignoré 4 …`, `ignoré 480 …`). Les planches ont donc été faites avec les valeurs par défaut (3 colonnes, 640 px), produites sans erreur. Non corrigé (aucun fichier source modifié).
- Un `curl` nu a été refusé par le hook de sobriété ; relancé via `scripts/q.sh`.
- Premier passage shoot/audit lancé avant le démarrage du serveur (échec `ERR_CONNECTION_REFUSED`) ; relancé après démarrage, résultats ci-dessus.

Aucun fichier source modifié. Aucun commit. Aucun push.
