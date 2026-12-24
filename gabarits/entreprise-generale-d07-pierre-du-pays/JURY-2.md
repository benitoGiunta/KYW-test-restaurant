# Jury 2 : entreprise-generale-d07-pierre-du-pays (Pierre du pays)

Estimation, sans lien avec Awwwards. **Auto-notation (self)** : pas d'outil Agent dans cette session, le critique
n'est donc pas un sous-agent neuf ; notation faite sur les seules preuves (captures et mesures), sans lire le code, le
DESIGN.md ni le jury 1. 7 types de page sur 13, le 22/12/2026.

Preuves : `.shots-entreprise-generale-d07-pierre-du-pays-jury2/` : `home/`, `gabarits-item/` (= /realisations/),
`404/` (404 brute du serveur, non notée) de l'agent captures ; ajoutées par ce jury (serveur port 4513, tué) :
`savoir-faire/`, `rendez-vous/`, `item-batiment/` (/realisations/batiment-en-pierre/), `entreprise/`, `vrai-404/`
(/404.html), et `signature/` (script Playwright : clic Pierre bleue puis Bois, bureau et mobile). Captures postérieures
au dernier build (dist 22:02, shots 22:05 à 22:30). Audit : `.logs/entreprise-generale-d07-pierre-du-pays-jury2-audit.log`.

**L'idée, telle que le critique la lit :** une entreprise de maçonnerie namuroise montre trois matières (brique, pierre
bleue, bois) par la façade réelle plein cadre et une bande papier en pied qui change la photo au choix de la matière.

**Note du critique : 7,0** (0,4 × 6,8 + 0,3 × 7,3 + 0,2 × 6,8 + 0,1 × 7,3, échelle stricte)
**Estimation jury : environ 8,1** (critique + 1,1, calibration de la skill)
**Bande, sur l'estimation :** zone Site of the Day (7,2 et plus) ; la note du critique (7,0) reste sous `seuil_jury` 8.

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 6,8 | Système net : ardoise #23282c + papier ivoire, serif de titrage + grotesque, alternance de bandes sombres et claires (home/d-06, d-07) ; le hero home/d-01 tient comme affiche ; 404 dessinée (vrai-404/d-01 « Rien à voir ici, sauf la brique. ») ; focus visible (home/k-02). Mais : photos de téléphone agrandies en plein cadre, molles et compressées (home/d-01, d-03 pavés, savoir-faire/m-01, vrai-404/d-01 brique pixelisée) ; cases de la bande à vide central et lignes de texte décalées d'une colonne à l'autre (home/d-01 : texte Brique à y 735, Pierre bleue et Bois à y 755) ; trois étiquettes « titre d'exemple » qui brouillent la bande ; savoir-faire/d-01 à d-04 répète le hero et la bande de l'accueil ; recadrage à 60 % de ciel (gabarits-item/d-04) ; galerie déséquilibrée, grande colonne vide à droite (item-batiment/d-04, d-05). |
| Usabilité (30 %) | 7,3 | Nav claire et Rendez-vous dans l'en-tête de chaque page (d-01 de toutes les pages), onglets de matière composés pour le pouce (home/m-02, signature/mobile-bois), pas de débordement, aucune petite cible, lien d'évitement en premier (`keyboard.stops[0]` « Aller au contenu »), axe 0 sérieux sur les 6 pages du site. Moins : `mobile.vitals.lcpMs` 3040 sur savoir-faire, `scrollFps` 46 sur item-batiment ; liens texte primaires sans réponse au survol (home/h-02 « Voir ce détail chez vous », identique rest/hover ; logo en `noHoverChange` sur toutes les pages). Les boutons s'inversent bien (savoir-faire/h-03, h-04). |
| Créativité (20 %) | 6,8 | Idée propre au sujet et tenue sur l'accueil : la photo du hero change par fondu lent au choix de la matière, la vignette inactive passe en gris, le filet terre cuite glisse vers l'onglet choisi (signature/mi-fondu-bois, apres-pierre, apres-bois). Mais le motif (onglets + fondu) est connu, il ne réapparaît ni sur /realisations/ (grille alternée classique, gabarits-item/d-02) ni sur les fiches ; savoir-faire le recopie au lieu de le prolonger. |
| Contenu (10 %) | 7,3 | Copie précise et sourcée : équipe (2 ouvriers, 1 apprenti, 25 ans), BCE, capacités entrepreneuriales, zone (Namur, Hainaut, Brabant wallon) (entreprise/d-03, d-05) ; formulaire qualifiant (rendez-vous/d-02) ; étapes et FAQ (rendez-vous/d-06). Moins : titres, communes, années et chiffres des réalisations sont des exemples ; légende « Même type de bâtiment en cours d'isolation » et photo « avant » qui ne ressemble pas au bâtiment fini (item-batiment/d-05) : la fiche ne raconte pas un chantier. |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 7 | 0 FAIL ; un h1 par page, titres et descriptions propres (accueil, entreprise, 404) ; vraie 404 dessinée ; WARN robots/sitemap = faux positifs sous `base` (leçons communes). La 404.html reprend la description de l'accueil. |
| Animations/Transitions | 6 | Transition de page en fondu par le noir (home/d-90-transition-a → b), continue mais simple ; fondu croisé de la signature réussi ; liens texte sans état de survol, logo en `noHoverChange`. |
| Accessibilité | 8 | `a11y.serious` 0 sur les 6 pages, lien d'évitement premier, focus visible, `reduced.hiddenText` 0, rien ne bouge en mouvement réduit. (Les 2 contrastes de la 404 brute viennent de la page du serveur, pas du site.) |
| WPO | 7 | LCP mobile 2280 (accueil), 1504 (réalisations), 952 (rendez-vous), 1668 (entreprise), **3040 (savoir-faire)** ; CLS 0 ; pas de loader ; page la plus lourde /realisations/ ~1,2 Mo ; FPS 46 sur item-batiment. |
| Responsive | 7 | Pas de débordement, mise en page mobile composée (onglets, cartes), mais en-tête mobile sur deux lignes qui mange 208 px (item-batiment/m-01) et photos molles à 390 px. |
| Markup/Méta | 7 | 0 FAIL d'audit ; noindex et mention « Maquette KYW, certaines données sont illustratives » présents (home/d-07). |

