# QA jury 2 : gabarits/avocats-d03

Faits relevés le 2026-12-23 (UTC) sur le build local `dist/gabarits/avocats-d03/`, servi sur `http://127.0.0.1:4504/gabarits/avocats-d03/`.

## Build

- `scripts/q.sh avocats-d03-jury2-build node scripts/build-site.mjs gabarits/avocats-d03` : exit 0.
- 22 pages construites, sitemap-index.xml créé. Journal : `.logs/avocats-d03-jury2-build.log`.

## Captures et planches

| Page | URL | Dossier captures | Planche |
|---|---|---|---|
| home | `/gabarits/avocats-d03/` | `.shots-avocats-d03-jury2/home/` | `.shots-avocats-d03-jury2/home/planche.png` |
| gabarits-item | `/gabarits/avocats-d03/honoraires/` | `.shots-avocats-d03-jury2/gabarits-item/` | `.shots-avocats-d03-jury2/gabarits-item/planche.png` |
| 404 | `/__shoot-missing-page-1797997950870` | `.shots-avocats-d03-jury2/404/` | `.shots-avocats-d03-jury2/404/planche.png` |

- Chaque dossier contient `report.json`, des captures `d-*` (bureau), `m-*` (mobile), `h-*` (survol), `k-*` (focus clavier), `r-*` (réduit).
- Le crawl a trouvé 21 pages ; le script de capture en a traité 3 (les pages ci-dessus).
- Planches : 1920 × 5280 px, 19 images chacune. `scripts/planche.py` a ignoré `--colonnes 4` et `--largeur 480` (traités comme fichiers : « ignoré 4 », « ignoré 480 »), donc la mise en page par défaut a été utilisée.

## Chiffres par page (report.json)

| Mesure | home | gabarits-item | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (0 grave) | 0 (0 grave) | 1 règle : `color-contrast` ×2 (grave) |
| CLS bureau | 0 | 0 | 0 |
| CLS mobile | 0,015 | 0 | 0 |
| LCP bureau | 164 ms | 108 ms | 68 ms |
| LCP mobile | 1100 ms | 1044 ms | 216 ms |
| Débordement horizontal | non | non | non |
| Éléments cachés (texte réduit) | 0 | 0 | 0 |
| Cibles tactiles petites | 0 | 0 | 1 (bureau et mobile) |
| Focus clavier sans indicateur visible | 0 | 0 | 0 |
| Focus clavier invisible | 0 | 0 | 0 |
| Lien d'évitement en premier | non | non | non |
| Survols sans changement | 1 | 2 | 2 |
| Survols changement de couleur seule | 2 | 1 | 0 |
| FPS bureau / mobile (scroll) | 60 / 60 | 60 / 60 | 61 / 60 |
| Mouvement au repos | non | non | non |

Détails :

- home : contrastes à vérifier manuellement : 9. Ordre de focus clavier : Aller au contenu, Heger Association, Honoraires, Matières, Avocats, Contact, Rendez-vous, champ de saisie, puis les boutons de tranche d'honoraires.
- gabarits-item : contrastes à vérifier manuellement : 9. Ordre de focus clavier identique au précédent, puis les liens de la page et le champ de saisie.
- 404 : contraste insuffisant sur `.kyw-footer__note` et `span` (#6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1). Cible tactile petite : « la page d'accueil » (128 × 20 px). Le focus clavier sort de la page après « Réalisé par ».

## Audit (scripts/audit.mjs)

- 0 FAIL, 3 WARN.
- WARN `/gabarits/avocats-d03/matieres/circulation/` : phrase répétée 2 fois, « Comment gérer les responsabilités après un accident de la circulation ».
- WARN site : pas de robots.txt.
- WARN site : pas de sitemap (le build produit pourtant `sitemap-index.xml`).
- 21 pages explorées ; page la plus lourde `/gabarits/avocats-d03/` : environ 239 Ko ; HTML 6, JS 6 (gz), CSS 6 (gz), polices 139, images 83.

## Fichiers

- Journaux : `.logs/avocats-d03-jury2-build.log`, `.logs/avocats-d03-jury2-shoot.log`, `.logs/avocats-d03-jury2-audit.log`, `.logs/planche-avocats-d03-*.log`.
- Résumé : `.shots-avocats-d03-jury2/summary.json`.
- Serveur arrêté (PID 1556, port 4504).
- Aucune source modifiée.
