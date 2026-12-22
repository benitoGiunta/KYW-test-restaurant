# entreprise-generale-d05-parcelle-aux-cles : jury, passe 2

Estimation, sans lien avec Awwwards. **Auto-notation (self)** : l'outil Agent n'est pas disponible dans cette session,
la note est donnée par le jury lui-même sous les règles du critic brief (preuves seules, départ à 6, aucun code source,
aucun jury précédent lu). 7 pages sur 7 vues, le 22/12/2026.

Preuves : captures `shoot.mjs` de l'agent captures (`.shots-entreprise-generale-d05-parcelle-aux-cles-jury2/home/`,
`gabarits-item/`, postérieures au build de 22:01) et captures complémentaires du jury, port 4509, bureau 1440 et mobile
390 en pleine page (`.shots-entreprise-generale-d05-parcelle-aux-cles-jury2/pages/` : devis, réalisations, rendez-vous,
services, 404 réelle, accueil ; planches `pl-*.png` ; étalon `etalon-jury2.png`).

**L'idée, telle que lue :** l'accueil déroule les six étapes d'un chantier de gros œuvre, chacune posée sur un aplat de
couleur et ancrée par un trait de cordeau rouge texturé qui traverse toute la page, sous un numéro en cartouche rouge,
avec les vraies photos de chantier de l'entreprise.

