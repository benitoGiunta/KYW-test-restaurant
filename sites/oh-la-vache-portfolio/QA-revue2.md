# QA revue 2 — oh-la-vache, variante portfolio

Build : `pnpm build:site sites/oh-la-vache-portfolio` (script `scripts/build-site.mjs`), sortie `dist/oh-la-vache/portfolio/`, sans erreur (6 pages).
Serveur local : `dist/` sur http://127.0.0.1:4501/ (arrêté après la capture).
Source des captures : `/home/user/KYW-test-restaurant/.shots-oh-la-vache-portfolio-revue2/`

## Pages capturées

| Page | URL testée | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | /oh-la-vache/portfolio/ | `/home/user/KYW-test-restaurant/.shots-oh-la-vache-portfolio-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-oh-la-vache-portfolio-revue2/home/planche.png` |
| Carte | /oh-la-vache/portfolio/carte/ | `/home/user/KYW-test-restaurant/.shots-oh-la-vache-portfolio-revue2/oh-la-vache-item/` | `/home/user/KYW-test-restaurant/.shots-oh-la-vache-portfolio-revue2/oh-la-vache-item/planche.png` |
| Histoire | /oh-la-vache/portfolio/histoire/ | `/home/user/KYW-test-restaurant/.shots-oh-la-vache-portfolio-revue2/histoire/` | `/home/user/KYW-test-restaurant/.shots-oh-la-vache-portfolio-revue2/histoire/planche.png` |
| Réservation | /oh-la-vache/portfolio/reservation/ | `/home/user/KYW-test-restaurant/.shots-oh-la-vache-portfolio-revue2/reservation/` | `/home/user/KYW-test-restaurant/.shots-oh-la-vache-portfolio-revue2/reservation/planche.png` |
| Terrasse | /oh-la-vache/portfolio/terrasse/ | `/home/user/KYW-test-restaurant/.shots-oh-la-vache-portfolio-revue2/terrasse/` | `/home/user/KYW-test-restaurant/.shots-oh-la-vache-portfolio-revue2/terrasse/planche.png` |
| 404 | URL inexistante | `/home/user/KYW-test-restaurant/.shots-oh-la-vache-portfolio-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-oh-la-vache-portfolio-revue2/404/planche.png` |

Note de méthode : le crawl (`--crawl --nav`) n'a atteint que l'accueil et la carte ; histoire, réservation, terrasse et la carte ont été capturés un par un (`shoot.mjs <url> --nav --out <dossier>`). Les captures de chaque page sont donc dans leur propre dossier.

## Chiffres (report.json)

Le report.json ne contient ni erreurs console, ni requêtes en échec, ni mesure de débordement horizontal : ces champs sont absents du rapport (aucune valeur à reporter).

| Page | Axe serious | Axe contrast (à revoir) | LCP desktop (ms) | CLS desktop | LCP mobile (ms) | CLS mobile | Hauteur desktop / mobile (px) | FPS scroll desktop / mobile | Texte caché (reduced) | Arrêts clavier | Cibles hover |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Accueil | 1 (color-contrast, 1 nœud) | 29 | 208 | 0 | 1216 | 0.003 | 7940 / 8111 | 56 / 60 | 0 | 12 | 8 |
| Carte | 0 | 18 | 124 | 0.002 | 1236 | 0.001 | 12865 / 22019 | 60 / 59 | 0 | 12 | 6 |
| Histoire | 0 | 18 | 152 | 0.049 | 4320 | 0.001 | 3119 / 5082 | 60 / 60 | 0 | 12 | 6 |
| Réservation | 0 | 18 | 88 | 0.001 | 1140 | 0.001 | 2476 / 2292 | 60 / 60 | 0 | 12 | 7 |
| Terrasse | 0 | 17 | 124 | 0.001 | 1108 | 0.001 | 3211 / 4745 | 60 / 60 | 0 | 12 | 7 |
| 404 | 1 (color-contrast, 2 nœuds) | 0 | 40 | 0 | 236 | 0 | 900 / 844 | 60 / 60 | 0 | 3 | 2 |

Temps de chargement (ms, navigation → load) : accueil 189 desktop / 4210 mobile ; carte 158 / 2564 ; histoire 197 / 4272 ; réservation 119 / 2342 ; terrasse 163 / 3471 ; 404 26 / 412. Mobile en throttling (4x CPU, 4G lente).

Accessibilité axe : la seule violation sérieuse est `color-contrast` (accueil : 1 nœud ; 404 : 2 nœuds). Les autres pages n'ont aucune violation.

## Audit (`.claude/skills/awwwards/scripts/audit.mjs`)

Résultat : **0 FAIL, 7 WARN**. Pages crawlées : 5. Page la plus lourde : `/oh-la-vache/portfolio/` (~1232 KB ; HTML 7, JS 74 Ko gz, CSS 7 Ko gz, polices 69, images 1074 Ko).

WARN :
1. Accueil : « sentence repeated 2x » (« Horaires du jour Ouvert 7j/7 de 11:00 à 22:30 Chaussée de Marche 581 »).
2. Carte : même WARN.
3. Histoire : même WARN.
4. Terrasse : même WARN.
5. Réservation : même WARN.
6. Site : pas de `robots.txt`.
7. Site : pas de `sitemap`.

Journal complet de l'audit : `/home/user/KYW-test-restaurant/.logs/oh-la-vache-portfolio-revue2-audit.log`.
