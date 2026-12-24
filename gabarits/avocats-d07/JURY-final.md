# Jury final · avocats-d07 « Roue des situations »

Estimation, sans lien avec Awwwards. **Note du critique faite par le jury lui-même** : ce run ne disposait pas de l'outil
de sous-agent. Elle reste à l'aveugle sur le code : ni sources, ni DESIGN.md, ni jurys précédents n'ont été lus. Seuls
ont été lus les captures, les mesures et, pour la vérification des corrections, REVISION-collection.md. Faite à partir de
3 pages capturées (accueil, `/matieres/`, 404) dans `.shots-avocats-d07-final/` (QA-final.md, 23/12/2026), plus
des captures ciblées sur le port 4513 : `/rendez-vous/`, une page de situation, la roue après « Suivante » ×1, ×2 et ×3,
et les largeurs 360 et 390 (`/tmp/claude-0/s/467410499116/scratchpad/j07/cap/`). Serveur arrêté en fin de run.

**L'idée, telle que le critique la lit :** une roue de 23 situations vécues (« J'ai commis une infraction de roulage… »)
qu'on fait tourner en ouverture ; chaque cran ouvre une vraie question de la FAQ du cabinet, l'avocat qui la traite et le
rendez-vous, et sa couleur (ciel, paille, menthe) teinte la page.

**Note pondérée stricte du critique : 7,4** (0,4 × 7,2 + 0,3 × 7,6 + 0,2 × 7,2 + 0,1 × 7,6 = 7,36)
**Estimation jury : environ 8,5** (critique + 1,1)
**Bande, d'après l'estimation :** fourchette Site of the Day (7,2 et plus)

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,2 | `home/d-01-hero` : système net, slab serif grasse pour les titres, grotesque pour le texte, cartes blanches à trait noir et coins ronds sur aplat franc ; la roue en arc avec ses pastilles de couleur est une composition qu'on reconnaît. Les survols inversent le fond, dans le même langage partout (`h-01` à `h-07`). Moins bien : zone morte en haut à droite du hero au-dessus de la carte, et arc coupé à mi-hauteur avec des crans qui s'estompent (`d-01-hero`). La seconde moitié de l'accueil (`d-05` à `d-07` : équipe, honoraires, pied de page) retombe dans un gabarit blanc générique. Carte de matière étirée avec un bas vide (`gabarits-item/d-03`). La 404 servie est la page générique du dépôt (`404/d-01`). |
| Usabilité (30 %) | 7,6 | LCP mobile 1,05 s, CLS 0, 60 i/s sur bureau et mobile, pas de chargeur. « Prendre rendez-vous » est dans l'en-tête de chaque page (mesuré sur 5 pages, à 10 px du haut) ; barre fixe mobile Appeler / Rendez-vous (`m-01` à `m-06`). Lien d'évitement en premier (`keyboard.stops[0]` = « Aller au contenu »), focus visible (`k-01` à `k-03`). En mouvement réduit, la roue devient une liste lisible (`r-01-hero`). Frein : au bureau, la roue avance d'un cran à la fois sur 23 (« 1 / 23 »). |
| Créativité (20 %) | 7,2 | L'idée vient du sujet (on cherche sa situation, pas une matière) et elle mène le hero : la couleur suit le cran, mesurée sur la scène et les deux sections suivantes (`d-suiv1` paille, `d-suiv2` menthe). Elle ne va pas plus loin que la moitié haute de l'accueil et les en-têtes de page. |
| Contenu (10 %) | 7,6 | Vraies questions de la FAQ avec leurs réponses, « Extrait de la FAQ du cabinet. », avocats nommés avec matières, honoraires chiffrés (125 € HTVA, frais, TVA 21 %), « exemple de déroulé », « Information générale ». Initiales quand il n'y a pas de portrait (PC, IP), sans portrait inventé. Manquent le délai de réponse et le secret professionnel sur `/rendez-vous/`. |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 7 | Audit : 0 FAIL, un seul `h1` par page. WARN : pas de `robots.txt` ni de sitemap servis. Le HTML de l'accueil répète 23 fois le bloc contact du panneau (horaires ×23, Laloux ×23, « Extrait de la FAQ » ×16). |
| Animations/Transitions | 7 | Rideau de transition entre pages (`d-90-transition-a/b/c`, `d-91`, `d-92`), fond animé en 0,6 s au changement de cran, `noHoverChange` vide, `colorOnly` = inversions pleines (vérifié sur les paires h-). |
| Accessibilité | 8 | 0 violation axe sur l'accueil et `/matieres/` ; lien d'évitement en premier ; `hiddenText` 0 ; rien ne bouge en mouvement réduit. La 404 générique a 2 nœuds sous le contraste minimum (4,36:1). |
| WPO | 9 | LCP mobile 1052 / 1016 ms, CLS 0, page la plus lourde ~169 KB (JS 23 KB gz). |
| Responsive | 8 | Pas de débordement de page ; `smallTargets` 0. À 360 et 390, les seuls éléments hors écran sont les crans du carrousel (`UL` en `overflow-x: auto`, 6995 / 358 px) : défilement voulu, la carte suivante dépasse en paille (`m-01-hero`). |
| Markup/Méta | 8 | Audit : 0 FAIL ; `og:image` (og.jpg), `twitter:card` summary_large_image, `noindex`, mention « Maquette KYW, certaines données sont illustratives » et une seule signature KYW sur chaque page. |

