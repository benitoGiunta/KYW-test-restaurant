# d15 · L'arche qui s'ouvre : état

## Fait (phase 1, structure et contenu, 24/12/2026)
- Copie du socle, `motion` M2, DESIGN.md (concept, système, wireframes, consignes).
- Polices : Bodoni Moda (axes opsz et wght, + italique) et Supreme dans `src/assets/fonts/` ; `styles/d15.css`, tokens.
- `components/Arche.astro` ; textes dans `data/voix.ts`, `reperes.ts`, `temps.ts`, `questions.ts`.
- 15 pages. Accueil : h1, intro, arche sur David Franeau (carré visage sous 768 px), approche, deux familles, cinq
  cessions, deux autres associés, entretien. En-tête : action « Demander un entretien » (V1), « Accueil » retiré.
- Socle retouché dans le gabarit : `Photo.astro` (prop `srcMobile`, élision de l'alt), `Personne.astro` (alt = sujet).
- Build OK ; `controle-gabarit` : 0 FAIL, 7 WARN.

## Fait (phase 2, signature et mouvement, 24/12/2026)
- `motion/arche.ts` (nouveau genre `arche` dans `motion/gsap.ts`) ; CSS `.est-epinglee` dans `pages/index.astro` ;
  script en ligne après la section ; exclusion du fondu du socle dans `d15.css`. Détail dans DESIGN.md (Mouvement).
- Preuves (1440, 1280×720, 1024) : `capture-gabarit --pages accueil` détecte un épinglage de 120vh ; à 0 % yeux
  visibles dans l'arche de 240 px, h1 entier ; 50 % visage et buste, rien de coupé ; 100 % portrait entier pleine
  hauteur sous l'en-tête et approche à droite ; aucune erreur console ; mouvement réduit et 390 : état ouvert.
- `controle-gabarit --pages /` : 0 FAIL, 0 WARN.

## Fait (phase 2b, pages intérieures, 24/12/2026)
- Les arches par type de page étaient en place (phase 1) ; reprises : /cabinet (atouts numérotés 01-05, initiale
  capitalisée dans la page ; associés en rangées arche 18rem | parcours en paragraphes sur deux colonnes, titres
  joints), /etudes-de-cas (issue : première phrase en italique avec liseré prune, suite en romain ; issue d'une seule
  phrase > 280 car. en italique réduit), /expertises/[id] (récit `intervention` des cas quand ≤ 3 références :
  levée de fonds, acquisition ; « Le cabinet l'a écrit » : publications de `ressources` rattachées par sujet sur
  cession, acquisition, évaluation, montage, levée de fonds, transmission familiale), 404 (lien « Demander un
  entretien », note d'orientation : 45 mots).
- `motion/arche.ts` : `onLeaveBack` finit le lissage du scrub au retour en haut (h1 entier tout de suite).
- Premier bloc (px, 1440 / 390) : accueil 1980/903 ; expertises 429/314 ; fiche cession 213/115 ; évaluation
  279/164 ; études de cas 465/396 ; cabinet 496/400 ; contact 104/64 ; proposition 396/228 ; 404 755/519.
- Mots visibles (controle-gabarit) : cabinet 672 ; contact 303 ; études de cas 1458 ; expertises 315 ; acquisition
  365 ; cession 390 ; levée de fonds 362 ; conseil stratégique 263 ; évaluation 295 ; montage 267 ; reporting 246 ;
  transmission familiale 290 ; proposition 210 ; 404 45 ; accueil 255 (mesure du contrôle, épinglage).
- controle-gabarit (toutes) : 0 FAIL en `--paralleles 2` (run 3) ; WARN page-pauvre 5 (fiches peu documentées,
  prévu au cahier, aucune matière de plus dans le dossier) + canonical-404 (socle).

## Reste après phase 2b
- **FAIL intermittent h1-accueil @1440** (2 runs sur 5, seulement en contrôle complet parallèle ; accueil seul :
  0 FAIL ; non reproduit avec preparerPage + CPU ×8, h1 opacité 1, --o 0). À relancer en phase 3 ; si le FAIL revient,
  regarder `.logs/` du contrôle et l'état de `.ouverture` (classes, --o) à la mesure.
- Fiches reporting, conseil stratégique, montage, évaluation, transmission familiale sous 300 mots (cahier : sans
  remplissage) ; R-Medic sans résultat (cas sans issue, normal).

## WARN restants
- page-pauvre (6) : évaluation, montage, reporting, conseil stratégique, transmission familiale (matière non publiée,
  prévu au cahier) ; levée de fonds (296 mots pour 300).
- canonical-404 : vient du SEO du socle.

## Reste
- Phase 2 : faite. Écart assumé : entre 1024 et 1279 px l'arche finale est bornée en largeur (397 × 529 à 1024×768)
  pour ne pas toucher la colonne de l'approche ; pleine hauteur à partir de 1280.
- Phase 2b (pages intérieures) : arches fixes en place ; à soigner : résultats longs en italique sur /etudes-de-cas,
  liste des atouts (minuscules initiales, texte des données), long parcours de David Franeau sur /cabinet.
- Phase 3 : contrôle complet des 15 pages après phase 2b ; captures 768/360 regardées sur l’accueil seulement ; `apercu.png`, FICHE.md, RAPPORT.md.

## Pièges
- Signature : ne pas poser `data-motion` « monte » sur l'approche ni le h1 de l'ouverture (opacité pilotée par
  `--o`, les tweens se battraient) ; tout réglage de course passe par `height` de `.ouverture.est-epinglee`.
- `capture-gabarit` / `controle-gabarit` : serveur `scripts/serve-gabarit.sh <port>` ; contrôle complet 100 à 200 s.
- Titres à nombre (« Cinq entreprises… », « Cinq temps… », « trois associés ») : constantes dans `data/voix.ts` ; la
  phrase sur les associés de l'accueil suppose au moins deux autres associés.

## Fait (phase 3, QA, essai 1, étape build, 24/12/2026)
- Contrôle complet après corrections : 0 FAIL, 6 WARN (`qa/controle-build.json`) ; captures dans `qa/captures/`.
- Corrigé : mention « Chiffre déclaré » (études de cas), associés côte à côte à 1024, FAIL h1-accueil intermittent
  (`motion/arche.ts`, écouteur `scroll`). `apercu.png`, FICHE.md, RAPPORT.md écrits. Rien n'est commité.
