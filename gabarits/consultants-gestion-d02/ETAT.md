# ETAT · consultants-gestion-d02 « Chemises de dossiers »

## Phase 1 (structure, contenu, voix) : FAITE (24/12/2026). Non commité.
- `DESIGN.md` écrit (concept, système, wireframes, consignes). Build OK : `dist/gabarits/consultants-gestion-d02/` (15 pages).
- `controle-gabarit` : 0 FAIL, 7 WARN.
  - page-pauvre ×5 (conseil stratégique, évaluation, montage, reporting, transmission familiale : 219 à 245 mots) : matière limitée, admis par le cahier.
  - phrases-copiees-accueil ×2 : /etudes-de-cas reprend les dossiers (titres, textes du dossier Synaco ouvert à l'accueil) ; /expertises/cession reprend les secteurs des onglets (« tels quels »).
- Fichiers propres au gabarit : `src/data/voix.ts` (toute la voix, ordre du tiroir, nombres annoncés contrôlés au build),
  `src/styles/d02.css`, `components/{Tiroir,Chemise,Dossier,Registre,Appels,Portrait}.astro`, `data/navigation.ts`
  (action d'en-tête = entretien V1), polices dans `public/fonts/` (chiffres exclus de Geist Mono : zéro barré).
- h1 = consigne de la critique (« Transmission et levée de fonds à Namur : neuf dossiers »), pas celui du cahier.

## Signature : état actuel (base de la phase 2)
- Tiroir 2D : `li.chemise` absolus (`--i`, `--pas`, `--onglet`, `--devant`), géométrie en colonne unique sous 30rem de tiroir,
  en quinconce au-dessus. Yvelec a `.est-souleve` au repos ; survol, focus et dossier ouvert = `translate: 0 -8px` + accent.
- Clic : `<dialog class="fenetre" data-fenetre="<id>">` (précédent, suivant, Échap, retour du focus : vérifiés). Sans JS,
  l'onglet mène à `/etudes-de-cas/#<id>`.

## Phase 2 (signature, art direction, mouvement) : FAITE (24/12/2026). Non commité.
- Bascule : au clic, la chemise passe au premier plan (`.est-bascule`, z-index 10) et pivote sur son bord bas
  (WAAPI `perspective(3,2 × hauteur) rotateX(0 → -34deg)`, 340 ms ; perspective proportionnelle = même grossissement
  ≈ 1,2 à 1440 et 390, la chemise reste dans le tiroir). Puis View Transition `dossier-ouvert` : li basculé → `dialog`.
  Fermeture (bouton, fond, Échap via `cancel`) : VT inverse vers l'ONGLET seul (pas la chemise entière : couverte par
  celles de devant, elle réapparaissait d'un coup en fin de transition). Focus rendu à l'onglet du dossier refermé.
  Précédent / suivant : sans VT. Au repos, aucun texte sous transformation 3D.
- Mouvement réduit ou sans `startViewTransition` : ouverture et fermeture immédiates (vérifié : `1440-rm`, `390-rm`).
- Entrée (html.motion) : chemises posées du fond vers le devant (55 ms × rang), puis Yvelec se soulève et prend
  l'accent (`chemise-invite`, 1 s). Sections sous le héros : `data-motion` du socle M1 (filet 2,5 s admis).
- Art direction : parois en biseau (fond sombre, flancs clairs, ombres internes), façade à chant clair, porte-étiquette
  encadré, poignée ; chemise soulevée = chant d'onglet `#8A5A14` 3 px + ombre portée vers le fond. Tiroir agrandi en
  bureau (`@container ≥ 40rem` : onglet 84 px, pas 56 px, client 17 px) pour remplir le premier écran comme l'étalon ;
  pas 72 px en colonne unique et secteur 12 px sous 22rem (Yvelec débordait sur Synaco à 360).
- États par rôle : liens (soulignement 2 px brun), petit-tiroir et chemises de l'index soulevées de 4 px au survol,
  transitions de couleur des boutons, focus de `summary`. Mouvement au repos : aucun (décision : le geste est au clic).
- Preuves : `qa/signature/` (repos, 50 % bascule, VT à mi-course, Synaco à plat ; 390 à 50 %), contrôle accueil
  0 FAIL 0 WARN, aucune erreur de console. Script de preuve figée : WAAPI + `document.getAnimations()` pause/currentTime.

## Phase 2b (pages intérieures) : FAITE (24/12/2026). Non commité.
- En-tête commun `components/Facade.astro` : la façade du tiroir FERMÉ (dégradé de façade, chant sombre, porte-étiquette
  avec la cote « Dossiers de transmission · rubrique », poignée en bureau ; étiquette au-dessus du fil sous 1024).
  L'accueil montre le tiroir ouvert vu de dessus ; le héros n'est repris nulle part. Posé sur /expertises, fiches,
  /etudes-de-cas (cote seule), /cabinet, /contact, /proposition (« Nouveau dossier »). 404 = chemise vide (inchangée).
- Fiche `/expertises/[id]` : la chemise de l'expertise devant celles de sa famille (`nav.intercalaires`, onglet courant
  `aria-current`, plus haut, chant brun ; en mobile l'onglet courant passe en dernier, pleine largeur, collé au corps).
  Petit tiroir des cas = chemises empilées en quinconce (`--i` éclaircit vers le devant), client + année (le secteur
  sortait en phrase copiée de l'accueil).
- /proposition : liste « ce que demande chaque onglet » (`voix.proposition.groupes[].aide`) ; l'onglet de la partie en
  cours de saisie se soulève (règle `:has(... :focus-within)` générée par groupe, `<style is:inline>` dans le slot).
- Fenêtre du tiroir : boutons courts « Précédent / Suivant / Fermer », `aria-label` complet (reste de phase 2 soldé).
- Premier bloc (1440 / 390, accueil 696 / 903) : /expertises 400/502 ; fiches 198/231 ; /etudes-de-cas et /cabinet 283/342 ;
  /contact 325/383 ; /proposition 325/428 ; 404 570/525.
- Mots visibles (relevé maison, 1440) : / 728 ; /expertises 379 ; cession 338 ; évaluation 230 (233 au contrôle) ;
  /etudes-de-cas 1209 ; /cabinet 1201 ; /contact 343 ; /proposition 235 ; 404 55.
- Contrôle ciblé (9 pages) : 0 FAIL ; WARN restants : phrases-copiees-accueil /etudes-de-cas (10 : titres et contextes
  des dossiers, déjà dans les fenêtres de l'accueil, inévitable pour un index « references[] complet ») ;
  page-pauvre /expertises/evaluation (233, fiche peu documentée admise par le cahier).

## Phase 3 (QA, essai 1/2, build) : FAITE (24/12/2026). Non commité.
- Contrôle complet 15 pages : 0 FAIL, 6 WARN (page-pauvre ×5, phrases-copiees-accueil ×1), justifiés dans RAPPORT.md.
- Captures complètes dans `qa/captures/` ; `apercu.png`, `FICHE.md`, `RAPPORT.md` écrits.
- Retiré de /cabinet : « Chiffre déclaré par le cabinet. » (méta-discours).

## Révision 1 (JURY-1, 24/12/2026) : FAITE. Non commité.
- Voir `REVISION-1.md` : 26 corrections faites (2 partielles), 4 F3 non faites (justifiées). Contrôle 0 FAIL, 8 WARN.
- Registre : année affichée seulement si elle varie ; aperçu + `details`. Fiches : questions propres (`voix.fiche.questions`), dossier mis en avant, registre par type.

## Pièges
- `.liste-expertises > li` (le déroulé imbriqué est aussi une liste).
- Onglets en quinconce : largeur 46 % (au-delà ils se chevauchent) ; `--onglet` ≤ 2 × `--pas` − 8 px.
- Ne pas nommer la chemise (li) pour la VT de fermeture : nommer l'onglet.
- Ce que l'accueil contient dans les fenêtres (`dialog`) compte comme texte de l'accueil pour phrases-copiees.
- `frProfond` parcourt la voix : n'y mettre que des chaînes (pas de fonction).

## Révision 2 (JURY-2, 25/12/2026) : FAITE. Non commité.
- Voir `REVISION-2.md`. Contrôle `qa/controle-revision.json` : 0 FAIL, 7 WARN (page-pauvre ×4, phrases-copiees-accueil ×3). Preuves `qa/revision-2/`.
- Nature d'un dossier = opération du registre (`nature()` dans `data/metier.ts`), partout ; /etudes-de-cas : filtres par opération (radio + `:has`), index collant ≥ 1024.
- Pièges : onglets du tiroir rehaussés (78/84/100 px), secteur à la ligne (pas d'ellipse : FAIL texte-hors-ecran).

## Révision finale (REVUE-COLLECTION, 25/12/2026) : FAITE. Non commité.
- Voir `REVISION-collection.md`. Contrôle 0 FAIL, 9 WARN. Preuves `qa/revision-finale/`. `apercu.png` recopié.
- Tiroir : 1 couloir < 40rem, 2 en quinconce ≥ 40rem, 3 au tiers ≥ 52rem ; texte de l'onglet dans la bande --pas ; soulèvement 5 px (3 px en couloir unique). Héros < 1200 : titre, actions, tiroir.
- Pages intérieures : `Facade` avec slot `titre` = chemise tirée (h1 sur l'onglet, `rang` = couloir).
- Piège : le soulèvement (translate) mord la bande de l'onglet précédent ; garder bande − contenu ≥ soulèvement.

## Révision final 2 (JURY-final2, 25/12/2026) : FAITE. Non commité.
- Voir `REVISION-final2.md`. Contrôle 0 FAIL, 7 WARN. Preuves `qa/revision-final2/`.
- Textes de dossier réduits au fait : `AU_FAIT` dans `data/metier.ts` ; `nature()`/`role()` appariés par le titre BRUT (`TITRES_BRUTS`), deux titres ayant changé.
- Reste : registre en intercalaires filtrables (F2), phrases copiées de l'accueil, F3 de bascule/404.

## Révision final 3 (JURY-final3, 25/12/2026) : FAITE. Non commité.
- Voir `REVISION-final3.md`. Preuves `qa/revision-final3/`. Registre complet déplacé sur /etudes-de-cas (#registre), compteurs à l'accueil ; questions des fiches = rangs de `contact.faq` ; `LIES` accepte des `ids` (transmission familiale, reporting).
- Reste : onglet rogné à mi-bascule, bandeaux intérieurs (étiquette, onglets vides), un moment propre par fiche d'expertise.
