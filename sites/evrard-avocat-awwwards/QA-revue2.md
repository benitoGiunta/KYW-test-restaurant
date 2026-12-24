# QA revue 2 — evrard-avocat / awwwards

Build : `pnpm build:site sites/evrard-avocat-awwwards` via `scripts/build-site.mjs` (exit 0, 7 pages, `dist/evrard-avocat/awwwards/`).
Serveur : `.claude/skills/awwwards/scripts/serve.mjs dist --port 4502`, URL `http://127.0.0.1:4502/evrard-avocat/awwwards/`.
Capture : `shoot.mjs --crawl --nav`, dossier `.shots-evrard-avocat-awwwards-revue2/`.
Note : une première tentative de capture a été lancée avant le démarrage du serveur (ERR_CONNECTION_REFUSED) ; les chiffres ci-dessous viennent de la seconde capture, serveur actif.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/evrard-avocat/awwwards/`) | `.shots-evrard-avocat-awwwards-revue2/home/` | `.shots-evrard-avocat-awwwards-revue2/home/planche.png` |
| Matières (`/evrard-avocat/awwwards/matieres/`) | `.shots-evrard-avocat-awwwards-revue2/evrard-avocat-item/` | `.shots-evrard-avocat-awwwards-revue2/evrard-avocat-item/planche.png` |
| 404 | `.shots-evrard-avocat-awwwards-revue2/404/` | `.shots-evrard-avocat-awwwards-revue2/404/planche.png` |

Chaque dossier contient 13 captures desktop (`d-*.png`), 6 mobiles (`m-*.png`), `report.json`. Planches : 1920 × 5280 px, 4 colonnes, 480 px de large.

## Chiffres par page

| Mesure | Accueil | Matières | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe, violations sérieuses | 0 | 0 | 1 (`color-contrast` ×2) |
| Axe, à vérifier (contraste) | 14 | 11 | 0 |
| LCP desktop (ms) | 444 (`p.chapo`) | 60 (`h2.groupe__titre`) | 36 (`p`) |
| LCP mobile throttlé (ms) | 1844 (`p.chapo`) | 832 (`p`) | 228 (`p`) |
| CLS desktop | 0 | 0,003 | 0 |
| CLS mobile | 0,002 | 0,003 | 0 |
| FPS scroll desktop / mobile | 60 / 61 | 60 / 60 | 61 / 61 |
| Débordement horizontal | non | non | non |
| Cibles tactiles trop petites | 0 | 0 | 1 (« la page d'accueil » 128 × 20) |
| Texte caché (réduction de mouvement) | 0 | 0 | 0 |
| Mouvement sous réduction de mouvement | non | non | non |
| Focus clavier non visible | 0 | 0 | 0 |
| Focus invisible | 0 | 0 | 0 |
| Survol sans changement | 0 | 1 | 2 |
| Mouvement au repos | oui | non | non |
| Lien d'évitement en premier | non | non | non |
| Hauteur desktop (px) | 2942 | 4697 | 900 |

Ordre de tabulation (extrait) :
- Accueil : Aller au contenu, Avocats Evrard, Matières, Le cabinet, Honoraires, Rendez-vous, téléphone ×2, Prendre rendez-vous, deux adresses, Infractions à la circulation.
- Matières : Aller au contenu, Avocats Evrard, Matières, Le cabinet, Honoraires, Rendez-vous, téléphone, trois ancres de groupe, contactez-nous, adresse Assesse.
- 404 : la page d'accueil, Réalisé par, sortie du focus hors de la page.

Violation axe relevée sur la 404 : `.kyw-footer__note` et un `span` (#6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1).

## Audit (`audit.mjs`)

6 pages explorées (`http://127.0.0.1:4502/evrard-avocat/awwwards/`). La page la plus lourde est `/evrard-avocat/awwwards/matieres/` (~204 KB ; HTML 4, JS 60 gz, CSS 5 gz, polices 38, images 96).

- FAIL : 0
- WARN : 2 — « no robots.txt », « no sitemap » (le build produit `sitemap-index.xml` dans `dist/`, non détecté par l'audit).

## Écarts entre pages capturées et pages explorées

La capture a produit 3 dossiers (accueil, matières, 404). L'audit a exploré 6 pages. Les 3 autres pages ne sont pas dans `.shots-evrard-avocat-awwwards-revue2/`.

## Planches : avertissements

`scripts/planche.py` affiche « ignoré 4 » et « ignoré 480 » : les valeurs des options `--colonnes` et `--largeur` sont aussi lues comme fichiers. Les options sont bien appliquées (planche 1920 px = 4 × 480) ; les planches sont produites.
