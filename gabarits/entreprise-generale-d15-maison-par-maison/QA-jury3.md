# QA jury 3 — entreprise-generale-d15-maison-par-maison

Gabarit : `gabarits/entreprise-generale-d15-maison-par-maison/`
Build : `dist/gabarits/entreprise-generale-d15-maison-par-maison/`, 13 pages, sans erreur (journal `.logs/entreprise-generale-d15-maison-par-maison-jury3-build.log`).
Serveur local : `dist` sur le port 4528, arrêté après la passe.
Dossier des captures : `.shots-entreprise-generale-d15-maison-par-maison-jury3/`
Résumé : `.shots-entreprise-generale-d15-maison-par-maison-jury3/summary.json`
Journal de l'audit : `.logs/entreprise-generale-d15-maison-par-maison-jury3-audit.log`

## Pages

Trois pages ont été visitées par le crawl (12 pages trouvées au total).

### home
- URL : `http://127.0.0.1:4528/gabarits/entreprise-generale-d15-maison-par-maison/`
- Captures : `.shots-entreprise-generale-d15-maison-par-maison-jury3/home/` (d-*, h-*, k-*, m-*, r-*, report.json)
- Planche : `.shots-entreprise-generale-d15-maison-par-maison-jury3/home/planche.png`
- Erreurs console : 0
- Requêtes en échec : 0
- Axe : 0 violation (0 serious, 12 contrastNeedsReview)
- CLS : desktop 0, mobile 0
- LCP : desktop 112 ms (`p.plaque__titre`), mobile 1392 ms (`img`)
- Débordement horizontal : non (desktop et mobile)
- Éléments cachés / cibles trop petites : 0 (desktop et mobile) ; texte masqué : 0
- Clavier : arrêts sur 12 liens, 0 focus invisible, 0 focus absent
- Survol : 0 cible sans changement
- FPS : desktop 60, mobile 60
- Mouvement réduit : pas de mouvement, 0 texte masqué

### gabarits-item (URL de l'item : `/numeros/`)
- URL : `http://127.0.0.1:4528/gabarits/entreprise-generale-d15-maison-par-maison/numeros/`
- Captures : `.shots-entreprise-generale-d15-maison-par-maison-jury3/gabarits-item/`
- Planche : `.shots-entreprise-generale-d15-maison-par-maison-jury3/gabarits-item/planche.png`
- Erreurs console : 0
- Requêtes en échec : 0
- Axe : 0 violation (0 serious, 13 contrastNeedsReview)
- CLS : desktop 0, mobile 0
- LCP : desktop 68 ms (`img`), mobile 1236 ms (`p.lead`)
- Débordement horizontal : non (desktop et mobile)
- Éléments cachés / cibles trop petites : 0 ; texte masqué : 0
- Clavier : arrêts sur les liens de navigation et les six cartes « Maison par maison », 0 focus invisible, 0 focus absent
- Survol : 0 cible sans changement
- FPS : desktop 60, mobile 60

### 404 (page de réponse à une URL inexistante, sondée par le crawl)
- URL : `http://127.0.0.1:4528/__shoot-missing-page-1797980502600`
- Captures : `.shots-entreprise-generale-d15-maison-par-maison-jury3/404/`
- Planche : `.shots-entreprise-generale-d15-maison-par-maison-jury3/404/planche.png`
- Erreurs console : 0
- Requêtes en échec : 0
- Axe : 1 violation serious, `color-contrast` (2 nœuds : `.kyw-footer__note` et un `span`, `#6b787d` sur `#fbfaf8`, 4,36:1, 4,5:1 requis)
- CLS : desktop 0, mobile 0
- LCP : desktop 36 ms (`p`), mobile 248 ms (`p`)
- Débordement horizontal : non
- Éléments cachés / cibles trop petites : 1 cible trop petite (desktop et mobile) ; texte masqué : 0
- Clavier : arrêts sur 2 liens, puis focus hors page ; 0 focus invisible
- Survol : 2 cibles sans changement au survol (h-01, h-02)
- FPS : desktop 61, mobile 60

## Audit (`audit.mjs`, URL racine)
- 0 FAIL, 2 WARN
- WARN : site, « no robots.txt »
- WARN : site, « no sitemap »
- 12 pages crawlées ; page la plus lourde : `/gabarits/entreprise-generale-d15-maison-par-maison/`, environ 1269 KB (images 1118 KB, fonts 136 KB)

## Remarques
- La planche a été lancée avec `--colonnes 4 --largeur 480`, mais `scripts/planche.py` a lu `4` et `480` comme des fichiers (« ignoré ») et a utilisé ses valeurs par défaut : 1920 × 5280 px, 19 images par planche.
- Les mesures FPS desktop sont celles d'un GPU logiciel headless (plancher, non représentatif) ; les mesures mobiles sont à 4x de ralentissement CPU et slow 4G.
- Les captures n'ont pas été relues visuellement dans cette passe, conformément au périmètre demandé.
