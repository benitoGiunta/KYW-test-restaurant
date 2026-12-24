# d12 « La façade s’ouvre » : état

## Fait
- Phase 1 (24/12/2026) : `DESIGN.md`, gabarit copié du socle v2, Albert Sans variable local, 21 pages, 0 FAIL (31 WARN). Composants `DeuxBords`, `Rangee`, `Figure` ; styles dans `styles/gabarit.css`. Code M : M2.
- Phase 2 (24/12/2026, rien de commité) : voir « Mouvement tenu en phase 2 » dans `DESIGN.md`.
  - `motion/gsap.ts` : genres `ouverture` (scène de l’accueil, `ouvrir()`) et `porte` (photos de la maison).
  - `gabarit.css` : dégradé haut de la façade, scène et fenêtres exclues du fondu d’entrée du socle, glissement mobile, transitions des rangées, survol des boutons.
  - `Figure.astro` : prop `porte` (sans effet sur une image `prioritaire`). `index.astro` : `data-motion` sur la scène et les h2.
  - Preuves (captures ciblées, port 6342) : 1440 × 900 à 0 / 50 / 100 % (--o 0, 0,5, 1 ; accroche hidden dès 0,33), 390 × 844 (fenêtre 60 % sur la baie puis pleine largeur), reduced motion (façade sous le titre), survol de rangée sur /realisations/.
  - `controle-gabarit` sur /, /realisations/ et une fiche : 0 FAIL, 2 WARN ; épinglage mesuré 100 vh à 1440.
- Phase 2b (24/12/2026, rien de commité) : voir « Pages intérieures tenues en phase 2b » dans `DESIGN.md`.
  - `components/Seuil.astro` (variantes photo, feuille, texte, liste, vide) + bloc « Seuil » de `gabarit.css` ; genre `seuil` dans `motion/gsap.ts` (fenêtre de la photo d'en-tête ouverte au défilement, une fois ; l'image LCP reste peinte à 70 % dès le chargement).
  - Fiches et services : `Seuil photo` ; devis : `Seuil feuille` (formulaire du socle sur blanc, champs blancs) ; entreprise : `Seuil texte` + méthode ajoutée, engagements en titres seuls ; zone : `Seuil liste`, le blanc garde siège et horaires ; 404 : `Seuil vide`. Index inchangé (rangées).
  - `couper()` : jamais de mot-outil en fin de première moitié (vaut aussi pour les rangées de l'accueil).
  - Hauteur du premier bloc (1440 / 390, px) : accueil 824 / 681 ; index 454 / 274 ; fiche maison 1350 / 607 ; fiche salle de bain 944 / 538 ; service rénovation 861 / 560 ; service intérieur 966 / 581 ; devis 1745 / 1447 ; entreprise 499 / 303 ; zone 777 / 448 ; 404 699 / 477.
  - Mots visibles (controle-gabarit) : entreprise 188, zone 116, fiches 109 à 158, services 132 à 181 (données minces : textes de 4 à 15 mots, aucune réalisation n'a de service propre ; non gonflées, consigne 7). Index ~280, devis ~270, 404 ~85 (mesure body.innerText avec en-tête et pieds).
  - Preuves : planches ciblées 1440 et 390 (o = 0 au chargement, o = 1 après 500 px, reste à 1 au retour), reduced motion (cadre plein, opacité 1), clic réel dans le premier champ du devis (INPUT) ; `capture-gabarit --pages toutes` : 855 captures, 0 erreur ; `controle-gabarit --pages toutes` : 0 FAIL, 30 WARN (page-pauvre 17, cliche-metier 8, image-surdimensionnee 3, phrases-copiees-accueil 2), puis /entreprise/ et /zone/ après ajout de la méthode : 0 FAIL.

## Phase 3 (essai 1, 24/12/2026, rien de commité)
- Captures complètes (855, 0 erreur), planches regardées ; `controle-gabarit` : 0 FAIL, 28 WARN (`qa/controle-build.json`), justifiés dans `RAPPORT.md`.
- `Figure` : `sizes` borné pour les photos de `largeur_max` ≤ 500 ; `Rangee` : légende « Type. Sujet, état ».
- `apercu.png` (1440 × 900, départ de l'ouverture), `FICHE.md`, `RAPPORT.md` écrits ; build à jour dans `dist/gabarits/`.

## Reste
- Rien pour le build. La légende « faible lumière » des combles vient du sujet d'`actifs.json` (donnée, à trancher en amont).

## Pièges
- À 390, la place de l’image est réservée par le `gap` du h1 (`--img-h`, 44 svh au plus) ; la position suppose « Construction neuve » sur une ligne.
- `letter-spacing` en `em` des h2 hérité par les moitiés de titre des rangées : redéclaré sur `.rangee__mot`.
- Les rangées s’arrêtent au titre coupé en deux (`couper()`).
- Photo `neuf-05` notée floue dans actifs.json, imposée par les données. neuf-01 est agrandie 1,2 fois à 1440 (limite d’actifs.json) : douce, pas pixelisée.
- Seuil : le h1 est en sous-grille sur trois rangées et `pointer-events: none` ; le centre (formulaire, liste) est au-dessus (`z-index: 1`). Changer l'ordre des rangées par variante dans `gabarit.css`, jamais le DOM.
- Dans `gsap.ts`, toute branche ajoutée dans `els.forEach` se place après la déclaration de `delay` (un `const` lu avant sa ligne casse tout le moteur : « Cannot access 'i' before initialization », aucun h2 ni photo n’apparaît).
