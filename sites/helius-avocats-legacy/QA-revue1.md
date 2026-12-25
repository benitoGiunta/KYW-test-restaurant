# QA revue 1 : helius-avocats / legacy (avocat-v3)

Build : `dist/helius-avocats/legacy/`, exit 0 (9 pages construites). Serveur test port 5102, arrêté après capture.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil | `/home/user/KYW-test-restaurant/.shots-helius-avocats-legacy-revue1/home/` | `.../home/planche.png` |
| Notre cabinet | `/home/user/KYW-test-restaurant/.shots-helius-avocats-legacy-revue1/helius-avocats-item/` | `.../helius-avocats-item/planche.png` |
| Page 404 du site | `/home/user/KYW-test-restaurant/.shots-helius-avocats-legacy-revue1/404-site/` | `.../404-site/planche.png` |

La 404 racine (`.shots-helius-avocats-legacy-revue1/404/`, restaurants) est ignorée.

## Pages non capturées par le crawl

Nos compétences, FAQ, Contact, Mentions légales, Vie privée, Cookies. L'agent suivant doit les capturer.

## Chiffres (report.json, desktop / mobile)

| Page | Erreurs console | Requêtes en échec | Axe (violations / serious) | CLS desk / mob | LCP desk / mob (ms) | Débordement | Éléments cachés | Clavier (focus invisible / sans focus visible) |
|---|---|---|---|---|---|---|---|---|
| Accueil | 0 | 0 | 0 / 0 | 0 / 0 | 112 / 1288 | non | 0 | 0 / 0 |
| Notre cabinet | 0 | 0 | 0 / 0 | 0 / 0 | 172 / 796 | non | 0 | 0 / 0 |
| 404 site | 0 | 0 | 0 / 0 | 0 / 0 | 80 / 756 | non | 0 | 0 / 0 |

FPS scroll : 60 desktop et 60 à 61 mobile sur les trois pages. Hover sans changement : accueil 1, Notre cabinet 1, 404 site 2 (le résumé `summary.json` compte aussi `colorOnly` à 4 sur l'accueil, 1 sur Notre cabinet). Petites cibles tactiles : 0 sur les pages sauf la 404 racine (ignorée).

## Audit (audit.mjs)

0 FAIL, 23 WARN. Détail des WARN :
- `no canonical link` sur 8 pages.
- `missing twitter:card` sur 8 pages.
- `sentence repeated 2x` sur l'accueil (3 phrases : noms des avocats et intitulé de pratique) et sur nos-competences (2 phrases).
- `site : no robots.txt`.
- `site : no sitemap` (alors que `sitemap-index.xml` et `sitemap-0.xml` existent dans `dist/helius-avocats/legacy/`; à vérifier si l'audit attend `/sitemap.xml` à la racine du site).

## Contrôle métier

- ALERTE titre en question (7) : « Comment les honoraires sont-ils déterminés ? », « Comment protégeons-nous vos données personnelles ? », « Existe-t-il une aide pour les personnes aux faibles ressources ? », « Le tribunal est-il le seul recours pour régler un problème ? », « Que prévoit la prévention du blanchiment de capitaux ? », « Quelles données collectons-nous ? », « Quels sont les principes et devoirs des avocats ? »
- À juger : §9 (frais de justice, d'huissier ou d'expert) : « Des demandes de provisions son… » (ligne tronquée par le script).
- Montant sur : aucune ligne.
- Liens : `https://avocats.be/aide-juridique` 200 ; `https://avocats.be/deontologie` 200 ; code de déontologie lié sur 2 page(s).
- Polices tierces : 0. Mentions : protection des données présente. 404 du site : `dist/helius-avocats/legacy/404.html`.
- Pied KYW : surcharge de taille ≥ 17 px (`font-size:.75rem font-size:1.0625rem`).

## Contrôle visuel des planches

Planches de l'accueil et de Notre cabinet lues : pages rendues, pas de page d'erreur du navigateur. Pas de serveur mort pendant la capture, donc pas de relance.
