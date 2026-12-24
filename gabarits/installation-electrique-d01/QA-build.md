# QA build — installation-electrique-d01

Source : `gabarits/installation-electrique-d01/` · serveur local `dist/` port 4500 · build `scripts/build-site.mjs` exit 0 (11 pages, sitemap créé).

## Captures et planches (par page)

| Page | Dossier captures | Planche |
|---|---|---|
| Accueil `/gabarits/installation-electrique-d01/` | `.shots-installation-electrique-d01-build/home/` | `.shots-installation-electrique-d01-build/home/planche.png` |
| Dépannage `/gabarits/installation-electrique-d01/depannage/` | `.shots-installation-electrique-d01-build/gabarits-item/` | `.shots-installation-electrique-d01-build/gabarits-item/planche.png` |
| 404 (`__shoot-missing-page-…`) | `.shots-installation-electrique-d01-build/404/` | `.shots-installation-electrique-d01-build/404/planche.png` |

Planches générées avec `scripts/planche.py` : les options `--colonnes 4 --largeur 480` n'ont pas été reconnues (lues comme fichiers, « ignoré »), chaque planche fait 1920 × 5280 px pour 19 images.

Le crawl a relevé 10 pages ; `shoot.mjs` n'a produit de captures que pour 3 pages (ci-dessus).

## Chiffres report.json

| Mesure | Accueil | Dépannage | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 serious : `color-contrast` ×2 (`.kyw-footer__note`, `span`, #6b787d sur #fbfaf8, 4,36:1, requis 4,5:1) |
| Axe « contrast needs review » | 8 | 8 | — |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 132 | 424 | 60 |
| LCP mobile (ms) | 1184 | 1808 | 356 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments débordants (offenders) | aucun | aucun | aucun |
| Petites cibles desktop | aucune | aucune | 1 (« la page d'accueil » 128×20) |
| Petites cibles mobile | aucune | aucune | 1 (même lien) |
| Texte caché (reduced motion) | 1 | 0 | — |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 (arrêts : 2, puis sortie de page) |
| Clavier : blocage | non | non | non |
| Survol sans changement | 1 (« Dyvelec ») | 2 (« Dyvelec », « Dépannage ») | 2 (« la page d'accueil », « Réalisé par ») |
| Survol couleur seule | 4 | 3 | 0 |
| FPS scroll desktop / mobile | 60 / 55 | 60 / 59 | 60 / 61 |
| Mouvement au repos / reduced motion | non / non | non / non | non / — |

Notes du rapport : les FPS desktop tournent en rendu logiciel headless (plancher, pas une mesure matérielle) ; les mesures mobiles sont faites à 4× de ralentissement CPU, slow 4G.

## Audit (`scripts/audit`, URL racine)

- 0 FAIL, 3 WARN.
- WARN : `/gabarits/installation-electrique-d01/services/` — phrase répétée 2 fois : « à partir de 55 € HTVA ».
- WARN : site — pas de `robots.txt`.
- WARN : site — pas de `sitemap`.
- Crawl : 10 pages. Page la plus lourde : `/gabarits/installation-electrique-d01/realisations/`, ~2168 KB (images 2064 KB).

## État

- Serveur arrêté (PID 21844).
- Aucune source modifiée.