## Lecture étalon (d.law, `data/portfolio-avocats/captures/d/desktop-haut.png`)

Planche : `/tmp/claude-0/s/467410499116/scratchpad/j07/etalon.png` (hero de d07 à gauche, d.law à droite).
**Verdict : `proche`.** À égaler : « un outil en ouverture qui se manipule tout de suite, couleur franche et texte
lisible, avec le bouton de rendez-vous visible sans défiler ». d07 tient ces quatre points, et il est plus vivant que
d.law : l'aplat change à chaque cran, et la réponse, l'avocat et deux boutons sont visibles sans défiler. d.law garde
l'avantage du soin typographique : serif légère, hiérarchie aérée, panneau de couleur bien cadré. Chez d07, la scène a
une zone morte en haut à droite et l'arc s'arrête à mi-hauteur, ce qui fait une composition moins tenue.

## Lecture métier

- **Parcours principal V1 (rendez-vous)** : trouvable en 3 s, à un clic de chaque page (bouton noir dans l'en-tête sur
  les 5 pages mesurées, barre fixe sur mobile, et deux boutons dans la carte de la roue). Le formulaire de
  `/rendez-vous/` qualifie la demande : particulier ou entreprise, matière, urgence, date d'audience, partie adverse
  « (vérification des conflits d'intérêts) », protection juridique, disponibilités. Il est annoncé « Formulaire de
  démonstration sans serveur ». « À apporter » est marqué `exemple`. Pour le premier rendez-vous, la page dit que le
  cabinet n'en publie ni la durée ni le coût, au lieu d'inventer une valeur.
- **Contenus obligatoires** : matières avec situations concrètes (`/matieres/`), avocats avec statut et matières,
  honoraires et frais (taux, frais, TVA, protection juridique, aide juridique), contact et horaires : présents.
  Manquent le délai de réponse et la mention du secret professionnel (preuves V1).
- **Données d'exemple marquées là où elles s'affichent** : « exemple de déroulé », « exemple » (documents), « Information
  générale », « Extrait de la FAQ du cabinet. », et la mention du pied de page sur chaque page. Aucune valeur inventée
  non marquée n'a été vue.

## Vérification des corrections de REVUE-COLLECTION.md pour d07

| # | Correction demandée | État vérifié | Preuve |
|---|---|---|---|
| 1 | F2 design · rendre P6 visible : un aplat par situation (ciel, paille, menthe), le fond du hero change quand on tourne la roue, « Trois choses à faire » et « Qui paie l'avocat ? » reprennent l'aplat | **fait** | Fond calculé, port 4513 : au repos, scène et deux sections `rgb(156,201,232)` ciel ; « Suivante » ×1 : `rgb(243,212,107)` paille ; ×2 : `rgb(159,216,181)` menthe ; ×3 : retour au ciel. Pastilles paille et menthe visibles au repos (`home/d-01-hero`), sections ciel (`home/d-02`, `d-03`), captures `cap/d-suiv1.png` et `cap/d-suiv2.png`. Le hero n'ouvre plus en jaune. |
| 1 bis | … et sortir d07 du trio d'ouvertures jaunes **en vignette** (d02, d13) | **reste à faire (clôture)** | `gabarits/avocats-d07/apercu.png` date de 04:57, avant la révision (05:07), et reste paille (pixel `(243,212,107)`) : la galerie montrera encore une ouverture jaune tant que la clôture ne l'a pas régénéré (§ 6 de la revue). |
| 2 | Défaut commun 1 · retirer « plus de 30 ans » et « plus de 90 années » | **fait** | `grep -rlE '30 ans\|90 années\|30&nbsp;ans\|90&nbsp;années' dist/gabarits/avocats-d07` : 0 fichier. |
| 3 | « Droit Pénal Finacier » (faute recopiée du site client) | **sans objet, vérifié** | Même grep sur `Finacier\|inacier` : 0 fichier. |
| 4 | Défaut commun 3 · premier rendez-vous sans valeur nue | **conforme** | `/rendez-vous/` : « Le cabinet ne publie ni la durée ni le coût du premier rendez-vous : demandez-les à l'appel » ; « À apporter » marqué `exemple` (`cap/d-rdv.png`). |

## Corrections, les plus rentables d'abord

1. **F2 · technique** : régénérer `apercu.png` (hero ciel, roue au repos) pour que la vignette de galerie montre la
   correction P6. C'est à la clôture de le faire (revue § 6).
2. **F2 · design** : `home/d-01-hero`. Aligner le haut de la carte réponse sur le `h1` pour supprimer la zone morte en
   haut à droite, et prolonger l'arc de la roue sur toute la hauteur de la scène pour que les crans estompés ne soient
   pas coupés au-dessus des boutons.
3. **F3 · design** : `home/d-03-scroll`. Dans la pile « Trois choses à faire », le texte d'une carte reste visible sous
   le bord de la suivante (« …ressemble à »). Il faut un fond opaque et un décalage de pile d'au moins la hauteur de
   l'en-tête de la carte.
4. **F3 · contenu** : `/rendez-vous/`. Ajouter le délai de réponse (marqué « à confirmer par le cabinet ») et une ligne
   sur le secret professionnel (preuves V1).
5. **F3 · design** : `gabarits-item/d-03`. Les cartes de matière s'étirent à la hauteur de la rangée et gardent un bas
   d'aplat vide : `align-items: start`, ou un lien « Voir la matière » collé en bas.
6. **F3 · usabilite** : au bureau, la roue avance d'un cran sur 23. Il faudrait un lien « Toutes les situations » près
   de « Précédente / Suivante » vers `/matieres/`.
7. **F3 · technique** : HTML de l'accueil. Sortir des 23 panneaux le bloc horaires et assistante qui s'y répète
   (audit WARN ×23), et n'en garder qu'un, partagé.
8. **F3 · technique** (collection, hors gabarit) : la 404 servie est la page générique du dépôt, avec un contraste de
   4,36:1 dans `.kyw-footer__note`. Il faut foncer `#6b787d` ou servir la 404 du gabarit.

## Mesures

LCP mobile 1052 ms (accueil) / 1016 ms (`/matieres/`), CLS 0 partout, pas de chargeur, 60 i/s sur bureau et mobile,
0 violation axe sérieuse sur les pages du gabarit (1 règle sur la 404 générique), pas de débordement de page,
`noHoverChange` vide, `colorOnly` = 2 inversions pleines, `idleMotion` vrai sur l'accueil, audit : 0 FAIL, 15 WARN.
Non noté : ce que des images fixes ne montrent pas (ressenti du glisser de la roue, durée réelle des transitions).

## Verdict

**ACCEPTE** : estimation jury environ 8,5, au-dessus du seuil 8 ; étalon `proche` ; 0 F0 et 0 F1. La correction de
collection P6 est faite et mesurée. Il reste à la clôture de régénérer `apercu.png`.
