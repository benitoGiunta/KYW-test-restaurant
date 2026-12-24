# ETAT · entreprise-generale-v2-d04

## Phase 1 (structure, contenu, voix) : faite le 24/12
- DESIGN.md, 21 pages, Archivo (public/fonts), motion M2 dans fiche.json. Build : dist/gabarits/entreprise-generale-v2-d04/.
- Contrôle (controle-gabarit, serveur 4604) : entreprise-generale-v2-d04 : 21 pages, 0 FAIL, 24 WARN, 152 s. WARN : page-pauvre 17, meta-description-longueur 2, cliche-metier 2, canonical-404 1, image-surdimensionnee 1, phrases-copiees-accueil 1 

- Captures vues à 1440 et 390 avant les dernières retouches (position du lien du collage, hauteur photo des services, devis, zone, fiches : non revues à l'image).

## Phase 2 (signature, art direction, mouvement) : faite le 24/12
- Orbite (src/motion/orbite.ts, appelé par data-motion="orbite" via src/motion/gsap.ts) : section épinglée 100 vh sous l'en-tête (hauteur = écran moins en-tête), orbite sur 85 % puis lecture ; pile fermée les 8 premiers %, centrée sur l'écart des moitiés (sous la ligne du titre si l'écart est trop étroit) ; trajectoire courbe hors de la ligne du titre ; moitiés écartées de 8 vw ; cartouches et lien « Extensions et annexes » en fondu à la fin ; parallaxe ±60 px bornée par la marge au bord ; souffle de 4 px au repos (pause hors écran).
- 390 : bande défilable en arc (--d/--ad posés au geste), moitiés qui s'écartent avec le défilement de la bande, entrée en file depuis la droite.
- Cartes (data-motion="suivi") : carte active au milieu de l'écran (fond crème, filet bois) ≥ 1024 ; refreshPriority + ScrollTrigger.sort() pour tenir compte de l'épinglage.
- États : bouton rempli d'encre depuis le bas (survol et focus, :active 0,97) ; liens soulignés qui s'épaississent ; photos liées qui se rapprochent (1,04) ; cartouche bois au survol d'une vignette ; entrées « monte » sur trio, engagements, devis court.
- Preuves (capture ciblée, port 6326) : 0/50/100 %/repos à 1440, positions d'épinglage à 1440 et 1024 : aucun chevauchement vignette/titre, titre entier à 0 %, cartouches nets à 100 % ; mouvement réduit = état final statique. Build OK.
- Non fait : planche à deux avec l'étalon (plafond de réponses) ; controle-gabarit non relancé après la phase 2.

## Phase 2b (pages intérieures) : faite le 24/12
- Index /realisations/ : tête (titre + chapeau), filtre par type en radios sans JS (règles `:has` générées par type, grille refermée), 9 entrées à cartouche : photo, type, texte, travaux.
- Fiche : collage `data-motion="gravite"` (orbite réduite aux photos du chantier : dérive ±28 px max et rotation 0,6°, scrub, ≥ 1024, mouvement réduit = statique) ; décalages statiques des vignettes ; ligne « N photos, dont K en cours » ; « Qui suit le chantier ? » (FAQ) ; conseil par type (exemples.json réécrits, gabarit.ts CONSEILS) ; « Mêmes travaux, autres chantiers » ; bouton « Chantier suivant : titre ».
- Service : enseigne = « N postes compris · M chantiers en photos » (le résumé reste à l'accueil : phrases-copiees supprimé) ; conseil par service ; FAQ suivi ; chantiers liés avec texte ; « Les autres travaux de l'équipe ».
- Entreprise : FAQ suivi sous « Sur le chantier », Methode « Du premier échange au chantier ». Zone : réponses FAQ « Où intervenez-vous » et « Comment vous joindre », téléphone, e-mail ; meta allongée. 404 : type 404 (plus de canonical), description 70+ car., chapeau.
- Captures 1440 et 390 (scratchpad entreprise-generale-v2-d04-p2b/cap, 0 erreur) lues pour index, fiche annexe-brique-foncee, service extensions : même famille que l’accueil, pas la même page.
- Premier bloc (1440 / 390) : accueil 900 / 565 ; index et fiche à photo 624 / 358 ; enseigne seule 205 à 401 / 117 à 205. Aucune erreur JS, aucun débordement.
- controle-gabarit (port 6326, avant l’ajout « autres travaux » et la correction « toutes prises ») : 0 FAIL, 21 WARN (page-pauvre 16, cliche-metier 3 justifiés, cible-trop-petite 1 sur l'accueil, image-surdimensionnee 1).
- Mots visibles : /entreprise/ 245 ; fiches 197 à 248 (abords 209, annexe-bois 226, annexe-brique 241, batiment-pierre 197, combles 241, garage-piscine 248, maison-brique 248, sdb 219, terrasses 227) ; services 192 à 231 avant « autres travaux » (+~25) ; /zone/ 214 ; /realisations/, /devis/, 404 au-dessus de leur seuil. Sous 250 : matière du client épuisée (textes de 26 à 90 caractères), pas de remplissage.

## Reste
- Phase 3 : controle-gabarit (vérifier epinglage-trop-long : 100 vh), comparaison à l'étalon, og.jpg, favicon, apercu.png, FICHE.md, RAPPORT.md. À voir en phase 3 : cible-trop-petite (lien cartouche de l'orbite à 23 px de haut, accueil), image-surdimensionnee (combles : intérieurs affichés à 202 px, srcset 460).

## Fichiers propres au gabarit
src/data/gabarit.ts (enseigne, photos choisies, mots du collage), src/styles/gabarit.css, src/components/{Enseigne,Orbite,Vue,Cartes,Appel}.astro.

## Pièges
- Le nom est ajusté à la largeur par le script de Enseigne.astro (titres de 14 signes au plus) ; les titres longs passent à la ligne.
- En-tête posé sur la photo : seulement à partir de 1024 px (prop surPhoto de Base.astro).
- Titres sous 24 px : interlettrage -0,01em (règle interlettrage-negatif).
- Orbite : les déclencheurs créés avant l'épinglage (import différé) doivent être recalculés (refreshPriority: 1 sur l'épinglage, ScrollTrigger.sort() puis refresh()).
- Le titre de l'orbite est décalé de la marge : centre de l'écart = offsetLeft du h2 + milieu des moitiés.

## Phase 3 (QA), essai 1, étape build : faite le 24/12
- controle-gabarit : 0 FAIL, 19 WARN (justifiés dans RAPPORT.md). FICHE.md, RAPPORT.md, apercu.png écrits ; og.jpg et favicon déjà en place.
- Corrigé : Enseigne.astro (cadre sans largeur), colonnes .faits (18rem), .orbite__lien (26px).
- Non fait : planche à deux avec l'étalon.
