# Jury 1 — entreprise-generale-v3-d04 (verdict calculé par le workflow)

```json
{"verdict":"A_REVISER","motifs":["note stricte 6.35 < 7.2","6 F0/F1 (dont 1 des règles v3)","7 F2 design/usabilité > 2"],"note_stricte":6.35,"notes":{"design":6,"usabilite":7,"creativite":6,"contenu":6.5},"lecture_5s":{"que_fait":"DEPASSE, entreprise générale à Malonne, sur une photo de maison neuve en brique.","services":"Construction neuve, extensions, rénovation et aménagements (ligne grise sous le titre) et le bouton « Nos services » ; les intitulés en grand sont coupés au pli à 1366 et 1280, et la toiture et façade n'est pas citée dans le premier écran.","contact":"0479 25 26 16 en haut à droite et le bouton « Demander un devis ».","effort":[]},"grille":{"services_visibles":"ok","hierarchie":"defaut","interaction_utile":"ok","pages_structurees":"ok","finition_pro":"defaut","segment_equilibre":"ok"},"etalon":{"lecture":"en_dessous","gabarit":{"design":7,"creativite":6},"etalon":{"design":8,"creativite":6.5}},"signature_image_fixe":"tenue"}
```

Verdict : **A_REVISER** — note stricte 6.35 (seuil 7.2).

Motifs : note stricte 6.35 < 7.2 ; 6 F0/F1 (dont 1 des règles v3) ; 7 F2 design/usabilité > 2.

## Corrections (dans l'ordre du verdict)

