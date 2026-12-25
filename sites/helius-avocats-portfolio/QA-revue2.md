# QA revue 2 — helius-avocats / portfolio (avocat-v3)

Build : `dist/helius-avocats/portfolio/` (14 pages HTML, 13 crawlées). Serveur de test : port 5110 (5100 occupé), arrêté après capture.

## Captures par page

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/` | `.shots-helius-avocats-portfolio-revue2/home/` | `.shots-helius-avocats-portfolio-revue2/home/planche.png` |
| `/matieres/` | `.shots-helius-avocats-portfolio-revue2/helius-avocats-item/` | `.shots-helius-avocats-portfolio-revue2/helius-avocats-item/planche.png` |
| 404 du site | `.shots-helius-avocats-portfolio-revue2/404-site/` | `.shots-helius-avocats-portfolio-revue2/404-site/planche.png` |

La 404 racine (`.shots-helius-avocats-portfolio-revue2/404/`) appartient à `dist/` (restaurants), elle est ignorée.

## Chiffres (report.json)

| Mesure | Accueil | /matieres/ |
|---|---|---|
| Erreurs console | 0 | 0 |
| Requêtes en échec | 0 | 0 |
| Violations axe | 0 (serious 0) | 0 (serious 0) |
| Contraste à revoir (axe) | 69 | 8 |
| CLS desktop / mobile | 0 / 0 | 0 / — |
| LCP desktop / mobile (ms) | 76 / 940 | 100 / 764 |
| Chargement load desktop / mobile (ms) | 128 / 1875 | 103 / 1691 |
| FPS scroll desktop / mobile | 60 / 60 | 60 / 60 |
| Débordement horizontal desktop / mobile | non / non | non / non |
| Éléments hors écran (offenders) desktop / mobile | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites desktop / mobile | 0 / 1 (« Helius » 61x21) | 0 / 1 (« Helius » 61x21) |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 |
| Clavier : arrêts de tabulation | 12 | 12 |
| Survol sans changement | 1 (« 1. Droit administratif », h-02) | 0 |

Note : les FPS desktop tournent en headless sur GPU logiciel (plancher, pas une mesure matérielle).

## Audit (audit.mjs)

- 0 FAIL, 3 WARN.
- WARN `/helius-avocats/portfolio/` : phrase répétée 2 fois « Me Gilles Vandermeeren , droit de l’urbanisme et de l’environnement » (espace avant la virgule).
- WARN site : pas de `robots.txt`.
- WARN site : pas de `sitemap`.
- Crawl : 13 pages ; page la plus lourde ~195 KB (images 144, polices 36).

## Pages non capturées par le crawl (à capturer par l'agent suivant)

- `/avocats/`
- `/contact/`
- `/honoraires/`
- `/matieres/droit-administratif/`
- `/matieres/droit-communal/`
- `/matieres/droit-immobilier/`
- `/matieres/environnement/`
- `/matieres/marches-publics/`
- `/matieres/urbanisme/`
- `/mentions/`
- `/rendez-vous/`

## Contrôle métier (controle-metier.sh)

- ALERTE préférentiel (annuaire de la personne ?) : la ligne du journal est tronquée (« rvient lors de colloques et publie. Matières préférentielles Droit des biens »). À juger.
- Liens : `https://avocats.be/aide-juridique` 200 ; `https://avocats.be/deontologie` 200.
- Code de déontologie lié sur 14 pages.
- Polices tierces : 0.
- 404 du site : `dist/helius-avocats/portfolio/404.html`.
- Mentions : protection des données présente.
- Pied KYW : surcharge de taille ≥ 17 px (`font-size:.75rem font-size:1.0625rem`), à vérifier.
- §9 : extrait « (frais de justice, d’huissier ou d’expert). » — rien d'autre signalé.

## Planches

Les planches de l'accueil et de /matieres/ ont été ouvertes : pas de page d'erreur navigateur, pas de page blanche. La planche 404 n'a pas été ouverte.
