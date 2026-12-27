# Règles de lecture en vigueur (v5.1, 27/12/2026) : R1 à R12, H01 à H11 (avec les G qu'elles absorbent), opposables à chaque étape

Fichier unique des règles de l'agent. Trois sources, fusionnées sans empiler :
- **R1 à R12** : retours de Benito sur les 15 gabarits d'`entreprise-generale-v2` (`data/retours-eg-v2/RETOURS.md`,
  25/12/2026). Inchangées, sauf R5 (déroulé propre au service) et R9 (contrôle bloquant).
- **G01 à G14** : décisions de Benito sur `entreprise-generale-v3` (`data/retours-eg-v3/DECISIONS.md`, 27/12/2026),
  toujours en vigueur avec leurs nuances ; **G05 refusée** (un formulaire sur l'accueil reste permis).
- **H01 à H11** : revue complète des 15 sites EG v3 (`data/retours-eg-v3-b/generales.json`, 173 problèmes détaillés
  dans `data/retours-eg-v3-b/d*/modifs.json`). Constat : presque tous les défauts étaient déjà interdits en v4, mais
  restaient pour trois raisons : le contrôle n'avertissait que (**H01**), chaque gabarit recopiait et modifiait les
  composants communs (**H02**), des corrections ont détruit la signature ou une demande du propriétaire (**H03**).
  H04 à H11 durcissent les exigences et **remplacent** les G qui disaient la même chose (G01, G02, G03, G06, G08, G09,
  G10, G11, G12 ; la colonne « absorbe » le dit). G04, G07, G13 et G14 restent telles quelles.
- **v5.1** : acquis du chantier anti-slop des restaurants (`data/retours-antislop/REPONSE-KYWG.md`) : passe anti-slop
  par gabarit (`roles/06c-anti-slop.md`), garde-fou Impeccable des révisions, pièges ci-dessous (« Garde-fous de méthode »).

Une direction, un gabarit ou une révision qui enfreint une règle est en défaut, quelle que soit sa note. Chaque règle a
un **seuil mesurable** et un **lieu de vérification** : **cahier** (04, 05, matrice), **socle** (05b,
`gabarits/_socle-portfolio`), **construction** (06, 06b), **contrôle** (`scripts/controle-gabarit.mjs`, en **FAIL**
quand la règle est validée, voir `scripts/CONTROLES.md`), **jury** (07 et critique), **révision** (08), **collection**
(07b, 09, 09b), **clôture** (10). Référence positive : d07 « Maison en coupe » d'EG v2 ; bonnes mécaniques : panneau de
services collant qui s'allume au défilement (d15 EG v2), sélecteur de besoin à avance automatique (d14 EG v2).
Contre-exemples : d03 EG v2 (premier écran confus), d11 EG v2 (redites), d12 EG v2 (animation sur un site cru), d10 EG
v3 (héros « moche, très moche »).

## Décisions du propriétaire (`data/portfolio-<slug>/DECISIONS.md`)

Le workflow crée `data/portfolio-<slug>/DECISIONS.md` vide au premier lancement (titre et mode d'emploi seulement) ; la
session mère y recopie chaque décision de Benito sur la collection (votes, refus, demandes explicites : « garder
l'avance automatique du sélecteur », « refaire la structure du héros, garder la palette »), datée, avec le gabarit
visé ou « toute la collection ». Règles :
- **Tous les rôles de construction (06, 06b, 05b), de révision (08, finition, 07b) et de jury (07, critique) le lisent**
  au départ ; une décision l'emporte sur toute règle générale de ce fichier (ex. G05 refusée) et sur toute
  préférence d'un jury.
- **Une révision ne défait jamais une décision** : une correction qui retire ce que DECISIONS.md demande (ou réintroduit
  ce qu'il refuse) est refusée et reprise (H03). Un conflit entre une décision et un F0/F1 se signale dans
  `REVISION-*.md` pour la session mère ; il ne se tranche pas en silence.
- **Exceptions de contrôle** : quand une décision refuse une correction qu'un contrôle strict exige (ex. EG v3 d08,
  en-tête mobile gardé sur deux lignes), DECISIONS.md la liste sous « Exceptions de contrôle acceptées » (gabarit +
  nom du contrôle). Ces FAIL-là ne bloquent pas la livraison ; tout autre FAIL bloque.
- Les décisions sur EG v3 (`data/retours-eg-v3/DECISIONS.md`) valent pour toute nouvelle collection en tant que règles
  générales (G01–G14, G05 refusée) ; leurs détails par site ne s'appliquent qu'à EG v3.

## H01 à H03 : la méthode (pourquoi les défauts restaient)

| Règle | Exigence vérifiable (seuils) | Où |
| --- | --- | --- |
| **H01 Les règles validées bloquent ; toute correction se prouve** | Un gabarit n'est livré qu'à **0 FAIL en mode strict** de `controle-gabarit.mjs` (défaut ; `--souple` n'existe que pour remesurer une collection d'avant la v5). Sont FAIL : `deroule-generique`, `section-creuse`, `entete-mobile-deux-lignes`, `echelle-titres`, `image-agrandie`, `photo-repetee`, `phrase-double`, `section-mobile-longue`, `tel-coupe`, `filtres-multiligne`, `appel-sans-action`. **Une correction n'est déclarée faite qu'avec une preuve sur le build réel** (`dist/gabarits/<id>/`) : valeur mesurée dans le navigateur (taille, rapport, nombre de lignes, facteur d'agrandissement), ou capture ciblée avant / après, citée dans `REVISION-*.md` ou `FINITION.md` (chemin de la capture ou mesure chiffrée). « Corrigé dans le code » sans mesure = non corrigé. Le serveur local reproduit l'hébergement : une adresse inconnue sous `/gabarits/<id>/` reçoit la 404 de ce dossier (7 faux « 404 générique » en EG v3 venaient de cet écart). | contrôle (mode strict), construction (06 phase 3), révision (08 : tableau de preuves), clôture (10 : 0 FAIL strict exigé) |
| **H02 Un composant commun se corrige une fois au socle et se propage** | Composants communs (liste et garanties : `gabarits/_socle-portfolio/README.md` § « Composants communs ») : `Deroule`, `EnTete` (logotype compris), `Services`, page Services, registre et filtres, `RangeeRealisations`, `Sequence`, `AppelFinal`, `Photo`. Un gabarit ne modifie pas leur fichier : il les habille par jetons, classes ou slots ; une modification voulue porte la marque `// habillage local : <raison>`. `scripts/propager-socle.mjs <slug>` compare par empreinte socle et gabarits : **0 copie « divergente » ou « ancienne » non marquée à la clôture**. Un défaut vu sur **2 gabarits ou plus** se corrige au socle puis se propage (`--appliquer`), jamais N fois à la main. | socle (05b), construction (06 : habiller, pas recopier), collection (07b : correction au socle et propagation), clôture (10 : propager-socle en lecture, à 0) |
| **H03 Une correction garde la signature et les décisions** (absorbe **G01**) | L'idée du site se lit au premier écran sans action, sur capture fixe à 1440×900 et à 390 ; le cahier nomme où elle s'exprime en grand (`v3.signature.premier_ecran {bureau, mobile}`). **Avant d'accepter une révision**, le réviseur puis le jury comparent le premier écran au cahier et à `DECISIONS.md` sur une **planche avant / après** (`planche.py` : maquette du cahier, premier écran avant, premier écran après, à 1440 et 390). Une correction qui fait perdre la signature majeure, en réduit la place au premier écran, ou retire une demande explicite du propriétaire (ex. l'avance automatique d'un sélecteur) est **refusée et reprise** : on recompose, on ne supprime pas. Signature perdue ou cachée derrière un clic = **F1**. | cahier (04, 05, matrice `v4_G01`), révision (08 : planche avant / après obligatoire), jury (07 : planche cahier / avant / après, F1), collection (07b, 09) |

## H04 à H11 : les exigences (avec les G qu'elles absorbent)

| Règle | Exigence vérifiable (seuils) | Où |
| --- | --- | --- |
| **H04 Chaque mot apprend quelque chose** (absorbe **G08**) | Un fait **une fois par page** ; une phrase de 40 caractères ou plus jamais deux fois (`phrase-double`, FAIL) ; un sous-titre ou une légende ne répète pas le titre du même écran ; au premier écran, la commune, le nom et le métier **une fois chacun**. Données administratives (BCE, TVA, date d'inscription, capacités) **jamais** en contenu : une garantie lisible, le détail au pied. Engagements interchangeables (« qualité », « écoute », « sérieux ») et promesses absentes des données (rappel, visite, délai, tour de fin de chantier) retirés. Aucun texte sur les photos ou l'origine du contenu (méta-discours). Un service porte **son nom exact, en forme courte constante** (`Service.court`) partout. Page service : au plus deux courts paragraphes en plus de la liste des travaux. | 01b (matière rédigée, formes courtes), socle (`sansRedite()`, `Service.court`), 06b, contrôle (`phrase-double` FAIL, `meta-discours`, `cliche-metier`), jury |
| **H05 Photos finies, nettes, servies à leur taille** (absorbe **G06**) | Toute photo affichée en grand (héros, bande, tête de page, vignette de service, état révélé par une interaction) montre un **ouvrage terminé et net** du cœur de métier (`nettete` d'`actifs.json`) ; jamais un chantier en cours ni des abords au héros d'un nouveau site (une photo de héros qui porte déjà le concept n'est pas remplacée de force). **Facteur d'agrandissement > 1,15 = FAIL** (`image-agrandie`, largeur réelle du fichier servi, cover compris) ; une vue floue à 480 px servis au plus ; **une même photo une fois par page** (`photo-repetee`, FAIL) ; galerie de chantier dans l'ordre des travaux, finissant sur l'ouvrage terminé. | 01c (netteté, définition, phase), cahier (`photo_ouverture`), socle (`Photo`, chargeur), construction (06), contrôle (FAIL) |
| **H06 Mise en page tenue** (absorbe **G09**) | Tous les blocs s'alignent sur la grille de l'en-tête (bord gauche du contenu = bord du logo, à 8 px près). Deux colonnes côte à côte ont un poids comparable (hauteurs à **un tiers** près, sinon la plus courte reçoit un bloc utile). **Aucun vide continu de plus de 120 px** au premier écran. Le héros tient **entier à 1440×900 et 1366×768** (titre, appel et image sans coupe). Le premier écran construit correspond à la maquette du cahier (même photo, même disposition) ; sous-titre sur sa ligne, appels sur leur rangée ; un panneau ne couvre jamais la partie de l'image qu'il commente. Une interaction ne fait jamais sauter la mise en page (CLS < 0,1). | construction (06 fin de phase 1 et 2 : captures 1440, 1366, 390), jury (07 : planche cahier / construit), 09b |
| **H07 Interactions ouvertes au repos, qui révèlent du neuf** (absorbe **G02**) | Un procédé qui révèle du contenu (accordéon, bascule, volet, bande) montre **un état ouvert au chargement** et fait apparaître une information **absente au repos**, prouvée par **deux captures** avant / après avec l'information nommée (`PREUVES.md`) ; information non nommable = **F1** (ou on retire l'interaction). Un effet signature se joue pendant que sa scène est **entière à l'écran** (1440×900 et 1366×768). Un élément non cliquable n'a jamais l'allure d'un bouton ; une commande a l'allure d'une commande (état actif, curseur, verbe). Sélecteur de besoin : avance seule toutes les 4 à 6 s (R4), arrêt au survol et au focus. | construction (06, garantie R4), jury (07 : preuve avant / après) |
| **H08 Listes, cartes et filtres pour 1, 2 ou N éléments** (absorbe **G11**, **G12**) | Page Services = **sommaire en deux écrans** à 1440×900 (photo, nom, une ligne, lien ; 4 colonnes dès 7 services). Filtres d'un registre **sur une ligne** (`filtres-multiligne`, FAIL ; ligne défilante sur mobile), **six options courtes au plus**, aux noms courts des services. Une carte porte **deux niveaux de texte au plus** et ne répète pas la page où elle se trouve. Toute rangée est prévue pour **1, 2 et N** éléments : ni colonne vide ni carte étirée ni commande inerte. Une séquence au défilement exige **3 vraies étapes**, chacune avec son image et une phrase d'au moins **15 mots**, sinon une rangée légendée (le socle bascule seul) ; visuel ≥ la moitié de la largeur à 1440 ; fin sur l'ouvrage fini. Galerie d'accueil : une pièce maîtresse et des vignettes plutôt qu'une grille uniforme. | socle (`services.astro`, registre, `RangeeRealisations`, `Sequence`), 05b, 06b, contrôle (`filtres-multiligne` FAIL, `filtres-options`), jury |
| **H09 Le mobile est conçu** (absorbe **G10**) | À 390 px : **en-tête sur une ligne, deux commandes au plus** (`entete-mobile-deux-lignes`, FAIL : ≤ 88 px, nom sur une ligne) ; le premier écran montre le titre, l'appel et le début des services ; **toute galerie de plus de trois éléments défile en ligne** (carte suivante visible) ; **aucune section de l'accueil au-delà de deux hauteurs d'écran** (`section-mobile-longue`, FAIL) ; la signature reste lisible (capture 390 du premier écran). | socle (`EnTete`, rangées, galerie de fiche), 05b, construction (06), contrôle (FAIL) |
| **H10 Échelle typographique mesurée sur chaque type de page** (absorbe **G03**) | **Titre principal ≥ 1,5 × plus grand titre de section**, mesuré dans le navigateur à 1440 et à 390, **sur l'accueil et sur chaque type de page intérieure** (Services, service, registre, réalisation, contact) : `echelle-titres`, FAIL. Un intertitre est toujours plus grand que le texte qu'il titre. Paragraphes de lecture ≥ 16 px ; listes, libellés et légendes peuvent rester à 14–15 px s'ils sont lisibles et contrastés ; **pas de taille minimale imposée aux noms de service** (décision G03). Police de caractère (mono, fantaisie) réservée aux étiquettes ; les titres longs restent dans la police de titre. Sans logo fourni, le nom est un logotype (graisse forte, ≥ 20 px), jamais le texte le plus faible de l'en-tête. Pas de soulignement permanent sur les titres cliquables (flèche et état de survol). | cahier (04 : `v3.echelle` par type de page), socle (`tokens.css`), construction, contrôle (`echelle-titres` FAIL, `paragraphe-sous-16px`) |
| **H11 Chaque appel mène à une action immédiate** (complète **G04**) | Le bouton principal mène à une page où l'on agit tout de suite : **formulaire et téléphone** (`appel-sans-action`, FAIL si la cible n'a ni l'un ni l'autre dans son contenu). Un appel a toujours **un titre, une phrase, un bouton au verbe clair et le téléphone** (composant `AppelFinal`) ; **rien après l'appel final d'une page**, sauf le pied. Un formulaire tient dans **un écran de bureau** (1440×900, facultatifs repliés). Un formulaire sur l'accueil reste permis (**G05 refusée**). | socle (`AppelFinal`, contact), 05b, 06b, contrôle (`appel-sans-action` FAIL), jury |

## G conservées telles quelles (retours EG v3)

| Règle | Exigence vérifiable (seuils) | Où |
| --- | --- | --- |
| **G04 Aucune section creuse ; déroulé propre au service** | Une section n'apparaît qu'avec un intertitre et au moins deux lignes de contenu utile (2 éléments de liste ou ~120 caractères) ; le socle masque d'office une section maigre (`lib/sections.ts`) ; `section-creuse` **FAIL**. Aucune version réduite d'un composant sans titre ni appel. **Un déroulé a des étapes propres au service ou au cas** (ce qui se passe réellement pour une extension, une toiture, une salle de bain), tirées de `services[].etapes` ; jamais un « Échange · Devis · Chantier » générique répété sur toutes les pages (`deroule-generique`, **FAIL**) ; sans matière propre, pas de déroulé : un bloc d'appel suffit. Page réalisation : le service au-dessus du titre, en grand, lié à sa page. Toute page service finit par un appel complet (H11). | socle (`Deroule.astro`, `services/[id]`, `realisations/[slug]`), 06b, contrôle (FAIL), jury |
| **G05 (refusée)** | Un formulaire sur l'accueil reste permis ; on n'impose pas de bloc d'appel court à la place. | — |
| **G07 Langage visuel sans ornement générique** | Le relief vient des plans de fond, du cadrage et des superpositions propres à la direction ; jamais d'ornement systématique sur toutes les vignettes (aplat décalé, ombre floue sur des cartes « au trait », double filet partout). Le motif signature sert en majeur une fois par page ; un même ornement sur plus de **3 blocs** est signalé (`motif-repete`, WARN à juger). On n'impose pas de tirer l'accent des photos. | cahier, construction (R8), jury, contrôle |
| **G13 Finitions** | Horaires sur une ligne (jours abrégés et heures). Flèche de lien en élément séparé ; un seul style par type de lien. Chaque gabarit sert sa propre 404, aux couleurs et au nom de l'entreprise : `404-sans-nom` teste une **vraie adresse inexistante** du gabarit sur le serveur local fidèle (H01) ; sans toucher à `vercel.json` (une 404 générique servie par Vercel se signale). | socle (`Horaires`, `.fleche`, `404.astro`), contrôle |
| **G14 Beauté et structure du premier écran** | Le jury juge explicitement la beauté et la structure du premier écran (composition, équilibre, hiérarchie, qualité de la photo, finition). Un héros jugé laid ou bancal est un **F1 design**, même si toutes les autres règles sont tenues ; sa correction refait la composition (structure), pas seulement des détails, en gardant palette, direction artistique et idée (H03). | jury (critique : `beaute_premier_ecran`, F1 calculé), révision (08), 09b |

Les détails que Benito a refusé de corriger sur les sites EG v3 (noms de service à 20 px de d08, listes de d10, en-tête
mobile de d08, horaires de d11, flèche de d12, photo du héros de d11) ne sont pas des contre-exemples : la règle vaut
pour les nouveaux sites, elle ne force pas à reprendre ces détails.

## R1 à R12 (retours EG v2)

| Règle | Exigence vérifiable | Où |
| --- | --- | --- |
| **R1 Services d'abord** | Dès les deux premiers écrans de l'accueil, les services (segments de la fiche, groupés en catégories du métier) ; le nom du service est le plus grand texte de son bloc, une ligne secondaire au plus ; chaque service mène à sa page ; la navigation contient « Services » ou son équivalent métier. Le concept (un cas, une matière, une coupe, un avant-après) ouvre ou illustre, puis retombe sur cette liste. Aucune entrée principale par matière, par cas unique ou par sous-segment. | cahier, socle (`Services.astro`), construction, contrôle (`accueil-liens-services`, `nav-sans-services`), jury (F1) |
| **R2 Hiérarchie stricte, peu de texte** | Par écran : 1 titre principal, ≤ 1 sous-titre, 1 CTA primaire + ≤ 1 secondaire. Premier écran à 1440×900 : ≤ 3 images, ≤ 2 niveaux de titre, un seul h1 par page. Proscrits : numéros de carte (01, 02…), compteurs décoratifs (« 5 types de travaux »), libellés descriptifs sur les vignettes, redites du nom de l'entreprise ou du dirigeant (une fois par écran). Corps ≥ 16 px, aucun texte < 14 px au premier écran hors pied KYW et mentions. Chaque phrase apprend quelque chose (H04). | cahier, construction, contrôle (`premier-ecran-*`, `h1-multiple`, `numeros-decoratifs`, `compteur-decoratif`), jury |
| **R3 Credo suggéré** | La signature s'exprime en majeur UNE fois (héros ou une section), puis en échos discrets (forme, cadrage, couleur, motif). Jamais un titre explicatif (« une matière à la fois ») ni une mécanique répétée sur chaque section. Un même procédé interactif sert au plus 2 fois par page. | cahier (`signature_majeure`, `echos`), construction, jury |
| **R4 Interaction justifiée** | Toute interaction révèle une information nouvelle (H07) ; un survol ou un clic qui ne fait que surligner est interdit. Pilotage au défilement : déclencheur et visuel visibles ensemble à 1440×900 ET 1366×768 (visuel collant à côté, ou déclencheurs posés sur le visuel). Sélecteurs de besoin : avance seule toutes les 4 à 6 s, arrêt au survol et au focus, désactivée en mouvement réduit. Un schéma interactif naît de la photo, zones actives posées sur le schéma. Une animation spectaculaire sert la lecture ou disparaît. | cahier (`interactions`), construction, jury (F1 si gratuite) |
| **R5 Séquences au défilement** | Progression d'un chantier : images superposées dans un cadre collant, une annotation par étape sur le côté (`Sequence.astro`, H08) ; jamais une grille 2×2 de phases. Déroulé : un flux lisible, CTA sur l'étape de premier échange (`Deroule.astro`), étapes propres au service ou au cas (G04). | socle, construction, jury |
| **R6 Pages intérieures structurées** | Sections distinctes (fond ou espacement marqué, intertitre explicite), lues de haut en bas. Réalisation : en-tête nom + service en grand avec lien vers la page service ; contexte en 2-3 phrases ; travaux réalisés ; galerie ordonnée ; réalisations liées ; appel final. Service : ce que c'est ; pour qui et quels projets ; déroulé ; réalisations liées ; FAQ si la matière existe ; appel final. Jamais deux colonnes de texte qui défilent l'une contre l'autre ; une colonne collante ne porte que service, lieu, CTA. | socle (`services/[id]`, `realisations/[slug]`), 06b, jury (F1) |
| **R7 Galeries lisibles** | À l'accueil : ligne défilante (scroll-snap, Précédent / Suivant) ou grille régulière de 3 à 6 réalisations (`RangeeRealisations.astro`) ; seul le nom du chantier est visible, service et commune en petit ; un registre complet a des colonnes nommées et un filtre par service sur une ligne (H08). | socle, construction, jury |
| **R8 Finition professionnelle** | Jamais « cru » : relief (plans de fond, alternance claire/foncée, matière, superpositions maîtrisées), sections visuellement distinctes, images bien cadrées, schémas de qualité professionnelle ou absents ; jamais de croquis tracé à la main sur une photo ni de pictogramme naïf ; chaque section aussi finie que le héros. | cahier, construction, jury (« site cru / amateur » = F1 design) |
| **R9 Coordonnées sur une ligne** | Téléphone, e-mail, adresse ne se coupent jamais au milieu (téléphone en `white-space: nowrap`, groupes accolés ; e-mail en `overflow-wrap` maîtrisé). | socle (`base.css`), contrôle (`tel-coupe`, **FAIL**, même en `--souple`) |
| **R10 Tout le métier** | Le héros et les réalisations mises en avant couvrent plusieurs segments ; aucun segment ne domine la page ni la collection ; un cas illustre, il ne remplace pas. | cahier (`segments_montres`), critique des directions, jury, collection |
| **R11 Aucun libellé mécanique** | Pas d'annotation technique sans valeur pour le client (« pignon bâché »), pas d'étiquette qui décrit l'image ; une légende dit ce que le visiteur gagne à savoir, sinon rien. | construction, jury |
| **R12 Test de lecture en 5 s** | Sur les captures, le jury répond : que fait l'entreprise ? quels sont ses services ? comment la contacter ? Une réponse qui demande un effort = F1 usabilité (calculé par le workflow). | jury (critique), collection |

## Garde-fous de méthode

Repris des runs v2 (consultants-gestion, entreprise-generale-v2) :
- **Jamais de méta-discours** (H04) : aucun texte sur l'origine des chiffres ou des photos (« chiffre déclaré par »,
  « sur son site », « d'après les photos », « N photos », « vérifiable sur KBO, consulté le … »), jamais `source` d'un
  chiffre affiché ; contrôle `meta-discours` (WARN à classer F0 s'il est confirmé ; grep `sur les photos\|les
  photos\|consulté` dans `src/`).
- **Études de cas sans formule de communiqué** (« a eu le plaisir », « est fier de ») : contrôle `formule-communique`.
- **Tout compteur se calcule sur ce que la page montre** (éléments rendus), jamais sur une source parallèle.
- **Objet collant seulement ≥ 900 px** ; tout texte SVG ≥ 12 px une fois l'échelle appliquée.
- Un bloc identique sur toutes les fiches (méthode, « nos atouts ») : une ligne commune au plus (et jamais le déroulé, G04).

Tirés des runs EG v3 (leçons `agents/lecons/portfolio-*.md`, amendements des jurys et revue complète) :
- **Aucune promesse absente des données** (H04) : « vous rappelle », « répondons sous 24 h », visite avant devis, tour
  de fin de chantier n'apparaissent que si `donnees.json` le dit ; grep `vous rappel\|recontact\|répondons` dans
  `dist/`. Textes écrits à la main (légendes, étapes, FAQ, « travaux réalisés ») : chaque phrase relue contre
  `realisations[]` et le `sujet` / `chantier` de la photo dans `actifs.json`.
- **Photos** (H05) : en `object-fit: cover`, le `sizes` se calcule sur la largeur peinte (max(largeur du cadre, hauteur
  du cadre × ratio du fichier)), plafonné à `largeur_max` ; une vue `floue` reste petite (480 px servis au plus) ;
  l'agrandissement se mesure sur la largeur réelle du fichier servi (`currentSrc`).
- **État actif à la position, pas à une bande d'IntersectionObserver** (séquence, panneau ou liste collante) ; deux
  objets collants côte à côte ont le même `top` et la même hauteur (une variable commune).
- **Soulignement réservé aux liens** ; une phrase de signature se marque par la couleur, la graisse ou un fond.
- **Mots coupés** : un titre trop long pour 360 px se règle par la taille (`min(…, Nvw)`), jamais par la coupure ;
  contrôle `mot-coupe`, à remesurer à 1024 et 390 après tout retrait d'image ou de colonne.
- **Habiller un composant commun** (H02) depuis la feuille du gabarit : le style scopé Astro gagne à spécificité égale
  (media queries comprises) ; doubler la classe ou préfixer par l'id de section, puis prouver la grandeur mesurée dans
  le navigateur, jamais par le code. Toute preuve de texte se fait sur `innerText` mesuré, pas sur le HTML de `dist/`.
- **Un composant commun se corrige dans le socle, puis se propage par script** (`scripts/propager-socle.mjs`, H02) ;
  un script d'injection vérifie que l'élément n'existe pas déjà (7 libellés pour le même bouton dans EG v3).
- **Preuve sur le build servi** (H01) : `scripts/build-site.mjs` écrit dans `dist/gabarits/` que servent les contrôles
  (`pnpm --dir … build` seul écrit dans le `dist/` du paquet : on contrôlerait l'ancien build) ; le serveur local
  (`scripts/serve-gabarit.sh`) sert la 404 du dossier pour une adresse inconnue, comme l'hébergement.
- **Formulaire** : l'envoi par brouillon d'e-mail (Préparer l'e-mail, Copier ma demande) est une garantie du socle pour
  une maquette statique ; jamais F0/F1, au plus F3 sur la clarté du message de succès.

Tirés du chantier anti-slop des restaurants (v5.1, `data/retours-antislop/REPONSE-KYWG.md`, `agents/lecons/anti-slop.md`) :
- **Nettoyer n'est pas refaire** : la passe anti-slop (06c) et toute révision gardent la DA protégée (palette du cahier,
  polices, mise en page, signature, `DECISIONS.md`) ; un élément que `ANTISLOP.md` déclare retiré n'est jamais remis ;
  les défauts distincts Impeccable (`scripts/impeccable-distincts.mjs`) ne remontent pas après une révision (08, 07b,
  finition). Impeccable à 0 n'exclut rien : il ne voit ni les boucles JS, ni les formulaires qui n'envoient rien, ni les
  tailles sous clamp() ; la passe par grep de `controle-gabarit.mjs` et les captures complètent.
- **Espaces insécables** : les textes portent des U+00A0 et U+202F (ou `&nbsp;`) avant « : ; ? ! » et entre nombre et
  unité ; un remplacement exact échoue en silence. Grep la ligne avant de la remplacer ; motifs en `[ \u00a0\u202f]` ;
  un script de remplacement s'arrête si le texte exact est absent.
- **Titre allongé par une réécriture** : il peut être rogné à 390 px sans débordement visible (overflow masqué,
  `scrollWidth` muet) ; le vérifier sur la capture 390 (ou mesurer le texte avec un Range) après chaque titre changé.
- **Règles de lien locales** (`.contact a`, `p a:hover`, `.entete a { color: inherit }`) écrasent `.btn` : les limiter à
  `a:not(.btn)`, puis mesurer hauteur et contraste des `a.btn`, survol compris.
- **SplitText** (masque par ligne en `overflow: hidden`) rogne les accents des capitales : vérifier chaque titre
  accentué en capture, padding-top sur la ligne.
- **Jamais « à confirmer » visible par le visiteur** (ni « à vérifier », « exemple », « illustratif » hors mention KYW) :
  une formulation neutre, ou le retrait ; la donnée manquante va dans `client/a-demander-au-client.md`.
- **En parallèle** : chaque agent travaille dans son propre dossier temporaire (`<scratchpad>/<slug>-<étiquette>/`) et sur
  son port (`PORT(id)`), suffixe ses captures et journaux par `<slug>-<id>`, et ne lance aucune commande git qui écrit.
