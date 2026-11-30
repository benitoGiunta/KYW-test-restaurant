# QA revue 2 : Côté Meuse, variante legacy

Faits seulement, extraits des `report.json` et de l'audit. Build : `dist/cote-meuse/legacy/` (8 pages construites). Serveur local : `http://127.0.0.1:4503/cote-meuse/legacy/`.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/cote-meuse/legacy/`) | `/home/user/KYW-test-restaurant/.shots-cote-meuse-legacy-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-cote-meuse-legacy-revue2/home/planche.png` |
| Carte (`/carte/`) | `/home/user/KYW-test-restaurant/.shots-cote-meuse-legacy-revue2/cote-meuse-item/` | `/home/user/KYW-test-restaurant/.shots-cote-meuse-legacy-revue2/cote-meuse-item/planche.png` |
| Page 404 | `/home/user/KYW-test-restaurant/.shots-cote-meuse-legacy-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-cote-meuse-legacy-revue2/404/planche.png` |

Le crawl de l'audit a listé 7 pages (`/cote-meuse/legacy/terrasse-et-interieur/`, `groupe-event-traiteur/`, `contact/`, `reservations/` en plus des trois ci-dessus). Le shoot n'a capturé que 3 dossiers (`--crawl` a produit 3 pages) : les 4 autres pages n'ont pas de captures dans cette passe.

## Chiffres (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations | 0 | 0 | 1 (color-contrast, serious, 2 nœuds : `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4.36:1, seuil 4.5:1) |
| Axe : à vérifier (contraste) | 3 | 0 | 0 |
| LCP desktop | 372 ms (img) | 400 ms (p.lead) | 36 ms (p) |
| LCP mobile (4x CPU, slow 4G) | 760 ms (p.lead) | 760 ms (p.lead) | 216 ms (p) |
| CLS desktop | 0.003 | 0.003 | 0 |
| CLS mobile | 0.002 | 0.031 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors écran (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites desktop | 5 | 4 | 1 |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : focus bloqué | non | non | non |
| Survol (hover) testé | 5 | 5 | 5 |
| FPS de défilement mobile | 61 | 60 | 61 |
| Texte masqué / éléments WebGL cachés | 0 | 0 | 0 |

Cibles tactiles petites (desktop) : accueil : « Toute la carte » 72x18, « info@cotemeuse.com » 157x17, Facebook 52x18, Instagram 54x18, LinkedIn 46x18. Carte : 4 cibles de même type. Mobile : 0 cible petite sur l'accueil.

Note : les FPS desktop sont mesurés en headless sur GPU logiciel (plancher, pas une mesure réelle) ; seuls les chiffres mobiles comptent selon le rapport.

## Audit (audit.mjs)

Résultat : **0 FAIL, 37 WARN**.

Les WARN portent sur les polices (TTF/OTF livrées au lieu de woff2 sur `groupe-event-traiteur/`, `contact/`, `reservations/`, et une police de 376 KB en variable sur `terrasse-et-interieur/` et `groupe-event-traiteur/`). Poids le plus lourd : `/cote-meuse/legacy/terrasse-et-interieur/`, environ 1043 KB (HTML 4, JS 1 gz, CSS 5 gz, polices 376 KB, images 658 KB).

## Fichiers et journaux

- Build : `/home/user/KYW-test-restaurant/.logs/cote-meuse-legacy-revue2-build.log`
- Captures : `/home/user/KYW-test-restaurant/.logs/cote-meuse-legacy-revue2-shoot.log`
- Audit : `/home/user/KYW-test-restaurant/.logs/cote-meuse-legacy-revue2-audit.log`
- Serveur arrêté (port 4503).
