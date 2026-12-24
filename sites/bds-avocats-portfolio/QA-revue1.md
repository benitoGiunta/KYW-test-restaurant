# QA revue 1 : bds-avocats, portfolio (version avocat-v1)

Build : `pnpm build:site` OK (16 pages, `dist/bds-avocats/portfolio/`). Serveur local 127.0.0.1:4501, arrêté après les captures.
Captures : crawl et navigation avec `shoot.mjs --crawl --nav` (15 pages explorées, captures regroupées par type de page).

## Captures et planches

| Type de page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`home`) | `/home/user/KYW-test-restaurant/.shots-bds-avocats-portfolio-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-bds-avocats-portfolio-revue1/home/planche.png` |
| Fiche matière (`bds-avocats-item`) | `/home/user/KYW-test-restaurant/.shots-bds-avocats-portfolio-revue1/bds-avocats-item/` | `/home/user/KYW-test-restaurant/.shots-bds-avocats-portfolio-revue1/bds-avocats-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-bds-avocats-portfolio-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-bds-avocats-portfolio-revue1/404/planche.png` |

Chaque planche fait 1920 px de large (4 colonnes de 480 px), 19 images, 5280 px de haut.

## Chiffres (report.json)

| Mesure | Accueil | Fiche matière | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (serious) | 0 | 0 | 1 |
| Contraste à revoir (axe) | 6 | 0 | 0 |
| CLS desktop | 0 | 0 | 0 |
| CLS mobile | 0 | 0 | 0 |
| LCP desktop (ms) | 56 | 48 | 36 |
| LCP mobile (ms) | 1008 | 972 | 224 |
| Élément LCP | `h2.porte__titre` | `h1.t-xl` | `p` |
| Débordement horizontal mobile | non | non | non |
| Débordement horizontal desktop | non | non | non |
| Éléments hors zone (offenders) mobile | 0 | 0 | 0 |
| Cibles tactiles petites mobile / desktop | 0 / 0 | 0 / 0 | 1 / 1 |
| Éléments cachés (texte masqué lu) | présent (`hiddenText` dans reduced) | présent | présent |
| Focus clavier sans indicateur visible | 0 | 0 | 0 |
| Focus clavier invisible | 0 | 0 | 0 |
| Focus bloqué | non | non | non |
| Survols testés (hover targets) | 7 | 7 | 2 |
| FPS scroll desktop (plancher, rendu logiciel) | 60 | 60 | 60 |

Pour l'accueil, l'ordre de tabulation commence par « Aller au contenu », puis le logo, puis les liens de navigation.

## Audit (audit.mjs)

- FAIL : 0
- WARN : 23

Détail des WARN :
- 3 répétitions de phrases sur `/avocats/` (2 fois, 2 fois, 3 fois).
- 1 tiret cadratin ou demi-cadratin dans le texte visible sur : `/honoraires/`, `/contact/`, `/exposer-votre-situation/`, `/matieres/contrats/`, `/matieres/biens/`, `/matieres/responsabilite/`, `/matieres/famille/`, `/matieres/insolvabilite/`, `/matieres/mediation-commerciale/`, `/matieres/penal/` ; 2 tirets sur `/mentions/`.
- Site : pas de `robots.txt`.
- Site : pas de `sitemap` détecté par l'audit, alors que le build écrit `sitemap-index.xml` dans `dist/`.

## Faits à noter

- Le crawl a trouvé 15 pages, mais le shoot ne sort que 3 dossiers (un par type de page).
- L'axe « serious » du 404 compte 1 violation ; le détail de la règle n'est pas extrait dans ce résumé.
- Le premier lancement de `shoot.mjs` a échoué (serveur pas encore démarré) ; le second lancement est celui retenu.
