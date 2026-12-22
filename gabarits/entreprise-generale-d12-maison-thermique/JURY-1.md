# Jury 1 : entreprise-generale-d12-maison-thermique (« Enveloppe tracée »)

Estimation, sans lien avec Awwwards. **Auto-notation (`self`)** : pas d'outil Agent dans cette session, le critique
n'est donc pas un sous-agent neuf. Le juge n'a ni construit ce site ni lu son code source (`src/`, `DESIGN.md`,
`FICHE.md`, `RAPPORT.md` non ouverts). Il a jugé sur les captures et les mesures seules. Base : 6 pages, le 22/12/2026,
passe 1, seuil 8.

Preuves :
- captures de l'agent captures : `.shots-entreprise-generale-d12-maison-thermique-jury1/{home,gabarits-item,404}/`
  (postérieures au build : PNG 21:20, dist 21:18) ;
- captures ciblées du juge (serveur sur le port 4523, PID tué) :
  `/tmp/claude-0/s/467410499116/scratchpad/d12-jury1/` (`sig-1-mid`, `sig-1`, `sig-3` pour les postes cochés,
  `sig-cta` pour le devis après le hero, `focus-case`, et `realisations-`, `devis-`, `tva-`, `postes-`, `404-` en `d`
  et `m`, pleine page) ; journal : `.logs/d12-jury1-shots.log`.

## Score card

**L'idée, telle que le critique la lit :** une coupe de maison au trait sur fond rose pâle. On coche ses postes
(toiture plate, murs, sols, combles), un trait rouge surligne la partie cochée, la puce passe au rouge, et la sélection
suit le visiteur jusqu'au formulaire de devis.

**Note du critique : 7,2** (0,4 × 7 + 0,3 × 7,5 + 0,2 × 7,5 + 0,1 × 6,5, échelle stricte)
**Estimation jury : environ 8,3** (critique + 1,1, décalage de `calibration.md`)
**Bande, d'après l'estimation :** zone Site of the Day (7,2 et plus)

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7 | `home/d-01-hero` : vraie affiche. Coupe au trait brun sur rose pâle, H1 grotesque gras de 2 lignes, liste numérotée 01-04 en mono, une seule couleur d'accent ; le système (brun, rose, rouge réservé à la sélection, numéros en mono) tient sur les 6 pages. Ce qui retient la note sous 8 : une grotesque sage qui ne fait jamais image ; `postes-d` aligne quatre fois le même bloc (coupe à gauche, texte à droite, même taille), un rythme monotone ; `home/d-03` et `realisations-d` (3e photo) : photo client avec un cadre blanc haut et bas et un logo vert en bas à droite ; `home/d-04` : les sections Sols et Combles n'ont qu'une petite coupe et pas de photo, la page perd sa matière après la 2e section. |
| Usabilité (30 %) | 7,5 | Le parcours tient dans le hero : `sig-1`, `sig-3`, puis `sig-cta` ouvre `/devis/` avec les 3 postes déjà cochés ; le compteur de la navigation passe de « Devis 1 » à « Devis 3 ». LCP mobile 988 ms, CLS 0, 59 fps, aucun débordement, aucune petite cible, mouvement réduit complet (`reduced.hiddenText` 0). Le focus se voit sur les cases (`focus-case`, contour brun) et le lien d'évitement passe en premier (`keyboard.stops[0]`). En revanche, le bouton du hero s'appelle « Demander un devis » au repos et « Envoyer ce poste » une fois coché, alors qu'il ouvre une autre page sans rien envoyer ; un lien du bandeau TVA ne change que de couleur au survol (`colorOnly` h-04). |
| Créativité (20 %) | 7,5 | Une idée propre au sujet, reprise partout : le hero ; `postes-d`, une coupe par poste avec la partie concernée foncée ; `realisations-d`, « postes visibles » dessinés sous chaque photo ; `404-d`, « Rien à isoler ici » sur la coupe vide ; `d-90-transition-b`, un trait rouge vertical qui balaie l'écran d'une page à l'autre ; sous le bouton, une jauge rouge qui grandit avec le nombre de postes. Pour 8, il manque ce que le pitch promet : `sig-3` montre un trait rouge fin (environ 2 px) posé au milieu de l'élément, pas une enveloppe qui se referme autour du poste ; le geste se lit mal à 320 px de large. |
| Contenu (10 %) | 6,5 | Le marquage est honnête (« légende d'exemple », « information d'exemple », « exemple » dans la méthode) et les photos de chantier sont réelles. Mais l'offre est réduite à l'isolation. Le H1 demande « Que voulez-vous isoler ? » et les quatre postes ne parlent que d'enveloppe, alors que l'entreprise fait de la construction neuve, du gros œuvre, des extensions et des aménagements. `realisations-d` ne montre que 3 photos aux titres marqués « exemple ». |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 8 | Un seul H1 par page, chaque titre unique (journal `d12-jury1-shots.log`), 0 FAIL d'audit. `404.html` a un H1 et un titre. robots.txt et sitemap sont présents dans le dist du gabarit (les WARN d'audit sont les faux positifs connus sous `base`). |
| Animations/Transitions | 7,5 | Transition continue entre pages (`d-90-a/b/c`, trait rouge), survols qui bougent (h-01 à h-07 en `moves`, sauf h-04 en `colorOnly`), tracé à la coche (`sig-1-mid` puis `sig-1`). Aucun mouvement au repos (`idleMotion` false). |
| Accessibilité | 8 | axe : 0 violation sur l'accueil et sur postes. Lien d'évitement en premier, focus visible sur les cases. Le « piège clavier » de `report.json` ne se reproduit pas : 22 tabulations passent les cases, puis le bouton, puis la suite. La violation de contraste de la 404 (`.kyw-footer__note`, 4,36:1) porte sur la 404 générale du serveur, pas sur ce gabarit. |
| WPO | 9 | LCP mobile 988 ms (accueil) et 920 ms (postes), CLS 0, pas de préchargeur, page la plus lourde environ 365 Ko (JS 10 Ko gz). |
| Responsive | 8 | `home/m-01` : hero recomposé (texte, coupe, grille 2×2 de cases, bouton pleine largeur). `realisations-m` est en une colonne propre. Ni débordement ni petite cible. |
| Balisage/Métadonnées | 8 | Audit à 0 FAIL, og.jpg présent dans dist, favicon. |

