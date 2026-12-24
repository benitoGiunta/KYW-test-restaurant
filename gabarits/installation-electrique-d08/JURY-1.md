# installation-electrique-d08 (« Rack de besoins »), jury passe 1

Estimation, sans lien avec Awwwards. **Auto-notation** : cette session n'a pas d'outil de sous-agent (pas d'Agent ni de
Task), donc le critique n'a pas pu être lancé dans une session neuve. La note a été donnée sous le critic brief de
`references/quality-bar.md`, sur preuves seulement (captures et mesures), sans lire le code source, DESIGN.md ni aucun
jury précédent, et sans `calibration.md` pendant la notation. Elle porte sur 6 types de page le 23/12/2026 : accueil,
éclairage (service), devis, conformité RGIE, réalisations et 404. Les trois dernières pages avant la 404 ont été
capturées par moi, en desktop, mobile, survol et clavier, faute de captures dans QA-jury1. Pour ces trois pages, le
shoot s'est arrêté à l'étape de transition parce que le serveur était tombé.

**L'idée, comme le critique la lit :** un électricien tertiaire range son offre comme un rack technique, quatre modules
de couleur pleine (éclairage, réseau, vidéosurveillance, maintenance) qu'on tire comme des tiroirs. Ce rack revient sur
chaque page comme sommaire.
Cette lecture correspond au pitch de la direction.

