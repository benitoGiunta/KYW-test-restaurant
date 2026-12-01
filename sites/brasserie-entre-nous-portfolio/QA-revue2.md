# QA revue 2 : brasserie-entre-nous, variante portfolio (captures, phase test)

Build : `sites/brasserie-entre-nous-portfolio` → `dist/brasserie-entre-nous/portfolio/` (exit 0).
Serveur local : `dist` sur http://127.0.0.1:4501/brasserie-entre-nous/portfolio/ (arrêté en fin de passe).
Captures (shoot `--crawl --nav`) : 3 dossiers, 6 pages explorées par l'audit.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/brasserie-entre-nous/portfolio/` | /home/user/KYW-test-restaurant/.shots-brasserie-entre-nous-portfolio-revue2/home/ | /home/user/KYW-test-restaurant/.shots-brasserie-entre-nous-portfolio-revue2/home/planche.png |
| Carte `/carte/` | /home/user/KYW-test-restaurant/.shots-brasserie-entre-nous-portfolio-revue2/brasserie-entre-nous-item/ | /home/user/KYW-test-restaurant/.shots-brasserie-entre-nous-portfolio-revue2/brasserie-entre-nous-item/planche.png |
| 404 | /home/user/KYW-test-restaurant/.shots-brasserie-entre-nous-portfolio-revue2/404/ | /home/user/KYW-test-restaurant/.shots-brasserie-entre-nous-portfolio-revue2/404/planche.png |

Le crawl de l'audit a relevé 6 pages (accueil, carte, histoire, terrasse, emporter, reservation) ; le shoot n'a capturé que l'accueil, `/carte/` et la 404 (`shoot.mjs` : 3 pages shot, sans erreur bloquante).

## Chiffres (report.json)

| Page | Erreurs console | Requêtes en échec | Violations axe | Contraste à vérifier | CLS desktop / mobile | LCP desktop / mobile (ms) | Débordement X desktop / mobile | Éléments cachés (GL) | FPS scroll desktop / mobile |
|---|---|---|---|---|---|---|---|---|---|
| Accueil | 0 | 0 | 0 | 26 | 0,031 / 0,01 | 60 / 2268 | non / non | 0 / 0 | 60 / 60 |
| Carte | 0 | 0 | 0 | 16 | 0 / 0 | 100 / 1052 | non / non | 0 / 0 | 60 / 60 |
| 404 | 0 | 0 | 1 règle (serious) : color-contrast, 2 nœuds | 0 | 0 / 0 | 24 / 208 | non / non | 0 / 0 | 61 / 60 |

- Accueil : mobile en throttling (mobile.throttled = true).
- 404 : `color-contrast` sur `.kyw-footer__note` et un `span` (#6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1).

## Clavier

| Page | Arrêts de tabulation | Lien d'évitement en premier | Focus invisible | Focus bloqué |
|---|---|---|---|---|
| Accueil | 12 | non | 0 | non |
| Carte | 12 | non | 0 | non |
| 404 | 3 | non | 0 | non |

`skipLinkFirst` vaut false sur les trois pages (le premier arrêt est « Aller au contenu » sur accueil et carte ; à vérifier sur la 404).
Sur la 404, le focus sort de la page après « Réalisé par » (« body: focus left the page »).

## Audit (audit.mjs)

- Résultat : **0 FAIL, 16 WARN**.
- WARN répétitions de phrases (site entier) : « Horaires du jour Ouvert du lundi au samedi Rue des Carmes 83, 5000 Nam » (2x sur 6 pages), « 9 h à 15 h 30 » (2x à 6x selon la page), « 9 h à 16 h 30 » (2x à 6x sur accueil et réservation).
- WARN site : pas de `robots.txt`, pas de sitemap au niveau de l'audit (le build a pourtant créé `sitemap-index.xml`).
- Poids de la page la plus lourde : accueil, environ 590 Ko (HTML 8, JS 74 gz, CSS 7 gz, polices 69, images 432).

## Logs

- Build : `/home/user/KYW-test-restaurant/.logs/brasserie-entre-nous-portfolio-revue2-build.log`
- Shoot : `/home/user/KYW-test-restaurant/.logs/brasserie-entre-nous-portfolio-revue2-shoot.log`
- Audit : `/home/user/KYW-test-restaurant/.logs/brasserie-entre-nous-portfolio-revue2-audit.log`
- Planches : `/home/user/KYW-test-restaurant/.logs/brasserie-entre-nous-portfolio-revue2-planche.log`