1. F1 design — Photos floues ou sous-dimensionnées affichées en grand, contre la consigne véracité du cahier : transformation-03 (500 px) à 1200 px en tête de la fiche bâtiment en pierre ; renovation-05 et renovation-02 (200 px, floues, renovation-02 exclure_grand_format) à 587 px dans la galerie des combles ; aussi annexe-01, annexe-08, renovation-01/03 et transformation-01 à 587 px à 1440. Respecter largeur_max (vignettes, grille plus petite ou bande Enseigne sans photo).
2. F1 design — Bande des services : la consigne « chaque nom de service suivi de son resume sur la même ligne » (cahier, structure et critique tour 1) n'est tenue à aucune largeur ; le résumé est sous le nom, et les noms passent sur 2-3 lignes en colonnes.
3. F2 design — Index /realisations/ : tableau avec vignettes d'environ 200 px et colonne « Travaux » au lieu de la grille régulière d'images demandée (RangeeRealisations, titre et service seuls) ; les chantiers se voient mal.
4. F2 contenu — R11 : légendes et étapes de fiches qui décrivent l'image ou un détail technique (« la sous-face et le bardage en bois clair sont assemblés bord à bord », « les abords restent en terre », « Les murs sont enduits et le parquet stratifié est posé »).
5. F3 contenu — Phrases de mode d'emploi : « Triez par métier, puis ouvrez un chantier pour suivre ses travaux en images », « Six métiers, rangés en trois familles. Ouvrez celui qui… », « Le formulaire s'ouvre avec « Extensions et annexes » déjà choisi ».
6. F3 contenu — Galerie « Du bardage à la terrasse » sans aucune photo de terrasse (bardage et sous-face) ; le même bloc « Avant de chiffrer » se répète sur plusieurs pages.
7. F3 design — Héros : filet haut de l'enseigne presque collé au bord de la photo (8 px à 1440) ; suite du h1 à environ 12 px sous la photo ; à 1280×720 la baie cintrée est coupée en bas.
8. F3 usabilite — Menu mobile ouvert sans « Demander un devis » (seulement Contact, téléphone, e-mail) ; en-tête de l'accueil mobile sans bouton devis.
9. F3 technique — controle-gabarit : 13 pages sous 250 mots (page-pauvre, bâtiment en pierre à 191) ; les autres WARN (cliche-metier 6, phrases-copiees 1) sont justifiés par les données ou le socle.
10. F1 design — accueil-1366x768-haut.jpg, accueil-1280x720-haut.jpg : « DEPASSE » et son filet haut sont plaqués contre le bord de la photo et couvrent le toit ; le nom est séparé de « entreprise générale à Malonne » par toute l'image. Donner au nom sa propre bande ou le descendre avec au moins 48 px de marge, réuni à son sous-titre.
11. F1 design — fiche-batiment-1440-haut.jpg, fiche-combles-1440-galerie.jpg, planche-realisations-normal-pleine.jpg : photos sous-exposées et floues, affichées en grand. Éclaircir et contraster, limiter la taille d'affichage à la résolution réelle, mettre les meilleures en tête, alléger le voile noir des héros de fiche.
12. F1 design — planche-contact-normal.jpg, contact-envoi-1440.jpg : le H1 géant est « ENTREPRISE DEPASSE » et « Demander un devis » passe en sous-titre. Titrer « Demander un devis » seul ; la marque va dans l'en-tête.
13. F2 usabilite — accueil-1366x768-haut.jpg, planche-accueil-normal.jpg (390), contact-envoi-1440.jpg : sur l'accueil et le contact, l'en-tête n'a ni nom d'entreprise ni « Demander un devis », contrairement aux autres pages. Utiliser le même en-tête partout.
14. F2 design — accueil-1366x768-haut.jpg, accueil-1280x720-haut.jpg : les intitulés de services sont coupés en plein mot au pli. Réduire la hauteur de la photo pour que les trois premiers titres tiennent entiers, ou commencer la bande franchement sous le pli.
15. F2 usabilite — fiche-maison-sequence-1440-1.jpg à -4.jpg : deux étapes au même poids typographique, seule la couleur d'un filet fin désigne l'active, avec de grands vides. Atténuer les étapes inactives et resserrer l'espacement.
16. F2 design — planche-services-construction-neuve-normal-pleine.jpg (et les autres pages service) : un bouton « Demander un devis » est logé dans l'étape « Échange » au milieu de la séquence. Le retirer ; ceux du haut et du bas suffisent.
17. F2 contenu — planche-services-*-normal-pleine.jpg, controle.json (page-pauvre) : bloc « Échange / Devis / Chantier » identique sur les six pages, listes nues, réponses génériques. Écrire par métier les étapes, matériaux et points de vigilance ; ajouter sur les fiches commune, durée, année (marquées illustratives si besoin).
18. F2 contenu — planche-services-toiture-facade-normal-pleine.jpg : le texte annonce toiture plate EPDM et bardage, la photo principale montre une maison en brique à toit à versants. Choisir une photo de toiture plate ou de bardage.
19. F2 contenu — planche-accueil-normal-pleine.jpg : « Nos engagements » (qualité, écoute, passion) est un remplissage interchangeable. Le remplacer par des faits (présence quotidienne d'Eric Depasse, inscription de 2010, zone) ou le supprimer.
20. F2 design — realisations-1440-haut.jpg, planche-realisations-normal-pleine.jpg : la liste ressemble à un tableur (« Réalisation / Travaux / Service »), avec des vignettes minuscules à 390. Passer à des cartes à grande photo.
21. F3 usabilite — menu-390.jpg : quatre liens et un grand vide. Ajouter les six métiers, le bouton devis et le nom de l'entreprise.
22. F3 design — fiche-batiment-1440-haut.jpg : fil d'Ariane collé entre l'en-tête et la photo. Ajouter de l'espace.
23. F3 design — planche-404-normal.jpg (768 et 1024) : bande vide entre le bloc brun et le pied de page. Étirer le bloc brun.
24. F1 design — R8 finition amateur : site cru (un seul fond, pas de relief, sections indistinctes, schémas naïfs) (CRITIQUE.md)
25. F2 design — R2 hiérarchie : trop de texte, de titres ou d'images par écran (CRITIQUE.md)
