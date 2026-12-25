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
- `.section .question` est réduite à `--t-xl` ; la grande question est celle du premier écran et de la bande de pied.
- Le bouton d'envoi de l'inscription est placé par `grid-area` (≥ 900 px) ; l'ordre du DOM (nom, e-mail, bouton) suit l'ordre visuel.
- Un `background:` raccourci posé après les règles d'états efface le balayage des boutons (`background-image`) : n'écrire que `background-color` ou `--balaye` sur `.bouton`, `.entete__action`, `.entete__appel`.
- La bande est en encre : un bouton plein encre y disparaît (le bouton d'envoi est en contour blanc `box-shadow` inset).
- Ne pas renommer `bande` ailleurs : deux `view-transition-name` identiques sur une page annulent la transition.

## Fait (phase 3, QA essai 1, étape heros, 24/12)
- Build OK ; `capture-gabarit` complet (600 captures, 0 erreur) ; `controle-gabarit` : 0 FAIL, 9 WARN (`qa/controle-heros.json`).
- `apercu.png` recopié (haut de l'accueil 1440×900), `FICHE.md` et `RAPPORT.md` à jour (bande d'encre). Aucun source modifié.

## Fait (révision jury 1, 25/12)
- Carnet numéroté (`components/Carnet.astro`) en premier écran face au titre (≥ 1024), sur les fiches et le registre des cas (`#op-NN`) ; lignes entièrement cliquables.
- Années 2026 retirées, note 23/28 ; pavé d'approche sur /cabinet seul ; fiches sans méthode clonée, périmètre + paragraphe propre + lecture liée.
- Signature : bande qui glisse sous l'en-tête (translate), libellé d'adresse ; réduit sans fondu. Bouton d'inscription rempli ; « Entretien » sous 480 px.
- Études de cas en lignes + récit dépliable. `controle-gabarit` 0 FAIL, 11 WARN (`qa/controle-revision.json`). Détail : REVISION-1.md.

## Pièges (révision 1)
- Filtre collant = FAIL chevauchement-texte du contrôle, même à 1440.
- `.ouverture h1 { max-width: 23ch }` (0,1,1) battait `.ouverture__haut > *` : la colonne du titre se borne par `.ouverture .ouverture__haut > *`.

## Fait (révision jury 2, 25/12)
- Registre visible sans script (cascade armée par `Mouvement13`, ajouté à /etudes-de-cas) ; périmètres écrits à la main (`perimetres`, d13.ts) ; bande qui couvre l'écran sous l'en-tête (clip-path) ; deux portes reprendre/céder sur le carnet du héros ; « Votre opération, n° 29 » (`LigneSuivante.astro`) ; fiches en deux colonnes (étapes face aux opérations) ; méthode expliquée sur /cabinet ; études de cas en colonnes avec un cas mis en avant ; champ d'inscription au pli de 1024×768 à 1440×900. `controle-gabarit` 0 FAIL, 13 WARN. Détail : REVISION-2.md.

## Reste (révision 2)
- /cabinet sans ligne « n° 29 » (pas d'appel à l'action en pied) ; numéros du carnet non agrandis ; h1 du cahier non repris (choix des directions).

## Pièges (révision 2)
- Cascade : ne jamais cacher une liste par la seule classe `html.motion` ; l'état caché doit dépendre d'une classe posée par le script qui la révèle (`.est-arme`).

## Fait (révision finale, revue de collection, 25/12)
- Premier écran = outil dans l'aplat bicolore (encre : h1 | violet : « 29 Votre opération », onglets reprendre/céder, inscription) ; registre sous le pli, piloté par l'onglet ; succès sur place (plus de redirection, de calque plein écran ni de transition de vue) ; notes F0 retirées ; têtes `.tete` et sections `.marge` sur toutes les pages à ≥ 1024. `controle-gabarit` 0 FAIL, 11 WARN, accueil contrôlé. Détail : REVISION-collection.md.

## Pièges (révision finale)
- Les onglets `name="porte"` pilotent `.si-reprendre` / `.si-ceder` dans toute la page par `body:has(...)` : ne pas réutiliser ce nom de radio ailleurs.
- Les aplats de l'outil débordent par `box-shadow` + `clip-path` (encre) et par un `::before` à `inset` négatif (montée) ; `.outil` en `overflow: clip`. Sur ≥ 1024, le `::before` ne déborde qu'à droite, sinon il recouvre le h1.
- Le bouton d'envoi plein violet du socle d13 disparaît sur le panneau violet : il est en encre dans `.inscription--outil`.

## Fait (révision jury final 2, 25/12)
- h1 de l'outil en unité de conteneur (aucun mot coupé aux 7 tailles) ; champs de l'outil par `@container` (nom | e-mail, bouton dessous) ; lignes 26-28 du registre dans la colonne d'encre, ligne 29 en pointillés en tête du panneau ; succès = la ligne 29 s'encre et porte l'e-mail (plus d'aplat plein panneau) ; bouton au-dessus du pli à 390×844 et 360×740.
- Récits réduits à leur fait (`aSonFait`, metier.ts) ; chiffre 23 expliqué sur /cabinet ; « 5 sur 28 » sur l'accueil ; équipe à 200 px ; associés en 3 colonnes ; récit déplié en 3 colonnes ; titres de page en cqi ; « Expertises voisines ». Détail : REVISION-final2.md.

## Reste (révision final 2)
- Fiches d'expertise maigres (aucune donnée à ajouter sans le client) ; repli des champs facultatifs de /proposition ; F3 non traités (voir REVISION-final2.md).

## Pièges (révision final 2)
- `.outil__tete` et `.inscription--outil` sont des conteneurs (`container-type: inline-size`) : les règles de champs passent par `@container`, pas par `@media`.
- Ne pas remettre `padding-right: 0` sur le bouton d'envoi (texte coupé) : seulement sur `[data-champ]`.
- Contrôle final : 0 FAIL, 11 WARN (qa/controle-revision.json).

## Fait (révision jury final 3, 25/12)
- Note « Deux comptes » retirée (F0) ; registre + ligne 29 sur les cinq fiches sans opération de leur type ; démarche de l'accueil en écritures P1-A6 et lecture en une ligne ; « Opérations racontées » (contexte, intervention, issue) ; ligne 29 inscrite sans débord ; registre remonté et fini par la 29 sur /etudes-de-cas, récits repliés sous 768 ; cession en une colonne, 5 lignes + « Voir les 10 autres » au téléphone ; « ! » et « etc. » retirés (metier.ts). Détail : REVISION-final3.md.
- Contrôle : 0 FAIL, 9 WARN (qa/controle-revision.json).

## Reste (révision final 3)
- Vides sous le titre du Cabinet et sous « Vous reprenez » (F3) ; livrables/durée des fiches (données client).

## Pièges (révision final 3)
- `Carnet suivante` ajoute la ligne 29 en dernier `li` (`LigneSuivante balise="li"`) : elle n'a pas de `data-cote`, elle reste visible avec tout filtre.
- Les titres du registre passent par `metier.ts` (« ! » retiré) : apparier un cas par titre exige le même nettoyage des deux côtés.