**Note pondérée du critique : 7,1** (0,4 × 7,0 + 0,3 × 7,2 + 0,2 × 7,0 + 0,1 × 7,0)
**Estimation jury : environ 8,2** (critique + 1,1, `calibration.md`)
**Bande, d'après l'estimation :** zone Site of the Day (7,2 et plus)

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,0 | Système typo net : slab display très gras (d-01-hero, « Les étapes de nos chantiers » ~120 px) contre grotesque de texte ; numéros d'étape en chiffres elzéviriens (d-03 « 03 Dalle ») ; palette d'aplats gris, sable, rose, vert tenue sur toutes les pages, 404 comprise (d-404html-haut « Cette page n'est pas sur le plan. » avec le cordeau). Retenu sous 8 : zones mortes dans les frames d'étape (d-03 : colonne gauche vide ~450 × 400 px sous le cartouche 03 ; d-05 : moitié droite vide à côté de la photo 06), photo du hero molle à 1312 px de large (d-01, brique floue et compressée), photos à bandes blanches et logo vert en coin (pl-d-realisations « Transformation d'un bâtiment en pierre », « Salle de bain sous toiture », « Baignoire sous pente » ; pl-d-services « Rénovation », « Aménagements intérieurs »), hero de `les-etapes` sans image ni cordeau, moitié droite vide (gabarits-item/d-01-hero). |
| Usabilité (30 %) | 7,2 | Orientation immédiate : nav 5 entrées + CTA « Rendez-vous » sur chaque page, page active soulignée en rouge (d-devis, pl-d-services) ; LCP mobile ralenti 1,5 s / 1,3 s, CLS 0 ; lien d'évitement en premier arrêt, focus visible (k-03-focus) ; réduction du mouvement complète (`reduced.hiddenText` 0, `moving` false) ; mobile composé, aucun débordement (m-01 à m-06, pl-m-*). Retenu sous 8 : FPS de défilement mobile 45 / 44 ; survols sans réponse sur des cibles primaires (h-04 image-lien « Terrassement et fouilles » : rien ne change ; logo « Entreprise Depasse » sur l'accueil : `changed` vide) ; téléphone en `colorOnly` (h-03, h-06 : seule la couleur du soulignement change). |
| Créativité (20 %) | 7,0 | Une idée propre au métier : le cordeau de chantier claqué à chaque étape, numéroté, l'aplat qui change (d-02 à d-06), reprise sur devis, rendez-vous et 404 (pl-m-autres). Retenu sous 8 : l'idée reste un trait horizontal entre des blocs ; réalisations et services sont des empilements classiques photo + liste (pl-d-realisations, pl-d-services) que le concept ne pilote pas ; au repos rien ne bouge (`idleMotion` false), le « claquement » ne se juge pas sur des images fixes. |
| Contenu (10 %) | 7,0 | Photos réelles légendées par sujet avec album d'origine (d-03 « Album Garage et piscine »), services précis (pl-d-services : « Dalle en béton », « Toiture plate, couverture EPDM »…), BCE et accès à la profession sourcés « KBO Public Search », zone d'intervention, TVA 6 % avec lien SPF Finances ; tout texte non prouvé marqué « texte d'exemple » / « exemple ». Retenu sous 8 : fiches de réalisation sans commune, année, surface ni durée ; équipe en libellés redondants (« Deux ouvriers qualifiés / Ouvriers », « Un apprenti / Apprenti ») ; FAQ de 3 questions (devis). |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 8 | `lang="fr"`, un h1 par page, titres uniques (« Devis \| Entreprise Depasse », etc.), vraie 404 `404.html` avec h1 ; robots.txt et sitemap présents dans `dist/` (WARN audit = faux positif sous `base`). |
| Animations/Transitions | 7 | Transition de page par volet sable (d-90-transition-a/b/c, d-91, d-92) ; CTA : remplissage rouge + barre décalée (h-02-hover). Cibles sans réponse (h-04, logo) et téléphones en couleur seule ; rien au repos. |
| Accessibilité | 8 | 0 violation axe sérieuse sur accueil et étapes ; lien d'évitement premier ; 0 focus invisible ; réduction du mouvement propre. (Les 2 `color-contrast` « 404 » visent la réponse brute de serve.mjs, pas la 404 du site.) |
| WPO | 7 | LCP mobile ralenti 1516 / 1340 ms, CLS 0, pas de loader, JS 6 Ko gz ; page la plus lourde `realisations` ~2,68 Mo dont 2,55 Mo d'images (proche du plafond 3 Mo) ; FPS mobile 44-45. |
| Responsive | 8 | Aucun débordement (7 pages, bureau et mobile) ; nav mobile à deux rangs lisible ; formulaires à une colonne (pl-m-autres) ; aucune petite cible sur les pages du site. |
| Markup/Méta | 8 | Audit 0 FAIL ; `og.jpg` présent (111 Ko) ; favicon ; viewport ; noindex, nofollow conforme. |

## Lecture étalon

Planche `.shots-entreprise-generale-d05-parcelle-aux-cles-jury2/pages/etalon-jury2.png` : d-01-hero et d-03 (« 03 Dalle »)
contre `captures/schaerholzbau/desktop-frame-2.png`.

**Verdict : `proche`.** Le gabarit tient la consigne « un trait unique et franc qui structure chaque étape sur un aplat de
couleur pleine » : le cordeau rouge traverse la page de bord à bord, l'aplat sable est plein, la hiérarchie numéro (03
elzévirien + cartouche) / titre slab / texte / photo est aussi nette que chez Schaer. Il reste en dessous sur le soin du
détail : chez Schaer chaque vide est occupé par le trait ou une illustration ; en d-03 la colonne gauche sous le
cartouche est un vide sans fonction, et les photos de téléphone (compression, cadres blancs, logo vert) n'ont pas la
netteté des illustrations isométriques.

## Lecture métier

- **Parcours principal V1 (rendez-vous)** : bouton « Rendez-vous » noir en haut à droite de chaque page, bureau et mobile
  (m-01, pl-m-autres), donc trouvable en moins de 3 s et à 1 clic de partout ; rappel après chaque étape (« Vos plans sont
  prêts ? Rendez-vous », d-03) et formulaire de visite qualifiant (stade du projet, créneaux, commune) sur
  `rendez-vous`. Parcours essentiels V2 (« Devis » dans la nav) et V5 (« Réalisations » dans la nav) à 1 clic aussi.
- **Contenus obligatoires** : services par type de travaux (6 blocs) ✔ ; réalisations (8 projets, filtres par type) ✔,
  sans commune, année, surface ni durée (absents des données client, pas inventés) ; méthode de chantier (`les-etapes` :
  avant de commencer, 6 étapes, réception provisoire et définitive) ✔ ; demande de devis (type, commune, surface,
  budget, échéance, photos ou plans, téléphone, délai) ✔ ; zone d'intervention (services, FAQ) ✔ ; garanties et
  conformité limitées au prouvé (BCE, accès à la profession, pas de décennale inventée) ✔.
