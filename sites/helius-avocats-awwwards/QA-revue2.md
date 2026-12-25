# QA revue 2 — helius-avocats, variante awwwards (avocat-v3)

Build : `scripts/build-site.mjs sites/helius-avocats-awwwards` → exit 0, 7 pages (6 pages du site + 404). Sortie : `dist/helius-avocats/awwwards/`.
Serveur : port 5101, arrêté après les captures.

## Pages capturées et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/helius-avocats/awwwards/` | `/home/user/KYW-test-restaurant/.shots-helius-avocats-awwwards-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-helius-avocats-awwwards-revue2/home/planche.png` |
| Matières `/helius-avocats/awwwards/matieres/` | `/home/user/KYW-test-restaurant/.shots-helius-avocats-awwwards-revue2/helius-avocats-item/` | `/home/user/KYW-test-restaurant/.shots-helius-avocats-awwwards-revue2/helius-avocats-item/planche.png` |
| 404 du site `/helius-avocats/awwwards/404.html` | `/home/user/KYW-test-restaurant/.shots-helius-avocats-awwwards-revue2/404-site/` | `/home/user/KYW-test-restaurant/.shots-helius-avocats-awwwards-revue2/404-site/planche.png` |

La 404 racine (`.shots-helius-avocats-awwwards-revue2/404/`) appartient à `dist/` racine (restaurants) : ignorée.

Note : `planche.py` n'accepte pas `--colonnes` ni `--largeur` ; ces options sont lues comme des fichiers (« ignoré 4 », « ignoré 480 ») et les planches sont produites en largeur 1920 px, 19 images (accueil, matières) et 14 images (404).

## Pages du site non capturées par le crawl

À capturer par l'agent suivant :
- `/helius-avocats/awwwards/cabinet/`
- `/helius-avocats/awwwards/honoraires/`
- `/helius-avocats/awwwards/mentions/`
- `/helius-avocats/awwwards/rendez-vous/`

## Chiffres par page (report.json)

| Indicateur | Accueil | Matières | 404 site |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (serious 0) | 0 (serious 0) | 0 (serious 0) |
| axe « contrast needs review » | 15 | 9 | 9 |
| LCP desktop (ms, élément) | 88 (img) | 68 (non identifié) | 128 (non identifié) |
| LCP mobile (ms, élément) | 1136 (img) | 948 (p.intro) | 916 (p.pied__devise) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal | non / non | non / non | non / non |
| Cibles tactiles trop petites | 0 / 0 | 0 / 0 | 0 / 0 |
| Éléments cachés WebGL | 0 / 0 | 0 / 0 | — |
| Hauteur page desktop / mobile (px) | 6033 / 6046 | 6586 / 9144 | 1530 / 1244 |
| Clavier : arrêts de tabulation | 12 | 12 | 12 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : piège (stuck) | non | non | non |
| Survol : changement de couleur seul | 2 (h-06, h-07 : « +32 81 22 64 53 ») | 3 (h-01 « Droit administratif » ; h-05, h-06 : téléphone) | 0 |
| Survol : absence de changement | 0 | 0 | 0 |
| Mouvement réduit : texte caché / animation | 0 / non | 0 / non | 0 / non |
| FPS défilement desktop (pire trame ms) | 60 (17) | 60 (17) | 60 (17) |
| FPS défilement mobile (pire trame ms) | — | 53 (83) | 60 (17) |

Les FPS desktop sont mesurés sur GPU logiciel (plancher, pas une mesure matérielle). Les mobiles tournent avec ralentissement CPU x4.

## Audit (`audit.mjs`)

Résultat : 0 FAIL, 5 WARN.
- WARN `/helius-avocats/awwwards/matieres/` : phrase répétée 2 fois « Recours contre les décisions sur les permis »
- WARN `/helius-avocats/awwwards/matieres/` : phrase répétée 2 fois « Droit de l’urbanisme et de l’environnement »
- WARN `/helius-avocats/awwwards/rendez-vous/` : phrase répétée 2 fois « Rue Henri Lemaître 86 5000 Namur »
- WARN site : no robots.txt
- WARN site : no sitemap (le build produit `sitemap-index.xml` et `sitemap-0.xml` à la racine du dossier du site)

## Contrôle métier (`agents/avocat/v3/controle-metier.sh helius-avocats awwwards`)

Aucune ligne ALERTE, « à juger » ni « montant sur ». Lignes de sortie utiles :
- 6 pages détectées
- liens 200 : `https://avocats.be/aide-juridique`, `https://avocats.be/deontologie`, `https://avocats.be/trouver-une-avocate`
- code de déontologie lié sur 1 page(s)
- polices tierces : 0
- 404 du site : `dist/helius-avocats/awwwards/404.html`
- §9 (frais de justice, d’huissier ou d’expert) : provisions et rel[...] (ligne tronquée par le script)
- Mentions : protection des données présente
- pied KYW : surcharge ≥ 17 px (`font-size:.75rem font-size:1.0625rem`)

Journal complet : `/home/user/KYW-test-restaurant/.logs/helius-avocats-awwwards-revue2-metier.log`
