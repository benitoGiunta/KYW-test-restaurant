# d15 « Ce qui ne se voit plus » : design

## Concept Card
- Idée : le mur en blocs en élévation en photo pleine, un bandeau brun opaque dessous ; puis un panneau de services
  collant et, à droite, les photos de chantier de chaque service, du caché (fouilles, dalle, maçonnerie, isolation) au
  visible (salle de bain, abords).
- Métaphore : le carnet de chantier qu'on garde quand tout est recouvert. Émotion : confiance. Verbe : descendre.
- Signature (majeure à un seul endroit) : le panneau collant de la section des services. Échos : filet bleu acier
  des éléments actifs, photos serrées sur leur sujet, bruns de terre, grain léger des fonds.
- Code M : M2. Verbe « descendre », une seule courbe `--descente` (cubic-bezier(0.22, 0.8, 0.24, 1)).

## Mouvement (phase 2)
- Signature (≥ 900 px, mouvement normal) : la ligne active trace son filet bleu de haut en bas (`::before`, scaleY,
  0,45 s) et déplie son détail vers le bas (grille 0fr → 1fr, 0,5 s) ; la ligne qui cède retire son filet vers le bas,
  replie son détail et passe son nom en secondaire. Bascule par IntersectionObserver (bande à 45 % de l'écran). Images
  fixes : 0 % Construction neuve, 50 % Rénovation (milieu entre le 3e et le 4e groupe), 100 % Aménagements extérieurs.
- 390 : pas d'objet collant (règle ≥ 900 px) ; le nom de chaque groupe porte un filet qui se trace quand le groupe passe
  les deux tiers de l'écran (classe `est-vue`, écouteur de défilement passif, aussi pour les sauts par ancre).
- Entrées : photos du panneau `data-motion="decouvre"` (clip-path de haut en bas, 1,1 s, expo.out, la seconde photo
  d'une paire décalée de 0,12 s) ; déroulé et chapô du devis en `monte`. L'état caché ne dépend que de `html.mv-pret`,
  posé par `motion/gsap.ts` ; le héros et l'image LCP n'animent pas.
- Survols, un traitement par rôle : boutons, aplat qui descend du haut (crème sur brun, terre sur crème), pression 0,97 ;
  liens de texte, soulignement qui descend ; navigation, filet bleu tracé sous le lien ; réalisations, cadre qui se
  resserre de 0,5 rem (clip-path), nom souligné. Changement de page : fondu de 0,28 s (`@view-transition`).
- Au repos : aucun mouvement continu, par décision (registre de confiance, chantier calme) ; le panneau est le seul
  système vivant.
- Mouvement réduit : aucune entrée, panneau statique, six résumés visibles, filets des groupes tracés.

## Système
- Palette : `#2E2620` terre (bandeau, déroulé), `#231C17` terre moyenne (services), `#15110E` fond de fouille (en-tête,
  pied), `#EDE6DC` texte et fond crème, `#A39A8E` secondaire sur brun, `#54493F` secondaire sur crème, `#6BA6CF` accent
  (bouton à texte terre, filet). Sur crème, le bleu n'est jamais une couleur de texte (contraste insuffisant).
- Typo : Source Serif 4 600, opsz 60, -0,01em (titres, noms de service) ; Karla 400 à 600, 0,01em (texte). Fichiers
  variables latins de Google Fonts dans `src/fonts-d15/` (un par famille), `font-display: swap`, préchargés.
- Grille : 80rem ; panneau 4 colonnes, contenu 8 ; radius 0 ; grain SVG 4 % d'opacité sur les fonds, jamais sur les photos.
- Rythme : photo, fouille (services), crème (réalisations), terre (déroulé), crème (devis), fouille (pied).

## Wireframes (1440 ; à 390 une colonne)
Accueil
```
[en-tête : Entreprise Depasse | Services Réalisations Contact | Appeler Devis]
[ PHOTO garage-piscine-07, hauteur = écran - en-tête - bandeau                ]
[ BANDEAU brun : h1 (pleine ligne) / sous-titre          [Devis] [Services]  ]
[ Nos services        | [ fouilles 05 (plein)                  ]             ]
[  Construire         | [ dalle 06 ] [ arche neuf-04 ]                       ]
[ | Construction neuve| [ annexe 07 ]                                        ]
[ |  résumé, devis    | [ annexe 03 ]                                        ]
[   Extensions ...    | rénovation / toiture / intérieur / extérieur         ]
[ Réalisations : grille 3 x 2 (titre, service en petit)                      ]
[ Déroulé : Échange [Devis] | Devis | Chantier                               ]
[ Parlez-nous de votre projet | formulaire                                   ]
```
Liste des services : tête (h1) ; une section par catégorie (fond alterné), deux services par ligne (photo, nom, travaux) ;
déroulé ; pied.
Fiche service : [colonne collante : fil, h1, devis] [résumé, photo, pour quels projets, travaux, photo] ; déroulé ;
trois chantiers ; devis pré-rempli.
Registre : [collant : h1, filtres par service] [grille 2 colonnes des 9 chantiers, appel devis].
Fiche réalisation : titre, service, couverture ; projet / travaux ; séquence (garage-piscine, annexe brique) ; autres
photos ; trois chantiers du même service ; devis.
Contact : [collant : h1, téléphone, e-mail, adresse, horaires, zone] [formulaire].
404 : « Rien sous cette dalle », six services, devis.

## Test de généricité
Les photos de fouilles, de dalle et de maçonnerie sont celles des chantiers de l'entreprise, et le panneau liste ses six
services : retiré du client, le site n'a plus de matière.

## Consignes de construction : comment elles sont tenues
- h1 exact : accueil. Aucun schéma : photos seules. Pages service courtes : h2 explicites, sections espacées.
- Six réalisations en grille régulière 4:3 (`RangeeRealisations`, classe `grille-six`). Aucun chantier « en cours »
  n'est dit terminé (aucun statut affiché).
- Catégories Construire / Rénover / Aménager (`data/categories.ts`), nom en plus grand, un résumé, lien vers la page.
- Premier écran : 1 image, 1 h1, 1 appel primaire et 1 secondaire ; bandeau de moins de 260 px ; hauteur d'écran.
- Photos : sélection et largeur utile dans `data/chantiers.ts` + `--max` ; floues écartées dès qu'une nette existe
  (champ `floue` ajouté au chargeur) ; jamais garage-piscine-01, -02, -04 dans le panneau.
- Panneau et photos visibles ensemble à 1366×768 ; une ligne dépliée à la fois (classe posée par script, ≥ 900 px hors
  mouvement réduit). Sous 900 px : liste en tête, nom, résumé et lien au-dessus de chaque groupe.
- Mouvement réduit et sans JS : panneau statique, tous les résumés visibles. Ni jauge ni trait de sol.
- « Gratuit » : la consigne de véracité cite « devis gratuit, clair et détaillé » (methode[1]), mais le rôle interdit ce
  cliché dans toute page : la règle de rang supérieur l'emporte, le texte dit « un devis clair et détaillé ».

## R1 à R11
| Règle | Où elle est tenue |
| --- | --- |
| R1 | Panneau au 2e écran ; « Services » dans la navigation ; six liens vers les pages service ; `/services/` identique |
| R2 | Ouverture : 1 photo, h1 seul grand titre, 2 boutons, aucun numéro ni compteur ; texte ≥ 16 px |
| R3 | Panneau majeur sur l'accueil seulement ; titres neutres |
| R4 | Panneau : la ligne active dit le service des photos vues ; collant à côté des photos |
| R5 | `Sequence.astro` sur deux fiches ; `Deroule.astro` avec appel sur Échange |
| R6 | Fiches service et réalisation en sections ; colonne collante = service et appel |
| R7 | Grille de 6 sur l'accueil (titre, service en petit) ; registre filtrable |
| R8 | Alternance fouille / crème / terre, grain léger |
| R9 | Téléphone `nowrap` (contact, en-tête, pied) |
| R10 | Couverture de neuf, extension, rénovation lourde et petits travaux dans le panneau et les six chantiers |
| R11 | Aucune légende sous les photos ; alt = sujet d'actifs.json |
