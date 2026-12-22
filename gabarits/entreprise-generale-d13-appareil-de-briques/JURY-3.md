# Jury 3 : entreprise-generale-d13-appareil-de-briques

Estimation, sans lien avec Awwwards. **Auto-notation (self-score)** : pas d'outil Agent dans cette session, donc pas de
critique neuf ; notation faite sous le critic brief de `references/quality-bar.md`, à partir des seules captures et
mesures (code source non lu). Jamais discutée à la hausse. 22/12/2026, 9 pages jugées.

Preuves :
- QA-jury3.md (shoot complet home, réalisations, 404 racine ; audit 12 pages) :
  `.shots-entreprise-generale-d13-appareil-de-briques-jury3/` (`home/`, `gabarits-item/`, `404/`).
- Captures complémentaires du jury (serveur `dist` port 4525, pleines pages 1440 et 390, script Playwright) :
  `/tmp/claude-0/s/467410499116/scratchpad/caps/` : `d|m-entreprise`, `d|m-matieres`, `d|m-devis`,
  `d-devis-etape2`, `d|m-item` (maison-brique-baie-cintree), `d|m-item2` (salle-de-bain-sous-toiture),
  `d|m-p404` (404 propre au gabarit). `scrollWidth` = 1440 / 390 sur les 6 pages : aucun débordement.

**L'idée, telle que lue :** le site est un mur de briques d'un même appareil, où photos de chantier, matières et
appels à l'action sont des briques décalées d'une demi-longueur qui sortent du mur au survol.

**Note pondérée du critique : 7,1** (0,4 × 7,0 Design + 0,3 × 7,5 Usabilité + 0,2 × 7,0 Créativité + 0,1 × 6,5 Contenu)
**Estimation jury : environ 8,2** (critique + 1,1, calibration)
**Bande, d'après l'estimation :** Site of the Day (7,2 et plus) ; la note qui décide ici reste celle du critique.

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,0 | `home/d-01..d-07` : système tenu (didone display + grotesque, rouille / ardoise / noir / crème, joints réguliers), appareil décalé lisible sur chaque rangée ; détails dessinés : étiquettes de photo, focus `k-02`, pied de page, 404 « Il manque une brique. Revenir au mur » (`m-p404`). Mais toutes les briques ont la même hauteur : pas d'écart d'échelle ni de moment monumental (`home/d-02` contre l'étalon), briques de remplissage délavées qui ressemblent à des images non chargées (`home/m-02` colonne droite, `real d-04`, `d-matieres` bords), et la fiche salle de bain sort du mur (deux grandes photos verticales, logo vert du client visible, `d-item2` bas). |
| Usabilité (30 %) | 7,5 | Nav claire, bouton Devis noir sur toutes les pages, brique téléphone sur l'accueil ; LCP mobile 1,6 s, CLS 0, pas de loader ; 0 débordement, 0 cible trop petite ; 8/8 survols « moves » (`hover.noHoverChange` vide sur l'accueil) ; focus visible sur 12 arrêts ; formulaire en 5 étapes avec validation (`d-devis-etape2`). Manques : pas de lien d'évitement en premier, FPS mobile 43-44 (pire 67-83 ms), étapes du devis réduites à des chiffres sur mobile (`m-devis`). |
| Créativité (20 %) | 7,0 | L'appareil gouverne toutes les pages (accueil, matières « un pan de mur par matière », fiches, devis, 404) et le survol « sort la brique du mur » (`h-03`, `h-06` : translation + ombre). Le mouvement s'arrête là ; une mosaïque bord à bord reste un motif connu. |
| Contenu (10 %) | 6,5 | Faits sourcés (BCE 0886.342.250, accès à la profession, patron + 2 ouvriers + 1 apprenti, 25 ans, depuis 2010, Malonne) ; méthode en 7 étapes avec durées marquées ; fiches avec contrainte, architecte, budget en fourchette marqués « exemple » ; FAQ. Mais « Construction neuve et gros œuvre » répété 4 fois dans Matières (audit WARN), briques d'engagement sans texte (`d-entreprise` : Qualité du travail, Écoute, Passion du métier, Présence sur le terrain), services en énumérations. |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 7 | Un h1 par page, titres uniques (« Entreprise \| Entreprise Depasse »…) ; WARN saut h1 → h3 sur `/entreprise/` et 7 fiches ; robots.txt et sitemap présents dans le gabarit (le WARN vient de la racine `dist/`). |
| Animations/Transitions | 7 | Survols en mouvement propre partout ; pas de transition continue entre pages (`d-90` a..c) ; rien en mouvement sous mouvement réduit. |
| Accessibilité | 7 | 0 violation axe sur accueil et réalisations ; focus visibles ; pas de lien d'évitement en premier. |
| WPO | 8 | LCP mobile 1,6 s, CLS 0, pas de loader ; page la plus lourde `/realisations/` 2,6 Mo (< 3 Mo) ; FPS mobile 43-44. |
| Responsive | 8 | Mur recomposé en 3 briques par rangée au téléphone (`m-*`), 0 débordement, 0 petite cible. |
| Markup/Métadonnées | 8 | 0 FAIL audit, og.jpg et favicon présents. |

## Lecture étalon (palaraiffeisen.ch, frame 6)

