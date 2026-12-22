# Jury 2 · entreprise-generale-d14-regles-de-chantier

Estimation, sans lien avec Awwwards. **Auto-notation (self)** : pas d'outil Agent dans cette session, donc pas de
critique neuf ; le jury n'a pas construit le site et n'a lu ni son code ni DESIGN.md. Notes fixées sur les captures
avant de lire JURY-1 (lu ensuite seulement pour suivre les corrections). 5 pages, 22/12/2026, serveur local port 4527.

Preuves : `.shots-entreprise-generale-d14-regles-de-chantier-jury2/` (home, gabarits-item = /chantiers/, 404 brute,
plus **devis** et **services** capturés par ce jury), captures ciblées `/tmp/claude-0/s/467410499116/scratchpad/d14j2-*.png`
(méthode, garanties, vraie 404 `404.html`), audit `.logs/entreprise-generale-d14-regles-de-chantier-jury2-audit.log`.

**L'idée, telle que lue :** un manifeste d'affiche en capitales condensées noires sur grille à filets, où les cinq
engagements de l'entreprise s'énoncent un par écran, numérotés en rouge, et finissent sur le numéro du patron en très
grand corps.

**Note pondérée du critique : 7,35** (0,4 × 7,5 + 0,3 × 7,5 + 0,2 × 7,0 + 0,1 × 7,0)
**Estimation jury : environ 8,5** (critique + 1,1, `calibration.md`)
**Bande, selon l'estimation :** zone Site of the Day (7,2 et plus).

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,5 | `home/d-01-hero` : CINQ RÈGLES occupe toute la largeur, le cadre tient seul comme une affiche ; `home/d-03` : PRÉSENCE / SUR LE / TERRAIN à trois corps, vraie variation de rythme ; `d-07` : numéro en aplat noir pleine largeur ; vraie 404 « Règle 0 : cette page n'existe pas. » composée dans le système. Pertes : `home/d-02` vignette 240 px flottant à droite sous une bande blanche de ~250 px, cadre inachevé ; filets de grille coupés par les blocs blancs (`home/d-05` : colonnes 3-4 sans filet de 58 à 660 px ; `devis/d-01` : filets arrêtés à y≈585) ; filet doublé sous l'en-tête (`home/d-06`) ; formulaire de devis générique (`devis/d-01`, `d-02`) ; zéros barrés dans le texte courant (`home/d-07` « 5Ø2Ø », « Ø8:ØØ »). |
| Usabilité (30 %) | 7,5 | Navigation à 4 entrées et numéro dans l'en-tête sur chaque page ; barre mobile fixe « Appeler 0479 25 26 16 / Devis » (`home/m-01`…`m-06`) ; LCP mobile bridé 0,9 à 1,2 s, CLS 0, 60 i/s ; `colorOnly` 0 ; survol du bouton devis cerclé de rouge (`services/h-01`). Pertes : accueil de 9 135 px, le bloc devis arrive au 7e écran ; `noHoverChange` sur le logo (toutes pages) ; sélecteur tronqué « Construction neuve et gros œ » (`devis/d-01`). |
| Créativité (20 %) | 7,0 | L'idée « cinq règles du patron » est propre au client et tient l'accueil (`home/d-01`…`d-05`) et la 404. Elle s'éteint sur les pages intérieures : services en liste à deux colonnes (`services/d-01`…`d-04`), chantiers en tableau (`gabarits-item/d-02`), devis en formulaire standard malgré la numérotation 01-03. Pas de moment signature au-delà de l'échelle typographique. |
| Contenu (10 %) | 7,0 | Données réelles du client (adresse, TVA, BCE, accès à la profession, zone d'intervention, horaires), vraies photos de chantier ; « exemple » affiché là où c'est illustratif (titres de chantiers, étapes 1, 3, 5 de la méthode). Pertes : corps des règles très minces (une ligne, « Travail contrôlé étape après étape », `home/d-02`) ; fiches chantiers sans commune ni année. |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 7,5 | audit 0 FAIL ; 2 WARN robots/sitemap (faux positifs sous `base`, fichiers présents dans `dist/`) ; titre propre à la 404 (« Page introuvable \| Entreprise Depasse »). |
| Animations/Transitions | 5,5 | `d-90-transition-a/b/c` identiques : coupe franche entre pages ; aucun mouvement au repos (choix immobile de la direction) ; survols lisibles (inversion noire des lignes de services `home/d-06`, cadre rouge des boutons). |
| Accessibilité | 8,0 | axe 0 violation sérieuse sur accueil, chantiers, services, devis ; lien d'évitement en premier (`keyboard.stops[0]`) ; 0 focus invisible ; mouvement réduit : rien ne bouge, `hiddenText` 0. |
| WPO | 9,0 | `mobile.vitals.lcpMs` 916 à 1 220 ms bridé, CLS 0, pas de loader, 60 i/s. |
| Responsive | 8,0 | `overflowX` false partout ; 0 petite cible ; mobile composé (titres recalés, barre d'appel fixe, `home/m-01`, `m-04`). |
| Markup/Méta | 7,5 | audit 0 FAIL ; `og.jpg` présent ; `noindex` attendu (prompt de production). |

## Lecture étalon

Planche à deux : `home/d-01-hero.png` et `home/d-03-scroll.png` contre
`data/portfolio-entreprise-generale/captures/elicyon/desktop-frame-1.png`.

**`proche`.** Composition : le gabarit tient la page par les mots seuls (affiche CINQ RÈGLES, PRÉSENCE / SUR LE /
TERRAIN à trois corps), comme elicyon. Typographie : capitales condensées tenues, mais un seul registre (noir plein,
fer à gauche) là où elicyon joue gris et noir, retraits décalés et corps mêlés dans un même bloc ; d14 ne fait varier
les corps que dans la règle 3. Soin du détail : en dessous (filets coupés, vignette flottante de la règle 1, filet
doublé, zéros barrés). La tenue de l'affiche d'ouverture égale l'étalon ; le reste de l'accueil reste un cran plus brut.

## Lecture métier

- **Parcours V2 (devis)** : « Devis » dans l'en-tête de chaque page et barre mobile fixe « Appeler / Devis » : trouvable
  en moins de 3 s, à 1 clic de partout (accueil, chantiers, services, devis, 404). Formulaire qualifiant (type, commune,
  surface, budget, échéance, projet, nom, téléphone) marqué « formulaire de démonstration sans serveur ».
- **Parcours V5 (réalisations)** : « Chantiers » dans l'en-tête ; 7 chantiers, photos réelles, titres marqués
  « exemple ». Pas de commune, d'année ni de filtre (données absentes du dossier : correct de ne rien inventer).
- **Contenus obligatoires** : services ✓ (6 familles, détail par poste), réalisations ✓, méthode de chantier ✓ (ajoutée
  depuis le jury 1, étapes illustratives marquées), demande de devis ✓ (pas de délai de réponse : non prouvé, absent à
  raison), zone d'intervention ✓ (visible sur l'accueil, le pied et le devis), garanties ✓ (BCE, accès à la profession,
  liens KBO ; pas de décennale non prouvée).
- **Marquage** : « exemple » à l'endroit de l'affichage (chantiers, méthode) ; mention « Maquette KYW, certaines
  données sont illustratives » dans le pied de chaque page.

Suivi du jury 1 : F1 méthode corrigée ; zone d'intervention sortie de la FAQ ; `colorOnly` ramené à 0 ; accent de la
404 décollé ; vignettes de chantiers agrandies. Restent : filets (corrigés en masquant, ce qui crée des coupures),
filet doublé sous l'en-tête, zéros barrés, pages intérieures standard.

## Corrections, les plus rentables d'abord

1. **F2 · design** · `home/d-02` (et bas de `d-03`) : la photo-preuve de chaque règle est une vignette de 240 px collée à
   droite sous une bande blanche de ~250 px ; le cadre paraît inachevé. Donner à la photo deux colonnes (col. 3-4)
   calées sur la ligne du texte « Travail contrôlé… », ou resserrer la bande vide sous le filet rouge.
2. **F2 · design** · Filets de grille coupés par les blocs blancs : `home/d-05` (colonnes 3 et 4 absentes de 58 à
   660 px derrière le bloc devis), `devis/d-01` (filets arrêtés à y≈585 au-dessus du formulaire). Masquer seulement la
   boîte du texte (largeur du contenu, pas toute la section) ou arrêter partout les filets au même endroit.
3. **F2 · creativite** · Le manifeste s'arrête à l'accueil : `services/d-01`…`d-04` (postes en petit corps dans la
   colonne droite), `devis/d-01`-`d-02` (formulaire standard). Composer les titres de services sur plusieurs corps
   comme la règle 3 (« RÉNOVATION / ET / TRANSFORMATIONS »), monter la liste des postes d'un cran ; poser les
   intitulés du formulaire en capitales condensées numérotées comme des règles.
4. **F3 · contenu** · Corps des règles réduits à une ligne (`home/d-02` « Travail contrôlé étape après étape ») :
   ajouter, pour chaque règle, la preuve déjà présente dans les données (chantier, poste, garantie) ; rien d'inventé.
5. **F3 · design** · Filet doublé sous l'en-tête quand une section commence (`home/d-06`, y≈58-62) : supprimer le
   filet haut de section sous l'en-tête collant.
6. **F3 · design** · Zéros barrés d'Atkinson Hyperlegible dans l'adresse, les heures et la TVA (`home/d-07`,
   `devis/m-04`) : composer ces chiffres en League Gothic ou désactiver la variante.
7. **F3 · usabilite** · `devis/d-01` : sélecteur « Type de travaux » tronqué (« Construction neuve et gros œ ») :
   l'élargir sur deux colonnes ou raccourcir les libellés d'option.
8. **F3 · usabilite** · Logo « Entreprise Depasse » sans retour au survol (`hover.noHoverChange`, toutes pages) :
   lui donner le soulignement rouge de la navigation.
9. **F3 · technique** · Changement de page en coupe franche (`d-90-transition-a/b/c` identiques). Choix immobile de la
   direction ; un jury le lit comme une coupe sèche. À garder si assumé, sinon un rideau de filet instantané.

## Mesures

LCP mobile bridé 916 à 1 220 ms ; CLS 0 ; pas de loader ; 60 i/s ; axe 0 violation sérieuse sur les 4 pages du
gabarit (la violation de contraste de la 404 brute vient de la réponse de `serve.mjs`, pas du site) ; débordement 0 ;
petites cibles 0 ; `noHoverChange` 1 par page (logo) ; `colorOnly` 0 ; aucun mouvement au repos ; audit 0 FAIL,
2 WARN (faux positifs sous `base`). Non noté : ce que des images fixes ne montrent pas.

## Verdict

**A_REVISER** : note pondérée du critique 7,35 < seuil 8. Étalon `proche` ; 0 F0 ; 0 F1.
