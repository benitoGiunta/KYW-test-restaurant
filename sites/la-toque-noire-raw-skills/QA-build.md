# QA build — la-toque-noire / raw-skills (phase test, passe build)

Build : `scripts/q.sh … node scripts/build-site.mjs sites/la-toque-noire-raw-skills` → exit 0, `dist/la-toque-noire/raw-skills/` écrit (5 pages : 404, carte, index, infos, maison ; sitemap-index.xml créé).
Serveur local : `serve.mjs dist --port 4504`, arrêté après les captures.

## Captures et planches

Dossiers de captures (`.shots-la-toque-noire-raw-skills-build/`) :

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/la-toque-noire/raw-skills/`) | `/home/user/KYW-test-restaurant/.shots-la-toque-noire-raw-skills-build/home/` | `/home/user/KYW-test-restaurant/.shots-la-toque-noire-raw-skills-build/home/planche.png` |
| Carte (`/carte/`) | `/home/user/KYW-test-restaurant/.shots-la-toque-noire-raw-skills-build/la-toque-noire-item/` | `/home/user/KYW-test-restaurant/.shots-la-toque-noire-raw-skills-build/la-toque-noire-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-la-toque-noire-raw-skills-build/404/` | `/home/user/KYW-test-restaurant/.shots-la-toque-noire-raw-skills-build/404/planche.png` |

Non capturées : `/infos/` et `/maison/` (présentes dans le crawl de l'audit, absentes de `shoot.mjs --crawl --nav`).
Planches : générées par `scripts/planche.py`, 19 images chacune (1920 × 5280). Les options `--colonnes 4 --largeur 480` ne sont pas reconnues par le script : elles ont été lues comme des fichiers (avertissements « ignoré 4 », « ignoré 480 »), sans effet sur la planche.

## Chiffres (report.json)

| Page | Erreurs console | Requêtes en échec | Violations axe | CLS desk / mob | LCP desk / mob (ms) | Débordement X | Éléments hors bornes | Petites cibles desk / mob | Éléments cachés (GL) | Texte caché (reduced) | Tabulations (stops) |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Accueil | 0 | 0 | 1 règle : color-contrast (serious) × 7 | 0 / 0 | 56 / 888 | non / non | 0 / 0 | 0 / 0 | 0 | 0 | 12 |
| Carte | 0 | 0 | aucune | 0 / 0 | 52 / 856 | non / non | 0 / 0 | 0 / 0 | 0 | 0 | 12 |
| 404 | 0 | 0 | 1 règle : color-contrast (serious) × 2 | 0 / 0 | 44 / 220 | non / non | 0 / 0 | 1 / 1 | 0 | 0 | 3 |

Détail des violations color-contrast :
- Accueil : `.assiette__n[aria-hidden="true"]` (#1e8b52 sur #ffffff, 4,31:1, seuil 4,5:1), 7 nœuds.
- 404 : `.kyw-footer__note` et `span` (#6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1), 2 nœuds.
- 404, petite cible : « la page d'accueil » 128 × 20 px (desktop et mobile).

Notes du rapport : FPS desktop mesuré en rendu logiciel headless (plancher, non représentatif) ; mobile à 4x de ralentissement CPU et 4G lente.

Survol (accueil) : 5 cibles ; h-01 (« Réserver par téléphone ») sans changement, h-02 à h-05 avec changement de style (4, 4, 1, 4 propriétés).

Clavier (accueil) : 12 arrêts de tabulation, détail dans `report.json` (`keyboard.stops`).

## Audit (`audit.mjs`)

Résultat : **0 FAIL, 3 WARN** (4 pages crawlées).

WARN :
1. `/la-toque-noire/raw-skills/maison/` : meta description de 179 caractères (cible 50 à 160).
2. site : pas de `robots.txt`.
3. site : pas de `sitemap` (le build a pourtant produit `sitemap-index.xml` dans `sites/la-toque-noire-raw-skills/dist`, l'audit ne le détecte pas dans `dist/la-toque-noire/raw-skills/`).

Aucun fichier source modifié, aucun commit.
