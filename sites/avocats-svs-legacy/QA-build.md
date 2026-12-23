# QA build : avocats-svs-legacy (variante legacy)

Build : `scripts/build-site.mjs sites/avocats-svs-legacy` → exit 0, sortie `dist/avocats-svs/legacy/` (3 pages, sitemap-index.xml créé).
Serveur de contrôle : `serve.mjs dist --port 4503`, arrêté après la capture. Captures : `.shots-avocats-svs-legacy-build/`.
Journaux : `.logs/avocats-svs-legacy-build-*.log`.

## Pages

| Page | URL testée | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | `/avocats-svs/legacy/` | `.shots-avocats-svs-legacy-build/home/` | `.shots-avocats-svs-legacy-build/home/planche.png` |
| Mentions légales | `/avocats-svs/legacy/mentions/` | `.shots-avocats-svs-legacy-build/avocats-svs-item/` | `.shots-avocats-svs-legacy-build/avocats-svs-item/planche.png` |
| 404 | URL inexistante (`__shoot-missing-page-…`) | `.shots-avocats-svs-legacy-build/404/` | `.shots-avocats-svs-legacy-build/404/planche.png` |

Les planches sont générées sans `--colonnes` ni `--largeur` : `scripts/planche.py` lit ces options de travers (leurs valeurs sont prises pour des fichiers) ; les planches font 1920 px de large et 8526 px de haut, 19 vignettes chacune.

## Chiffres (report.json)

| Mesure | Accueil | Mentions | 404 |
|---|---|---|---|
| Console : erreurs | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| axe : violations | 0 | 0 | 1 serious (`color-contrast`, 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 60 | 40 | 40 |
| LCP mobile (ms, 4x CPU, 4G lente) | 656 | 652 | 228 |
| Load desktop / mobile (ms) | 51 / 883 | 21 / 926 | 27 / 410 |
| FPS scroll desktop / mobile | 60 / 61 | 61 / 60 | 61 / 60 |
| Débordement horizontal (desktop / mobile) | non / non | non / non | non / non |
| Éléments hors cadre | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites (desktop / mobile) | 0 / 0 | 1 / 1 (`info@avocats-svs.be` 151x21) | 1 / 1 (`la page d'accueil` 128x20) |
| Éléments cachés (texte masqué en mouvement réduit) | 0 | 0 | 0 |
| Mouvement réduit : écran encore en mouvement à 1,5 s | non | non | non |
| Tab (arrêts clavier) | 12 | 12 | 3 (le focus quitte la page sur le 3e arrêt) |
| Hover : changement de couleur seul | 4 liens (« Écrire un e-mail », « Me Philippe Versailles », « Matières », « Appeler le 081 22 33 26 ») | 2 liens (« Matières », « Appeler le 081 22 33 26 ») | aucun |
| Hover : aucun changement | 2 liens (« Appeler le 081 22 33 26 », « SVS Avocats, accueil ») | 2 liens (« 081 22 33 26 », « SVS Avocats, accueil ») | 2 liens (« la page d'accueil », « Réalisé par ») |
| H1 (desktop) | 1 | 1 | 1 |
| Titre | « SVS Avocats, cabinet d’avocats à Namur » | « Mentions légales, SVS Avocats » | « Page introuvable · KYW » |

Hauteur de page : accueil 4251 px (desktop) / 5886 px (mobile) ; mentions 1780 / 2001 ; 404 900 / 844.

Notes du rapport : le FPS desktop tourne en rendu logiciel headless (plancher, pas une mesure matérielle).

## Audit (`audit.mjs`, 2 pages crawlées)

- FAIL : 0
- WARN : 12
  - Accueil : pas de canonical, og:title, og:description, og:image, twitter:card absents.
  - Mentions : pas de canonical, og:title, og:description, og:image, twitter:card absents.
  - Site : pas de robots.txt ; pas de sitemap (le build signale pourtant `sitemap-index.xml` créé dans `sites/avocats-svs-legacy/dist`).
- Poids : page la plus lourde `/avocats-svs/legacy/` ≈ 58 Ko ; HTML 3, JS 1 (gz), CSS 4 (gz), polices 34, images 16.

## Points de vérification relevés

- Contraste de 4,36:1 dans le pied de page (`.kyw-footer__note`, `span`) sur la page 404, sous le seuil 4,5:1.
- Cibles de 20 px de haut ou moins sur les liens e-mail et téléphone (mentions) et sur le lien « la page d'accueil » (404).
