# ETAT d04 « Le nom en façade »

## Fait (phase 1 : structure, contenu, voix), 25/12/2026
- DESIGN.md, 20 pages, police Archivo, photos choisies, récits des réalisations (`src/data/chantiers.ts`).
- Build : `scripts/q.sh entreprise-generale-v3-d04-build node scripts/build-site.mjs gabarits/entreprise-generale-v3-d04` puis `bash scripts/elaguer-dist.sh dist/gabarits/entreprise-generale-v3-d04`.
- Contrôle (`qa/controle.json`) : 0 FAIL, 23 WARN (page-pauvre 16, cliche-metier 6 = faits des données, phrases-copiees-accueil 1).

## Fait (phase 2 : signature, art direction, mouvement), 25/12/2026
- Enseigne : corps mesuré sur la façade (`.facade` en `container-type`, `min(15.4cqi, 19vh, 11rem)`), filets à la largeur du mot (`justify-self: center`) : plaque pleine. Bas de l'enseigne à 165 px du haut de la photo à 1440×900 (arc à ~171-177 px, entier), 141 px à 1366×768 ; 390 : 60 px de corps (58 px de haut, 359 px de large), arc visible dessous.
- Contraste crème sur voile, mesuré texte masqué (fond derrière les lettres) : médiane 8,4-10,7:1, 90e centile 5,6-7,1:1, pire pixel 3,46:1 (1280×720) à 6,0:1 (390) ; grand texte, seuil 3:1 tenu partout.
- Marge grège au-dessus de la façade ≥ 900 px ; survol des boutons secondaires (encre pleine) et crème (blanc) ; règle morte retirée de base.css (`:global()` dans un .css global annulait tout le sélecteur).
- Engagements (R8) : titre à gauche (5/12), registre à droite, titre en lettres d'enseigne + `texte` de donnees.json.
- Mouvement : M0 tenu, décision écrite dans DESIGN.md (aucune entrée, aucun mouvement au repos ; seuls les états de survol/focus changent de couleur). Séquence collante vérifiée à 1440×900, 1366×768, 1280×720 : cadre 609 px de large, bas à 728 / 635 / 600 px (dans l'écran), étape active suivie, 0 erreur console.
- Planche à côté de l'étalon (constructiondesourdy) : l'aplomb du nom tient, borné par l'arc (mot à 1010 px sur 1200, l'étalon va bord à bord) : écart assumé, noté dans DESIGN.md.
- Contrôle accueil (`--pages /`) : 0 FAIL, 0 WARN.

