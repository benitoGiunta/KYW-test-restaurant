# Jury 2 : entreprise-generale-d15-maison-par-maison (Maison par maison)

Estimation, sans lien avec Awwwards. **Auto-notation (`self`)** : l'outil Agent n'est pas disponible dans cette session,
la critique n'a pas pu être confiée à un sous-agent neuf. Elle reste aveugle au code (aucun fichier `src/`, `DESIGN.md`,
`RAPPORT.md`, `REVISION-1.md` lu) et faite sur preuves seulement ; le juge connaissait le pitch de la direction.
9 pages vues le 22/12/2026, build du 22/12 22:24 (captures postérieures, aucune source plus récente que `dist/`) :
accueil et `numeros/` (QA-jury2, shoot complet), puis capturées ici sur le port 4529 (bureau 1440, mobile 390, pleine
page et fenêtre) : article `maison-brique-baie-cintree/`, article `batiment-en-pierre/`, `services/`, `entreprise/`,
`contact/`, vraie 404 (`404.html`), plus la transition article → article (6 vues de 0 à 1 200 ms), un survol réel de
carte et les trois premiers arrêts clavier.

Preuves : `.shots-entreprise-generale-d15-maison-par-maison-jury2/home/` (d-*, m-*, h-*, k-*, r-*),
`.shots-entreprise-generale-d15-maison-par-maison-jury2/pages/` (`d-*-full.png`, `m-*-full.png`,
`planche-transition.png`, `planche-m.png`, `planche-d-autres.png`, `planche-etalon.png`, `v-services-aides.png`,
`v-hover-carte05.png`, `res.json`).

## Score card

**L'idée, telle que lue :** une revue calme où chaque réalisation est un numéro (« À la une · N° 03 », « Dans ce
numéro », « Numéro suivant · Tourner la page », « N° 08 à écrire : Votre maison », « Numéro épuisé »), feuilletée par
une transition de page.

**Note pondérée du critique : 7,4** (0,4 × 7,3 + 0,3 × 7,6 + 0,2 × 7,2 + 0,1 × 7,6, échelle stricte)
**Estimation jury : environ 8,5** (critique + 1,1, `calibration.md`)
**Bande, d'après l'estimation :** zone Site of the Day (7,2 et plus)

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,3 | `d-01-hero` : serif display fin à fort contraste (≈ 80 px), filet, sur-titre « À la une · N° 03 », sable uni, photo en hauteur : système typographique net et constant sur les 9 pages. `d-03-scroll` / `d-article-full` : la triade colonne de texte + grande photo + deux vignettes tient. Mais l'accueil reste un hero 50/50 avec ~300 px de vide au-dessus du titre et non une couverture ; le nom de la revue (« Maison par maison ») n'est qu'une ligne grise de 13 px ; les photos smartphone (ciel bleu saturé, balances différentes) heurtent le sable ; la fin d'article empile 4 blocs (fiche + CTA, numéro suivant, autres numéros, « Parler de votre maison ») avant le pied. |
| Usabilité (30 %) | 7,6 | 0 erreur console, CLS 0, LCP mobile 1,5 s (accueil) et 2,2 s (archive), 58 à 60 fps ; Réalisations et Contact dans l'en-tête de chaque page (`res.json` nav), lien d'évitement en premier arrêt (`Aller au contenu`, masqué hors focus : `top -64 px`), focus visible ; mobile composé (`planche-m.png`, nav en deuxième ligne, Contact en haut à droite) ; formulaire clair (rendez-vous / devis, numéro comparable, champs facultatifs nommés). Survol des cartes : zoom 1,04 de l'image seulement (`v-hover-carte05.png`), titre inchangé ; la carte « N° 08 · à écrire » ne réagit pas (`hover.noHoverChange` 1 sur `numeros/`). |
| Créativité (20 %) | 7,2 | La métaphore est tenue jusqu'au bout du vocabulaire (sur-titres « Rubrique services », « Rubrique entreprise », 404 « Numéro épuisé » sur couverture vide, contact « N° 08 · Votre maison, le prochain numéro de la revue »), et la transition existe : `planche-transition.png` montre la page qui glisse et le titre qui se recompose en 350 à 600 ms. Mais visuellement rien ne dit « revue » à l'échelle d'une vignette : pas de couverture, pas de nameplate, l'archive est une grille de photos à légende, pas une pile de numéros. |
| Contenu (10 %) | 7,6 | Tout ce qui est affirmé est dans les données client (25 ans, 2010, bachelier, deux ouvriers et un apprenti, horaires, zone Namur / Hainaut / Brabant wallon, BCE et accès à la profession sourcés KBO) ; textes d'article marqués « Texte d'exemple rédigé d'après les photos » ; « La fiche » ne montre que le type de travaux, les services et l'auteur ; légendes de photos neutres. Articles courts (2 paragraphes), sans problème / idée / résultat : c'est l'honnêteté du pitch, au prix d'une substance mince. |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique / SEO | 8 | `lang="fr"`, un `h1` par page, titres uniques (« N° 03, Une baie cintrée en brique \| Entreprise Depasse »), description, vraie 404 « Numéro épuisé » ; audit 0 FAIL (WARN robots / sitemap : faux positifs sous `base`, `noindex` voulu). |
| Animations / transitions | 7 | View transition article → article (groupe `feuille-photo`, sens « tourner ») ; mais les frames `d-90` de l'accueil vers l'archive sont identiques (pas de transition visible hors numéros) et le survol est un zoom d'image générique. |
| Accessibilité | 8 | 0 violation axe sur les pages du gabarit, lien d'évitement premier, 0 focus invisible, `hiddenText` 0. (La violation de contraste du QA vient de la 404 brute de `serve.mjs` à la racine, pas de ce gabarit : sa note de pied est `rgb(85,100,106)` sur `rgb(243,242,239)`.) |
| WPO | 8 | LCP mobile ralenti 1,5 à 2,2 s, CLS 0, pas de préchargeur ; page la plus lourde 1,44 Mo (article N° 03). |
| Responsive | 8 | Aucun débordement, 0 cible tactile petite, mise en page mobile recomposée (`planche-m.png`). |
| Markup / méta | 8 | og:title, og:description, og:image, og:locale `fr_BE`, favicon SVG, `noindex, nofollow`, mention « Maquette KYW, certaines données sont illustratives » sur les 9 pages. |

