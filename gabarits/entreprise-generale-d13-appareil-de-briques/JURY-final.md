# Jury final · entreprise-generale-d13-appareil-de-briques

Passe finale, seuil 8. Estimation, sans lien avec Awwwards. **Auto-notation (self-score)** : pas d'outil Agent dans
cette session, donc pas de sous-agent critique neuf. Notes données sur les seules preuves (captures et mesures), sans
lire le code source, en partant de 6 pour chaque critère, au barème strict de `references/quality-bar.md`.

Preuves :
- Captures de l'agent captures (`QA-final.md`, postérieures au dernier build : `report.json` 23:33, `dist/` 23:30) :
  `.shots-entreprise-generale-d13-appareil-de-briques-final/{home,gabarits-item,404}/`.
- Captures complémentaires du jury (serveur propre, port 4525, arrêté) : pleines pages bureau 1440 et mobile 390 de
  Matières, Entreprise, Devis, deux fiches (`maison-brique-baie-cintree`, `salle-de-bain-sous-toiture`), Réalisations
  filtrée `?matiere=brique` et `404.html` ; mesures 1440, 390 et 360 : `.../jury-pages/` (`mesures.json`).
- Planche étalon : `.../jury-pages/etalon-final.png`.

## Score card

**Note pondérée du critique : 7,6** (0,4 × 7,5 Design + 0,3 × 7,5 Usabilité + 0,2 × 8,0 Créativité + 0,1 × 7,5 Contenu)
**Estimation jury : environ 8,7** (critique + 1,1, calibration)

Idée lue en une phrase : le site est un mur de briques maçonné en appareil décalé, où chaque réalisation, matière,
service et chiffre est une brique, et où le nom, les matières, « 25 ans » et le téléphone sont les briques maîtresses.

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,5 | `home/d-01-hero` : le nom en didone à 122 px dans une brique double hauteur, point focal net, joints réguliers, palette rouille / ardoise / noir / mortier tenue ; `home/d-04-scroll` : « 25 ans » à 150 px en brique maîtresse avec la photo du chantier sous échafaudage ; `d-matieres-full` : un pan par matière, nom à 122 px ; `d-entreprise-full` : « Entreprise » et le téléphone à 122 px ; `d-p404-full` : « Il manque une brique. » dans le mur, très bien dessiné. Retenu sous 8 : la même volée de marches en pierre bleue trois fois dans les deux premiers écrans (`home/d-01` « Marches » et « Perron », `d-03` « Pierre bleue ») ; une grande part d'aplats mortier vides sur mobile (`m-01-hero`, `m-02-scroll` : un tiers du mur) et sur les fiches (`d-fiche-full` : 6 cases vides, cartes « Architecte » et « Budget » à 75 % de vide) ; la fiche salle de bain sort du mur (`d-fiche-sdb-full` bas : deux photos verticales hors appareil, logo vert « DEPASSE ERIC » visible en coin). |
| Usabilité (30 %) | 7,5 | Navigation à 3 liens + bouton « Devis » noir sur toutes les pages ; téléphone en brique dès le premier écran (`home/d-01`) ; 60 fps bureau et mobile sur l'accueil, LCP mobile ralenti 1,8 s, CLS 0, pas de loader ; 0 violation axe grave sur accueil et Réalisations, lien d'évitement en premier arrêt, focus visible partout, mouvement réduit propre (`hiddenText` 0, rien ne bouge) ; 0 débordement à 1440, 390 et 360 sur les 9 pages mesurées ; survol : chaque brique sort avec ombre et écarte ses voisines (`h-02`…`h-08`). Retenu : Réalisations filtrée (`d-real-brique-full`) garde toutes les briques écartées en aplats vides, les 9 résultats sont éparpillés dans un mur aux deux tiers vide et le premier rang est entièrement vide ; en-tête mobile sur deux lignes (~205 px sur 844, `m-01-hero`) ; FPS mobile Réalisations 54 (pire trame 50 ms) ; 404 : 1 violation axe grave (note du pied KYW 4,36:1) et une cible 128 × 20. |
| Créativité (20 %) | 8,0 | Le concept commande la mise en page de toutes les pages (accueil, Matières, Entreprise, fiches, Devis, 404 sont des murs), le mouvement (montage du mur, rideau de mortier `d-90-transition-b`, mortier qui coule au filtre) et le moment signature (le nom en brique maîtresse). Idée propre au métier de maçon-entrepreneur, non transposable. |
| Contenu (10 %) | 7,5 | Données du client exactes et précises : cinq engagements avec la phrase du client (`d-entreprise-full`), BCE, TVA, accès à la profession, zone, méthode en 7 étapes avec durées marquées « d'exemple » ; Matières : usages concrets par matière liés à leur chantier ; fiches : commune, année, surface, durée, contrainte, budget, tous marqués. Retenu : fiches courtes (une phrase de description, `d-fiche-full`), sous-titres redondants sur Entreprise (« Deux ouvriers qualifiés / Ouvriers », « Un apprenti / Apprenti »). |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique / SEO | 7 | 1 h1 par page (9 pages), titres et `noindex` ; audit 0 FAIL, 8 WARN « h1 → h3 » (Entreprise et 7 fiches) ; robots et sitemap présents dans `dist/` (WARN de l'audit sous `base`). |
| Animations / transitions | 8 | Transition continue (rideau `d-90-a..c`, retour `d-92`) ; aucune cible principale dans `noHoverChange` sur l'accueil ; sur Réalisations, « Tout » (actif au chargement) et 3 liens texte en `colorOnly` (logo, téléphone du pied). |
| Accessibilité | 7 | 0 grave sur accueil et Réalisations, saut de lien premier, focus visible ; 404 : 1 grave (contraste du pied KYW). |
| WPO | 7 | LCP mobile 1,8 s / 1,6 s, CLS 0, pas de loader ; Réalisations ~2,6 Mo dont 2,5 Mo d'images (sous 3 Mo, mais lourd). |
| Responsive | 7 | 0 débordement à 390 et 360, cibles conformes sauf 404 ; téléphone composé (briques pleine largeur hautes) mais beaucoup d'aplats vides. |
| Markup / méta | 8 | Audit 0 FAIL ; mention « Maquette KYW, certaines données sont illustratives » et pied KYW sur les 9 pages mesurées. |

