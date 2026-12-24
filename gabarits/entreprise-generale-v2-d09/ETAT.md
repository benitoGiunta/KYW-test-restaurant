# ETAT · entreprise-generale-v2-d09

## Phase 1 (structure, contenu, voix) : FAITE
- 21 pages, build OK (`node scripts/build-site.mjs gabarits/entreprise-generale-v2-d09`), `motion` = M2.
- `controle.json` : 0 FAIL, 22 WARN (13 page-pauvre : longueurs voulues courtes ; 7 phrases-copiees-accueil : légendes
  de photos et inclus des services, mêmes données que l'accueil ; 2 cliche-metier : faits du dossier).
- Mesures : accueil sans débordement ; triptyque d'ouverture 1152 px, bas à 717 px sur 900 ; bouton visible à 390.

## Fichiers propres au gabarit
- `src/components/{Triptyque,Voies,Figure}.astro`, `src/data/d09.ts`, `src/styles/d09.css`, pages, `tokens.css`,
  `public/fonts/`. Composants du socle non modifiés (Base : polices, theme-color, import de d09.css).

## Phase 2 (signature, mouvement) : FAITE (24/12)
- Détail dans DESIGN.md « Phase 2 ». Fichiers : `src/motion/triptyque.ts` (nouveau), `src/motion/gsap.ts` (branche
  `triptyque`), `Triptyque.astro` (data-motion, `trip:etat`, `data-manuel`, snap 390, légendes repérées en mobile),
  `d09.css` (boutons et liste), `Voies.astro` (focus-within), `index.astro` (data-motion des entrées).
- Vérifié par Playwright (port 6336) : `--a` 60 → 120 → 180 à 0 / 50 / 100 % des deux courses, à 1440 et 390 ;
  bouton « Refermer » à plat ; « Refermer » puis défilement : reste à 60° ; mouvement réduit : ouvert, sans bouton.
- `controle.json` refait après phase 2 : 0 FAIL, 22 WARN (mêmes que phase 1). Un premier essai à légendes
  `position: sticky` en 390 donnait 8 FAIL (colonne collante) : remplacé par un `translate` suivant `scrollLeft`.
- Reste possible : regarder le dos à 60° en 390 (corps 1rem compressé, lisible) ; capture zoomée des états hover.

## Phase 2b (pages intérieures) : FAITE (24/12)
- Variantes du triptyque par type (mesure du premier bloc, accueil 853 px à 1440 / 669 px à 390) :
  service = titre et capacité BCE côte à côte, triptyque entrouvert plus étroit (960 px), photos HORS accueil
  (`CHOIX_PAGE`, `jeuPage` dans `d09.ts`) et au dos les inclus que l'accueil n'écrit pas (829-880 / 634-649 px) ;
  ouvrages du service à 880 px, photos hors accueil d'abord (`ordre(…, PHOTOS_ACCUEIL)`) ; index = mi-échelle
  560 px, survol, filtre par type sans JS (radios + règle `:has` générée, grille sans trou ; 2 526 / 3 876 px) ;
  fiche = triptyque au repos ouvert sans légendes puis grille légendée (789 / 592 px) ; entreprise = trois panneaux
  de même hauteur (1 120 / 1 912 px) ; zone = deux panneaux (1 351 / 1 638 px) ; 404 = triptyque fermé dont les dos
  portent les deux voies, liens accueil et devis (633 / 525 px). Aucun débordement, aucune erreur de page.
- Contenu propre : chapeau de service = capacité BCE (le résumé, ≥ 40 car., était recopié de l'accueil) ; liste des
  ouvrages du service avec nombre de photos ; fiche : phrase d'état des photos lue dans `phase` (« Cinq photos :
  quatre prises en cours de chantier, une montre l'ouvrage fini. ») et nombre de photos par service lié (plus de
  résumé recopié) ; zone : services avec nombre d'ouvrages (plus de résumé) ; entreprise : étape « Chantier » de la
  méthode et source KBO des garanties.
- Mots visibles (controle) : entreprise 191 · devis 211 · réalisations 209 · fiches 117-190 · services 216-383 ·
  zone 155 · 404 40. Fiches et zone sous la cible du cahier : matière absente (consigne « aucune page gonflée »).
- Copies restantes (WARN 3-4 par page de service, contre 4-8 avant) : légendes de photos que l'accueil montre aussi,
  quand le service n'a pas d'autres photos (toiture-facade : 4 photos en tout) ou quand une réalisation n'a que
  3 photos dans le service ; un inclus écrit au dos d'un volet de l'accueil ; la ligne de zone du pied du socle.
- `controle.json` refait après 2b : 0 FAIL, 20 WARN (page-pauvre 12, phrases-copiees-accueil 5, cliche-metier 2,
  contraste 1), contre 22 WARN avant.
- Captures 1440/390 : `capture-gabarit … --largeurs 1440,390 --etats normal --positions 1` (55 s pour 21 pages).

## Phase 3 (essai 1, build) : FAITE (24/12)
- `controle-gabarit` : 0 FAIL, 18 WARN (`qa/controle-build.json` et `controle.json`) ; justifications dans RAPPORT.md.
- Chapeau Entreprise et étape « Devis » reformulés (clichés retirés). `apercu.png`, `FICHE.md`, `RAPPORT.md` écrits.
- Reste : rien à ce stade ; `dist/` à jour, non commité (rôle clôture).

## Pièges
- Styles de page Astro : un sélecteur sur un enfant venu d'un autre composant (`.fil` du FilAriane) exige `:global()`.
- `perspective` et `preserve-3d` sur `.trip__rangee` : aucun `overflow` sur ce nœud (aplatit la 3D), il est sur `.trip__scene`.
- La marge haute de `.trip__scene` (2,25rem) absorbe l'agrandissement du bord libre des volets.
- font.mjs donne le même fichier Source Sans 3 pour 400 et 600 : un seul conservé, déclaré « 400 600 » dans Base.
- Le premier triptyque se termine avant 30 vh si la rangée passerait sous l'en-tête collant (photos entières à plat).
- `html.motion .trip[data-motion]:not(.est-visible)` neutralise le masquage d'entrée du socle (image LCP).
