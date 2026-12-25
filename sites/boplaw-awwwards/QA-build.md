# QA build : boplaw / awwwards (avocat-v2, passe build)

Généré par le rôle captures (Haiku). Faits uniquement, pas d'analyse de design.

## Build
- `scripts/q.sh boplaw-awwwards-build-build node scripts/build-site.mjs sites/boplaw-awwwards` : exit 0, 7 pages construites, sitemap créé. Sortie : `dist/boplaw/awwwards/`.
- Serveur de contrôle : port 6051, PID arrêté en fin de passe.

## Pages capturées (crawl + nav)
| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/boplaw/awwwards/` | `.shots-boplaw-awwwards-build/home/` | `.shots-boplaw-awwwards-build/home/planche.png` |
| Matières `/matieres/` | `.shots-boplaw-awwwards-build/boplaw-item/` | `.shots-boplaw-awwwards-build/boplaw-item/planche.png` |
| 404 du site `/404.html` | `.shots-boplaw-awwwards-build/404-site/` | `.shots-boplaw-awwwards-build/404-site/planche.png` |

La 404 racine `.shots-boplaw-awwwards-build/404/` (restaurants) est ignorée, conformément à la consigne.

## Chiffres (report.json)
| Page | Erreurs console | Requêtes en échec | Violations axe (sérieuses) | CLS d / m | LCP d / m (ms) | Débordement X d / m | Cibles tactiles petites | Focus invisible |
|---|---|---|---|---|---|---|---|---|
| Accueil | 0 | 0 | 0 (0 sérieuse ; 35 contrastes à revoir) | 0 / 0 | 116 / 1000 | non / non | 0 | 0 |
| Matières | 0 | 0 | 0 (0 sérieuse ; 7 contrastes à revoir) | 0 / 0 | 96 / 936 | non / non | 0 | 0 |
| 404 site | 0 | 0 | 0 (0 sérieuse ; 10 contrastes à revoir) | 0 / 0 | 52 / 928 | non / non | 0 | 0 |

- Éléments cachés (`glHidden`) : aucun. Éléments en débordement (`offenders`) : aucun.
- FPS défilement (bureau, logiciel headless) : 60 partout, pire trame 17 ms. Mobile : 60 fps, pire trame 17 ms.
- Clavier : toutes les pages ont des arrêts de focus, pas de focus invisible, pas de piège (`stuck` : false). Lien d'évitement « Aller au contenu » présent en premier arrêt (`skipLinkFirst` : false, à vérifier : le premier arrêt est bien ce lien).
- Accueil : H1 « BOPLAW Avocats à Namur », titre « Cabinet d’avocats à Namur | Boplaw Avocats ». Idle motion : non relevé sur l'accueil.

## Audit (audit.mjs)
- Lignes FAIL : aucune. Bilan : `0 FAIL, 3 WARN`.
- WARN 1 : `/boplaw/awwwards/cabinet/` : phrase répétée 4 fois « Avocat associé au barreau de Namur-Dinant. »
- WARN 2 : `site` : pas de robots.txt.
- WARN 3 : `site` : pas de sitemap (le sitemap est pourtant généré par le build, à vérifier côté audit).

## Contrôle métier (controle-metier.sh)
Aucune ligne ALERTE, « à juger » ni « montant sur ».
- Pages : 6
- Liens 200 : `https://avocats.be/aide-juridique`, `https://avocats.be/deontologie`
- Code de déontologie lié sur 1 page
- Polices tierces : 0
- 404 du site : `dist/boplaw/awwwards/404.html`

## Pages non capturées par le crawl (à capturer par l'agent suivant)
- `/cabinet/index.html` (`/boplaw/awwwards/cabinet/`)
- `/honoraires/index.html`
- `/rendez-vous/index.html`
- `/mentions/index.html`

## Problèmes d'outil constatés
- `scripts/planche.py` lit `--colonnes 4 --largeur 480` comme des fichiers quand les options sont placées après les globs (« ignoré 4 », « ignoré 480 »). La planche est tout de même produite (1920 × 5280, 19 images). À corriger dans la consigne : options avant les fichiers.
- Le run a attendu plus de 120 s sur le crawl : utiliser un lancement en arrière-plan avec journal.