## Lecture étalon

Planche : `home/d-01-hero.png` + `signature/apres-bois.png` contre
`data/portfolio-entreprise-generale/captures/belgradearbor/desktop-frame-5.png`.

**Réponse : `proche`.** Ce que la direction demande d'égaler est là : la photo tient l'écran et change par fondu lent au
choix d'une entrée (signature/mi-fondu-bois), sans interface criarde, et la bande de matières est posée en pied, pas en
panneau latéral. Composition : proche. Typographie : en dessous ; le serif de titrage est correct mais sans caractère
(80 px, une ligne, home/d-01), là où l'étalon a un display condensé reconnaissable et une ligne de titrage géante qui
rythme la page. Soin du détail : en dessous ; cases de la bande à moitié vides et désalignées, trois étiquettes
d'exemple dans la bande, photos molles là où l'étalon a des images nettes. Deux axes sur trois restent derrière : le
gabarit est au bord de `en_dessous` et ne le quittera que par la typographie et la bande (corrections 2 et 3).

## Lecture métier

- **Parcours principal V1 (rendez-vous)** : trouvable en moins de 3 s et à 1 clic de chaque page (bouton clair dans
  l'en-tête bureau et mobile, bloc « Eric Depasse suit le chantier » en fin de page, « Voir ce détail chez vous » dans
  la bande). La page rendez-vous donne téléphone en grand, adresse, horaires, formulaire qualifiant (travaux, commune,
  surface, budget, échéance, pièces jointes par e-mail), délai de réponse marqué, étapes et FAQ. Pas de créneaux
  (preuve V1 de la fiche) : acceptable pour une maquette sans agenda, à dire.
- **Secondaire V5** : /realisations/ filtrable par type, 7 fiches avec photos, fin de fiche « Suivante » et appel de
  visite. Pas de filtre par commune (demandé par la fiche).
- **Contenus obligatoires** : services (savoir-faire, 9 postes ; entreprise, 6 familles de travaux) oui ; réalisations
  oui ; méthode (5 étapes, durées marquées) oui ; demande de devis oui ; zone d'intervention oui (entreprise, FAQ) ;
  garanties et conformité : BCE, capacités, TVA 6 % (exemple) ; **assurance décennale (loi Peeters) absente** de ce que
  montrent les captures (à poser à `null` explicite ou à marquer).
- **Données d'exemple** : marquées presque partout (titres de réalisation, délai, durées, étapes). Écart : les
  **années** des réalisations ne figurent pas dans `client/donnees.json`, la direction dit « aucune commune ni année »,
  et la marque des cartes de /realisations/ et de l'accueil dit « titre et lieu d'exemple » : l'année n'y est pas
  couverte (gabarits-item/d-02 « Malonne, 2021 »).