## Lecture étalon (palaraiffeisen.ch, frame 6)

Planche : `.shots-entreprise-generale-d13-appareil-de-briques-final/jury-pages/etalon-final.png` (à gauche :
`home/d-01-hero` et le haut d'Entreprise ; à droite : l'étalon).

**`proche`.** La mosaïque tient désormais la comparaison sur la densité et l'échelle : le gabarit a gagné ce qui
manquait à la passe 3, un écart d'échelle franc (nom à 122 px en brique double hauteur, « Entreprise » 122 px,
« 25 ans » 150 px) qui joue le rôle des chiffres géants de l'étalon, et des aplats couleur pleins qui rythment comme
ses cartes blanches. Joints réguliers, contraste net, rien ne déborde. L'étalon reste devant sur deux points :
ses photos sont des images fortes et variées (chantier en action, vue aérienne, archive) là où d13 répète la même
volée de marches et cadre petit des photos de téléphone ; et l'étalon n'a aucune case vide, alors que d13 garde des
aplats mortier sans contenu, nombreux sur mobile et sur les fiches.

## Lecture métier

- **Parcours principal V5 (réalisations puis contact)** : trouvable en moins de 3 s (lien « Réalisations » en tête
  de navigation, briques photo cliquables dès le premier écran) et à 1 clic depuis chaque page (navigation fixe sur
  les 9 pages capturées). Le contact suit à 1 clic : bouton « Devis » sur chaque page, brique « Demander un devis »
  dans le mur des réalisations, « Un projet semblable chez vous ? » et « Chantier suivant » en fin de fiche.
- **V2 (devis, essentiel)** : formulaire en 5 étapes (travaux, lieu, budget et échéance, photos ou plans,
  coordonnées), téléphone et délai de réponse (marqué « exemple »), `d-devis-full`.
- **Contenus obligatoires** : services (6 prestations avec ce qu'elles couvrent), réalisations filtrables par
  matière, travaux et commune, méthode en 7 étapes avec durées, devis, zone d'intervention, garanties (BCE, TVA,
  accès à la profession) : présents. Aides et fiscalité : seulement une question « TVA à 6 % » marquée sur Devis.
- **Données d'exemple marquées là où elles s'affichent** : oui. Étiquettes « exemple », « durée d'exemple »,
  « fourchette d'exemple », « Titre, texte et données d'exemple » sur les fiches, filtre « Commune exemple » ; aucune
  donnée inventée vue sans marque.

## Vérification des corrections demandées (REVUE-COLLECTION.md, § 7 « d13-appareil-de-briques »)

