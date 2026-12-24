# QA build — installation-electrique-d06

Build : `scripts/build-site.mjs gabarits/installation-electrique-d06` exit 0, 25 pages, sortie `dist/gabarits/installation-electrique-d06/`.
Serveur statique : `serve.mjs dist --port 4510`, HTTP 200 sur `/gabarits/installation-electrique-d06/`, arrêté après les captures.
Journaux : `.logs/installation-electrique-d06-build-build.log`, `.logs/installation-electrique-d06-build-shoot.log`, `.logs/installation-electrique-d06-build-audit.log`.

## Pages captées (shoot --crawl --nav)

Les captures sont dans `.shots-installation-electrique-d06-build/<page>/` (`d-*` bureau, `m-*` mobile, `h-*` survol, `k-*` clavier, `r-*` mouvement réduit, `report.json`).

### home — `/gabarits/installation-electrique-d06/`
- Captures : `.shots-installation-electrique-d06-build/home/` ; planche : `.shots-installation-electrique-d06-build/home/planche.png`
- Console : 0 erreur ; requêtes en échec : 0
- Axe : 0 violation
- CLS : bureau 0, mobile 0
- LCP : bureau 108 ms (`h1#titre.entete__titre`), mobile 1504 ms (`p.ligne__compris`)
- Débordement horizontal : aucun (bureau et mobile)
- Éléments cachés (mouvement réduit) : 0 texte masqué ; `reduced.moving` false
- Petites cibles : aucune
- Clavier : 0 focus invisible, pas de piège ; focus sans indicateur visible : `a "Dépannage urgence"`
- Survol : changement de couleur sur 5 cibles (boutons/liens) ; aucun changement sur `a "Dyvelec"` (h-06)
- Hauteur : bureau 4057 px, mobile 4553 px

### gabarits-item (tarifs) — `/gabarits/installation-electrique-d06/tarifs/`
- Captures : `.shots-installation-electrique-d06-build/gabarits-item/` ; planche : `.shots-installation-electrique-d06-build/gabarits-item/planche.png`
- Console : 0 erreur ; requêtes en échec : 0
- Axe : 0 violation
- CLS : bureau 0, mobile 0
- LCP : bureau 140 ms (`p.entete__chapo`), mobile 1040 ms (`p.ligne__compris`)
- Débordement horizontal : aucun
- Éléments cachés : 0 texte masqué ; `reduced.moving` false
- Petites cibles : aucune
- Clavier : 0 focus invisible ; focus sans indicateur visible : `a "Dépannage urgence"`
- Survol : changement sur 5 cibles ; aucun changement sur `a "Dyvelec"` (h-04) ni `a "Tarifs"` (h-05)
- Hauteur : bureau 1878 px, mobile 2660 px

### 404 — page d'erreur (sonde `shoot`, `/__shoot-missing-page-…`)
- Captures : `.shots-installation-electrique-d06-build/404/` ; planche : `.shots-installation-electrique-d06-build/404/planche.png`
- Console : 0 erreur ; requêtes en échec : 0
- Axe : 1 violation sérieuse, `color-contrast` (2 nœuds) : `.kyw-footer__note` et un `span`, `#6b787d` sur `#fbfaf8`, 4,36:1 (seuil 4,5:1)
- CLS : bureau 0, mobile 0
- LCP : bureau 60 ms (`p`), mobile 296 ms (`p`)
- Débordement horizontal : aucun
- Petites cibles : `la page d'accueil` 128×20 (bureau et mobile)
- Clavier : 0 focus invisible ; focus sans indicateur visible : aucun
- Survol : aucun changement sur h-01 `la page d'accueil` et h-02 `Réalisé par` (2 cibles)
- Hauteur : bureau 900 px, mobile 844 px

## Audit (audit.mjs, 24 pages crawlées)

- Résultat : 0 FAIL, 9 WARN
- WARN :
  1. `/realisations/` : phrase répétée 2 fois, « Éclairage de la cour du château d'Annevoie »
  2. `/zone/` : meta description de 43 caractères (cible 50 à 160)
  3. `/faq/` : meta description de 38 caractères
  4. `/contact/` : meta description de 40 caractères
  5. `/devis/` : meta description de 48 caractères
  6. `/certifications-garanties/` : meta description de 47 caractères
  7. `/conformite-rgie/` : meta description de 49 caractères
  8. site : pas de `robots.txt`
  9. site : pas de `sitemap`
- Poids le plus élevé : `/realisations/`, environ 2464 Ko (images 2382 Ko)

## Planches

Les trois planches ont été produites avec les 19 vignettes de chaque page, en 1920×5280 px. `scripts/planche.py` ignore les options `--colonnes` et `--largeur` (il les lit comme des fichiers) : les planches sont donc en largeur par défaut. Une seconde tentative avec les options placées en tête a échoué (`unknown file extension`) ; les planches de la première passe sont conservées.

## Modifications

Aucune source modifiée. Seul ce fichier `QA-build.md` est écrit.