## Lecture étalon

Planche à deux : `home/d-01-hero.png` et `sig-3.png` (le gabarit avec 3 postes cochés) d'un côté,
`data/portfolio-entreprise-generale/captures/palaraiffeisen/desktop-frame-4.png` de l'autre.

**Verdict étalon : `proche`.**
- Ce qui tient la comparaison : un fond uni, un trait net sans flou ni kitsch, une typographie technique sobre à côté
  (numéros en mono, grotesque). Le tracé est déclenché par le choix du visiteur, comme le cahier le demande.
- Ce qui reste en dessous : chez palaraiffeisen, le tracé est franc. C'est un cadre rouge fermé, épais et lumineux, qui
  occupe la moitié de l'écran et répond à une typo pochoir monumentale. Ici le trait rouge fait environ 2 px, il est posé
  à l'intérieur d'éléments déjà remplis de rose et il ne referme aucun contour (`sig-3` : 3 traits parallèles aux
  éléments, pas d'enveloppe). Le titrage reste à taille de texte éditorial, il ne fait pas image. La composition est
  propre, le soin du détail est égal ou meilleur (compteur, jauge, persistance) ; ce qui manque, c'est la force du geste
  signature.

## Lecture métier

- **Parcours principal V2 (devis).** Il se trouve en moins de 3 s : le hero est l'outil, et le bouton « Devis » reste en
  haut à droite sur toutes les pages, avec un compteur. Il est à 1 clic de chaque page (bouton de navigation, lien
  « Demander un devis » en pied de page et en fin de page). La sélection est conservée jusqu'au formulaire (`sig-cta`).
- **Contenus obligatoires (fiche-metier.json) :**
  - *Services par type de travaux* : **incomplet**. Il n'y a que 4 postes d'enveloppe. Il manque construction neuve et
    gros œuvre, extensions et annexes, rénovation et transformations, aménagements extérieurs, alors que les 6 services
    sont dans `client/donnees.json`.
  - *Réalisations* : **maigre**. 3 photos, titres « légende d'exemple », aucun filtre. `donnees.json` contient
    7 réalisations aux titres réels, avec leurs photos (annexe en brique, maison à baie cintrée, transformation en pierre,
    abords en pierre bleue, salle de bain sous toiture, garage et piscine). V5 est un parcours essentiel.
  - *Méthode de chantier* : présente sur `/devis/` (5 étapes, 3 marquées « exemple »). Elle est absente de l'accueil.
  - *Demande de devis* : présente, avec postes, commune, projet, nom, téléphone, plus le téléphone et l'adresse. Il manque
    surface, budget, échéance et pièces jointes, que la fiche demande et que `donnees.devis.champs` liste.
  - *Zone d'intervention* : seulement dans une question repliée de la FAQ de `/devis/` (Malonne, provinces de Namur, du
    Hainaut, Brabant wallon). Elle n'est visible nulle part sans clic.
  - *Garanties et conformité* : il n'y a que « TVA BE0886342250 » en pied de page. Il manque l'accès à la profession
    (capacités enregistrées depuis 2010, prouvé par la BCE), l'inscription active à la BCE et les 25 ans d'expérience.
