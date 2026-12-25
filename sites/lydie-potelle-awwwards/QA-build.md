# QA build — lydie-potelle / awwwards (avocat-v3)

Build : `dist/lydie-potelle/awwwards/` (6 pages HTML : index, matieres, mentions, cabinet, rendez-vous, 404). Serveur de test : `dist` sur 127.0.0.1:6006 (arrêté après les captures).

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/lydie-potelle/awwwards/` | `.shots-lydie-potelle-awwwards-build/home/` | `.shots-lydie-potelle-awwwards-build/home/planche.png` |
| Matières `/matieres/` | `.shots-lydie-potelle-awwwards-build/lydie-potelle-item/` | `.shots-lydie-potelle-awwwards-build/lydie-potelle-item/planche.png` |
| 404 du site `/__inconnu` | `.shots-lydie-potelle-awwwards-build/404-site/` | `.shots-lydie-potelle-awwwards-build/404-site/planche.png` |

La 404 racine (`.shots-lydie-potelle-awwwards-build/404/`) concerne `dist/` racine (restaurants) : ignorée.

Pages non capturées par le crawl : **`/mentions/`, `/cabinet/`, `/rendez-vous/`** (à capturer par l'agent suivant, `shoot.mjs <url> --out …`).

Note outil : `planche.py` a traité `--colonnes 4 --largeur 480` comme des fichiers (« ignoré 4 », « ignoré 480 ») ; les planches sont produites avec les options par défaut (1920 px de large, 19 vignettes pour l'accueil et Matières, 14 pour la 404).

## Chiffres (report.json)

| Mesure | Accueil | Matières | 404 site |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (serious) | 0 | 0 | 0 |
| Contrast « à revoir » (axe) | 8 | 6 | 9 |
| CLS desktop / mobile | 0 / 0 | 0 / 0,003 | 0,013 / 0,007 |
| LCP desktop / mobile (ms) | 64 / 928 | 108 / 1628 | 44 / 824 |
| Débordement horizontal | non | non | non |
| Éléments cibles trop petites | 0 | 0 | 0 (desktop) ; 1 sur mobile d'après shoot |
| Texte masqué réduit | 0 | 0 | 0 |
| FPS desktop / mobile | 60 / 60 | 60 / 60 | 60 / 61 |
| Mouvement en réduit | non | non | non |
| Focus visible clavier (k-*) | captures présentes | captures présentes | captures présentes |
| Hover (h-*) | 7 cibles, réaction `moves` ou `color` | idem | 1 cible, `moves` |

Résumé `shoot` (`summary.json`) sur les 3 pages : 0 erreur console, 0 débordement, 0 mouvement réduit. Entrée « 404 » du résumé (URL `__shoot-missing-page-…`, servie par la 404 du site) : `smallTargets` = 1, axe serious = 1 (color-contrast x2) ; non reproduit dans `404-site/report.json` (axe serious = 0). `colorOnly` = 1 (accueil), 2 (Matières).

Ordre de tabulation (keyboard.stops) : « Aller au contenu », LYDIE POTELLE, Matières, Le cabinet, Rendez-vous, téléphone, CTA.

## Audit (`audit.mjs`)

Crawl : 5 pages. Poids le plus lourd : `/rendez-vous/` (~287 Ko ; images 165, JS 60 gz, CSS 4 gz, polices 54).

- FAIL : 0
- WARN : 3
  - `/lydie-potelle/awwwards/` : phrase répétée 2 fois « Rue Galliot 15, boîte 5, 5000 Namur »
  - `site` : pas de `robots.txt`
  - `site` : pas de `sitemap` (alors que `sitemap-index.xml` et `sitemap-0.xml` existent dans `dist/lydie-potelle/awwwards/` ; l'audit ne les détecte pas)

## Contrôle métier (`agents/avocat/v3/controle-metier.sh lydie-potelle awwwards`)

Aucune ligne ALERTE, « à juger » ni « montant sur ». Lignes informatives :

- lien 200 https://avocats.be/aide-juridique
- lien 200 https://avocats.be/deontologie
- lien 200 https://avocats.be/trouver-une-avocate
- code de déontologie lié sur 6 page(s)
- polices tierces : 0
- 404 du site : `dist/lydie-potelle/awwwards/404.html`
- §9 : contenus de diplômes et domaines d'expertise repris (lignes Master en gestion / Master en droit, ULiège)
- Mentions : protection des données présente
- pied KYW : surcharge ≥ 17 px (`font-size: 1.0625rem`)

Journal complet : `.logs/lydie-potelle-awwwards-build-metier.log`.