Mesures : LCP bureau 232 / 132 ms, mobile 1 508 / 2 240 ms ; CLS 0 ; FPS 60 / 58 ; axe sérieux 0 (pages du gabarit) ;
débordement 0 ; `noHoverChange` 0 (accueil), 1 (archive, carte N° 08) ; audit 0 FAIL, 2 WARN (faux positifs).
Non noté : la sensation du mouvement (seules des vues fixes de la transition).

## Lecture étalon (koto.design, `captures/koto/desktop-frame-1.png`)

Planche : `.shots-…-jury2/pages/planche-etalon.png` (gauche : `d-01-hero` puis `d-03-scroll` ; droite : koto).

**Verdict : `proche`.** La composition à égaler est là, presque à l'identique dans « Dans ce numéro » et dans le corps
d'article : colonne de texte courte centrée en hauteur, grande photo en hauteur, deux vignettes empilées, couleur unie
douce, légendes discrètes. L'écart tient à trois choses visibles : (1) les marges : koto pose son bloc dans ~150 px de
gouttière et garde un vide franc au-dessus (« Selected projects. »), le gabarit colle à 48 px et remplit la largeur ;
(2) la lumière des photos : koto a une gamme sourde et homogène, le gabarit juxtapose des clichés de téléphone au ciel
bleu saturé et à la balance variable sur un sable chaud ; (3) le bloc de l'article ajoute une deuxième rangée de deux
paysages qui casse l'unité « une grande + deux petites ». La typographie (serif display) est plus caractérisée que celle
de koto ; le soin du détail (légendes, filets, liens soulignés) est au niveau.

## Lecture métier (parcours V5 : parcourir des réalisations puis contacter)

- **Trouvable en 3 s, à 1 clic de chaque page : oui.** « Réalisations » et « Contact » sont dans l'en-tête des 9 pages
  (bureau et mobile) ; chaque page finit sur « Parler de votre maison » (rendez-vous, devis, téléphone) ; l'article
  offre « Parler d'un projet comparable », et le formulaire reprend le numéro choisi (« Un numéro qui ressemble à votre
  projet »).