## Corrections, les plus rentables d'abord

1. **F1 · contenu** — Années et communes inventées sur les réalisations (gabarits-item/d-02, d-04 ; item-batiment/d-01) :
   la direction les exclut et la marque des cartes ne couvre pas l'année. Retirer année et commune (`null`, la ligne ne
   s'affiche pas) ou, à défaut, marquer « titre, lieu et année d'exemple » sur chaque carte et fiche.
2. **F1 · design** — Bande de matières (home/d-01, d-03 ; savoir-faire/d-04) : vide central dans chaque case et lignes
   décalées d'une colonne à l'autre. Aligner les trois cases sur une même grille de lignes de base (titre en haut,
   texte et liens ancrés en bas au même y), réduire la hauteur de case, et sortir les trois « titre d'exemple » vers une
   seule mention sous la bande.
3. **F1 · design** — Photos molles en plein cadre (home/d-01, d-03, d-05 ; savoir-faire/m-01 ; vrai-404/d-01) : ne
   jamais afficher une image au-delà de sa définition native ; la grande photo pavés de l'accueil (d-03 à d-05) passe en
   cadre éditorial à largeur native ou est remplacée par un recadrage net ; la brique de la 404 par une source plus
   définie.
4. **F2 · creativite** — Savoir-faire (d-01 à d-04) recopie le hero et la bande de l'accueil : ouvrir sur les trois
   détails recadrés (neuf-08, exterieur-04, annexe-08 de la direction) en grand, un par matière, au lieu de la même façade.
5. **F2 · design** — Typographie de titrage sans caractère face à l'étalon : donner au h1 de l'accueil une taille
   d'affiche (au moins 9 à 10vw, interlignage serré) ou une coupe display du même serif ; reprendre ce registre pour les
   titres de matière.
6. **F2 · usabilite** — Liens texte primaires sans survol (home/h-02 « Voir ce détail chez vous », lien de réalisation
   de la bande, logo en `noHoverChange` sur toutes les pages) : appliquer le traitement des titres (italique + filet)
   ou un soulignement qui se trace.
7. **F2 · technique** — LCP mobile 3040 ms sur savoir-faire et 46 fps au défilement de item-batiment : `srcset` et
   tailles mobiles pour la photo d'ouverture, `fetchpriority="high"` sur l'image LCP, alléger la galerie de fiche.
8. **F2 · contenu** — Fiche bâtiment en pierre (item-batiment/d-05) : légende « Même type de bâtiment… » et photo « avant »
   d'un autre bâtiment. N'y garder que les photos du même chantier ; sinon titrer la section « Sur d'autres chantiers ».
9. **F2 · design** — Recadrages : /realisations/ d-04 montre 60 % de ciel ; item-batiment/d-04 une colonne vide sous la
   petite photo. Recadrer sur le bâtiment (object-position) et équilibrer la galerie (hauteurs égales ou une photo
   pleine largeur).
10. **F2 · contenu** — Assurance décennale (loi Peeters) absente des garanties : l'afficher si prouvée, sinon la ligne
    passe à « à confirmer » marquée.
11. **F2 · design** — Rendez-vous d-06 : neuf étiquettes « exemple » dans les étapes ; une seule mention en tête de liste.
12. **F3 · contenu** — Apostrophe droite dans « Transformation d'un bâtiment en pierre » (item-batiment/d-01) : ’.
13. **F3 · technique** — `404.html` reprend la meta description de l'accueil : description propre.

## Mesures

LCP mobile 952 à 3040 ms (savoir-faire au-dessus de 2,5 s), CLS 0 partout, aucun loader, FPS 59-60 sauf item-batiment
46, axe sérieux 0 sur les 6 pages du site, aucun débordement, aucune petite cible, `noHoverChange` : logo sur toutes les
pages, `Toutes` et `Réalisations` sur /realisations/ ; `colorOnly` : boutons Rendez-vous et téléphone (fond qui
s'inverse, traitement réel), « Préparer l'e-mail ». Mouvement au repos : non (concept calme, pas une faute). Audit : 0
FAIL, 3 WARN (phrase répétée sur /rendez-vous/, robots et sitemap = faux positifs sous base).

Non noté : ce que des images fixes ne montrent pas (sensation du fondu, durée exacte).

## Verdict

**A_REVISER** — note du critique 7,0 < `seuil_jury` 8 et 3 corrections F1 (années inventées hors marque, bande
désalignée, photos molles plein cadre) ; étalon `proche`, 0 F0.
