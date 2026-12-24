# QA revue 2 — bds-avocats-legacy (faits, sans analyse de design)

Build : `scripts/q.sh bds-avocats-legacy-revue2-build` → exit 0, 28 pages, `dist/bds-avocats/legacy/`.
Serveur : `dist/` sur http://127.0.0.1:4503/bds-avocats/legacy/ (arrêté après les captures).
Captures : `node .claude/skills/awwwards/scripts/shoot.mjs --crawl --nav` → 3 pages capturées.

## Pages capturées

| Page | URL | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | /bds-avocats/legacy/ | `/home/user/KYW-test-restaurant/.shots-bds-avocats-legacy-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-bds-avocats-legacy-revue2/home/planche.png` |
| Fiche article / priorités | /bds-avocats/legacy/nos-priorites/ | `/home/user/KYW-test-restaurant/.shots-bds-avocats-legacy-revue2/bds-avocats-item/` | `/home/user/KYW-test-restaurant/.shots-bds-avocats-legacy-revue2/bds-avocats-item/planche.png` |
| 404 | /__shoot-missing-page-… (page absente) | `/home/user/KYW-test-restaurant/.shots-bds-avocats-legacy-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-bds-avocats-legacy-revue2/404/planche.png` |

Note planches : `scripts/planche.py` lit les options `--colonnes` et `--largeur` comme des fichiers (elles apparaissent en « ignoré 4 » et « ignoré 480 » dans le journal). Les planches ont donc été produites avec les réglages par défaut : 1920 px de large, 19 images chacune.

## Chiffres par page (report.json)

| Mesure | Accueil | nos-priorites | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe violations | 0 | 0 | 1 (color-contrast, 2 nœuds : `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Axe contrast à vérifier | 44 | 9 | 0 |
| LCP desktop | 92 ms (img.affiche-fond) | 64 ms (img) | 24 ms (p) |
| LCP mobile | 904 ms (img.affiche-fond) | 1180 ms (img) | 212 ms (p) |
| CLS desktop | 0,004 | 0,016 | 0 |
| CLS mobile | 0,002 | 0,010 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128×20) |
| Focus clavier sans indicateur visible | 0 | 0 | 0 |
| Focus invisible | 0 | 0 | 0 |
| Piège clavier (stuck) | non | non | non |
| Lien d'évitement en premier | non | non | non |
| Survol sans changement | 1 | 2 | 2 |
| Survol changeant seulement la couleur | 5 | 2 | 0 |
| Texte caché en mouvement réduit | 0 | 0 | 0 |
| Mouvement réduit : écran encore mobile | non | non | non |
| WebGL actif desktop / mobile | non / non | non / non | non / non |

Remarques du rapport : FPS desktop mesuré en headless logiciel (plancher, pas une mesure matérielle) ; mobile en ralentissement CPU 4x et 4G lente.

## Audit SEO/métadonnées (audit.mjs)

- Résultat : **0 FAIL, 45 WARN**. 27 pages explorées.
- WARN récurrents :
  - `missing twitter:card` sur les pages matière (droit-de-linsolvabilite, mediation-commerciale, droit-economique, droit-penal, droit-des-biens), l'article dommage-aux-biens…, mentions-legales, politique-de-confidentialite.
  - Meta description trop courte (40 à 46 caractères, cible 50 à 160) : droit-economique (45), droit-penal (40), droit-des-biens (44), mentions-legales (46), politique-de-confidentialite (41).
  - Titre trop long (74 caractères, max 70) : `/actualites/dommage-aux-biens-la-vetuste-aux-oubliettes-pas-si-vite/`.
  - Site : pas de `robots.txt`, pas de `sitemap` détecté par l'audit (le build indique pourtant `sitemap-index.xml` créé dans `sites/bds-avocats-legacy/dist`).
- Poids de la page la plus lourde : `/bds-avocats/legacy/`, ~1405 Ko (images 1326 Ko).

## Lignes FAIL

Aucune (0 FAIL).

## Pour mémoire

Le 404 porte la seule violation axe sérieuse relevée (contraste du pied de page sur fond clair, 4,36:1).
