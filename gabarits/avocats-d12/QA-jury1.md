# QA jury 1 : gabarits/avocats-d12

Build : `scripts/q.sh avocats-d12-jury1-build` exit 0, 14 pages, `dist/gabarits/avocats-d12/`. Journal `.logs/avocats-d12-jury1-build.log`.
Serveur local : `serve.mjs dist --port 4522`, arrêté après usage (PID 16281 absent ensuite).
Shoot : `.logs/avocats-d12-jury1-shoot.log`. Audit : `.logs/avocats-d12-jury1-audit.log`.

## Dossiers de capture

Le shoot a produit 3 dossiers (`--crawl` a parcouru 13 pages, mais seules 3 ont été capturées) :

| Dossier | URL | Captures | Planche |
|---|---|---|---|
| `/home/user/KYW-test-restaurant/.shots-avocats-d12-jury1/home/` | `/gabarits/avocats-d12/` | `d-*.png`, `h-*`, `k-*`, `m-*`, `r-*` | `/home/user/KYW-test-restaurant/.shots-avocats-d12-jury1/home/planche.png` |
| `/home/user/KYW-test-restaurant/.shots-avocats-d12-jury1/gabarits-item/` | `/gabarits/avocats-d12/matieres/` | idem | `/home/user/KYW-test-restaurant/.shots-avocats-d12-jury1/gabarits-item/planche.png` |
| `/home/user/KYW-test-restaurant/.shots-avocats-d12-jury1/404/` | `/__shoot-missing-page-*` (sonde de page absente) | idem | `/home/user/KYW-test-restaurant/.shots-avocats-d12-jury1/404/planche.png` |

Rapports : `<dossier>/report.json`.
Les planches ont été produites en 1920 × 5280 px, 19 images chacune. Les options `--colonnes 4 --largeur 480` n'ont pas été reconnues par `scripts/planche.py` : elles ont été lues comme des fichiers (« ignoré 4 », « ignoré 480 ») et la mise en page par défaut a été utilisée.

## Chiffres par page (report.json)

| Mesure | home | matieres (gabarits-item) | 404 (sonde) |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 2 nœuds `color-contrast` (gravité serious) : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 (seuil 4,5:1) |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP bureau (ms) | 152 | 252 | 52 |
| LCP mobile (ms) | 1112 | 1136 | 252 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments débordants | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites bureau / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil », 128 × 20) |
| Éléments cachés (GL) | 0 | 0 | 0 |
| Clavier : bloqué / focus invisible / focus absent | non / 0 / 0 | non / 0 / 0 | non / 0 / 0 |
| Lien d'évitement en premier | non | non | non |
| Survol sans changement | 3 | 1 | 2 |
| Mouvement réduit : texte caché / mouvement | 0 / non | 0 / non | 0 / non |

Détail clavier : sur `home`, les arrêts de tabulation sont « la page d'accueil », « Réalisé par », puis sortie du document. Sur `404`, deux arrêts seulement.

Détail survol sur `home` : h-01, h-02, h-03 n'ont pas changé à l'état de survol (« la page d'accueil », « Réalisé par », et un troisième élément).

## Audit (scripts/audit.mjs)

- Résultat : **0 FAIL, 11 WARN**.
- Pages explorées : 13.
- WARN répétitions de phrases :
  - `/matieres/` : « Pièces utiles Liste illustrative, à confirmer par le cabinet » (9 fois) ; « Dans votre farde : 0 pièce » (9 fois) ; « Avocats : Grégory de Fauconval, Marie-Luce Bayet, Emmanuelle van Helle » (2 fois, en double).
  - `/equipe/` : « Droit des assurances et des responsabilités » (4 fois) ; « Droit de l’indemnisation des dommages corporels » (2 fois) ; « Droit du bail et des conflits de voisinage » (2 fois) ; « Titulaire d’un master en droit de l’UCL Prestation de serment au Barre » (2 fois).
  - `/rendez-vous/` : « Exemple, à confirmer par le cabinet » (3 fois).
- WARN site : pas de `robots.txt` ; pas de `sitemap`. Le build indique pourtant `sitemap-index.xml` créé dans `gabarits/avocats-d12/dist` : l'audit ne le trouve pas à la racine servie.
- Poids de la page la plus lourde (`/gabarits/avocats-d12/`) : environ 253 Ko ; HTML 8, JS 78 (gz), CSS 5 (gz), polices 119, images 44.

## Notes de méthode (faits)

- Le shoot indique « 3 pages shot » alors que le crawl en a parcouru 13 : les dossiers ne couvrent que 3 pages.
- La page `404` est une sonde générée par le shoot (URL `__shoot-missing-page-*`), pas une page du gabarit. Son contraste et sa cible tactile relèvent du pied de page et de la page d'erreur, pas d'une page de contenu.
- Les FPS bureau sont mesurés en rendu logiciel headless ; seuls les chiffres mobiles font foi selon le rapport.
- Aucune source modifiée.
