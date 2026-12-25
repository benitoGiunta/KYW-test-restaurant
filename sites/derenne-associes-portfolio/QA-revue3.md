# QA revue3 — derenne-associes / portfolio (avocat-v3)

Build : `scripts/q.sh derenne-associes-portfolio-revue3-build` exit 0, 9 pages, sitemap créé.
Serveur : `serve.mjs dist --port 5870`, journal « serving » OK, PID vérifié vivant, arrêté ensuite.
Planches contrôlées à l'œil : aucune page d'erreur navigateur (accueil, matières, 404 site).

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/derenne-associes/portfolio/` | `/home/user/KYW-test-restaurant/.shots-derenne-associes-portfolio-revue3/home/` | `/home/user/KYW-test-restaurant/.shots-derenne-associes-portfolio-revue3/home/planche.png` |
| Matières `/matieres/` (crawl, nav) | `/home/user/KYW-test-restaurant/.shots-derenne-associes-portfolio-revue3/derenne-associes-item/` | `/home/user/KYW-test-restaurant/.shots-derenne-associes-portfolio-revue3/derenne-associes-item/planche.png` |
| 404 du site `/404.html` | `/home/user/KYW-test-restaurant/.shots-derenne-associes-portfolio-revue3/404-site/` | `/home/user/KYW-test-restaurant/.shots-derenne-associes-portfolio-revue3/404-site/planche.png` |

La 404 du dossier `404/` est celle de la racine `dist/` (restaurants) : ignorée.

Pages non capturées par le crawl (à capturer par l'agent suivant) : `/avocats/`, `/honoraires/`, `/publications/`, `/mentions/`, `/rendez-vous/`, `/contact/`.

## Chiffres (report.json)

| Mesure | Accueil | Matières | 404 site |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 0 (12 contraste à revoir) |
| Violations axe, total | 0 | 0 | 0 (31 contraste à revoir pour l'accueil) |
| CLS mobile | 0,001 | 0 | nd |
| LCP mobile | 1044 ms | 1060 ms | nd |
| Débordement horizontal | non | non | nd |
| Cibles tactiles petites | 0 | 0 | nd |
| Texte masqué réduit | 0 | 0 | nd |
| Focus visible absent / invisible | 0 / 0 | 0 / 0 | nd |
| Survol sans changement | 0 | 0 | nd |
| Lien d'évitement en premier | non | non | nd |
| Mouvement réduit respecté | non | non | nd |
| FPS bureau / mobile | 60 / 60 | 60 / 59 | nd |
| Couleur seule (signal) | 3 | 1 | nd |

Mesures non produites par la capture : LCP bureau (non présent dans `summary.json`), détail « nd » pour la 404 site.

## Audit (`audit.mjs`)

Résultat : **0 FAIL, 21 WARN** — 8 pages crawlées, page la plus lourde `/avocats/` (~418 KB).

WARN retenus (faits) :
- Phrases répétées (2 à 4 occurrences) sur `/`, `/matieres/`, `/avocats/`, `/honoraires/`.
- Tirets em/en dans le texte visible : `/avocats/`, `/honoraires/`, `/publications/` (2 chacun).
- `site` : pas de robots.txt (le build produit `robots.txt` et `sitemap-0.xml` ; l'audit les signale comme absents à la racine du site crawlé, à vérifier).
- `site` : pas de sitemap (même remarque).

## Contrôle métier (`agents/avocat/v3/controle-metier.sh derenne-associes portfolio`)

Exit 0. Lignes :
- lien 200 https://avocats.be/aide-juridique
- lien 200 https://avocats.be/deontologie
- code de déontologie lié sur 9 page(s)
- polices tierces : 0
- 404 du site : `dist/derenne-associes/portfolio/404.html`
- Mentions : protection des données présente
- Pied KYW : surcharge ≥ 17 px (`font-size:.75rem` / `font-size:1.0625rem`) — à juger
- §9 (« montant sur », ou lignes à juger) : 14 lignes, dont :
  - « Négocier permet de gagner du temps, d'éviter des frais et su… »
  - « Titulaire d'un Master de spécialisation en droit social (ULB 2023) »
  - « Titulaire d'un Master de spécialisation en notariat (UCL 2021) »
  - « Avocat au Barreau de Huy à partir de 1998, avant de rejoindre le Barreau de… »
  - « Produits défectueux : vers une meilleure protection des consommateurs ? »
  - « …frais (recommandé, huissier, greffe, expert…) nécessités par le dossier… »
  - « …en cas de succès (frais d'huissier, greffe, expert et… »

Aucune ligne ALERTE.

## Notes de méthode

- Les options `--colonnes 4 --largeur 480` de `planche.py` n'ont pas été prises en compte : `planche.py` les a lues comme fichiers (« ignoré 4 », « ignoré 480 ») ; les planches font 1920 px de large et 19 / 14 vignettes. Les planches restent lisibles mais plus hautes que prévu.
- Les `dist/` et le serveur n'ont pas été modifiés ; aucune commande git en écriture.
