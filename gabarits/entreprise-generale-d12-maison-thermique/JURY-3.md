# Jury 3 : entreprise-generale-d12-maison-thermique (passe 3)

Estimation, sans lien avec Awwwards. **Auto-notation (self)** : pas d'outil Agent dans cette session, donc pas de
critique neuf ; notée sous le critic brief de `quality-bar.md`, sur preuves seulement, sans lire le code source ni les
jurys 1 et 2. 6 pages sur 6 (home, postes, réalisations, TVA et démarches, devis, vraie 404), le 22/12/2026.

Preuves : `.shots-entreprise-generale-d12-maison-thermique-jury3/` (home, gabarits-item, 404 brute : agent captures,
postérieures au build de 22:37) et `.shots-entreprise-generale-d12-maison-thermique-jury3/jury/` (ajouts du jury,
serveur 4523) : `d-|m-realisations`, `d-|m-tva-et-demarches`, `d-|m-devis`, `d-|m-404html` (pleines pages 1440 et 390),
`sig-1`, `sig-2`, `sig-4`, `sig-devis` (états de la signature puis clic sur le bouton), `focus-case*` (Tab jusqu'aux
cases puis Espace), `etalon.png` (planche à deux).

**L'idée, telle que lue :** une coupe de maison au trait, immobile ; on coche des postes de l'enveloppe, un trait rouge
les entoure sur la coupe et la demande de devis se compose, puis la même coupe sert de légende partout (réalisations,
aides, devis, 404).