**Note pondérée stricte du critique : 7,0** (0,4 × 7,1 + 0,3 × 7,0 + 0,2 × 7,0 + 0,1 × 6,7)
**Estimation jury : environ 8,1** (critique + 1,1)
**Bande d'après l'estimation :** fourchette Site of the Day (7,2 et plus)

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,1 | `home/d-01-hero` : rack dessiné, avec rails perforés, vis ⊕ et légendes en étiquette. Les quatre aplats (vert, ardoise, encre, ocre) sont nets et le grotesque est tenu. `home/d-03` (vidéosurveillance, dessin au trait sur encre) est la plus belle frame. En moins : dans la colonne gauche du héros, environ 200 px de vide entre le titre et le chapeau. Les pages internes répètent un même gabarit, h2 à gauche et liste filetée à droite (`gabarits-item/d-02..d-05`). `realisations/d-02` montre de grands vides. Dans la grille chantiers de `gabarits-item/d-04`, une 4e image reste seule sur sa rangée. |
| Usabilité (30 %) | 7,0 | Le premier arrêt clavier est « Aller au contenu » (`keyboard.stops[0]`), 0 focus invisible, une CTA dans le héros et dans chaque module, un menu mobile. Le devis est en 3 blocs numérotés, U1 à U3 (`devis/d-03`). En moins : sur mobile, le bouton collant « Devis entreprise » couvre le titre « Ce que couvre la maintenance » (`home/m-04`) et les coins des photos (`home/m-02`). Les champs fichier et date restent natifs, avec « Choose File » et « mm/dd/yyyy » (`devis/d-03`, `home/d-06`). Il n'y a pas de bouton d'appel persistant sur mobile. |
| Créativité (20 %) | 7,0 | Le rack se comprend en 1 s et sert de sommaire sur chaque page. Sur une page de service, le module ouvert s'agrandit et les autres se replient (`gabarits-item/d-91`). Le survol fait glisser le tiroir (`h-04..h-07`, translate). Les modules s'insèrent au scroll (`home/d-02`, en cours d'insertion). En moins : le héros a la même composition sur les 13 pages (`devis/d-01`, `conformite-rgie/d-01`, `realisations/d-01`) et la signature finit par devenir systématique. |
| Contenu (10 %) | 6,7 | Les photos de chantier sont réelles, avec une note honnête (« Les photos montrent des chantiers Dyvelec, pas forcément le type de local », `home/d-05`). Le texte « Formulaire de démonstration : rien n'est envoyé » est affiché, les certifications sont marquées « à confirmer (illustratif) ». En moins : la conformité RGIE se limite à 3 étapes d'une ligne (`conformite-rgie/d-03`). Les fiches réalisations n'ont qu'un titre et une phrase, sans commune, année ni matériel (`realisations/d-02`). Le devis n'annonce ni délai de réponse ni visite technique. La FAQ ne parle que de bornes, ce qui détonne sur un gabarit tertiaire. |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 7 | Audit : 0 FAIL. Robots.txt et sitemap absents (WARN), noindex voulu. Sur le service, un h2 « Éclairage et relamping LED » redit le h1. |
| Animations/Transitions | 7 | Les modules s'insèrent au scroll, le tiroir glisse au survol, le bouton se remplit (vert puis noir, `h-02`). Transition entre pages par volet noir (`d-90-a`). 0 cible primaire dans `noHoverChange` sur l'accueil. Seul le logo n'a pas d'effet de survol sur le service. |
| Accessibilité | 7,5 | Lien d'évitement présent, focus visible, 0 violation axe sérieuse sur les pages du gabarit. La seule violation est sur la 404 : le contraste de `.kyw-footer__note` vaut 4,36:1. |
| WPO | 7 | LCP desktop/mobile : 408/1512 ms sur l'accueil, 212/1192 ms sur le service. CLS 0. Mais le défilement mobile de l'accueil tourne à 35 FPS, avec une pire trame de 83 ms. |
| Responsive | 7,5 | Pas de débordement à 360 ni à 390 sur 5 pages une fois les modules entrés, mesure faite sur les éléments de `main`. Avant le défilement, les modules attendent hors écran (translate), ce qui est voulu. Sur mobile, le rack reste lisible (`home/m-01`, `gabarits-item/m-01`). |
| Balisage/Métadonnées | 7 | `noindex, nofollow`, mention « Maquette KYW, certaines données sont illustratives » et pied de page KYW présents. |

## Lecture étalon (kitchenenergysolutions, 7,55)

Planche : `home/d-01-hero` et `home/d-03` à côté de `captures/kitchenenergysolutions/desktop-pleine-page.png`
(haut de page et bandes). Verdict : **proche**.
- Composition : sur l'usage des aplats, le héros de d08 tient la comparaison. Quatre besoins, quatre couleurs, pas une
  icône, et le rack les range plus fermement que les blocs verts de l'étalon. La frame vidéosurveillance est au niveau.
- Typographie : l'étalon joue davantage, avec des mots en couleur dans les titres, de grands chiffres-preuves
  (« 1.5 yrs », « 79.7 mil ») et des colonnes de texte serrées. d08 reste propre mais uniforme, sans moment
  typographique au-delà du titre du héros.
- Détail : d08 soigne le rack (perforations, vis, étiquettes). Ses pages internes (listes filetées, grille chantiers)
  n'ont pas le fini éditorial des sections de l'étalon. L'écart est d'environ un cran, pas une classe.

## Lecture métier

- **Parcours principal (V2, devis qualifiant)** : il se trouve en moins de 3 s et en 1 clic depuis chaque page, grâce
  au bouton « Devis entreprise » dans l'en-tête desktop et au bouton collant sur mobile. Une CTA « Chiffrer pour mes
  locaux » est présente dans chaque héros et chaque module. Le formulaire demande le type et l'année du bâtiment, la
  commune, le type de travaux, l'échéance, le PV de contrôle et les photos en pièce jointe. Le délai de réponse et
  l'option de visite technique manquent.
- **V3 (urgence)** : le numéro cliquable est visible sans défiler sur mobile (`home/m-01`) et la page contact donne
  « Dépannage à partir de 55 € HTVA ». Il manque un bouton d'appel persistant sur mobile, car le bouton collant mène au
  devis.
- **Contenus obligatoires** : services par besoin (les 4 modules et la page « Tous les services »), RGIE (page
  présente mais mince), réalisations (4 fiches minces), contact, zone (13 communes en 4 zones), certifications et
  garanties (marquées illustratives), devis et FAQ (6 questions) sont tous là.
- **Marquage des données** : la démonstration du formulaire, les certifications « à confirmer (illustratif) » et la
  note sur les photos sont visibles là où ils s'affichent. Je n'ai relevé aucune donnée inventée non marquée.

## Corrections, les plus rentables d'abord

1. `F2` `usabilite` : à 390, réserver sous le bouton collant « Devis entreprise » un espace bas dans les sections, ou le
   masquer quand un titre passe dessous. Il couvre « Ce que couvre la maintenance » (`home/m-04`) et les photos
   (`home/m-02`).
2. `F2` `contenu` : sur la conformité RGIE, détailler les étapes du PV négatif à la visite favorable (lecture du PV,
   devis, travaux, schémas, revisite par l'organisme agréé), avec les documents à fournir et le partage du travail
   entre l'électricien et l'organisme (`conformite-rgie/d-03`). Le délai de 18 mois est déjà là.
3. `F2` `contenu` : sur le devis, afficher un délai de réponse et l'option de visite technique, marqués « à confirmer »
   si Dyvelec ne les publie pas (`devis/d-01`).
4. `F2` `design` : sur l'accueil, refermer le vide du héros entre le titre et le chapeau. Remonter le chapeau et les CTA
   sous le titre, ou caler le bloc texte en bas avec le rack (`home/d-01`).
5. `F2` `usabilite` : sur mobile, ajouter un appel persistant (téléphone) à côté du devis, ou en alternance avec lui
   (parcours V3).
6. `F2` `design` : donner aux pages internes un moment propre. Par exemple, des chiffres-preuves en grand corps sur les
   garanties (5 ans, 2 ans) et sur la zone (13 communes), comme l'étalon. Il s'agit de casser la suite uniforme
   « h2 + liste filetée » (`gabarits-item/d-02..d-05`).
7. `F3` `contenu` : enrichir les fiches réalisations avec la commune, le type de local et le matériel quand la source
   les donne (Annevoie et TEKNA existent déjà sur la page service). Sinon, garder la mention illustrative.
8. `F3` `usabilite` : habiller les champs fichier et date (un bouton « Joindre le PV », un sélecteur en français) au
   lieu des contrôles natifs « Choose File » (`devis/d-03`).
9. `F3` `design` : dans la grille chantiers de la page service, passer de 3 à 2 ou 4 colonnes pour éviter l'image
   orpheline (`gabarits-item/d-04`). Supprimer le h2 qui redit le h1.
10. `F3` `technique` : le défilement mobile de l'accueil tourne à 35 FPS. Alléger l'insertion des modules au scroll
    (animer `transform` seul, avec `will-change` limité).
11. `F3` `contenu` : la 404 servie (celle de `dist/`, commune au dépôt) parle de « maquettes de sites de restaurants
    namurois » et son contraste de pied de page vaut 4,36:1. Le défaut est hors gabarit, il est à signaler au
    chantier commun.

## Mesuré

LCP mobile 1512 ms (accueil) et 1192 ms (service). CLS 0. FPS du défilement mobile : 35 sur l'accueil, 56 sur le
service. Pas de mouvement à l'arrêt. 0 violation axe sérieuse sur les pages du gabarit (1 sur la 404 commune). Pas de
débordement à 360 ni à 390 après défilement (5 pages). `noHoverChange` : 0 sur l'accueil, 1 sur le service (logo).
`colorOnly` : 0. Audit : 0 FAIL et 2 WARN (robots.txt, sitemap).
Non noté : ce que des images fixes ne montrent pas, en particulier le ressenti de l'insertion des modules.

## Verdict

**ACCEPTE** : estimation jury 8,1 ≥ seuil 8, étalon `proche`, 0 F0, 0 F1. Les F2 ci-dessus restent à traiter en
correction ciblée. La note repose sur une auto-notation et non sur un critique indépendant (voir l'en-tête).