## Fait (phase 2b : pages intérieures), 26/12/2026
- Matière propre : `src/data/pages.ts` (contexte 2-3 phrases et travaux réalisés reliés à leur service par réalisation, tirés de texte + sujets d'actifs.json ; conseil d'exemples.json par fiche ; par service : présentation tirée des inclus, capacité BCE de `site.certifications`, preuves « À voir : <réalisation> » par ligne d'inclus, questions d'exemples.json + zone de la FAQ, deux au plus, en `dl` visible, jamais `details`).
- Fiche (R6) : tête photo + titre en enseigne (photo `min(44vh, 26rem)`) puis service en grand lié ; couverture floue → bande bois `Enseigne` (combles) ; Le projet ; Travaux réalisés ; séquence (annexe brique, maison, abords, garage et piscine) ou galerie en rangées de 3 au plus (4 vues → 2×2) ; D'autres chantiers (même service d'abord) ; bande bois conseil + appel.
- Couvertures : maison = neuf-08 (neuf-01, photo du héros, n'apparaît plus en tête de fiche), garage et piscine = garage-piscine-08 (fini, aussi dans `selection.ts`). Légendes du garage corrigées (06 = dalle, 07 = murs, 08 = plage ; les anciennes ne suivaient pas les sujets) ; séquence garage 05→07 ; abords sans exterieur-04 (déjà en tête).
- Service : chapeau = présentation (le `resume` reste à l'accueil, phrases copiées) ; Pour quels projets + preuves + BCE ; déroulé ; chantiers ; questions ; appel.
- Index : colonne « Travaux » (r.texte) entre réalisation et service. 404 : liste des services par catégorie en petit.
- Premier bloc (1440 / 390) : accueil 608 / 594 ; fiche avec photo ~530 (après réduction) / ~480 ; fiche bois 274 / 196 ; service 471 / 377-408 ; index 235 / 142 ; services 299 / 198 ; contact 285 / 208 ; 404 453 / 485.
- Mots visibles avant 2b → après 1er contrôle 2b : fiches 101-138 → 186-246 ; services 112-146 → 204-247 (puis + phrase de contexte et question de zone, voir qa/controle.json).
- Sections R6 : fiche = tête (nom + service lié), projet, travaux, galerie, liées, appel : toutes présentes ; service = ce que c'est, pour quels projets, déroulé, réalisations liées, questions, appel : toutes présentes (« pour qui » fondu faute de données).

## Reste
- Contrôle complet après 2b (26/12) : 0 FAIL, 27 WARN = cible-trop-petite 9 (fiches à 390 : un lien de nom de service de 22 px de haut, « Aménagements extérieurs » 275×22 ; le `min-height: 24px` posé sur `.travaux__service` ne l’a pas corrigé, chercher le lien en cause : RangeeRealisations ou autre), page-pauvre 11 (fiches 196-246 mots, services extensions 227 et toiture-facade 246 ; cahier 220-350, bâtiment en pierre sous la fourchette faute de matière), cliche-metier 6, phrases-copiees /contact/ 1.
- Phase 3 (faite, voir plus bas) : apercu.png, FICHE.md, RAPPORT.md ; WARN restants (voir ci-dessous) ; capture des séquences de fiche (cadre collant vide en capture pleine page : photos paresseuses, à vérifier par capture ciblée).
- /contact/ : 3 phrases copiées = textes du `Formulaire.astro` du socle (formulaire aussi à l'accueil), non corrigeables sans réécrire le socle.

## Pièges
- `controle-gabarit` compte en FAIL une page de contenu sous 100 mots : les fiches à deux photos (bâtiment en pierre) sont les plus courtes.
- Les photos `a_recadrer` vivent dans `src/photos/recadrages/` : passer par `p()` de `src/data/chemin.ts`, sinon `Photo.astro` ne rend rien, sans FAIL.
- Code M0 : `Sequence.astro` ne colle qu'avec `html.motion` (posé par un script en tête des seules fiches à étapes).
- `Base.astro` a reçu la prop `appeler` ; `categories.ts` réécrit (Construire / Rénover / Aménager).

## Fait (phase 3, essai 1, 26/12/2026)
- `controle-gabarit` (`qa/controle-build.json`) : 0 FAIL, 18 WARN (page-pauvre 11, cliche-metier 6, phrases-copiees 1), justifiés dans RAPPORT.md.
- Corrigé : lien de service en tête de fiche à 24 px ; mots coupés à 360/390 (bande `Enseigne`, registre).
- FICHE.md, RAPPORT.md, apercu.png écrits. Rien à reprendre.

## Révision 1 (jury p1, 26/12/2026)
- Voir REVISION-1.md : enseigne en plaque bois au-dessus de la façade, premier écran à hauteur utile, en-tête complet partout, services nom + résumé sur une ligne (≥ 768), index en cartes, photos bornées (`plafond()`) et éclaircies (`ECLAT`, pages.ts), « L’entreprise » à la place des engagements, contact titré « Demander un devis ».
- Contrôle : 0 FAIL, 20 WARN (`qa/controle-revision.json`).
- Reste : déroulé propre à chaque service (données absentes) ; panneau du menu (socle).

## Révision 2 (jury p2, 26/12/2026)
- Voir REVISION-2.md : en-tête sans nom sur l'accueil (`sansNom` → `html[data-sans-nom]`), plaque d'enseigne posée sur la façade (≥ 900 px), héros raccourci (bande des métiers dès 693/561/513 px), phrase de services retirée ; fiche maison sur neuf-01 ; galeries à case unique (`largeurCase()` dans pages.ts) ; `Enseigne.astro` en deux côtés ; filtres par services des travaux ; conseils retirés des fiches ; BCE reformulée ; photo d'équipe dans « L'entreprise ».
- Contrôle : 0 FAIL, 22 WARN (`qa/controle-revision.json`).
- Reste : envoi réel du formulaire (socle, aucun point d'envoi) ; libellé « Extension » des cartes (type des données, socle).

## Révision finale (revue de collection, 26/12/2026)
- Voir REVISION-collection.md : interligne 1,15 du lien de service de tête (F0, chevauchement à 1440) ; tête « vitrine » (plaque bois + vignette bornée au plafond, `FICHES[…].vignette`) pour bâtiment en pierre et combles ; accueil : façade réduite et trois familles en trois colonnes dès 1024 (6/6 services au premier écran à 1440, 1366, 1280).
- Contrôle : 0 FAIL, 22 WARN (`qa/controle-revision.json`) ; apercu.png recopié.

## Révision finale 2 (jury final, 26/12/2026)
- Voir REVISION-final2.md : photo du métier dans la tête des services (`Enseigne` prop `photo`), fiche pierre sur transformation-02, combles en titre + deux vues + service, puces de /realisations/ à la ligne (bureau) et défilantes (mobile), nom d'en-tête réservé puis visible après le h1, grisage des étapes ≥ 900 px, déroulé propre à chaque service, « L'entreprise » en grande photo + texte, « Copier la demande ».
- Contrôle : 0 FAIL, 20 WARN (`qa/controle-revision.json`).

## Révision final3 (jury final2, 26/12/2026)
- Voir REVISION-final3.md : F0 combles (pièce « qui n'existait pas » retirée), façade finie de la grange en tête et en carte (bornée à 500 px), isolation en galerie « Avant et pendant », photo de toiture dans « Pour quels projets », tête vitrine plaque à gauche / vues à droite, petites vues à côté du projet, contact titré « Demander un devis », déroulé propre à chaque métier, dirigeant nommé une fois, 404 « Page introuvable ».
- Contrôle : 0 FAIL, 22 WARN (`qa/controle-revision.json`).
- Reste : recadrage de la façade d'accueil en 1366/1280, séquence du coffrage à l'accueil, menu mobile avec les six métiers, envoi réel du formulaire, données null demandées au client.
