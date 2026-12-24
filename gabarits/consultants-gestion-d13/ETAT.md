# État · consultants-gestion-d13

## Fait (phase 1, structure et contenu)
- Copie du socle, `DESIGN.md`, polices (DM Mono 500, DM Sans 400-600), tokens et styles d13 (fin de `base.css`).
- Accueil (h1, question, `Inscription.astro`), expertises, 8 fiches, études de cas filtrables (radios + `:has`), cabinet, contact, proposition, 404. Textes propres dans `src/data/d13.ts`.
- Inscription fonctionnelle : succès → `sessionStorage` → `/expertises/acquisition/#confirmation`, confirmation en tête (vérifié à 1440 et 390).
- Build OK ; `controle-gabarit` : 0 FAIL, 10 WARN.

## WARN connus
- `page-pauvre` (6) : fiches peu documentées (le cahier les veut courtes) et pages proches du seuil.
- `phrases-copiees-accueil` (2) : titres du registre et déroulé repris par la destination de la signature, comme le demande le cahier.
- `canonical-404` : socle. `erreur-controle` sur `/` : la validation de l'inscription change de page pendant le test d'envoi (voulu).

## Fait (phase 2, signature et mouvement, 24/12)
- Signature (`components/Inscription.astro` + fin de `base.css`) : e-mail validé, le haut de l'accueil s'efface (180 ms), un calque indigo `.montee` (créé au succès, `aria-hidden`) monte par `clip-path` du haut de la bande à 0 en 500 ms, message validé + e-mail collés au bas ; tenue 180 ms puis `location.assign`. Transition de vue entre documents (`@view-transition { navigation: auto }`, sans ClientRouter) : `.montee` et `.confirmation` partagent `view-transition-name: bande`, la bande pleine page se replie sur la confirmation en tête de `/expertises/acquisition` (groupe 560 ms, ancienne image ancrée en bas, fondu tardif).
- Destination : script inline synchrone juste après `[data-confirmation]` (visible avant la première image, donc capturé par la transition) ; focus sur le titre, répété au `load` (le focus pendant l'analyse était perdu). Retour arrière (cache de page) : `pageshow` retire le calque.
- Mouvement réduit : pas de montée, navigation immédiate, fondu de page seul (180 ms) ; question, bande et listes affichées d'emblée.
- Entrées : bande d'accueil qui monte de 0 à sa hauteur au chargement (écho, `clip-path`, fill `backwards`) ; question qui s'inscrit lettre à lettre (`components/Mouvement13.astro`, `data-ecrit`, copie sr-only, curseur absolu, deux clignements, texte rendu en un nœud à ~3,3 s) ; listes `data-motion="cascade"` (accueil et fiche, 70 ms par ligne, sans le filet 2,5 s du socle).
- États : boutons avec un aplat qui balaie de gauche à droite (encre sur indigo, indigo clair sur contour, blanc dans la bande), `:active` à 1 px ; liens dont le soulignement se rapproche ; champ de la bande avec un trait indigo au focus et un petit refus latéral sur erreur ; survol des choix du filtre. Mouvement au repos : aucun, par décision.
- Preuve (capture ciblée, port 5504, 1440 et 390) : repos, écriture, montée 50 % et 100 %, transition de vue figée à 280 ms, arrivée (confirmation en tête, focus sur le titre, scrollY 0), réduit ; aucune erreur de page. Build OK.

## Fait (phase 2b, pages intérieures, 24/12)
- Fiche acquisition : bande d'inscription en pied en variante `page` (`Inscription variante="page"` : question « Pas encore au carnet ? » à l'échelle `--t-xl`, relance et mention RGPD reformulées dans `d13.ts`), succès sur place sans `vers` (vérifié à 390 : URL inchangée, « Merci, c'est noté… »). Opérations avec l'année en tête de ligne. Phrases copiées de l'accueil : 11 → 6 (restent les cinq titres de reprises et les deux titres d'articles, imposés par le cahier).
- Autres fiches : bande indigo de pied « On en parle ? » + « <expertise> : un premier entretien, sans engagement… » et deux actions ; « Cas racontés » portent l'intervention (ou la suite) de chaque cas.
- 404 : bande indigo de portes, chaque lien ouvert par sa question en mono, retour à l'accueil, téléphone.
- Inchangés (déjà conformes au cahier depuis la phase 1) : /expertises (question mono en tête des deux colonnes), /etudes-de-cas (filtre dans la bande), /cabinet (bande « On en parle ? » en pied), /contact et /proposition (choix en bande).
- Mots visibles (main) : accueil 244 ; /expertises 335 ; acquisition 391 ; cession 492 ; levée de fonds 333 ; évaluation 234 ; reporting 224 ; montage ~230 ; conseil stratégique ~239 ; transmission familiale ~231 ; /etudes-de-cas 1482 ; /cabinet 386 ; /contact 195 ; /proposition 209 ; 404 60.
- Premier bloc (1440 / 390) : accueil 824 / 792 ; fiches 589-821 / 465-711 ; /expertises 639 / 610 ; /cabinet 729 / 722 ; /contact 518 / 362 ; /proposition 451 / 404 ; 404 408 / 283. Écart faible à 1440 pour conseil stratégique (821 contre 824), mais composition sans bande ni champ.
- Build OK ; `controle-gabarit` (complet avant 2b, puis pages modifiées) : 0 FAIL. WARN : `page-pauvre` sur les cinq fiches peu documentées (224-239 mots, courtes par décision du cahier), `phrases-copiees-accueil` acquisition (6) et /etudes-de-cas (4, registre complet), `canonical-404`, `erreur-controle` (voir plus bas).

