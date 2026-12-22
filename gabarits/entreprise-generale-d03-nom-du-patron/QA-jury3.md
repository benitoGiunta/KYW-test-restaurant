# QA jury 3 — entreprise-generale-d03-nom-du-patron

Build : OK (13 pages, `dist/gabarits/entreprise-generale-d03-nom-du-patron/`, journal `.logs/entreprise-generale-d03-nom-du-patron-jury3-build.log`).
Serveur local : port 4504, arrêté après la capture.

Périmètre : shoot `--crawl --nav` = 3 pages (accueil, une réalisation, page 404). Audit = 12 pages crawlées.

## Pages capturées

### Accueil (`/gabarits/entreprise-generale-d03-nom-du-patron/`)
- Captures : `.shots-entreprise-generale-d03-nom-du-patron-jury3/home/` (report.json, d-*, m-*, h-*, k-*, r-*)
- Planche : `.shots-entreprise-generale-d03-nom-du-patron-jury3/home/planche.png`
- Erreurs console : 0 — requêtes en échec : 0
- Axe : 0 violation, 0 serious ; 35 contrastNeedsReview
- CLS : desktop 0 · mobile 0
- LCP : desktop 172 ms (span.c-nom__nom) · mobile 1204 ms (img), mobile throttled
- Débordement horizontal : aucun (desktop et mobile)
- Éléments cachés : `glHidden` vide ; 3 textes masqués en reduced motion
- Petites cibles : aucune
- Clavier : 12 arrêts de focus, pas de lien d'évitement en premier (`skipLinkFirst` false), focus visible sur les 4 captures, pas de piège
- Survol : 7 cibles, 6 changent (react moves ou color), h-05 sans changement visible (pixels), h-06 couleur seule
- Mouvement : `idleMotion` false ; scroll 60 fps (desktop, valeur plancher)

### Réalisation (`/…/realisations/annexe-bois-terrasse/`)
- Captures : `.shots-entreprise-generale-d03-nom-du-patron-jury3/gabarits-item/` (report.json, d-*, m-*, h-*, k-*, r-*)
- Planche : `.shots-entreprise-generale-d03-nom-du-patron-jury3/gabarits-item/planche.png`
- Erreurs console : 0 — requêtes en échec : 0
- Axe : 0 violation, 0 serious ; 8 contrastNeedsReview
- CLS : desktop 0 · mobile 0
- LCP : desktop 212 ms (img) · mobile 1112 ms (img)
- Débordement horizontal : aucun
- Éléments cachés : aucun
- Petites cibles : aucune
- Clavier : 12 arrêts, focus visible, pas de piège
- Survol : 6 cibles, 5 changent, h-04 couleur seule

### Page 404 (`/__shoot-missing-page-…`, page introuvable)
- Captures : `.shots-entreprise-generale-d03-nom-du-patron-jury3/404/` (report.json, d-*, m-*, h-*, k-*, r-*)
- Planche : `.shots-entreprise-generale-d03-nom-du-patron-jury3/404/planche.png`
- Titre : « Page introuvable · KYW » (page 404 du dépôt, pas du gabarit)
- Erreurs console : 0 — requêtes en échec : 0
- Axe : 1 violation serious, `color-contrast`, 2 nœuds : `.kyw-footer__note` et `span` (#6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1)
- CLS : 0 · LCP : desktop 64 ms (p) · mobile 256 ms (p)
- Débordement horizontal : aucun
- Petites cibles : « la page d'accueil » 128x20 (desktop et mobile)
- Clavier : 2 arrêts puis sortie du document (focus quitte la page)
- Survol : h-01 et h-02 sans changement

## Audit (`scripts/audit`, 12 pages crawlées)
- Lignes FAIL : 0
- Nombre de WARN : 4
  - `/devis/` : phrase répétée 2 fois, « Adresse Rue du Broctia 48, 5020 Malonne (Namur) »
  - `/services/` : phrase répétée 6 fois, « Demander un devis pour ces travaux »
  - site : pas de robots.txt
  - site : pas de sitemap
- Page la plus lourde : `/realisations/maison-brique-baie-cintree/`, ~1016 Ko (html 3, JS 6 gz, CSS 6 gz, fonts 129, images 871)

## Anomalies d'outil
- Planches : `scripts/planche.py` ne reconnaît pas `--colonnes 4 --largeur 480`. Ces valeurs sont traitées comme fichiers (« ignoré 4 », « ignoré 480 »). Les trois planches ont été produites avec la mise en page par défaut, 1920 px de large, 19 images chacune.
- Le shoot a écrit le rapport d'un chemin inexistant pour la page 404 (`__shoot-missing-page-…`) : c'est la page de repli du serveur, capturée comme une page du site.
