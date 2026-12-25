# QA revue 2 : derenne-associes / portfolio (avocat-v3)

Faits seulement. Build : `dist/derenne-associes/portfolio/` (9 pages, sans erreur). Serveur de test : port 5870, arrêté après les captures.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/derenne-associes/portfolio/` | `.shots-derenne-associes-portfolio-revue2/home/` | `.shots-derenne-associes-portfolio-revue2/home/planche.png` |
| Matières `/matieres/` | `.shots-derenne-associes-portfolio-revue2/derenne-associes-item/` | `.shots-derenne-associes-portfolio-revue2/derenne-associes-item/planche.png` |
| 404 du site `/404.html` | `.shots-derenne-associes-portfolio-revue2/404-site/` | `.shots-derenne-associes-portfolio-revue2/404-site/planche.png` |

Note : `scripts/planche.py` a traité `--colonnes 4` et `--largeur 480` comme des fichiers (« ignoré ») ; les planches ont été produites quand même, en 1920 px de large.

Ignoré : la 404 racine de `dist/` (restaurants), captée sous `.shots-derenne-associes-portfolio-revue2/404/`.

## Chiffres par page (report.json)

| Mesure | Accueil | Matières | 404 site |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (serious 0, à revoir contraste 31) | 0 (serious 0, à revoir contraste 52) | 0 (serious 0, à revoir contraste 12) |
| CLS mobile | 0,001 | 0 | n.d. |
| LCP mobile | 1032 ms | 1116 ms | n.d. |
| LCP desktop | n.d. | n.d. | n.d. |
| Débordement horizontal | non mesuré dans le rapport | non mesuré | non mesuré |
| Éléments cachés (hiddenText) | 0 | 0 | 0 |
| Focus clavier visible manquant | 0 | 0 | 0 |
| Focus invisible | 0 | 0 | 0 |
| Lien d'évitement (skip link) premier | non | non | non |
| Survol sans changement | 0 | 0 | 2 cibles (voir summary) |
| Mouvement en réduit | non | non | non |
| Stabilisation du hero | 5484 ms | 2259 ms | n.d. |

Aucune capture ne montre de page d'erreur navigateur (contrôle v3 fait sur les planches d'accueil et de matières).

## Audit (audit.mjs)

- 0 FAIL, 21 WARN, 8 pages crawlées, page la plus lourde `/avocats/` (~418 KB).
- WARN répétés de phrases : accueil (« Me Macha Vanhooland : Circulation routière » x4 ; « Notre cabinet s’engage… » x2 ; « Me Lydie Potelle : Réparation du dommage » x2 ; « Me Macha Vanhooland : Réparation du dommage » x2 ; « Que vous soyez confronté… » x2 ; « Me Lydie Potelle : Responsabilité civile » x2 ; « Me Macha Vanhooland : Responsabilité civile » x2) ; `/matieres/` (x3 pour deux avocats) ; `/avocats/` (x2) ; `/honoraires/` (« Les avocats sont soumis au régime de la TVA… » x2).
- WARN tiret : 2 tirets em/en dans le texte visible sur `/avocats/`, `/honoraires/`, `/publications/`.
- WARN site : pas de `robots.txt`, pas de `sitemap`.

## Contrôle métier (controle-metier.sh)

Aucune ligne ALERTE. Lignes à juger :
- Liens externes : avocats.be/aide-juridique 200 ; avocats.be/deontologie 200 ; code de déontologie lié sur 9 page(s).
- Polices tierces : 0.
- 404 du site : `dist/derenne-associes/portfolio/404.html`.
- Mentions : protection des données présente.
- Pied KYW : surcharge de taille ≥ 17 px (`font-size:.75rem` / `font-size:1.0625rem`).
- §9 (passages à juger, extraits) : « Négocier permet de gagner du temps, d’éviter des frais… » ; « Titulaire d’un Master de spécialisation en droit social (ULB 2023) » ; « Titulaire d’un Master de spécialisation en notariat (UCL 2021) » ; « Master en gestion à finalité spécialisée en droit de l’ULiège (2019) » ; lien « produits-defectueux-vers-une-meilleure-protection-des-consommateurs » ; « Spécialiste en droit de la responsabilité, assurances et circulation routière » ; « Avocat au Barreau de Huy à partir de 1998… » ; « frais (recommandé, huissier, greffe, expert…) nécessités par le dossier… » ; « Produits défectueux : vers une meilleure protection des consommateurs ? » ; « Master en droit à finalité spécialisée Justice civile et pénale de l’UCL » ; « Master en droit à finalité spécialisée en gestion (ULiège 2020) » ; « à charge de la partie adverse en cas de succès (frais d’huissier, greffe, expert…) ».

## Pages non capturées par le crawl (à capturer par l'agent suivant)

- `/avocats/`
- `/honoraires/`
- `/publications/`
- `/contact/`
- `/mentions/`
- `/rendez-vous/`

## Fichiers modifiés

Aucun fichier source modifié. Seul ce fichier QA et les dossiers `.shots-derenne-associes-portfolio-revue2/` et `.logs/` sont produits.