## Fait (phase 3, QA essai 1, étape build, 24/12)
- Build OK ; `capture-gabarit` complet (600 captures, 0 erreur) ; `controle-gabarit` : 0 FAIL, 9 WARN (`qa/controle-build.json`).
- `apercu.png` (1440×900), `FICHE.md`, `RAPPORT.md` écrits. Aucun source modifié.

## Fait (révision heros, planche tour 1, 24/12)
- Paire d08/d13 : la bande d'inscription (et le calque de montée, les bandes de pied, la 404, le filtre) passe de l'indigo à l'encre `#16162A` (`--c-bande`) ; indigo réservé au texte tapé, au curseur et aux questions ; bouton d'envoi en contour blanc ; action d'en-tête en encre. Cahier et DESIGN.md à jour, matrice inchangée (0 FAIL). `controle-gabarit` 0 FAIL, 9 WARN (`qa/controle-revision.json`). Détail et mesures : `REVISION-heros.md`.

## Reste
- Rien côté build. Planche à côté de l'étalon orbit non faite.

## Pièges
- L'URL de destination doit contenir « confirm » : `controle-gabarit` juge ainsi le succès d'un envoi qui change de page.
- `.section .question` est réduite à `--t-xl` ; la grande question est celle du premier écran et de la bande de pied.
- Le bouton d'envoi de l'inscription est placé par `grid-area` (≥ 900 px) ; l'ordre du DOM (nom, e-mail, bouton) suit l'ordre visuel.
- Un `background:` raccourci posé après les règles d'états efface le balayage des boutons (`background-image`) : n'écrire que `background-color` ou `--balaye` sur `.bouton`, `.entete__action`, `.entete__appel`.
- La bande est en encre : un bouton plein encre y disparaît (le bouton d'envoi est en contour blanc `box-shadow` inset).
- Ne pas renommer `bande` ailleurs : deux `view-transition-name` identiques sur une page annulent la transition.

## Fait (phase 3, QA essai 1, étape heros, 24/12)
- Build OK ; `capture-gabarit` complet (600 captures, 0 erreur) ; `controle-gabarit` : 0 FAIL, 9 WARN (`qa/controle-heros.json`).
- `apercu.png` recopié (haut de l'accueil 1440×900), `FICHE.md` et `RAPPORT.md` à jour (bande d'encre). Aucun source modifié.
