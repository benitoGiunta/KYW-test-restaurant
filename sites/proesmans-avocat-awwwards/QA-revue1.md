# QA revue1 — proesmans-avocat / awwwards (avocat-v2)

Build : `dist/proesmans-avocat/awwwards/` (7 pages HTML construites, dont `404.html`). Serveur local : port 5486, arrêté après capture.

## Pages capturées

| Page | Dossier de captures | Planche | Source |
|---|---|---|---|
| Accueil `/` | `.shots-proesmans-avocat-awwwards-revue1/home/` | `.shots-proesmans-avocat-awwwards-revue1/home/planche.png` | crawl |
| Matières `/matieres/` | `.shots-proesmans-avocat-awwwards-revue1/proesmans-avocat-item/` | `.shots-proesmans-avocat-awwwards-revue1/proesmans-avocat-item/planche.png` | crawl |
| 404 du site `/404.html` | `.shots-proesmans-avocat-awwwards-revue1/404-site/` | `.shots-proesmans-avocat-awwwards-revue1/404-site/planche.png` | capture ciblée |

Le dossier `.shots-proesmans-avocat-awwwards-revue1/404/` correspond à la 404 de la racine de `dist/` (restaurants), ignorée.

Note outil : `scripts/planche.py` lit `--colonnes` et `--largeur` comme des fichiers (parsing par paires) ; les planches ont été produites avec les valeurs par défaut (1920 px de large, 4 colonnes non appliquées explicitement).

## Chiffres par page (report.json)

| Indicateur | Accueil | Matières | 404 site |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (serious 0) | 0 (serious 0) | 0 (serious 0) |
| Contraste « à vérifier » (axe) | 17 | 13 | 12 |
| LCP desktop (ms) | 60 (em.mot) | 1372 (div.split-line) | 116 (em.mot) |
| LCP mobile (ms) | 836 (em.mot) | 832 (p.chapo) | 852 (em.mot) |
| CLS desktop | 0,012 | 0,013 | 0,005 |
| CLS mobile | 0 | 0 | 0 |
| Débordement horizontal | non | non | non |
| Éléments cachés (gl) | 0 | 0 | 0 |
| Texte caché (réduit) | 0 | 0 | — |
| Clavier : focus invisible / bloqué | aucun / non | aucun / non | aucun / non |
| Cibles tactiles petites (desktop) | 1 (« CC BY-ND 3.0 », 114×22) | 0 | 0 |
| Hauteur page desktop / mobile (px) | 5219 / 4773 | 4841 / 4975 | 1515 / 1208 |
| FPS défilement desktop / mobile | 60 / 60 | 60 / 60 | 60 / 60 |

Les FPS desktop sont mesurés en headless sur GPU logiciel (plancher, non représentatif). Mobile : CPU ralenti 4x, réseau 4G lent.

Clavier, ordre de tabulation : Accueil 12 arrêts (« Aller au contenu » en premier, lien d'accueil, navigation, téléphone, CTA, liens de cartes) ; Matières 12 arrêts ; 404 site 12 arrêts.

## Audit (audit.mjs)

- Résultat : 0 FAIL, 3 WARN.
- WARN `/proesmans-avocat/awwwards/matieres/` : phrase répétée 2 fois « La famille et la vie quotidienne ».
- WARN `site` : pas de `robots.txt`.
- WARN `site` : pas de `sitemap`.

## Contrôle métier (controle-metier.sh)

Aucune ligne ALERTE, « à juger » ou « montant sur ». Lignes du contrôle :
- 6 pages.
- lien 200 `https://avocats.be/aide-juridique`
- lien 200 `https://avocats.be/deontologie`
- code de déontologie lié sur 7 page(s)
- polices tierces : 0
- 404 du site : `dist/proesmans-avocat/awwwards/404.html`

## Pages non capturées par le crawl (à capturer par l'agent suivant)

- `/cabinet/` (`dist/proesmans-avocat/awwwards/cabinet/index.html`)
- `/honoraires/` (`dist/proesmans-avocat/awwwards/honoraires/index.html`)
- `/mentions/` (`dist/proesmans-avocat/awwwards/mentions/index.html`)
- `/rendez-vous/` (`dist/proesmans-avocat/awwwards/rendez-vous/index.html`)

Le journal du crawl (`.logs/proesmans-avocat-awwwards-revue1-shoot.log`) ne liste que l'accueil, `/matieres/` et la 404 ; le rapport d'audit indique un poids de 526 Ko pour `/cabinet/` (page la plus lourde, 417 images).
