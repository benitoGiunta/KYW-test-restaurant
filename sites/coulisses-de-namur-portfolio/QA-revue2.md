# QA revue 2 — coulisses-de-namur / portfolio

Faits uniquement (build, captures, audit). Aucun fichier source modifié, aucun commit.

Build : `sites/coulisses-de-namur-portfolio` → `dist/coulisses-de-namur/portfolio/`, exit 0, 7 pages Astro construites.
Serveur de contrôle : port 4501, arrêté après les mesures.

## Captures et planches par page

Les captures du shoot couvrent 3 pages (accueil, carte, 404). L'audit a crawlé 6 pages (voir plus bas).

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/coulisses-de-namur/portfolio/` | `/home/user/KYW-test-restaurant/.shots-coulisses-de-namur-portfolio-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-coulisses-de-namur-portfolio-revue2/home/planche.png` |
| Carte `/carte/` | `/home/user/KYW-test-restaurant/.shots-coulisses-de-namur-portfolio-revue2/coulisses-de-namur-item/` | `/home/user/KYW-test-restaurant/.shots-coulisses-de-namur-portfolio-revue2/coulisses-de-namur-item/planche.png` |
| 404 (page introuvable) | `/home/user/KYW-test-restaurant/.shots-coulisses-de-namur-portfolio-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-coulisses-de-namur-portfolio-revue2/404/planche.png` |

Chaque planche fait 1920 px de large (4 colonnes à 480 px), 19 vignettes. Les avertissements « ignoré 4 / ignoré 480 » du script viennent de la lecture des valeurs d'options comme fichiers ; sans effet sur la planche.

Contenu des dossiers : `d-*.png` (bureau, 13 images), `m-*.png` (mobile, 6), `h-*` (survol), `k-*` (focus clavier), `r-*` (mouvement réduit), `report.json`.

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (`color-contrast`, serious, 2 nœuds) |
| Contraste à vérifier (axe) | 5 | 0 | 0 |
| LCP bureau | 100 ms | 72 ms | 48 ms |
| LCP mobile (throttled) | 1052 ms | 1064 ms | 228 ms |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) | 0 | 0 | 0 |
| Cibles tactiles petites (bureau / mobile) | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128×20) |
| Focus clavier invisible / non visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier bloqué | non | non | non |
| Arrêts clavier | 12 | 12 | 3 |
| Survol sans changement | 0 | 0 | 2 (liens « la page d'accueil », « Réalisé par ») |
| Survol couleur seule | 5 | 0 | 0 |
| Curseur suiveur présent | oui | oui | non |
| Mouvement réduit : texte caché / animation | 0 / non | 0 / non | 0 / non |
| FPS défilement bureau (pire trame) | 60 (17 ms) | 60 (17 ms) | 60 (17 ms) |
| Fonts / images (page la plus lourde) | — | — | — |

Titres (h1) : accueil « LES COULISSES », carte « LA CARTE », 404 « Page introuvable ».

## Audit (`audit.mjs`)

Résultat : **0 FAIL, 16 WARN**.

Pages crawlées (6) : accueil, carte, formules, salle, histoire, réservation.

WARN détaillés :
- 14 × « sentence repeated 2x » (phrases répétées dans une même page) : « Midi et soir, du mardi au samedi » (sur 6 pages), « Détail et prix sur la page Facebook du restaurant. » (accueil, formules), « Retrait le 24 décembre, commande avant le 21 (année à confirmer) » (formules), et 5 phrases de plats répétées sur l'accueil (« Cœur de ris de veau… », « Croquettes au fromage… », « Os à moelle rôti… », « Gambas rôties… », « Saint-Marcellin rôti… »).
- 2 × site : pas de `robots.txt`, pas de `sitemap`.

Page la plus lourde : `/coulisses-de-namur/portfolio/salle/`, environ 485 Ko (HTML 3, JS 62 Ko gz, CSS 5 Ko gz, polices 111, images 303).

## Points de non-couverture

- Le shoot n'a pas couvert formules, salle, histoire et réservation : seul l'audit les a parcourues.
- Pas de `robots.txt` ni de `sitemap` dans le build servi à l'audit (le build génère un `sitemap-index.xml` dans `sites/coulisses-de-namur-portfolio/dist`, à vérifier au moment de la publication).
