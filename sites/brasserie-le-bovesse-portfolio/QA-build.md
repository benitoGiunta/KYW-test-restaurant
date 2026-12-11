# QA build : brasserie-le-bovesse / portfolio (phase test, passe build)

Serveur : `dist/` servi sur 127.0.0.1:4501 (arrêté après usage). Build OK (7 pages, `dist/brasserie-le-bovesse/portfolio/`).
Captures : `.shots-brasserie-le-bovesse-portfolio-build/`. Le shoot n'a produit que 3 dossiers (home, brasserie-le-bovesse-item = /carte/, 404) ; l'audit a crawlé 6 pages.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| home (/) | `.shots-brasserie-le-bovesse-portfolio-build/home/` | `.shots-brasserie-le-bovesse-portfolio-build/home/planche.png` (19 images) |
| carte (/carte/) | `.shots-brasserie-le-bovesse-portfolio-build/brasserie-le-bovesse-item/` | `.shots-brasserie-le-bovesse-portfolio-build/brasserie-le-bovesse-item/planche.png` (19 images) |
| 404 | `.shots-brasserie-le-bovesse-portfolio-build/404/` | `.shots-brasserie-le-bovesse-portfolio-build/404/planche.png` (19 images) |

Note : `scripts/planche.py` ne reconnaît pas les options `--colonnes` et `--largeur` (lues comme fichiers, « ignoré ») ; les planches sont produites à 1920 px de large, sans ces réglages.

## Chiffres par page (report.json)

| Mesure | home | carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (0 grave) | 0 (0 grave) | 1 (`color-contrast`, serious, 2 nœuds) |
| Contrastes à vérifier | 26 | 17 | 0 |
| LCP desktop / mobile (ms) | 64 / 1076 | 60 / 1100 | 40 / 224 |
| CLS desktop / mobile | 0,006 / 0,005 | 0,001 / 0 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128×20) |
| Chargement desktop / mobile (ms) | 101 / 3379 | 74 / 2181 | 26 / 409 |
| FPS défilement desktop / mobile | 58 / 60 | 60 / 60 | 60 / 60 |
| Focus clavier invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Lien d'évitement en premier | non | non | non |
| Piège clavier | non (12 arrêts) | non (12 arrêts) | non (3 arrêts) |
| Survol : texte couleur seule / cible couverte / sans changement | 0 / 2 / 0 | 1 / 1 / 0 | 0 / 0 / 2 |
| Mouvement réduit : mouvement actif / texte masqué | non / 0 | non / 0 | non / 0 |

Détails utiles :
- 404 : violation `color-contrast` sur « la page d'accueil » (cible 128×20 px, deux nœuds).
- home : cibles couvertes au survol : « Parasol dessiné au trait… » et « Cornet de frites dessiné au trait… » (boutons).
- carte : survol sans changement de couleur sur « Brasserie Le Bovesse » (h-02 a), lien « Aller au contenu » couvert au survol.
- Les FPS de bureau tournent en headless sur GPU logiciel (plancher, non une mesure matérielle).

## Audit (audit.mjs)

- Résultat : **0 FAIL, 8 WARN**.
- WARN × 6 : « sentence repeated 2x » (« Horaires du jour Ouvert tous les jours dès 9 h Avenue Gouverneur Boves ») sur /, /carte/, /histoire/, /terrasse/, /emporter/, /reservation/.
- WARN × 2 (site) : pas de `robots.txt`, pas de `sitemap`.
- Crawl : 6 pages. Page la plus lourde : `/brasserie-le-bovesse/portfolio/`, ~776 Ko (HTML 7, JS 20 gz, CSS 6 gz, polices 69, images 673).

Aucun fichier source modifié, aucun commit.