- **Marquage des données d'exemple** : chaque description d'étape et de projet porte « texte d'exemple » ; le délai de
  réponse, les créneaux, l'ordre « Ce qui se passe après » et la TVA 6 % portent « exemple » ; mention « Maquette KYW,
  certaines données sont illustratives » et noindex sur les 7 pages ✔.

## Corrections, les plus rentables d'abord

1. **F2 · design** — Frames d'étape à zones mortes (d-03 : colonne gauche vide sous le cartouche 03 ; d-05 : moitié droite
   vide à côté de la photo 06). Occuper la colonne libre par la légende, le « Dans nos travaux » et l'appel « Rendez-vous »
   de l'étape, ou une seconde photo de la même étape, pour que chaque frame soit composée.
2. **F2 · design** — Photos client abîmées : bandes blanches (réalisations « Transformation d'un bâtiment en pierre »,
   services « Rénovation et transformations ») et logo vert en coin (« Salle de bain sous toiture », « Baignoire sous
   pente », « Même type de bâtiment… », services « Aménagements intérieurs »). Recadrer à l'import (`sharp().trim()` et
   coupe au-dessus du logo), puis régénérer les dimensions.
3. **F2 · design** — Hero d'accueil : photo de façade étirée sur 1312 px, brique molle et compressée (d-01). Réduire le
   cadre (ou le recadrer serré sur la porte) à la taille que la source supporte, ou choisir la photo la mieux définie.
4. **F2 · usabilite** — Survols : image-lien d'étape sans réponse (h-04), logo sans réponse, téléphones en couleur seule
   (h-03, h-06). Donner aux images-liens et aux liens téléphone la même réponse que le CTA (barre rouge qui se pose,
   léger zoom ou cordeau sous l'image).
5. **F2 · design** — Hero de `les-etapes` : texte seul sur la moitié gauche, moitié droite vide, pas de cordeau dans le
   premier écran (gabarits-item/d-01-hero). Y poser le cordeau et une photo d'ouverture de chantier, comme sur l'accueil.
6. **F2 · creativite** — Le concept s'arrête aux étapes : réalisations et services sont des empilements photo + liste.
   Faire porter le cordeau aux projets (chaque fiche « claquée » sur le trait avec son type en cartouche rouge) pour que
   l'idée pilote aussi le parcours V5.
7. **F2 · technique** — FPS de défilement mobile 44-45 sur accueil et étapes : alléger le rendu du trait texturé (texture
   en image fixe plutôt que filtre, `will-change` limité au trait animé) pour viser 55+.
8. **F3 · design** — `rendez-vous` : bande verte vide de ~100 px au-dessus du cordeau, puis h1 sous le trait, à l'inverse de
   `devis` (h1 au-dessus du trait). Aligner les deux pages : h1 puis cordeau.
9. **F3 · contenu** — Équipe : « Deux ouvriers qualifiés / Ouvriers », « Un apprenti / Apprenti » répètent le libellé ;
   supprimer la ligne de rôle quand elle redit le nom.
10. **F3 · contenu** — FAQ de 3 questions (devis) ; la fiche métier en vise 6 à 10 (délais, permis, TVA, site occupé) :
    compléter avec des réponses marquées « exemple » quand rien n'est prouvé.

## Mesures

LCP mobile ralenti 1516 ms (accueil) / 1340 ms (étapes), CLS 0, pas de loader, FPS bureau 59 / 56, mobile 45 / 44 ;
0 violation axe sérieuse sur les pages du site ; aucun débordement ; `noHoverChange` vide mais `changed` vide sur 2 cibles
primaires (image-lien d'étape, logo) et `colorOnly` sur les téléphones ; `idleMotion` false ; audit 0 FAIL, 2 WARN (robots,
sitemap : faux positifs sous `base`) ; page la plus lourde 2,68 Mo. Non noté : le ressenti du mouvement (claquement du
cordeau, volet de transition).

## Verdict

**A_REVISER** — note pondérée du critique 7,1 < seuil 8 ; étalon `proche` ; 0 F0, 0 F1.
