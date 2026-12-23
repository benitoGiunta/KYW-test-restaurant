# Jury 2 : gabarits/avocats-d07 (direction d07 « Roue des situations »)

Estimation, sans lien avec Awwwards. **Auto-notation (self)** : pas d'outil Agent dans cette session, le critique
n'a pas pu être un sous-agent neuf. Notation faite sur les seules captures et mesures, sans lire le code source, le
DESIGN.md ni le jury 1. 23/12/2026, 12 pages : accueil, Matières, 404 brute (agent captures,
`.shots-avocats-d07-jury2/{home,gabarits-item,404}/`) + avocats, matières/famille, situations/separation,
situations/tribunal-de-police, honoraires, rendez-vous, contact, mentions, 404.html (captures du jury, bureau 1440 et
mobile 390, `.shots-avocats-d07-jury2/extra/<page>/{d,m}-NN.png` et `planche-{d,m}.png`) + preuve d'interaction de la
roue (`extra/roue/{d,m}-suivante7.png`). Captures postérieures au build (report 03:57 > dist 03:53). Serveur du jury :
port 4513, PID 15582, arrêté.

**L'idée, telle que lue :** un cabinet namurois qui ouvre sur une roue de phrases « J'ai… / Je suis… » ; on la tourne
jusqu'à sa situation et la carte d'à côté donne la matière, une question de la FAQ, l'avocat et le rendez-vous, la
couleur du fond changeant avec la matière.

**Note pondérée stricte : 7,2** (0,4 × 7,0 + 0,3 × 7,5 + 0,2 × 7,0 + 0,1 × 7,5)
**Estimation jury : 8,3** (stricte + 1,1)
**Bande (estimation) :** Site of the Day (7,2 et plus)

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,0 | `home/d-01-hero.png` : jaune franc, titres slab serrés, carte à filet noir et coins ronds, arc de la roue avec phrases en perspective : système net et reconnaissable. `extra/roue/d-suivante7.png` : le fond passe au bleu avec la matière, tout reste cohérent. Retenu : `home/d-02-scroll.png`, `d-03`, `d-06` : colonne gauche vide de 400 à 600 px sous « Trois choses à faire » et « Les honoraires, simplement » ; pages intérieures (`extra/avocats`, `contact`, `honoraires`, `mentions` planche-d) = bandeau de couleur à moitié vide + tableaux/listes, sans trace de la signature ; `home/d-03-scroll.png` : la carte 2 recouvre le texte de la carte 1 en cours d'empilement. |
| Usabilité (30 %) | 7,5 | « Prendre rendez-vous » en en-tête sur toutes les pages bureau, barre collante Appeler / Rendez-vous sur toutes les pages mobiles (`extra/*/planche-m.png`) ; lien d'évitement en premier arrêt (`keyboard.stops[0]` = « Aller au contenu »), focus visible (`home/k-02-focus.png`) ; formulaire qualifiant (`extra/rendez-vous/planche-d.png` : type de client, matière, urgence, date d'audience, partie adverse, protection juridique). Retenu : `extra/roue/m-suivante7.png` carte active rognée au bord gauche après 7 clics ; champ date « mm/dd/yyyy » ; la molette sur la roue fait défiler la page sans la tourner (seuls les boutons la font tourner, assumé par le libellé). |
| Créativité (20 %) | 7,0 | La roue est l'outil du métier (23 situations publiées, `1 / 23` → `8 / 23`), couleur par matière, cartes « déroulé » empilées au défilement, rideau de transition (`home/d-90-transition-b.png`). Au-delà de l'ouverture et de la page Matières (cartes colorées par matière, `gabarits-item/planche.png`), le site redevient un gabarit de cabinet standard. |
| Contenu (10 %) | 7,5 | Données réelles et denses : honoraires complets (taux 125 € HTVA, barème proportionnel, frais, débours, TVA, `extra/honoraires/planche-d.png`), fiches avocats avec inscription, formations, publications, juridictions (`extra/contact`), FAQ par matière. Marquages en place : « exemple de déroulé », « exemple », « Information générale », « Extrait de la FAQ du cabinet ». Retenu : « Forfaits possibles (montant non publié) » en titre H2 sur une seule ligne ; « Dans le détail » de Droit de la famille avec deux intitulés sans texte ; audit : blocs horaires/assistante répétés 23× dans le DOM de l'accueil. |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 7 | un h1 par page, titres « page \| Heger Association », `noindex, nofollow` voulu ; sitemap/robots absents (WARN attendu sous base) |
| Animations/Transitions | 7 | roue + changement de couleur, rideau de page, cartes empilées ; survols par inversion (`home/h-04`, `h-01`) ; colorOnly 1 par page (Précédente, Prendre rendez-vous sur Matières) |
| Accessibilité | 7,5 | axe sérieux 0 sur accueil et Matières ; 404 brute : contraste du pied KYW partagé 4,36:1 (hors gabarit) ; lien d'évitement et focus OK |
| WPO | 8 | LCP mobile throttlé 1 040 / 1 008 ms, CLS 0, page la plus lourde ~168 KB, 0 requête en échec |
| Responsive | 7,5 | aucun débordement en 390 sur les 12 pages (`scrollWidth` = 390), barre collante mobile ; rognage de la carte de roue après défilement |
| Markup/Méta | 7 | robots, title, mention « Maquette KYW… » et pied KYW sur les 9 pages contrôlées ; 23 panneaux dupliqués dans l'accueil |

## Lecture étalon (d.law, `data/portfolio-avocats/captures/d/desktop-haut.png`)