Planche : `/tmp/claude-0/s/467410499116/scratchpad/etalon.png` (gabarit `home/d-02` à gauche, étalon à droite).
**`proche`.** Densité, joints réguliers et alternance photo / carte de texte sont au niveau : le mur tient sans
désordre, les cartes pleines (rouille, ardoise, noir) rythment comme les cartes blanches de l'étalon. L'écart :
l'étalon joue l'échelle (chiffres géants en mono, cartes de texte plus hautes que les photos voisines) et un
traitement photo unifié (noir et blanc + touches de couleur) ; ici toutes les briques ont la même hauteur, la plus
grande typographie dépasse rarement 60 px dans le mur, et les photos de téléphone gardent des balances de couleur
disparates, avec des briques de remplissage délavées qui affaiblissent le contraste net demandé.

## Lecture métier

- **Parcours principal V5 (réalisations puis contact)** : « Réalisations » premier lien de la nav sur toutes les pages
  (1 clic) ; la grille des réalisations est filtrable par matière, type de travaux et commune (commune marquée
  « exemple »), et chaque fiche finit par « Un projet semblable chez vous ? / Demander un devis » et « Chantier
  suivant ». **V2 (devis)** : bouton Devis toujours visible, brique « Demander un devis » dès le premier écran de
  l'accueil. Trouvable en 3 s.
- **Contenus obligatoires** : services (oui, mais sans « ce qui est inclus » ni en propre / sous-traité) ;
  réalisations avec commune, année, surface, durée, architecte, budget, contrainte, photos pendant / terminé (oui) ;
  méthode 7 étapes avec durées (oui, marquées) ; devis en étapes + téléphone + délai (oui, délai marqué) ; zone
  d'intervention (provinces seulement, ni communes ni rayon) ; garanties (BCE, TVA, accès à la profession ; pas de
  décennale revendiquée, correct faute de preuve).
- **Données d'exemple** : marquées là où elles s'affichent (« exemple », « fourchette d'exemple », « étape
  d'exemple », « Titre, texte et données d'exemple », « information d'exemple ») ; mention KYW dans chaque pied de
  page. Rien d'inventé non marqué relevé.

## Corrections, les plus rentables d'abord

1. **F1 · design** : `home/d-01..d-02`, `d-matieres`, `d-entreprise` : le mur est un appareil d'une seule hauteur de
   brique ; aucun écart d'échelle ne donne de point focal (l'étalon en a). Introduire 1 ou 2 « briques maîtresses »
   par page (double hauteur ou rangée entière en boutisse) portant la grande typographie (titre de page à 120 px et
   plus, chiffre clé « 25 ans », « 0479 25 26 16 ») ou une photo forte, sans casser le décalage d'une demi-longueur.
2. **F2 · design** : `home/m-02` (colonne droite), `gabarits-item/d-04`, `d-matieres`, `d-entreprise` : les briques de
   remplissage à opacité réduite se lisent comme des images non chargées. Les remplacer par des aplats couleur
   mortier ou des textures à pleine opacité, d'une même balance.
3. **F2 · design** : `d-item2` (salle-de-bain-sous-toiture), bas de page : deux grandes photos verticales hors du mur,
   avec le logo vert du client en bas à droite. Recadrer le logo à l'import et faire entrer ces photos dans
   l'appareil, comme sur `d-item`.
4. **F2 · contenu** : `d-matieres` : la carte « Construction neuve et gros œuvre » (même texte) apparaît sous les
   4 matières. Écrire pour chaque matière ce qu'on y fait (brique : parement, arche coffrée ; pierre bleue : marches,
   dallage…) et lier vers les réalisations filtrées.
5. **F2 · contenu** : `d-entreprise` : « Qualité du travail », « Écoute », « Passion du métier », « Présence sur le
   terrain » sont des titres seuls. Donner à chacun une preuve d'une ligne (patron sur chaque chantier, visite
   avant devis…) ou les retirer.
6. **F2 · contenu** : services en énumérations (`home/d-04`) et zone en provinces seulement : ajouter ce qui est
   inclus, ce qui est fait en propre ou sous-traité, et la liste des communes ou le rayon autour de Malonne.
7. **F2 · technique** : FPS mobile 43-44 (pire image 67-83 ms) sur l'accueil et les réalisations, `/realisations/`
   à 2,6 Mo : `srcset` et chargement différé des briques sous la ligne de flottaison, ombres de survol limitées au
   pointeur fin.
8. **F3 · technique** : pas de lien d'évitement en premier arrêt clavier ; saut h1 → h3 sur `/entreprise/` et
   les 7 fiches.
9. **F3 · usabilite** : `m-devis` : les 5 étapes ne montrent que leur numéro au téléphone ; afficher au moins
   l'étape en cours en toutes lettres (déjà fait sous la jauge : « Étape 1 sur 5 · Travaux », à remonter).
10. **F3 · technique** : `realisations` : le filtre actif « Tout » n'a pas de retour au survol (probable faux
    positif d'état actif) ; la 404 servie à la racine est la 404 générique du dépôt (contraste 4,36:1 du pied),
    pas celle du gabarit, qui est réussie.

## Mesures

Mobile LCP 1636 ms (accueil) / 1612 ms (réalisations), CLS 0 ; loader : aucun ; FPS bureau 60, mobile 43-44 ;
axe serious 0 (accueil, réalisations), 1 sur la 404 racine ; débordement : aucun (9 pages, 2 largeurs) ;
`noHoverChange` : 0 accueil, 1 réalisations (« Tout ») ; `colorOnly` : 0 ; mouvement au repos : non ;
audit 0 FAIL, 11 WARN. Non jugé : la sensation du mouvement (images fixes).

## Verdict

**A_REVISER** : note du critique 7,1 < seuil 8 (auto-notation) ; étalon `proche` ; 0 F0, 1 F1 (absence d'échelle
dans le mur). Progrès net depuis la passe 2 (6,6) : devis en étapes, méthode datée, fiches enrichies, aplats muets
remplacés.