- **Contenus obligatoires (`fiche-metier.json`) : présents.** Services par type de travaux (6 rubriques, chacune
  reliée aux numéros), réalisations (7 numéros), méthode de chantier (5 étapes), demande de devis (formulaire),
  zone d'intervention, garanties et conformité limitées à ce qui est prouvé (BCE, TVA, accès à la profession ;
  l'assurance décennale non publiée n'est pas affirmée, conformément au dossier). En plus : aides (TVA 6 %), équipe,
  FAQ.
- **Données d'exemple marquées là où elles s'affichent : presque partout.** Textes d'article (« Texte d'exemple… à
  confirmer »), étapes 1, 3 et 5 de la méthode et TVA 6 % (badge « exemple »), titres de la revue sur l'archive.
  Exception : le titre « Une baie cintrée en brique » et le chapeau de l'accueil (« À la une ») ne portent pas la
  marque ; seule la section « Dans ce numéro » plus bas l'a.

## Corrections, les plus rentables d'abord

1. **F2 · design** — L'accueil n'est pas une couverture : hero 50/50, ~300 px de vide au-dessus du titre, nom de la
   revue en ligne grise de 13 px (`d-01-hero`). Faire de « Maison par maison » un vrai titre de revue (nameplate en
   serif display sur toute la largeur, N° 03 et rubrique en sur-titre) et donner à la photo à la une un cadre de
   couverture (4:5 pleine hauteur, titre posé en regard ou en surimpression sur un aplat), pour qu'une vignette de
   320 px dise « magazine » et non « hero de site d'entreprise ». Levier principal du Design et de la Créativité.
2. **F2 · design** — Lumière des photos : ciels bleus saturés et balances différentes contre le sable (`d-06-scroll`,
   `d-services-full`). Appliquer un même étalonnage doux (saturation −15 à −20 %, léger réchauffement, noirs relevés)
   à toutes les photos, à l'import, pour obtenir la gamme sourde de l'étalon.
3. **F2 · creativite** — L'archive « Une maison par numéro » est une grille de photos à légende, pas « l'archive des 7
   couvertures » du cahier (`d-numeros-full`). Donner à chaque carte une forme de couverture miniature (format 4:5
   constant, grand numéro, titre sur la couverture), la carte N° 08 « à écrire » en devenant la logique naturelle.
4. **F2 · design** — Fin d'article trop longue : fiche + bouton, numéro suivant, autres numéros, « Parler de votre
   maison », pied (`d-article-full`, ~2 400 px après le texte). Fusionner « Autres numéros » dans le sommaire
   (supprimer sur l'article) ou fondre le CTA final dans la fiche.
5. **F2 · design** — Marges et respiration de l'étalon : passer la gouttière bureau de 48 px à ~120–150 px pour les
   sections éditoriales (« Dans ce numéro », corps d'article) et retirer la deuxième rangée de deux paysages du
   corps d'article (la placer plus bas ou en pleine largeur), pour garder l'unité grande photo + deux vignettes.
6. **F2 · usabilite** — Survol des cartes : zoom 1,04 de l'image seul, titre immobile ; carte N° 08 sans réaction
   (`hover.noHoverChange` 1). Ajouter une réponse propre au site (soulignement qui se trace sous le titre, numéro qui
   passe en encre) et un état de survol à la carte N° 08.
7. **F3 · technique** — Transition visible seulement d'un numéro à l'autre : les frames `d-90` accueil → archive sont
   identiques. Étendre la même feuille qui tourne (ou un fondu court) aux autres navigations, et vérifier son repli
   sous `prefers-reduced-motion`.
8. **F3 · contenu** — Marquer le titre et le chapeau « À la une » de l'accueil comme exemple (même mention discrète
   que sur l'archive), puisqu'ils sont rédigés d'après les photos.
9. **F3 · contenu** — Articles très courts (2 paragraphes) : ajouter dans la fiche une ligne « Ce que montrent les
   photos » (étapes visibles : coffrage, armatures, maçonnerie) pour donner de la substance sans rien inventer.

## Verdict

**A_REVISER** — note pondérée du critique 7,4 < seuil 8 ; étalon `proche` ; 0 F0 ; 0 F1. Les deux F1 de la passe 1
sont levés sur preuve (transition article → article visible dans `planche-transition.png` ; Services, Entreprise et
Contact portent désormais la rubrique de la revue). Ce qui manque pour 8 est du design et de la créativité, pas de la
correction : corrections 1 à 3 d'abord.