| # | Correction demandée | État | Preuve |
|---|---|---|---|
| 1 | F1 · design : 1 ou 2 briques maîtresses par page (double hauteur ou rang entier) portant la grande typographie (titre ≥ 120 px, « 25 ans », téléphone) ou une photo forte ; décalage d'une demi-longueur gardé | **Faite** | Mesures (`mesures.json`, 1440) : accueil nom 122 px en brique double hauteur (`home/d-01`), « 25 ans » 150 px en rang entier (`home/d-04`) ; Matières « Brique », « Pierre bleue », « Bois », « Pierre » 122 px ; Entreprise « Entreprise » et « 0479 25 26 16 » 122 px. Décalage d'une demi-longueur visible sur chaque rang. Les fiches et Réalisations n'ont pas de brique maîtresse (titre 41 px et 80 px), hors de la demande « par page » au sens strict : réserve notée en F2 ci-dessous. |
| 2 | F2 · design : remplissages à opacité réduite → aplats mortier à pleine opacité | **Faite** | `.demi,.vide{background:var(--c-mortier-fonce)}` dans la feuille construite ; plus aucune photo voilée sur `home/m-02`, `d-matieres-full`. Les cases restent vides : elles ne se lisent plus comme des images non chargées, mais leur nombre pèse (voir F2 n° 2). |
| 3a | F2 · contenu : Matières, une carte différente par matière, liée aux réalisations filtrées | **Faite** | « Construction neuve et gros œuvre » : 0 occurrence dans `matieres/index.html` ; usages propres (parement, arche coffrée, brique foncée ; marches et perron, pavage, muret ; bardage, meuble vasque ; transformation, isolation) avec « Voir le chantier » et une brique « Chantiers en <matière> » par pan (`d-matieres-full`). |
| 3b | F2 · contenu : Entreprise, chaque engagement avec la phrase du client | **Faite** | Les 5 phrases du client présentes une fois chacune dans `entreprise/index.html` ; le contresens « Transparence du devis à la fin de chantier » : 0 fichier dans le `dist/` du gabarit. |
| § 9-1 | Défaut commun : `neuf-01` dans la mosaïque d'ouverture | **Faite** | 0 occurrence de `neuf-01` et `neuf-04` dans `index.html` ; l'ouverture est `neuf-03` (porte encadrée de pierre). |
| § 9-4 | Défaut commun : photo citée absente de `dist/` | **Faite** | Toutes les photos citées par les HTML existent (0 manquante). |

## Corrections, les plus rentables d'abord

1. **F2 · design** : la même volée de marches en pierre bleue revient trois fois dans les deux premiers écrans de
   l'accueil (`home/d-01` « Marches en pierre bleue » et « Perron en pierre bleue », `home/d-03` brique
   « Pierre bleue »). Garder une seule de ces photos et remplacer les deux autres par des sujets différents
   (muret et pavage, façade en moellons, arche coffrée).
2. **F2 · design** : trop d'aplats mortier vides là où le mur devrait porter du contenu. Sur mobile, environ un tiers
   du mur de l'accueil (`m-01-hero`, `m-02-scroll` : demi-briques vides de chaque côté de chaque brique photo) ; sur
   les fiches (`d-fiche-full` : 6 cases vides, cartes « Architecte » et « Budget » vides aux trois quarts). Sur
   mobile, passer les rangs à une demi-brique de 25 % au plus ou mettre deux briques photo par rang ; sur les fiches,
   regrouper les données (commune, année, surface, durée, architecte, budget) dans une seule brique maîtresse de
   fiche et donner aux photos les cases libérées.
3. **F2 · usabilite** : Réalisations filtrée (`d-real-brique-full`, `?matiere=brique`) : les briques écartées restent
   en place comme aplats vides, les 9 résultats sont éparpillés et le premier rang entier est vide. Après le mortier
   qui coule, remonter les briques gardées en tête du mur (ou replier les rangs vides) pour que les résultats
   commencent sous les filtres.
4. **F2 · design** : la fiche salle de bain sort du mur (`d-fiche-sdb-full` bas : deux grandes photos verticales
   hors appareil) et montre le logo vert « DEPASSE ERIC » en coin. Recadrer ces photos au-dessus du logo et les poser
   en briques hautes dans le mur de la fiche.
5. **F2 · design** : les fiches n'ont pas de brique maîtresse (titre 41 px, `d-fiche-full`) alors que toutes les
   autres pages en ont une : passer le titre de fiche en brique double hauteur à 100 px ou plus.
6. **F3 · usabilite** : en-tête mobile sur deux lignes, ~205 px sur 844 (`m-01-hero`) : réduire à une ligne (nom +
   « Devis », navigation sous un bouton ou en défilement horizontal compact).
7. **F3 · technique** : niveaux de titre h1 → h3 sur Entreprise et les 7 fiches (audit) ; 404 : note du pied KYW
   à 4,36:1 sur `#fbfaf8` et lien « la page d'accueil » de 20 px de haut (QA-final) ; Réalisations à 54 fps mobile.
8. **F3 · contenu** : sous-titres redondants sur Entreprise (« Deux ouvriers qualifiés / Ouvriers », « Un apprenti /
   Apprenti ») : les remplacer par ce que chacun fait sur le chantier, si le dossier client le dit, sinon les retirer.
9. **F3 · technique** : sur `d-real-brique-full`, certaines briques mortier restent 14 px plus haut que leur rang
   (rang 2, première demi-brique et brique suivante) : la pose n'est pas terminée sur les briques écartées.

## Verdict

**A_REVISER** : note pondérée du critique 7,6 < seuil 8 (auto-notation) ; étalon `proche` ; 0 F0, 0 F1, 5 F2.
Les trois corrections de la revue de collection et les deux défauts communs qui touchaient d13 sont faits et
vérifiés ; le F1 de la passe 3 est levé. Ce qui reste sous 8 est la répétition de photos à l'accueil, les aplats
vides (mobile, fiches, filtre) et les fiches restées hors signature.