- **Données d'exemple marquées là où elles s'affichent :** oui (TVA, primes, permis, légendes, étapes de méthode). À
  vérifier par le réviseur : « travail contrôlé étape après étape » (étape 04, sans marque) n'a pas de preuve directe
  dans `engagements`.
- **Obligations KYW :** le pied de page KYW (un seul logo) et la mention « Maquette KYW, certaines données sont
  illustratives » sont présents sur toutes les pages capturées.

## Corrections classées (les plus rentables d'abord)

1. **F1 · contenu.** Rendre l'offre d'entreprise générale. Garder la coupe et les 4 postes d'enveloppe comme outil, mais
   ajouter dans le hero ou juste dessous une rangée « Et aussi » avec les autres services de `donnees.services`
   (construction neuve et gros œuvre, extensions et annexes, transformations, aménagements intérieurs et extérieurs),
   cochables ou en lien vers le devis. Remplacer le H1 « Que voulez-vous isoler ? » par une question qui couvre la
   maison entière (par exemple « Que voulez-vous faire à votre maison ? »), tout en gardant la coupe.
2. **F1 · contenu.** Mettre sur `/realisations/` les 7 réalisations de `donnees.realisations`, avec leurs titres réels
   (sans marque « exemple » quand le titre vient des données), 2 à 4 photos chacune, la coupe « postes visibles » et un
   filtre par type de travaux. En ajouter 2 ou 3 sur l'accueil.
3. **F2 · design et créativité.** Rendre le tracé signature franc. Il faut un trait rouge de 3 à 4 px qui dessine le
   **contour fermé** de l'élément coché (par exemple un `stroke-dasharray` animé sur le pourtour de la toiture, des murs,
   de la dalle ou des rampants), légèrement hors de l'élément, au lieu d'un trait interne au milieu du remplissage rose.
   Cible : lisible sur une vignette de 320 px (`sig-3`).
4. **F2 · contenu.** Rendre visibles la zone d'intervention et les garanties. Ajouter sur l'accueil et sur `/devis/` une
   ligne « Zone : Malonne, provinces de Namur et de Hainaut, Brabant wallon », et un bloc garanties : BCE 0886.342.250
   active, accès à la profession depuis 2010 (gros œuvre, toiture, menuiserie…), 25 ans d'expérience. Tout cela est
   prouvé par `donnees.json`.
5. **F2 · usabilité.** Le bouton du hero ne doit plus dire « Envoyer ce poste » ou « Envoyer ces 3 postes ». Il n'envoie
   rien, il ouvre `/devis/`. Mettre « Continuer avec 3 postes » ou « Composer ma demande (3) ».
6. **F2 · usabilité et contenu.** Compléter le formulaire de devis avec surface, budget (fourchettes), échéance et
   pièces jointes (photos ou plans), en champs facultatifs. C'est la liste de `donnees.devis.champs`.
7. **F2 · design.** Recadrer la photo « Façade en cours d'isolation » (`home/d-03`, `realisations-d`, 3e) : retirer le
   cadre blanc haut et bas et le logo vert en bas à droite (sharp `.trim()` puis recadrage, et mettre à jour les
   dimensions).
8. **F3 · design.** Casser la répétition de `/postes/` : alterner coupe à gauche et coupe à droite, ou agrandir la coupe
   d'un poste sur deux, et ajouter une photo réelle par poste là où il en existe (Sols, Combles en ont besoin aussi sur
   l'accueil, `home/d-04`).
9. **F3 · animations.** Le lien « Conditions sur le site du SPF Finances » (h-04) ne change que de couleur au survol :
   lui donner le même mouvement de soulignement que les autres liens.
10. **F3 · contenu.** Marquer « exemple » ou prouver « travail contrôlé étape après étape » (méthode, étape 04).

## Mesuré

- LCP mobile 988 ms à l'accueil et 920 ms sur postes. CLS 0 et 0. Pas de préchargeur (`loaderMs` null). `scrollFps` à
  59, pire image 50 ms.
- axe : 0 violation sur l'accueil et sur postes. La 404 générale du serveur a 1 violation de contraste, hors gabarit.
- Aucun débordement horizontal. `smallTargets` à 0 sur les pages du gabarit.
- `noHoverChange` vide. `colorOnly` : 1 lien (h-04). `idleMotion` false. Rien ne bouge en mouvement réduit.
- Audit : 0 FAIL et 3 WARN (une phrase répétée dans les réalisations, robots et sitemap, ces deux derniers étant des faux
  positifs sous `base`). Page la plus lourde : environ 365 Ko.
- Non noté : ce que des images fixes ne montrent pas (sensation exacte du tracé et de la transition).

## Verdict

**A_REVISER.** La note pondérée du critique (7,2) est sous le seuil de 8 et il reste 2 F1 (contenu : offre réduite à
l'isolation, réalisations réelles ignorées). L'étalon est `proche`, ce qui est acceptable. Il n'y a aucun F0.
