# QA jury 1 : entreprise-generale-d03-nom-du-patron

Source : `gabarits/entreprise-generale-d03-nom-du-patron/`, build `dist/gabarits/entreprise-generale-d03-nom-du-patron/` (13 pages, build réussi).
Serveur local : `dist` sur port 4504, URL `http://127.0.0.1:4504/gabarits/entreprise-generale-d03-nom-du-patron/`, arrêté après les captures.
Journaux : `.logs/entreprise-generale-d03-nom-du-patron-jury1-build.log`, `-shoot.log`, `-audit.log`.

## Audit (`audit.mjs`)

- 12 pages explorées depuis l'URL de base.
- Résultat : 0 FAIL, 4 WARN.
- WARN `/devis/` : phrase répétée 2 fois, « Adresse Rue du Broctia 48, 5020 Malonne (Namur) ».
- WARN `/services/` : phrase répétée 6 fois, « Demander un devis pour ces travaux ».
- WARN site : pas de `robots.txt`.
- WARN site : pas de `sitemap`.
- Page la plus lourde : `/realisations/maison-brique-baie-cintree/`, environ 1014 Ko (images 871, fonts 129).

## Pages capturées (`shoot.mjs --crawl --nav`)

Dossiers : `.shots-entreprise-generale-d03-nom-du-patron-jury1/<page>/` (captures `d-*`, `m-*`, `h-*`, `k-*`, `r-*`, `report.json`).

### Accueil (`home/`)

- Planche : `.shots-entreprise-generale-d03-nom-du-patron-jury1/home/planche.png` (19 images).
- Erreurs console : 0. Requêtes en échec : 0.
- Axe : 0 violation, 0 sérieuse ; 32 contrastes à vérifier (`contrastNeedsReview`).
- CLS : 0 (desktop), 0 (mobile).
- LCP desktop : 136 ms (élément `span.c-nom__nom`). LCP mobile : 1376 ms (élément `img`).
- Débordement horizontal : non (desktop et mobile). Éléments débordants : 0.
- Éléments cachés : `glHidden` vide ; texte masqué en mouvement réduit : 3.
- Petites cibles tactiles : 0.
- Clavier : pas de focus invisible, pas de piège. Arrêts : « Aller au contenu », « CHANTIER … », « TÉLÉPHONE … Appeler », « DEVIS GRATUIT … », « Tous les chantiers », « Réalisé par », navigation 1 à 5, téléphone.
- Survol : 7 cibles, 1 changement de couleur seul (h-06, lien « Extension Annexe … »).
- Défilement mobile : 56 i/s, image la plus lente 67 ms.

### Fiche chantier (`gabarits-item/`, page `realisations/annexe-bois-terrasse/`)

- Planche : `.shots-entreprise-generale-d03-nom-du-patron-jury1/gabarits-item/planche.png` (19 images).
- Erreurs console : 0. Requêtes en échec : 0.
- Axe : 0 violation ; 6 contrastes à vérifier.
- CLS : 0 (desktop), 0 (mobile).
- LCP desktop : 248 ms (élément `img`). LCP mobile : 1704 ms (élément `img`).
- Débordement horizontal : non. Éléments débordants : 0.
- Éléments cachés : `glHidden` vide ; texte masqué en mouvement réduit : 0.
- Petites cibles tactiles : 0.
- Clavier : pas de focus invisible, pas de piège. 12 arrêts, dont « Aller au contenu », « Demander un devis… », « RETOUR », « CHANTIER SUIVANT », navigation 1 à 5, téléphone, e-mail.
- Survol : 6 cibles ; 3 changements de couleur seuls (h-04, h-05, h-06).

### Page 404 (`404/`, URL `__shoot-missing-page-…`)

- Planche : `.shots-entreprise-generale-d03-nom-du-patron-jury1/404/planche.png` (19 images).
- Erreurs console : 0. Requêtes en échec : 0.
- Axe : 1 violation sérieuse, `color-contrast`, 2 nœuds : `.kyw-footer__note` et `span` (#6b787d sur #fbfaf8, 4,36:1 ; 4,5:1 requis).
- CLS : 0 (desktop), 0 (mobile).
- LCP desktop : 212 ms (élément `p`). LCP mobile : 268 ms (élément `p`).
- Débordement horizontal : non. Éléments débordants : 0.
- Éléments cachés : `glHidden` vide ; texte masqué en mouvement réduit : 0.
- Petites cibles tactiles : 1 (desktop, « la page d'accueil », 128x20).
- Clavier : pas de focus invisible, pas de piège. Arrêts : « la page d'accueil », « Réalisé par », puis sortie du document.
- Survol : 2 cibles, aucun changement détecté.
- Mouvement : titre « Page introuvable · KYW ».