**Note pondérée du critique : 7,45** (0,4 × 7,5 + 0,3 × 7,5 + 0,2 × 7,5 + 0,1 × 7,0)
**Estimation jury : environ 8,6** (critique + 1,1, `calibration.md`)
**Bande (estimation) :** zone Site of the Day (7,2 et plus)

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,5 | `jury/sig-4.png` : le hero est une affiche (coupe à gauche, titre grotesque 3 lignes, liste numérotée en cases, mono pour l'état « Quatre postes choisis : l'enveloppe est fermée »), palette rose poudre, brun, rouge tenue sur toutes les pages. `gabarits-item/m-03..m-05` : gros plans de coupe + photo + légende mono, bon rythme. Mais `jury/d-tva-et-demarches.png` : trois blocs identiques, colonne droite à moitié vide (lien isolé 170 px sous le texte), mini-coupes quasi identiques ; `jury/d-real-a/b.png` : sept fiches au même gabarit, photo 4:3 + trois vignettes + mini-coupe, aucune variation de rythme sur 7 000 px. Pas encore « chaque frame composée ». |
| Usabilité (30 %) | 7,5 | LCP mobile ralenti 1 140 ms (home), 1 508 ms (postes) ; CLS 0 ; 58 à 60 fps ; 0 violation axe sérieuse sur les pages du site ; aucun débordement ; `Devis` à 1 clic dans l'en-tête de chaque page, avec compteur (`sig-1` : « Devis 1 ») ; sélection reportée sur `/devis` (`sig-devis.png` : 4 cases cochées, coupe tracée en réduction) ; formulaire en 3 étapes. `focus-case.png` : focus visible sur le libellé de la case (le `invisibleFocus` du rapport est un faux positif : le cadre est sur le `label`). Reste : le passage en 4 postes n'a été vérifié qu'au bureau, et le lien de nav actif ne répond pas au survol (`gabarits-item` h-04). |
| Créativité (20 %) | 7,5 | Idée propre au métier (l'enveloppe thermique comme sélecteur), portée de bout en bout : compteur d'en-tête, coupe réduite sur le devis, mini-coupes par réalisation et par aide, 404 « Rien à isoler ici, pas même une page. ». Retenue : quand les 4 postes sont cochés, les tracés se superposent en rectangles distincts (`sig-4` : jonctions toit/murs et dalle/murs doublées) au lieu de « refermer » une enveloppe d'un seul trait, ce que promet le texte. |
| Contenu (10 %) | 7,0 | Copy précise et vérifiée contre `client/donnees.json` (EPDM, Eternit, BCE 0886.342.250, accès à la profession depuis 2010, 25 ans, zone, horaires) ; marquages « titre d'exemple », « information d'exemple », « délai d'exemple », « exemple » visibles. Mais fiches de réalisation minces (une phrase, sans commune, année ni surface : données nulles au dossier, donc correct, mais la page paraît catalogue), FAQ de 3 questions, méta de `postes` « ce que Entreprise Depasse » (élision manquante). |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 8 | un h1 par page (`d-*` : « Sur le chantier », « TVA et démarches », « Votre demande de devis », « Rien à isoler ici… »), titres uniques, descriptions, 0 FAIL audit ; WARN robots/sitemap = faux positif sous `base` |
| Animations/Transitions | 7 | tracé rouge animé à la sélection, barre de progression du bouton (`sig-1`) ; `d-90..92` : rideau à filet rouge entre pages ; `idleMotion` false ; reste statique au repos |
| Accessibilité | 8 | 0 serious sur home et postes, lien d'évitement en premier (`k-01`), focus visible partout (`k-01..04`, `focus-case`), `hiddenText` 0, rien ne bouge sous mouvement réduit |
| WPO | 8 | LCP mobile 1,1 à 1,5 s, CLS 0, pas de loader, `srcset` 480/800/1200 sur les photos ; page la plus lourde `/realisations/` ~2,4 Mo (sous 3 Mo, mais proche) |
| Responsive | 8 | `m-planche.png`, `m-real-ab.png` : mise en page recomposée, cases pleine largeur, pas de débordement, cibles ≥ 24 px |
| Markup/Méta | 8 | `noindex, nofollow` (conforme), description par page, og.jpg, favicon |

## Lecture étalon (palaraiffeisen.ch, `desktop-frame-4.png`, 7,55)

Planche : `jury/etalon.png` (gauche `sig-4`, droite l'étalon). **`proche`.** Le gabarit reprend la leçon de
l'étalon : un trait rouge franc, net, à halo léger, sur fond uni, à côté d'une typographie sobre et d'un mono technique,
déclenché ici par le choix du visiteur (`sig-1` → `sig-4`). Il ne l'égale pas sur deux points visibles : l'étalon pose
**un** rectangle seul dans un grand vide, alors que la coupe porte déjà beaucoup de traits (escalier, meubles, cotes) et
qu'à 4 postes les tracés se doublent aux jonctions ; la typographie de l'étalon (pochoir mono en capitales) est une image,
celle du gabarit reste une grotesque de titrage correcte mais sans signature propre.

## Lecture métier

- **Parcours principal V2 (devis)** : trouvable en moins de 3 s (bouton plein « Devis » en haut à droite sur chaque
  page, bouton sous la liste du hero, appel « Demander un devis » en fin de postes, réalisations, TVA, 404) et à 1 clic
  depuis chaque page. Le choix des postes est repris sur le formulaire (`sig-devis.png`). V5 (réalisations) à 1 clic
  par la nav, avec filtres par type ; pas de filtre par commune (communes nulles au dossier : correct).
- **Contenus obligatoires** : services (home, 5 types + les 4 postes qui couvrent « Toiture, isolation et façade »),
  réalisations (7 fiches, avant/en cours marqués « En cours »), méthode (`d-devis` : 5 étapes, 3 marquées
  « exemple »), demande de devis (3 étapes + téléphone + délai marqué), zone d'intervention (`d-devis` « Zone »),
  garanties (BCE, accès à la profession, expérience ; pas de décennale, non prouvée : correct). Tous présents.
- **Données d'exemple marquées là où elles s'affichent** : oui (titres de réalisations, blocs TVA/primes/permis,
  délai de réponse, étapes de méthode non prouvées) ; mention de pied de page sur chaque page.

## Corrections, les plus rentables d'abord

1. **F2 · design** — `jury/d-tva-et-demarches.png` : la colonne droite flotte (texte en haut, lien 170 px plus bas, vide
   entre les deux) et les trois blocs sont identiques. Coller le lien sous le texte, aligner le texte sur le titre, et
   donner aux mini-coupes un vrai rôle (tracé rouge des postes concernés, comme sur le hero) au lieu d'un brun pâle à
   peine distinct du reste.
2. **F2 · creativite** — `jury/sig-4.png` : à 4 postes, quatre rectangles rouges se superposent aux jonctions
   (toit/murs, dalle/murs) ; le texte dit « l'enveloppe est fermée ». Quand tous les postes sont choisis, fondre les
   tracés en un seul contour continu autour de la maison (le moment signature, comme le rectangle unique de l'étalon).
3. **F2 · design** — `jury/d-real-a.png`, `d-real-b.png` : sept fiches au même gabarit sur 7 000 px. Varier le rythme
   (une fiche pleine largeur toutes les deux ou trois, vignettes en bande ou en grille selon le nombre de photos), et
   tracer en rouge sur la mini-coupe les postes listés de la fiche (aujourd'hui un brun plus foncé illisible à 220 px).
4. **F3 · design** — `jury/m-real-ab.png` : sur mobile, mini-coupe de 200 px sous chaque fiche, répétée sept fois ;
   la réduire en pastille à côté des étiquettes de postes.
5. **F3 · contenu** — méta description de `/postes/` : « ce que Entreprise Depasse » → « ce qu'Entreprise Depasse ».
6. **F3 · usabilite** — `gabarits-item` h-04 : le lien de nav de la page courante ne répond pas au survol ; lui donner
   la même réponse que les autres (filet rouge).
7. **F3 · technique** — `/realisations/` ~2,4 Mo : charger les vignettes en `loading="lazy"` avec la taille 480 pour
   garder de la marge sous 3 Mo.

Hors gabarit : la violation de contraste de la « 404 » de QA-jury3 (`.kyw-footer__note`, 4,36:1 sur #fbfaf8) porte sur
la 404 brute de `serve.mjs`/racine, pas sur `404.html` du gabarit (`jury/d-404html.png`, bandeau du paquet sur fond
gris) ; `smallTargets` idem.

## Mesuré

LCP mobile ralenti 1 140 ms (home), 1 508 ms (postes), 236 ms (404 brute) ; CLS 0 partout ; loader aucun ; FPS
58 à 61 ; axe serious 0 (home, postes) ; débordement aucun (6 pages, bureau et mobile) ; `noHoverChange` 1 (lien de nav
actif) ; `colorOnly` vide ; `idleMotion` false ; audit 0 FAIL, 2 WARN (robots, sitemap : faux positifs sous `base`).
Non noté : la sensation du mouvement (tracé, rideau) hors images fixes.

## Verdict

**A_REVISER** — note pondérée 7,45 < seuil 8 ; étalon `proche` ; 0 F0, 0 F1. Les points restants sont des F2 de
composition (pages intérieures) et le moment « enveloppe fermée » ; le parcours devis et le marquage des données sont
acquis.
