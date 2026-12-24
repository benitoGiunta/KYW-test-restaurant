# QA jury 2 : entreprise-generale-d09-agrandir-a-la-main

Source : `gabarits/entreprise-generale-d09-agrandir-a-la-main/`. Serveur local `dist/` sur le port 4516 (arrêté après la passe).

## Build

- Commande : `scripts/q.sh entreprise-generale-d09-agrandir-a-la-main-jury2-build node scripts/build-site.mjs gabarits/entreprise-generale-d09-agrandir-a-la-main`
- Résultat : succès (exit 0), 6 pages construites, sitemap créé.
- Journal : `.logs/entreprise-generale-d09-agrandir-a-la-main-jury2-build.log`

## Pages capturées

Dossiers : `.shots-entreprise-generale-d09-agrandir-a-la-main-jury2/`

| Page | Dossier | Planche | report.json |
|---|---|---|---|
| Accueil | `.../home/` | `.../home/planche.png` | `.../home/report.json` |
| Agrandissements | `.../gabarits-item/` (URL `/agrandissements/`) | `.../gabarits-item/planche.png` | `.../gabarits-item/report.json` |
| 404 | `.../404/` | `.../404/planche.png` | `.../404/report.json` |

Note : `planche.py` a été lancé avec `--colonnes 4 --largeur 480`, mais ces options ne sont pas reconnues par le script (elles sont lues comme fichiers, « ignoré 4 », « ignoré 480 »). Les planches ont été produites quand même, en largeur 1920 px, 19 images chacune.

## Chiffres par page (report.json)

Les chiffres mobiles sont en throttling (4x CPU, slow 4G).

### Accueil (`/gabarits/entreprise-generale-d09-agrandir-a-la-main/`)
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation
- CLS : bureau 0 ; mobile 0
- LCP : bureau 208 ms (h1#titre-plateau) ; mobile 1008 ms (p)
- Débordement horizontal : aucun (bureau et mobile)
- Éléments cachés (glHidden) : 0 ; petites cibles : aucune
- Clavier : arrêts de focus visibles, pas de focus invisible, pas de piège, pas de lien d'évitement en premier
- Survol : 4 cibles, réaction mesurée sur chacune (bouton « Retirer annexe » : boxShadow ; bouton « Préparer l'e-mail » : couleur, fond, translation ; lien téléphone : pixels ; lien « Demander un devis pour cette annexe » : mouvement)
- Mouvement réduit : rien ne bouge
- Mouvement au repos : oui, idleMotion true (à partir du haut de page)

### Agrandissements (`/gabarits/entreprise-generale-d09-agrandir-a-la-main/agrandissements/`)
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation
- CLS : bureau 0 ; mobile 0
- LCP : bureau 164 ms (img) ; mobile 912 ms (p.lead)
- Débordement horizontal : aucun
- Éléments cachés : 0 ; petites cibles : aucune
- Clavier : arrêts visibles, pas de focus invisible, pas de piège
- Survol : 4 cibles mesurées, réactions de type mouvement, couleur et pixels
- Mouvement réduit : rien ne bouge ; mouvement au repos : non

### 404 (`/__shoot-missing-page-…`)
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 1 violation sérieuse, `color-contrast` x2 : `.kyw-footer__note` et un `span` (#6b787d sur #fbfaf8, 4,36:1 ; 4,5:1 requis)
- CLS : bureau 0 ; mobile 0
- LCP : bureau 40 ms (p) ; mobile 256 ms (p)
- Débordement horizontal : aucun
- Éléments cachés : 0 ; petite cible : lien « la page d'accueil » 128x20
- Clavier : 2 arrêts visibles, pas de focus invisible
- Survol : 2 cibles sans changement visible (« la page d'accueil », « Réalisé par »), noHoverChange 2
- Mouvement réduit : rien ne bouge ; mouvement au repos : non

## Audit (`audit.mjs`)

Résultat : 0 FAIL, 10 WARN. 5 pages explorées.

WARN :
1. Répétition « Une pièce de plus, contre la maison, ouverte sur le jardin. » (2x), sur `/`
2. Répétition « Maçonnerie en blocs, briques, pierre, pierre bleue » (3x), sur `/`
3. Répétition « La voiture à l’abri, accolée au pignon. » (2x), sur `/`
4. Répétition « Un abri ouvert sur poteaux pour la voiture ou les vélos. » (2x), sur `/`
5. Répétition « Dehors, de plain-pied avec la maison. » (2x), sur `/`
6. Répétition « Terrasse en pierre, klinkers ou bois » (2x), sur `/`
7. Répétition « Maçonnerie en blocs, briques, pierre, pierre bleue » (2x), sur `/agrandissements/`
8. Site : pas de `robots.txt`
9. Site : pas de sitemap (le build a pourtant créé `sitemap-index.xml` dans `dist/`)
10. `/realisations/` : poids de page d'environ 3488 Ko (cible < 3 Mo) ; 3417 Ko d'images

Poids : page la plus lourde `/realisations/`, 53 fichiers de polices, 3417 Ko d'images.

## Limites

- Les 3 planches n'ont pas été relues à l'œil ; seuls les chiffres des report.json sont rapportés.
- L'audit explore 5 pages, les captures n'en couvrent que 3 (accueil, agrandissements, 404).
- Aucun fichier source modifié.
