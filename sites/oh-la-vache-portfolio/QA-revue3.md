# QA revue 3 : oh-la-vache, portfolio (faits uniquement)

Build : `scripts/q.sh oh-la-vache-portfolio-revue3-build` : exit 0, 6 pages, `dist/oh-la-vache/portfolio/`.
Serveur local : http://127.0.0.1:4501/oh-la-vache/portfolio/ (arrêté après les captures).

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/oh-la-vache/portfolio/`) | `/home/user/KYW-test-restaurant/.shots-oh-la-vache-portfolio-revue3/home/` | `/home/user/KYW-test-restaurant/.shots-oh-la-vache-portfolio-revue3/home/planche.png` |
| Carte (`/oh-la-vache/portfolio/carte/`) | `/home/user/KYW-test-restaurant/.shots-oh-la-vache-portfolio-revue3/oh-la-vache-item/` | `/home/user/KYW-test-restaurant/.shots-oh-la-vache-portfolio-revue3/oh-la-vache-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-oh-la-vache-portfolio-revue3/404/` | `/home/user/KYW-test-restaurant/.shots-oh-la-vache-portfolio-revue3/404/planche.png` |

Le crawl de l'audit trouve 5 pages : `/`, `/carte/`, `/histoire/`, `/terrasse/`, `/reservation/`. Les captures (`shoot.mjs --crawl --nav`) ne couvrent que l'accueil, la carte et la 404 ; histoire, terrasse et réservation ne sont pas capturées dans cette passe.

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations | 0 | 0 | 1 (color-contrast, sérieux, 2 nœuds) |
| Axe : needs review (contraste) | 29 | 18 | 0 |
| LCP desktop (ms) | 128 | 108 | 44 |
| LCP mobile (ms, throttled) | 1136 | 1244 | 240 |
| CLS desktop | 0.003 | 0.002 | 0 |
| CLS mobile | 0.003 | 0.001 | 0 |
| Débordement horizontal (desktop / mobile) | non / non | non / non | non / non |
| Éléments cachés (texte réduit) | 0 | 0 | 0 |
| Cibles tactiles petites | 0 | 0 | 1 (« la page d'accueil » 128x20) |
| FPS scroll desktop / mobile | 58 / 60 | 58 / 60 | 60 / 60 |
| Mouvement en prefers-reduced-motion | non | non | non |
| Animation au repos | oui (idle, arrêtée en haut) | oui (idle, arrêtée en haut) | non |
| Survol sans changement | 0 sur 8 | 2 sur 6 | 2 sur 2 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus invisible / bloqué | 0 / non | 0 / non | 0 / non |

Notes : les FPS desktop tournent en headless sur GPU logiciel (plancher, pas une mesure matérielle) ; les chiffres mobiles sont à 4x de ralentissement CPU et slow 4G.

Clavier, ordre des arrêts : accueil : « Aller au contenu », logo, Accueil, Carte, La maison, Terrasse, Contact, RÉSERVER, RÉSERVER UNE TABLE, VOIR LA CARTE, deux boutons décoratifs (parasol, verre à pied). Carte : mêmes liens, puis téléphone, Facebook, Instagram. 404 : « la page d'accueil », « Réalisé par », puis sortie du document.

## Audit (audit.mjs)

- FAIL : 0
- WARN : 7
  - 5 × « sentence repeated 2x » (une phrase répétée deux fois) sur chacune des 5 pages : « Horaires du jour Ouvert 7j/7 dès 11:00 Chaussée de Marche 581, 5101 Er… »
  - 1 × site : pas de robots.txt
  - 1 × site : pas de sitemap
- Poids : page la plus lourde `/oh-la-vache/portfolio/`, environ 1232 KB (images 1074 KB, polices 69 KB, JS 74 KB gz, CSS 7 KB gz).
- Le sitemap est pourtant généré au build (`sitemap-index.xml` dans `sites/oh-la-vache-portfolio/dist`) : le WARN porte sur le chemin audité, à vérifier.

## Lignes FAIL

Aucune.
