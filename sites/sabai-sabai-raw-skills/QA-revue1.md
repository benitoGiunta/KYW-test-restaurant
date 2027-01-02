# QA revue 1 — sabai-sabai / raw-skills

Build : `scripts/build-site.mjs sites/sabai-sabai-raw-skills` exit 0 (5 pages, 72 images). Serveur local `dist` sur le port 4504, arrêté après captures.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/sabai-sabai/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-sabai-sabai-raw-skills-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-sabai-sabai-raw-skills-revue1/home/planche.png` |
| Carte `/sabai-sabai/raw-skills/carte/` | `/home/user/KYW-test-restaurant/.shots-sabai-sabai-raw-skills-revue1/sabai-sabai-item/` | `/home/user/KYW-test-restaurant/.shots-sabai-sabai-raw-skills-revue1/sabai-sabai-item/planche.png` |
| Page inexistante (404, ajoutée par le crawl) | `/home/user/KYW-test-restaurant/.shots-sabai-sabai-raw-skills-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-sabai-sabai-raw-skills-revue1/404/planche.png` |

Chaque planche : 4 colonnes, largeur 480 px, 19 images, 1920 x 5280 px. Rapports complets : `report.json` dans chaque dossier.

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations | 0 | 0 | 1 (color-contrast, serious, 2 nœuds) |
| Axe : contraste à vérifier | 4 | 4 | 0 |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP bureau (ms) | 148 | 76 | 40 |
| LCP mobile (ms) | 916 | 992 | 248 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites bureau / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| Éléments cachés (glHidden) bureau | 0 | 0 | 0 |
| Clavier : arrêts de focus | 12 | 12 | 3 |
| Clavier : focus invisible | 1 | 1 | 0 |
| Clavier : focus non visible | 0 | 0 | 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus bloqué | non | non | non |

Pour le bureau, la fluidité du défilement est de 60 fps (pire trame 17 ms) sur les trois pages.

Détail axe sur la 404 : `.kyw-footer__note` et un `span`, texte #6b787d sur fond #fbfaf8, ratio 4,36:1 (seuil 4,5:1).

## Audit (audit.mjs)

FAIL : aucun.

WARN : 12 au total, dont :
- Accueil : « Rue Marguerite Bervoets 59, 1190 Forest » répétée 2 fois ; « Tous les jours, de 12 h à 22 h 30 » répétée 2 fois.
- Carte : 1 tiret cadratin ou demi-cadratin dans le texte visible ; 8 phrases répétées 2 fois (noms de plats suivis du prix, par exemple « Pad Thai nouilles sautées au tamarin… », « Tom Yam Koong (L)… », « Masaman curry… »).
- Infos : « Rue Marguerite Bervoets 59, 1190 Forest » répétée 2 fois.
- Site : pas de `robots.txt`, pas de `sitemap`.

Poids le plus lourd : Carte, environ 782 Ko (718 Ko d'images, 45 polices, 1 JS et 6 CSS compressés).
