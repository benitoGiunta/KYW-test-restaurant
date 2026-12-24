# QA revue 3 — citalex-avocat / portfolio (avocat-v1)

Build : `scripts/q.sh citalex-avocat-portfolio-revue3-build` : exit 0, 21 pages, `dist/citalex-avocat/portfolio/`.
Serveur local : port 4501 (arrêté après les mesures).
Captures : `shoot.mjs --crawl --nav` : 3 dossiers de pages (home, citalex-avocat-item, 404).

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/citalex-avocat/portfolio/` | `/home/user/KYW-test-restaurant/.shots-citalex-avocat-portfolio-revue3/home/` | `/home/user/KYW-test-restaurant/.shots-citalex-avocat-portfolio-revue3/home/planche.png` |
| Matières `/citalex-avocat/portfolio/matieres/` | `/home/user/KYW-test-restaurant/.shots-citalex-avocat-portfolio-revue3/citalex-avocat-item/` | `/home/user/KYW-test-restaurant/.shots-citalex-avocat-portfolio-revue3/citalex-avocat-item/planche.png` |
| 404 (page inexistante) | `/home/user/KYW-test-restaurant/.shots-citalex-avocat-portfolio-revue3/404/` | `/home/user/KYW-test-restaurant/.shots-citalex-avocat-portfolio-revue3/404/planche.png` |

## Mesures (report.json)

| Mesure | Accueil | Matières | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 1 (`color-contrast`, 2 nœuds : `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1, minimum 4,5:1) |
| Contrastes à vérifier (axe) | 156 | 71 | 0 |
| CLS desktop / mobile | 0 / 0,001 | 0 / 0,002 | 0 / 0 |
| LCP desktop / mobile (ms) | 120 (h1) / 892 (p) | 80 (h1) / 876 (span.ligne__detail) | 24 (p) / 208 (p) |
| Débordement horizontal | non | non | non |
| Éléments hors écran (offenders) | 0 | 0 | 0 |
| Cibles tactiles < 24 px | 0 | 0 | 1 (« la page d'accueil » 128x20) |
| Clavier : pièges / focus invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Mouvement en préférence réduite | non | non | non |
| Hauteur de page desktop / mobile (px) | 7169 / 8497 | 2456 / 3117 | 900 / 844 |
| Titre h1 | 1 | 1 | 1 |

Notes : FPS desktop non mesurable en fiabilité (rendu logiciel headless) ; seuls les chiffres mobiles comptent.
Sur le dossier 404, le lien d'évitement n'est pas en premier (les arrêts clavier sont « la page d'accueil » puis « Réalisé par »).

## Audit (`audit.mjs`)

20 pages explorées. Résultat : **0 FAIL, 28 WARN**.

Les 26 WARN « sentence repeated » portent sur deux phrases répétées dans les pages :
- « → § 6 Préparer votre appel » (accueil, matières, avocats) ;
- « 10h30 à 12h00, 14h00 à 17h00 » (la plupart des pages, dont les fiches avocats et matières) ;
- « Durant les vacances scolaires, le cabinet travaille à bureau fermé les » (accueil, contact, rendez-vous).

Autres WARN :
- site : pas de `robots.txt` ;
- site : pas de `sitemap` (le build produit `sitemap-index.xml` dans `dist/citalex-avocat/portfolio/`, que l'audit ne reconnaît pas, à vérifier).

## Lignes FAIL

Aucune.