Planche à deux : `home/d-01-hero.png` + `extra/roue/d-suivante7.png` contre d.law desktop-haut.
- Composition : d.law divise l'écran texte / panneau rouge où l'outil occupe tout le panneau ; d07 met la roue à gauche
  et la carte réponse à droite, outil manipulable dès l'arrivée, bouton de rendez-vous visible sans défiler (en-tête et
  carte). Le panneau couleur de d07 couvre tout l'écran et change avec la matière : plus vivant que d.law, comme demandé.
- Typographie : slab gras contre serif de d.law, lisibilité égale ; la carte de d07 est plus dense (FAQ + avocat +
  assistante + horaires), d.law plus aéré.
- Soin : d.law a un arc net et des flèches ; l'arc de d07 est un filet fin dont la moitié haute reste vide en `1 / 23`.
**Verdict : `proche`** (tient la comparaison sur l'outil et la couleur ; un peu moins de respiration et un arc moins
travaillé).

## Lecture métier

- Parcours V1/V2 (rendez-vous, exposer sa situation) : bouton « Prendre rendez-vous » noir en en-tête de chaque page
  bureau, barre collante « Rendez-vous » sur chaque page mobile, trouvable en moins de 3 s et à 1 clic partout. Le
  formulaire couvre type de client, matière, urgence, date d'audience, partie adverse (conflit d'intérêts), protection
  juridique, disponibilités, avec avertissement de confidentialité.
- Contenus obligatoires : matières avec situations, avocats référents et FAQ ✓ ; fiches avocats (statut, année,
  matières, formations, portrait réel ou initiales) ✓ ; honoraires (mode, taux, frais, TVA 21 %, protection juridique,
  aide juridique en information générale) ✓ ; premier rendez-vous (3 étapes, documents à apporter, coût/durée déclarés
  non publiés) ✓ ; contact (téléphone, e-mail, fax, adresse, lien carte, horaires) ✓ ; mentions (barreau, BCE, TVA,
  AVOCATS.BE, vie privée, droits photos) ✓ sauf assurance RC professionnelle et médiation des litiges d'honoraires.
- Données d'exemple marquées là où elles s'affichent : oui (« exemple de déroulé », « exemple », « Information
  générale », « Extrait de la FAQ du cabinet »). Rien d'inventé non marqué relevé (contrôles : taux, barème, forfait,
  protection juridique, fax, Eurojuris, juridictions présents dans `client/donnees.json`).

## Corrections, les plus rentables d'abord

1. **F2 design** — `home/d-02-scroll.png`, `d-03`, `d-06` : colonne gauche vide sous « Trois choses à faire » et « Les
   honoraires, simplement ». Rendre le titre collant à côté des cartes ou passer ces sections en pleine largeur
   (titre au-dessus, cartes/lignes en 3 colonnes).
2. **F2 creativite** — pages intérieures (`extra/avocats`, `contact`, `honoraires`, `mentions` planche-d) : bandeau de
   couleur dont la moitié droite est vide. Y porter la signature : phrase de situation ou mini-roue des situations
   liées, couleur de matière reprise.
3. **F2 usabilite** — `extra/roue/m-suivante7.png` : après plusieurs « Suivante », la carte active du carrousel mobile
   est rognée au bord gauche (bordure coupée) ; recaler le défilement sur le début de la carte (scroll-snap-align
   start + scroll-padding égal à la gouttière).
4. **F2 design** — `home/d-03-scroll.png` : en cours d'empilement, la carte 2 recouvre le texte de la carte 1
   (« Tournez la roue jusqu'à la phrase… » coupé). Laisser un décalage qui ne couvre que la zone sous le titre, ou
   n'empiler que les titres.
5. **F3 contenu** — `extra/mentions/planche-d.png` : ajouter, en information générale marquée, l'assurance RC
   professionnelle (souscrite via l'Ordre) et la médiation des litiges d'honoraires (Ordre des barreaux).
6. **F3 contenu** — `extra/honoraires` : « Forfaits possibles (montant non publié) » en H2 pour une ligne : en faire
   une ligne du tableau « Mode de calcul ». `extra/matieres-famille` : « Successions » et « Aide et Protection de la
   Jeunesse » sans texte sous « Dans le détail » : retirer ou relier aux situations.
7. **F3 technique** — audit : blocs horaires, assistante et « Extrait de la FAQ » répétés 16 à 23 fois dans
   l'accueil (un panneau par situation) : ne rendre qu'une carte et remplacer son contenu.
8. **F3 usabilite** — champ date du rendez-vous affiché « mm/dd/yyyy » : ajouter une indication « jj/mm/aaaa » dans le
   libellé.
9. **F3 design** — `home/d-01-hero.png` : moitié haute de l'arc vide en `1 / 23` ; démarrer la roue sur une situation
   du milieu ou boucler les phrases pour que l'arc soit garni des deux côtés.

## Mesures

LCP mobile 1 040 ms (accueil), 1 008 ms (Matières) ; CLS 0 ; pas de préchargeur ; FPS 60/60 (GPU logiciel) ; axe
sérieux 0 (gabarit), 1 sur la 404 brute (pied KYW partagé) ; débordement 0/12 pages ; noHoverChange : 2 sur la 404
brute seulement ; colorOnly : 1 accueil, 1 Matières ; mouvement au repos sur l'accueil ; audit 0 FAIL, 15 WARN
(sitemap/robots attendus, 13 phrases répétées).

Non noté : la sensation du mouvement (rotation, rideau), visible seulement en images fixes.

## Verdict

Estimation jury 8,3 ≥ seuil 8, étalon `proche`, 0 F0, 0 F1 : **ACCEPTE**. Les F2 ci-dessus restent à traiter si une
passe de finition est prévue.
