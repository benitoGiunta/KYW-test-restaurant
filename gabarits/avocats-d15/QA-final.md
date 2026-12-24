# QA final : gabarits/avocats-d15

Faits seuls, issus des journaux et des `report.json`. Serveur local : `dist/` sur 127.0.0.1:4528, arrêté après la passe.

## Build
- `scripts/q.sh avocats-d15-final-build node scripts/build-site.mjs gabarits/avocats-d15` : exit 0. 18 pages construites (sitemap-index.xml généré dans `gabarits/avocats-d15/dist`).
- Journal : `.logs/avocats-d15-final-build.log`.

## Captures et planches
Dossier de sortie : `/home/user/KYW-test-restaurant/.shots-avocats-d15-final/`. Résumé : `.shots-avocats-d15-final/summary.json`. Trois dossiers de page, chacun avec un `report.json`.

| Page | URL testée | Dossier | Planche |
|---|---|---|---|
| Accueil | http://127.0.0.1:4528/gabarits/avocats-d15/ | `.shots-avocats-d15-final/home/` (19 images) | `.shots-avocats-d15-final/home/planche.png` |
| Gabarit (fiche question) | http://127.0.0.1:4528/gabarits/avocats-d15/questions/ | `.shots-avocats-d15-final/gabarits-item/` (19 images) | `.shots-avocats-d15-final/gabarits-item/planche.png` |
| 404 (page inexistante) | http://127.0.0.1:4528/__shoot-missing-page-1798002660772 | `.shots-avocats-d15-final/404/` (19 images) | `.shots-avocats-d15-final/404/planche.png` |

Les planches font 1920 × 5280 px. Les options `--colonnes 4 --largeur 480` n'ont pas été reconnues par `scripts/planche.py` : elles ont été lues comme des fichiers (« ignoré 4 », « ignoré 480 » dans `.logs/planche-avocats-d15.log`) ; la planche a été produite avec les seules captures.

## Chiffres par page

### Accueil (`home`)
- Erreurs console : 0. Requêtes en échec : 0.
- Axe : 0 violation (0 serious, 0 needs-review).
- CLS : desktop 0.001, mobile 0.011.
- LCP : desktop 128 ms (élément `p`), mobile 3028 ms (élément `img`, throttled).
- FPS : desktop 60, mobile 54.
- Débordement horizontal : non (desktop et mobile). Cibles tactiles trop petites : 0. Éléments cachés : 0.
- Clavier : 12 arrêts de tabulation, lien d'évitement (« Aller au contenu ») premier arrêt. Focus invisible : 0.
- Survol : 1 cible sans changement (`noHoverChange` 1). Hover ne change que les pixels sur les cibles listées.

### Gabarit (`gabarits-item`, /questions/)
- Erreurs console : 0. Requêtes en échec : 0.
- Axe : 0 violation (0 serious, 4 needs-review sur contraste).
- CLS : desktop 0, mobile 0.
- LCP : desktop 120 ms (élément `p.chapeau`), mobile 1028 ms (élément `p.chapeau`).
- FPS : desktop 60, mobile 60.
- Débordement horizontal : non. Cibles tactiles trop petites : 0. Éléments cachés : 0.
- Clavier : 12 arrêts, lien d'évitement premier. Focus invisible : 0.
- Survol : 2 cibles sans changement.

### 404 (`404`)
- Erreurs console : 0. Requêtes en échec : 0.
- Axe : 1 violation serious, `color-contrast` (2 nœuds) : `.kyw-footer__note` et un `span`, `#6b787d` sur `#fbfaf8`, ratio 4,36:1 (seuil 4,5:1).
- CLS : desktop 0, mobile 0.
- LCP : desktop 52 ms, mobile 256 ms (élément `p`).
- FPS : desktop 60, mobile 59.
- Débordement horizontal : non. Cibles tactiles trop petites : 1 (desktop et mobile). Éléments cachés : 0.
- Clavier : 2 arrêts (« la page d'accueil », « Réalisé par ») puis sortie du document. Focus invisible : 0.
- Survol : 2 cibles sans changement.

## Audit (`scripts/q.sh avocats-d15-final-audit node .claude/skills/awwwards/scripts/audit.mjs`)
- Résultat : **0 FAIL, 7 WARN**. Journal : `.logs/avocats-d15-final-audit.log`.
- WARN, phrases répétées :
  - `/gabarits/avocats-d15/avocats/` : « Bail, voisinage et dégâts de gibier » (4 fois)
  - `/gabarits/avocats-d15/avocats/` : « Titulaire d’un master en droit de l’UCL » (2 fois)
  - `/gabarits/avocats-d15/avocats/` : « Prestation de serment au Barreau de Namur » (2 fois)
  - `/gabarits/avocats-d15/avocats/` : « Collaboratrice au sein du cabinet depuis 2026 » (2 fois)
  - `/gabarits/avocats-d15/matieres/circulation/` : « Comment gérer les responsabilités après un accident de la circulation » (2 fois)
- WARN, site : pas de `robots.txt`, pas de `sitemap`. (Le build a pourtant généré `sitemap-index.xml` dans `gabarits/avocats-d15/dist`.)

## Pages crawlées
Le crawl a relevé 17 pages (`--crawl`). Trois dossiers de captures ont été produits (accueil, `/questions/`, 404) ; la passe `--nav` a enregistré les transitions de navigation dans chaque dossier (`d-90-*`, `d-91-after-nav.png`, `d-92-back.png`).
