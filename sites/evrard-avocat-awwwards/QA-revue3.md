# QA revue 3 — evrard-avocat-awwwards (passe revue3, version avocat-v1)

Build : `dist/evrard-avocat/awwwards/` (scripts/build-site.mjs, exit 0, 7 pages construites).
Serveur de test : `dist` sur http://127.0.0.1:4502/evrard-avocat/awwwards/ (arrêté après les captures).
Audit : 6 pages explorées (crawl), 3 pages capturées (`--crawl --nav`). Faits uniquement.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/evrard-avocat/awwwards/`) | `/home/user/KYW-test-restaurant/.shots-evrard-avocat-awwwards-revue3/home/` | `/home/user/KYW-test-restaurant/.shots-evrard-avocat-awwwards-revue3/home/planche.png` |
| Matières (`/matieres/`) | `/home/user/KYW-test-restaurant/.shots-evrard-avocat-awwwards-revue3/evrard-avocat-item/` | `/home/user/KYW-test-restaurant/.shots-evrard-avocat-awwwards-revue3/evrard-avocat-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-evrard-avocat-awwwards-revue3/404/` | `/home/user/KYW-test-restaurant/.shots-evrard-avocat-awwwards-revue3/404/planche.png` |

Rapports : `<dossier>/report.json` ; synthèse : `/home/user/KYW-test-restaurant/.shots-evrard-avocat-awwwards-revue3/summary.json`.
Note : `scripts/planche.py` n'a pas lu `--colonnes` ni `--largeur` (ils sont traités comme des fichiers, « ignoré 4 », « ignoré 480 ») ; les planches font 1920×5280 px, 19 images chacune.

## Chiffres par page

| Métrique | Accueil | Matières | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 1 (`color-contrast`, 2 nœuds : `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Axe « needs review » contraste | 14 | 11 | 0 |
| LCP desktop | 396 ms (`p.chapo`) | 44 ms (`h2.groupe__titre`) | 28 ms |
| CLS desktop | 0 | 0,003 | 0 |
| LCP mobile (throttlé) | 1860 ms (`p.chapo`) | 820 ms (`p`) | 208 ms |
| CLS mobile | 0,002 | 0,003 | 0 |
| Débordement horizontal (desktop / mobile) | non / non | non / non | non / non |
| Éléments cachés (glHidden) | 0 | 0 | 0 |
| Cibles tactiles petites | 0 | 0 | 1 (« la page d'accueil » 128×20) |
| Clavier : focus visible absent / focus invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : piège (stuck) | non | non | non |
| Lien d'évitement en premier | non | non | non |
| Hover sans changement | 0 | 1 | 2 |
| Mouvement au repos (idleMotion) | oui | non | non |
| Hero stabilisé (settledMs) | 2224 ms | 2226 ms | 2115 ms |
| FPS desktop / mobile (scroll) | 60 / 60 | 60 / 60 | 60 / 60 |
| Titre de page | « Avocat en circulation routière à Assesse et Namur | Avocats Evrard » | « Matières | Avocats Evrard » | « Page introuvable · KYW » |

Remarque sur le clavier de la 404 : la séquence de focus se termine sur « (body: focus left the page) » après « Réalisé par ».

Mesures desktop FPS faites en headless sur GPU logiciel : plancher, non mesure matérielle (indication du rapport).

## Audit (audit.mjs)

- Résultat : **0 FAIL, 2 WARN**.
- WARN site : « no robots.txt ».
- WARN site : « no sitemap ».
- Note : le build indique pourtant `sitemap-index.xml` créé dans `dist` ; le WARN porte sur l'URL servie par l'audit (`/evrard-avocat/awwwards/`), non vérifié plus avant.

## Points ouverts (faits)

- 404 : une violation axe sérieuse de contraste (footer KYW, `.kyw-footer__note` et un `span`).
- 404 : une cible tactile de 20 px de haut (lien « la page d'accueil »).
- Matières : 1 hover sans changement visible ; 404 : 2.
- Crawl : 6 pages explorées, 3 seulement capturées (accueil, matières, 404).
