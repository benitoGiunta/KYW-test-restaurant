# ETAT · entreprise-generale-v2-d14 « Vous avez »

## Phase 1 (structure et contenu) : FAITE, 24/12/2026
- DESIGN.md, socle copié, 21 pages, build OK (`dist/gabarits/entreprise-generale-v2-d14/`).
- Contrôle : 0 FAIL (`controle.json` ; WARN : page-pauvre, cliche-metier, phrases-copiees-accueil, image-surdimensionnee, meta-description-longueur).
- Vérifié à 1440 et 390 : liste au clavier, choix d'une situation, lien « Préparer ma demande » mis à jour, devis pré-rempli, aucune erreur console, aucun débordement horizontal.
- Police : un seul `public/fonts/bricolage.woff2` (variable opsz + wght, latin).

## Phase 2 (signature, art direction, mouvement) : FAITE, 24/12/2026
- Signature : trou en fenêtres de mots (`lib/mots.ts` : `.mot` > `.mot__i`, `--n`) ; choix = sortie par le haut (WAAPI 120 ms) puis entrée par le bas (CSS 280 ms, +30 ms par bloc) ; réponse en fondu 200 ms, photos +60 ms, trait de l'inclus de tête (`.inclus__trait`) tracé. Détail : DESIGN.md, « Motion ».
- Liste : alignée sous le début du trou en bureau (`--retrait` mesuré dans `PhraseTrou.astro`), cascade d'ouverture, `scrollIntoView('nearest')` ; options avec trait rose tracé (`.option__texte`).
- Repos : trait tracé à l'arrivée ; chevron qui fait signe une fois après 4 s sans interaction (`.invite`). Rien d'autre.
- Focus du trou : trait blanc épais par ligne (fin du contour en escalier).
- Phrase : 11vw en bureau (158 px à 1440), au plus trois lignes pour les cinq situations de 1024 à 1440 ; hauteur non réservée (la page se recompose au choix ; réservation de trois lignes essayée : trou de 190 px sous les phrases de deux lignes).
- `mots()` : un petit mot se colle au seul mot suivant, blocs `white-space: nowrap` (« ou des abords » était un bloc qui se coupait en interne à 390 : trait absent sur « ou des », débordement de 11 px pour « un mur à ouvrir »).
- Zone recomposée : titre du chantier une seule fois au-dessus des photos (« Le chantier : … », lien), légendes = sujet seul ; photo de tête au ratio naturel (portrait : colonne de vignettes à côté) ; `reponse--paysage` (vignettes dessous) et `reponse--egal` (photos ≤ 400 px côte à côte) calculés au build d'après le fichier. Lien « Voir : … » retiré (doublon).
- Mobile : lien « Notre réponse : <service> » (flèche en tête) sous le bouton, mis à jour au choix, masqué dès 1024 px.
- Survols : photos 1,035 dans leur cadre (services, vignettes), titres soulignés rose ; `.bouton:active`.
- Vérifié 1440/390, normal et reduced motion (mot changé sans rouler, liste sans cascade) : 0 erreur console, 0 débordement, bouton visible sans défiler (514 / 421 px). Contrôle : 0 FAIL, 37 WARN (mêmes familles qu'en phase 1), `controle.json` remplacé.

## Phase 2b (pages intérieures, 06b) : FAITE, 24/12/2026
- `PhraseTrou` prend `variante` (accueil | page | fiche) : phrase à 89 px (page) et 66 px (fiche) à 1440, 37 / 31 px à 390 (accueil 158 / 51). Premier bloc à 1440 / 390 : accueil 681 / 496 ; index 347 / 257 ; fiche 255-324 / 305-331 ; service 359 / 395 ; devis 281 / 257 ; entreprise 372 / 297 ; zone 372 / 331 ; 404 269 / 321. Le devis porte `phrase--page`.
- Index : en-tête de type (« N chantiers en photos »), services vus sur les photos du type (liens), liste complète « Les 9 chantiers, d'un coup d'œil » (titre, type, nombre de photos, services).
- Fiche : récit (photos en cours d'abord, puis travail fini), légende `n/N · pendant le chantier | travail fini` + sujet (prop `etape` de `PhotoLegendee`), ligne « N photos : k pendant le chantier… » ; services du chantier dits en phrases du trou (« À nous confier pour un carrelage à poser… ») + capacité BCE ; résumé du service retiré (copié de l'accueil). Description SEO bornée à 160.
- Service : sous la phrase, la photo de l'inclus choisi (`photoInclus` dans `situations.ts` : indices sur le sujet, photos floues exclues en lisant actifs.json brut) et le chantier où on la voit, sinon « Compris dans … » ; liste « J'ai … : inclus » ; chapeau « Nom : résumé » ; « Vu sur N chantiers » groupé par réalisation (titre, texte, photos légendées « Pendant le chantier / Travail fini »).
- Entreprise : `.reponses-ordonnees` (la réponse choisie passe en tête et en grand, les deux autres restent visibles en retrait, CSS `order`) ; « qui » = équipe + 25 ans + étape chantier de la méthode + téléphone ; « quand » = forme + repères datés lus dans les garanties BCE (TVA 1/8/2010, capacités 4/8/2010, ONSS 29/8/2011, statut actif au 23/12/2026) ; « capacités » = les 10 capacités et le service qui les emploie (lien), source KBO.
- Zone : section services réécrite (réponse FAQ « Quels travaux », équipe qui se déplace, noms de services liés) au lieu de la copie de la liste de l'accueil ; FAQ « Comment vous joindre » ; phrase pour une commune absente.
- Mots visibles (controle-gabarit, 21 pages) : accueil 510 ; index 245 ; fiches 168-205 ; services 200-277 (construction-neuve 257, extensions 224, exterieur 275, interieur 277, renovation 230, toiture-facade 200) ; devis 194 ; entreprise 272 ; zone 166 ; 404 24.
- Contrôle : 0 FAIL, 21 WARN (page-pauvre 13 : 9 fiches, 3 services, zone ; cliche-metier 8, faits du client) ; plus aucune `phrases-copiees-accueil` ni `meta-description-longueur` ; `controle.json` remplacé. Mesures sans erreur console ni débordement à 1440 et 390.

## Phase 3 (QA), essai 1, étape build : FAITE, 24/12/2026
- Build OK ; captures 5 largeurs, normal et réduit (accueil recapturé après correction) ; contrôle 0 FAIL, 21 WARN (`qa/controle-build.json`).
- Corrigé : lignes de service de l'accueil sous 768 px ; notes de prise de vue retirées des légendes (`charger.ts`, `sansNotes`).
- FICHE.md, RAPPORT.md, apercu.png écrits. Reste : revue.

## Structure
- `components/PhraseTrou.astro` (+ `lib/mots.ts`) : le trou. `data-groupe` / `data-reponse` : réponses affichées ; `a[data-demande]` : lien mis à jour.
- `data/situations.ts` : 5 situations, phrases des inclus, capacités par service, largeurs maximales des photos.
- Styles du gabarit : bloc « d14 » à la fin de `styles/base.css`, valeurs dans `tokens.css`.
- `Base.astro` : prop `appeler` et logo sur deux lignes en mobile. `CarteRealisation.astro` supprimé (remplacé par `Vignette.astro`).

## Points ouverts
- 1440 : vide à droite de la phrase (trois lignes de 600 à 1000 px sur 1248) ; assumé (affiche typographique), à revoir seulement si la revue le relève.
- Pages intérieures : fiches sous 250 mots (textes du client de 3 à 15 mots, rien à ajouter sans inventer) ; zone 166 mots (cible 180) ; 404 28 mots (cible 60).
- Sans JS : prévu, non capturé.

## Pièges
- Un bloc `inline-block` plus large que la ligne se coupe à l'intérieur : le fond du trou (trait) ne se dessine alors que sous la dernière ligne du bloc. Blocs courts et `nowrap`.
- La photo de tête en ratio naturel n'a pas de `max-height` en mobile (rangée au doigt en 4/3) : la règle est sous `min-width: 1024px`.
- Entrée sur le trou : `stopPropagation`, sinon l'option courante reçoit le même évènement et la liste se referme.
- `mots()` colle les mots de trois lettres au plus au suivant (sinon WARN `substitut-visible`).
- Le trou est un `span role="button"` : un `<button>` ne passe pas à la ligne dans la phrase.

## Écart au cahier
- Sous-titre : « voici le service… » au lieu de « la page montre… » (aucun texte sur le site lui-même).
- Texte clair aussi sur le lie-de-vin profond #3A1026 (palette du cahier : zone recomposée).
