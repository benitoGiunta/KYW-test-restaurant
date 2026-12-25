# QA revue 1 : strepenne-avocat / awwwards (avocat-v3)

Build : `dist/strepenne-avocat/awwwards/` (exit 0, 6 pages). Serveur 4896, arrêté après les captures.
Faits seulement, sans analyse de design.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/strepenne-avocat/awwwards/` | `/home/user/KYW-test-restaurant/.shots-strepenne-avocat-awwwards-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-strepenne-avocat-awwwards-revue1/home/planche.png` |
| Matières `/matieres/` | `/home/user/KYW-test-restaurant/.shots-strepenne-avocat-awwwards-revue1/strepenne-avocat-item/` | `/home/user/KYW-test-restaurant/.shots-strepenne-avocat-awwwards-revue1/strepenne-avocat-item/planche.png` |
| 404 du site `404.html` | `/home/user/KYW-test-restaurant/.shots-strepenne-avocat-awwwards-revue1/404-site/` | `/home/user/KYW-test-restaurant/.shots-strepenne-avocat-awwwards-revue1/404-site/planche.png` |

La planche de l'accueil et celle de Matières ont été ouvertes : pas de page d'erreur navigateur, rendu normal.
La 404 racine (dossier `404/`, dist/ racine) est ignorée, conformément à la consigne.

## Chiffres (report.json)

| Mesure | Accueil | Matières | 404 site |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (serious 0) | 0 (serious 0) | 0 (serious 0) |
| LCP desktop (ms) | 72 | 56 | 68 |
| CLS desktop | 0,001 | 0 | 0 |
| LCP mobile (ms) | 772 | 1852 | 788 |
| CLS mobile | 0,01 | 0 | 0 |
| Débordement horizontal (desktop / mobile) | non / non | non / non | non / non |
| Éléments cachés (GL, petites cibles) | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Lien d'évitement en premier | non | non | non |
| FPS scroll desktop / mobile | 60 / 60 | 60 / 60 | 60 / 60 |

Note du rapport : les FPS desktop tournent sur GPU logiciel headless, donc à traiter comme un plancher.

Capture ciblée du crawl (summary.json) : accueil et Matières, 0 violation axe, 0 hover sans changement, 0 focus invisible.

## Audit (audit.mjs)

Résultat : 0 FAIL, 4 WARN. Crawl de 5 pages ; page la plus lourde : `/cabinet/` (~118 Ko).
- WARN `/matieres/` : phrase répétée 2 fois « Droit des contrats et de la distribution »
- WARN `/matieres/` : phrase répétée 2 fois « Droit de la concurrence, des pratiques du commerce et de la consommation »
- WARN site : pas de robots.txt
- WARN site : pas de sitemap (le sitemap-index.xml est pourtant généré par le build : à vérifier)

## Pages non capturées par le crawl (à capturer par l'agent suivant)

- `/cabinet/` (`sites/strepenne-avocat-awwwards/dist` : `/strepenne-avocat/awwwards/cabinet/`)
- `/mentions/`
- `/rendez-vous/`

Les dossiers `home/` et `strepenne-avocat-item/` contiennent aussi des captures d'hover, de focus et de transition, lues par planche.

## Contrôle métier (controle-metier.sh strepenne-avocat awwwards)

- Lien 200 : https://avocats.be/deontologie ; code de déontologie lié sur 1 page(s)
- Polices tierces : 0
- 404 du site : `dist/strepenne-avocat/awwwards/404.html`
- Mentions : protection des données présente
- Pied KYW : surcharge ≥ 17 px (font-size 1.0625rem), information seulement

Lignes ALERTE (toutes « préférentiel », annuaire de la personne ?) :
- ALERTE préférentiel (annuaire de la personne ?) : (Francophone). Cabinet Rue Léanne 96 à Namur : matières préférentielles et secteurs. (meta, canonical, og:url)
- ALERTE préférentiel (annuaire de la personne ?) : « Avec les impôts directs et indirects, les matières préférentielles de Me Strepenne. » (accueil)
- ALERTE préférentiel (annuaire de la personne ?) : « Français Matières préférentielles » (navigation)
- ALERTE préférentiel (annuaire de la personne ?) : « Les matières préférentielles de Me Laurent Strepenne, avec… » (page Matières)
- ALERTE préférentiel (annuaire de la personne ?) : meta description « Les matières préférentielles de Me Laurent Strepenne à Namur… » (Matières)

Aucune ligne « à juger » ni « montant sur ».

## Problèmes d'outillage constatés

- `scripts/planche.py` : les options `--colonnes 4 --largeur 480` ont été lues comme des fichiers (« ignoré 4 », « ignoré 480 ») ; les planches sont produites malgré tout, mais sans ces réglages (1920 px de large, 19 et 14 images).
- Le shoot du crawl a aussi capturé `__shoot-missing-page-…` (la 404 racine), dont l'axe affiche color-contrast x2 : hors périmètre, non compté.
