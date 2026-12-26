# ETAT d11 (entreprise générale v3) · Panneau de chantier

## Phase 1 faite (26/12/2026)
- Paquet copié du socle v3, `DESIGN.md`, polices Martian Mono et Public Sans, tokens, `styles/gabarit.css`.
- 20 pages : accueil (panneau, grille 3 × 2, entreprise, devis), services, 6 fiches, registre filtrable, 9 réalisations, contact (pré-rempli `?travaux=<id>`), 404.
- Ajouts : `components/GrillePanneaux.astro`, `data/photos.ts`, `data/fiches.ts`, `data/categories.ts` ; `Base.astro` reçoit la prop `appeler`.
- Build OK, dist élagué. `controle-gabarit` : 0 FAIL, 35 WARN (page-pauvre 17, cliche-metier 16 « devis gratuit » présent dans les données, phrases-copiees-accueil 2).
- Vérifié : panneau entier à 1366×768 (bas 733) et 1440×900 (747) ; grille 732 px ; aucun débordement à 390.

## Phase 2 faite (26/12/2026)
- Détail dans `DESIGN.md` § Phase 2 : états « case qui s'allume » (services, panneaux de réalisation, bouton secondaire), libellés mono, grille alignée à 1200 px, section nuit en panneau négatif, devis en deux cases avec téléphone, ordre mobile h1 → pied → Travaux → photo.
- Mesures (capture ciblée, port 6380) : panneau 101-747 à 1440×900, 97-733 à 1366×768, bas 704 à 1280×720 ; titre + grille 874 px à 1440×900 ; 390 : pied 303-539, aucun débordement (scrollWidth = largeur) ; mouvement réduit identique ; aucune erreur de page.
- Grands vides du panneau à 1440 jugés : la colonne Travaux et la case h1 restent aérées (cases de panneau, aplomb de l'étalon) ; rien ajouté (« retire un accessoire » : ni rivets, ni pieds de panneau, ni repères de coupe).
- `controle-gabarit` ciblé (/, /services/, /contact/) : 0 FAIL, 3 WARN (phrases-copiees-accueil 2, page-pauvre 1) ; le « devis gratuit » de l'accueil est reformulé.

## Phase 2b faite (26/12/2026, pages intérieures)
- `data/fiches.ts` : `CONTEXTE` (une phrase par réalisation, tirée des sujets de photos), `LEGENDES` + `etat()` (légende de galerie = travail visible, état « Terminé / En cours » lu dans actifs.json), `ETAPES_PAGE` (intitulés du dossier, phrase propre par étape : le « devis gratuit » de `methode` ne s'affiche plus nulle part), `questions(id)` (deux questions par service : faq du dossier « Qui suit le chantier ? », « Où intervenez-vous ? », et exemples.json réécrits : vivre pendant les travaux, TVA réduite, préparer le devis), un repère de plus pour extensions, rénovation, toiture, extérieur.
- Fiche réalisation : panneau (h1, service en grand lié, type, photo) → Le projet (texte + contexte) | Les travaux → En images (nuit, ordre : fini puis du plus avancé au début, légendes visibles) → déroulé `ETAPES_PAGE` (appel sur Échange) → Dans le même service → appel final en panneau (pièces à joindre). Plus de `projet__suite`.
- Fiche service : panneau (nom, résumé, appel | Comprend) → Avant de commencer + photo → Les étapes (nuit) → Sur nos chantiers → Questions fréquentes (dl visible, 2 colonnes ≥ 900) → appel en panneau 8/4 « La demande s'ouvre sur « <service> » ».
- /services/ : `Services.astro` reçoit `ligneDe` ; la page liste les postes compris (`inclus` joints par « · ») au lieu des résumés de l'accueil (fin des phrases copiées).
- /realisations/ : case nuit d'appel avec une phrase (citer un chantier dans sa demande).
- Mesures (port 6380) premier bloc 1440 / 390 : accueil 704 / 1365 ; /services/ 1196 / 1386 ; fiche service 447 / 448 ; registre 1292 / 2050 ; fiche réalisation 1000-1059 / 562-954 ; contact 1274 / 1478 ; 404 388 / 410. Aucun débordement (scrollWidth = largeur), aucune erreur de page.
- `controle-gabarit` complet après 2b : 0 FAIL, 16 WARN (34 avant) : cliche-metier 0 (15 avant), phrases-copiees-accueil 1 (/contact/), page-pauvre 15.
- Mots visibles : accueil 356 ; /services/ 171 ; services construction-neuve 230, renovation 254, interieur 218, toiture-facade 223, exterieur 190, extensions 181 (cahier 250-380) ; /realisations/ 148 (120-200) ; réalisations 165 (batiment-en-pierre) à 208 (maison-brique), cahier 220-350 ; contact 162 (120-200) ; 404 23 (30-60).
- R6 : réalisation, toutes sections présentes (contexte, travaux, galerie, liées, appel) ; service, toutes présentes (« Pour quels projets » = case Comprend de l'en-tête, arbitrage DESIGN) ; FAQ par service tirée de la FAQ générale et d'exemples.json (aucune question propre à un service dans le dossier).

## Reste
- Longueurs sous la fourchette du cahier : fiches réalisation (165-208 pour 220-350 : il manque 20 à 55 mots, piste = une phrase de contexte de plus là où les sujets le permettent, ou les liées avec leur service en phrase), services extensions / extérieur / intérieur / toiture (181-223 pour 250), 404 (23 pour 30-60 : une phrase de plus), /realisations/ 148 (seuil WARN 150).
- Sequence.astro non posé : garage-et-piscine (4 photos de phases en cours) et maison-brique-baie-cintree s'y prêteraient (cahier : « Sequence si au moins trois photos de phases »), mais le cadre collant (~620 px à 1440) dépasse la `largeur_max` de garage-piscine-04 (600) et le parti M1 est sans mouvement : à trancher en QA ; en attendant la galerie de 4 photos laisse une photo seule sur la 2e rangée (garage-et-piscine, abords, salle de bain, combles).
- /contact/ : 3 phrases copiées de l'accueil = notes du `Formulaire.astro` du socle (le formulaire est aussi sur l'accueil), irréductibles sans réécrire le socle.
- Phase 3 : QA complète, `apercu.png`, `FICHE.md`, `RAPPORT.md`.

## Pièges
- Le style scopé de `Services.astro` a la même spécificité que `.services .x` et passe après : préfixer `body`, colonnes par `--services-colonnes`.
- Chiffres exclus de Martian Mono (`unicode-range` dans `Base.astro`) : ils tombent sur la police de repli du titre.
- `serviceDe()` déduit le service des photos.
- `body .services__lien:hover .services__nom` perd contre le style scopé de `Services.astro` (soulignement au survol conservé, crème sur nuit : voulu).
- Rien n'est commité.
- `capture-gabarit --pages toutes` non lancé (limite des 5 min sous charge) : mesures par script Playwright maison, planche fiche réalisation + fiche service 1440/390 lue.

## Phase 3 faite (26/12/2026, QA essai 1)
- `controle-gabarit` complet sur le build final : 0 FAIL, 15 WARN (page-pauvre 14, phrases-copiees-accueil 1), justifiés dans `RAPPORT.md`.
- Corrigés : cases du déroulé, h1 coupé à 360, galerie de 4 photos, 404 et registre. `FICHE.md`, `RAPPORT.md`, `apercu.png` écrits (accueil inchangé à 1440 par ces corrections).
- `qa/captures` date d'avant ces quatre corrections (vérifiées par captures ciblées). Sequence non posée (limite notée dans `FICHE.md`).

## Révision 1 faite (26/12/2026, reprise après interruption)
- Détail et preuves : `REVISION-1.md`. Corrigés : F0 étiquettes d'état, photos floues bornées à largeur_max, héros
  annexe finie, en-tête Appeler/Devis sur l'accueil, cartes photo du registre, photos des services, Sequence (R5) sur 4
  fiches, relief (R8), « Inscrite et déclarée » condensée, déroulé des services sans bouton, case devis remplie.
- Non faits : pages chantier enrichies et envoi réel du formulaire (données null, ajoutées à `a-demander-au-client.md`),
  phrases copiées de /contact/ (socle).
- `controle-gabarit` : 0 FAIL, 13 WARN (`qa/controle-revision.json`). Rien n'est commité.

## Révision 2 faite (26/12/2026)
- Détail et preuves : `REVISION-2.md` (verdict : `JURY-2.md`). Faits : étape Devis sans engagement, `sizes` des photos,
  /services/ empilé sous 600 px, en-tête de l'accueil masqué tant que le pied du panneau est visible, deux vues
  d'ouverture (panneau 7/5), Avant/Pendant/Après, galeries 4:3, étapes et repères écrits par service, preuves utiles,
  séquence à cadre 3:2, registre replié à 390.
- Non faits : envoi réel (socle + donnée absente), carte seule du filtre, héros à 768, longueurs (données null).
- `controle-gabarit` : 0 FAIL, 15 WARN. Rien n'est commité.

## Révision collection faite (26/12/2026)
- Détail et preuves : `REVISION-collection.md`. Faits : F0 filtres de /realisations/ toujours affichés (rangs défilants
  sous 600 px, plus de « Par service » replié), F1 titre hors carte à 768 (deux cartes empilées sous 1100 px), héros
  rendu à annexe-07 (cahier), R8 (photo de tête bornée côte à côte entre 600 et 899, carte seule en pleine rangée avec
  texte, vue seule dans « Le projet », questions et appel final dans une même bande).
- Non fait : envoi réel du formulaire (défaut commun 4, décision de la session mère).
- `controle-gabarit` : 0 FAIL, 15 WARN. `apercu.png` recopié. Rien n'est commité.

## Révision finale 2 faite (26/12/2026)
- Détail : `REVISION-final2.md` (verdict : `JURY-final2.md`). Faits : affordance des services (flèche, case à l'encre),
  héros sur ouvrages finis (piscine, pierre bleue ; grille sans chantier répété), cartes liées centrées, sizes « cover »,
  suite par étapes agrandie et centrée, nav calée à droite, en-tête des fiches allégé, filtre en une rangée, FAQ propres
  à chaque service, paire avant / pendant de la grange.
- Non faits : envoi réel (socle), données null des fiches, tableau du registre et BCE (arbitrages jury 1), photo à 390.
- `controle-gabarit` : 0 FAIL, 15 WARN (`qa/controle-revision.json`). Rien n'est commité.

## Révision finale 3 faite (26/12/2026)
- Détail : `REVISION-final3.md` (verdict : `JURY-final3.md`). Faits : F0 FAQ mur porteur, h1 sans coupure de mot
  (19 routes × 5 largeurs), cartes horizontales pleine hauteur, héros annexe-03 + piscine (directions.json et matrice à
  jour), registre multi-verbes (Rénover 3), légende de la longère, suite par étapes resserrée et centrée, cadres
  hiérarchisés, /services/ en trois prestations, étapes sans extrapolation, « Choisissez », bouton Appeler du menu.
- Non faits : envoi réel (socle), données null, avant/après (série non vérifiée), tableau et BCE (jury 1), /contact/ 1440.
- Rien n'est commité.
