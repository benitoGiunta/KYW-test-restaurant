# QA revue1 — andre-ghesquiere / portfolio (avocat-v2)

Build : `pnpm build:site` via `scripts/build-site.mjs`, exit 0, 6 pages (`dist/andre-ghesquiere/portfolio/`).
Serveur de contrôle : port 5435 (arrêté après contrôle).

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/andre-ghesquiere/portfolio/` | `/home/user/KYW-test-restaurant/.shots-andre-ghesquiere-portfolio-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-andre-ghesquiere-portfolio-revue1/home/planche.png` (19 images) |
| Les matières `/matieres/` | `/home/user/KYW-test-restaurant/.shots-andre-ghesquiere-portfolio-revue1/andre-ghesquiere-item/` | `/home/user/KYW-test-restaurant/.shots-andre-ghesquiere-portfolio-revue1/andre-ghesquiere-item/planche.png` (19 images) |
| 404 du site `/404.html` | `/home/user/KYW-test-restaurant/.shots-andre-ghesquiere-portfolio-revue1/404-site/` | `/home/user/KYW-test-restaurant/.shots-andre-ghesquiere-portfolio-revue1/404-site/planche.png` (14 images) |

La 404 racine du crawl (`__shoot-missing-page`, dossier `404/`) est celle de `dist/` (restaurants) et n'a pas été planchée.

Pages du site non capturées par le crawl (à capturer par l'agent suivant) : `/avocats/`, `/contact/`, `/mentions/`. Le crawl a trouvé 5 pages, 3 ont été capturées.

## Chiffres (report.json)

| Page | Erreurs console | Requêtes en échec | Violations axe | Sérieuses | Contrast à revoir | LCP desktop / mobile | CLS desktop / mobile | Débordement X | Éléments cachés (GL) |
|---|---|---|---|---|---|---|---|---|---|
| Accueil | 0 | 0 | 0 | 0 | 3 | 180 ms / 984 ms | 0 / 0 | non / non | 0 |
| Les matières | 0 | 0 | 0 | 0 | 3 | 48 ms / 960 ms | 0 / 0 | non / non | 0 |
| 404 site | 0 | 0 | 0 | 0 | 3 | 44 ms / 1024 ms | 0 / 0 | non / non | 0 |

- Hauteur page : accueil 6702 px (desktop) / 4458 px (mobile) ; matières 2885 / 3561 ; 404 1001 / 1219.
- Débordement et offenders : aucun sur les trois pages, desktop et mobile.
- Petites cibles tactiles : aucune.
- Titres (h1) : accueil « Julie André et Blaise Ghesquiere, avocats à Namur » ; matières « Les matières » ; 404 « Page introuvable ».
- FPS de défilement : 60 (pire frame 17 ms) sur les trois pages.
- Mouvement réduit : `moving` false, `hiddenText` 0 sur les trois pages.
- Clavier : pas de focus visible absent, pas de focus invisible, pas de piège ; lien d'évitement (« Aller au contenu ») en première position sur les trois pages (`skipLinkFirst` false, à vérifier : le lien existe mais n'est pas le premier focus).
- Ordre de tabulation accueil : 12 arrêts ; deux liens « 081 313 913 » consécutifs, et les liens « Droit de la famille / jeunesse / pénal » tronqués à l'accessible name (« Julie André et Blais », « Blai », « Ghesqu »).
- Ordre de tabulation matières : les noms « Julie André » et « Blaise Ghesquiere » apparaissent trois fois chacun (liens répétés).
- Ordre de tabulation 404 : 12 arrêts ; « 081 313 913 » en double ; lien « info@andre-ghesquiere.be ».

## Audit (audit.mjs)

```
WARN  site   no robots.txt
WARN  site   no sitemap
5 pages crawled from http://127.0.0.1:5435/andre-ghesquiere/portfolio/
heaviest page /andre-ghesquiere/portfolio/: ~689 KB | html 3 | JS 60 (gz) | CSS 6 (gz) | fonts 95 | images 525
0 FAIL, 2 WARN
```

## Contrôle métier (controle-metier.sh)

Aucune ligne ALERTE, « à juger » ou « montant sur ».

```
== andre-ghesquiere/portfolio : 5 pages
lien 200 https://avocats.be/aide-juridique
lien 200 https://avocats.be/deontologie
lien 200 https://avocats.be/trouver-une-avocate
code de déontologie lié sur 1 page(s)
polices tierces : 0
404 du site : dist/andre-ghesquiere/portfolio/404.html
```

## Notes d'exécution

- `scripts/planche.py` a traité `--colonnes 4` et `--largeur 480` comme des fichiers (journal : « ignoré 4 », « ignoré 480 »). Les planches ont été produites en largeur par défaut (1920 px). Les planches sont correctes mais les options ne sont pas prises en compte.
- Le shoot a affiché « 3 pages shot » ; pas d'erreur dans le journal.
