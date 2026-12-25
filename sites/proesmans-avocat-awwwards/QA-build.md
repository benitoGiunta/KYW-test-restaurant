# QA build — proesmans-avocat-awwwards (passe build, avocat-v2)

Build : `scripts/build-site.mjs sites/proesmans-avocat-awwwards` — exit 0, 7 pages construites (dist/proesmans-avocat/awwwards/). Serveur : port 5486, arrêté après capture.

Captures : `.shots-proesmans-avocat-awwwards-build/`. Crawl : 2 dossiers de pages capturés (home, matieres) + 404 du site.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/proesmans-avocat/awwwards/`) | `.shots-proesmans-avocat-awwwards-build/home/` | `.shots-proesmans-avocat-awwwards-build/home/planche.png` |
| Matières (`/matieres/`) | `.shots-proesmans-avocat-awwwards-build/proesmans-avocat-item/` | `.shots-proesmans-avocat-awwwards-build/proesmans-avocat-item/planche.png` |
| 404 du site (`404.html`) | `.shots-proesmans-avocat-awwwards-build/404-site/` | `.shots-proesmans-avocat-awwwards-build/404-site/planche.png` |

Remarque outil : `scripts/planche.py` ne reconnaît pas `--colonnes` ni `--largeur` (les valeurs `4` et `480` sont lues comme fichiers, « ignoré »). Les planches ont été produites en largeur par défaut (1920 px).

## Chiffres par page (report.json)

| Mesure | Accueil | Matières | 404 site |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (0 sérieuse) | 0 (0 sérieuse) | 0 (0 sérieuse) |
| Contraste à revoir (axe) | 17 | 13 | 12 |
| LCP desktop | 88 ms (`em.mot`) | 1372 ms (`div.split-line`) | 48 ms (`em.mot`) |
| LCP mobile | 828 ms (`em.mot`) | 840 ms (`p.chapo`) | 840 ms (`em.mot`) |
| CLS desktop | 0,012 | 0,013 | 0,005 |
| CLS mobile | 0 | 0 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles petites desktop | 1 (« CC BY-ND 3.0 » 114x22) | 0 | 0 |
| Cibles petites mobile | 0 | 0 | 0 |
| FPS desktop / mobile | 60 / 60 | 60 / 60 | — |
| Clavier : arrêts de tabulation | 12 | 12 | 12 |
| Clavier : focus non visible / invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement premier arrêt | non | non | non |
| Clavier : focus bloqué | non | non | non |
| Survol sans changement visible | 1 (« Proesmans Avocats ») | 2 (« Proesmans Avocats », « Matières ») | 0 |
| Survol : contraste par couleur seule / élément recouvert | 0 / 0 | 0 / 0 | — |

Le « 404 » listé dans `summary.json` (URL `__shoot-missing-page-…`, 1 cible petite et 1 violation axe sérieuse) est la 404 de la racine de `dist/` (restaurants) : ignorée, conformément à la consigne.

## Audit (`audit.mjs`)

6 pages explorées (`6 pages crawled`). Résultat : **0 FAIL, 4 WARN**.

- WARN `/matieres/` : phrase répétée 2 fois « La famille et la vie quotidienne ».
- WARN site : pas de `robots.txt`.
- WARN site : « no sitemap » (alors que `dist/proesmans-avocat/awwwards/` contient `sitemap-index.xml` et `sitemap-0.xml`).
- WARN `/cabinet/` : image 529 KB `namur-nuit.CE_FPxtj_T13Rb.webp` (compression AVIF/WebP, variante plus légère possible).

## Contrôle métier (`agents/avocat/v2/controle-metier.sh proesmans-avocat awwwards`)

- Aucune ligne ALERTE, « à juger » ni « montant sur ».
- Détail : 6 pages ; liens externes `https://avocats.be/aide-juridique` et `https://avocats.be/deontologie` en 200 ; code de déontologie lié sur 7 page(s) ; polices tierces : 0 ; 404 du site : `dist/proesmans-avocat/awwwards/404.html`.

## Pages non capturées par le crawl (à capturer par l'agent suivant)

- `/cabinet/` (`dist/proesmans-avocat/awwwards/cabinet/index.html`)
- `/honoraires/` (`dist/proesmans-avocat/awwwards/honoraires/index.html`)
- `/rendez-vous/` (`dist/proesmans-avocat/awwwards/rendez-vous/index.html`)
- `/mentions/` (`dist/proesmans-avocat/awwwards/mentions/index.html`)

Le crawl a relevé 6 pages ; seules `/` et `/matieres/` ont produit un dossier de captures.
