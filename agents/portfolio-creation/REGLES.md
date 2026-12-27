# Règles de lecture en vigueur (v4, 27/12/2026) : R1 à R12, G01 à G14, opposables à chaque étape

Fichier unique des règles de l'agent (il remplace `REGLES-V3.md`). Deux sources :
- **R1 à R12** : retours de Benito sur les 15 gabarits d'`entreprise-generale-v2` (`data/retours-eg-v2/RETOURS.md`,
  25/12/2026). Inchangées en v4, sauf R5 (le déroulé est propre au service, voir G04).
- **G01 à G14** : retours de Benito sur `entreprise-generale-v3` (`data/retours-eg-v3/DECISIONS.md`, 27/12/2026) :
  règles G01–G04 et G06–G13 validées avec leurs nuances, **G05 refusée** (un formulaire sur l'accueil reste permis),
  G14 tirée du commentaire sur le héros de d10. Les 65 cas concrets : `data/retours-eg-v3/d*/modifs.json`.

Une direction, un gabarit ou une révision qui enfreint une règle est en défaut, quelle que soit sa note. Chaque règle
dit où elle se vérifie : **cahier** (04, 05, matrice), **socle** (05b, `gabarits/_socle-portfolio`), **construction**
(06, 06b), **contrôle** (`scripts/controle-gabarit.mjs`, règles dans `scripts/CONTROLES.md`), **jury** (07 et
critique), **révision** (08), **collection** (09, 09b). Référence positive : d07 « Maison en coupe » d'EG v2 (un concept
fort qui sert la présentation des services au lieu de la remplacer) ; bonnes mécaniques : le panneau de services
collant qui s'allume au défilement (d15) et le sélecteur de besoin (d14). Contre-exemples : d03 EG v2 (premier écran
confus), d11 EG v2 (texte redondant), d12 EG v2 (animation développée sur un site cru), d10 EG v3 (héros « moche, très
moche » : bonne palette, bonne idée, mauvaise structure).

## R1 à R12 (retours EG v2)

| Règle | Exigence vérifiable | Où |
| --- | --- | --- |
| **R1 Services d'abord** | Dès les deux premiers écrans de l'accueil, les services (segments de la fiche, groupés en catégories du métier) ; le nom du service est le plus grand texte de son bloc, une ligne secondaire au plus ; chaque service mène à sa page ; la navigation contient « Services » ou son équivalent métier. Le concept (un cas, une matière, une coupe, un avant-après) ouvre ou illustre, puis retombe sur cette liste. Aucune entrée principale par matière, par cas unique ou par sous-segment. | cahier, socle (`Services.astro`), construction, contrôle (`accueil-liens-services`, `nav-sans-services`), jury (F1) |
| **R2 Hiérarchie stricte, peu de texte** | Par écran : 1 titre principal, ≤ 1 sous-titre, 1 CTA primaire + ≤ 1 secondaire. Premier écran à 1440×900 : ≤ 3 images, ≤ 2 niveaux de titre, un seul h1 par page. Proscrits : numéros de carte (01, 02…), compteurs décoratifs (« 5 types de travaux »), libellés descriptifs sur les vignettes, redites du nom de l'entreprise ou du dirigeant (une fois par écran). Corps ≥ 16 px, aucun texte < 14 px au premier écran hors pied KYW et mentions. Chaque phrase apprend quelque chose. | cahier, construction, contrôle (`premier-ecran-*`, `h1-multiple`, `numeros-decoratifs`, `compteur-decoratif`), jury |
| **R3 Credo suggéré** | La signature s'exprime en majeur UNE fois (héros ou une section), puis en échos discrets (forme, cadrage, couleur, motif). Jamais un titre explicatif (« une matière à la fois ») ni une mécanique répétée sur chaque section. Un même procédé interactif sert au plus 2 fois par page. | cahier (`signature_majeure`, `echos`), construction, jury |
| **R4 Interaction justifiée** | Toute interaction révèle une information nouvelle (détail, comparaison, étape, prix, délai) ; un survol ou un clic qui ne fait que surligner est interdit. Pilotage au défilement : déclencheur et visuel visibles ensemble à 1440×900 ET 1366×768 (visuel collant à côté, ou déclencheurs posés sur le visuel), jamais une liste sous une image qui sort de l'écran. Sélecteurs de besoin : avance seule toutes les 4 à 6 s, arrêt au survol et au focus, désactivée en mouvement réduit. Un schéma interactif naît de la photo, zones actives posées sur le schéma. Une animation spectaculaire (dépliant, volet) sert la lecture ou disparaît. | cahier (`interactions`), construction, jury (F1 si gratuite) |
| **R5 Séquences au défilement** | Progression d'un chantier : images superposées dans un cadre collant, une annotation par étape sur le côté (`Sequence.astro`) ; jamais une grille 2×2 de phases. Déroulé : un flux lisible, CTA sur l'étape de premier échange (`Deroule.astro`), **étapes propres au service ou au cas (G04)**. | socle, construction, jury |
| **R6 Pages intérieures structurées** | Sections distinctes (fond ou espacement marqué, intertitre explicite), lues de haut en bas. Réalisation : en-tête nom + service en grand avec lien vers la page service ; contexte en 2-3 phrases ; travaux réalisés ; galerie ordonnée ; réalisations liées ; CTA. Service : ce que c'est ; pour qui et quels projets ; déroulé ; réalisations liées ; FAQ si la matière existe ; CTA. Jamais deux colonnes de texte qui défilent l'une contre l'autre ; une colonne collante ne porte que service, lieu, CTA. Pas de page « photos partout, presque pas de texte ». | socle (`services/[id]`, `realisations/[slug]`), 06b, jury (F1) |
| **R7 Galeries lisibles** | À l'accueil : ligne défilante (scroll-snap, Précédent / Suivant) ou grille régulière de 3 à 6 réalisations (`RangeeRealisations.astro`) ; seul le nom du chantier est visible, service et commune en petit ; galerie au rythme soigné (tailles alternées, cadrages cohérents) ; un registre complet a des colonnes nommées et un tri ou filtre par service. | socle, construction, jury |
| **R8 Finition professionnelle** | Jamais « cru » : relief (plans de fond, alternance claire/foncée, matière, ombres ou superpositions maîtrisées), sections visuellement distinctes, images bien cadrées, schémas de qualité professionnelle (traits réguliers, échelle cohérente, typographie soignée) ou absents ; jamais de croquis tracé à la main sur une photo ni de pictogramme naïf ; chaque section aussi finie que le héros. | cahier, construction, jury (« site cru / amateur » = F1 design) |
| **R9 Coordonnées sur une ligne** | Téléphone, e-mail, adresse ne se coupent jamais au milieu (téléphone en `white-space: nowrap`, groupes accolés, jamais en grille de groupes ; e-mail en `overflow-wrap` maîtrisé). | socle (`base.css`), contrôle (`tel-coupe`, **FAIL**) |
| **R10 Tout le métier** | Le héros et les réalisations mises en avant couvrent plusieurs segments ; aucun segment ne domine la page ni la collection ; un cas illustre, il ne remplace pas. | cahier (`segments_montres`), critique des directions, jury, collection |
| **R11 Aucun libellé mécanique** | Pas d'annotation technique sans valeur pour le client (« pignon bâché »), pas d'étiquette qui décrit l'image ; une légende dit ce que le visiteur gagne à savoir, sinon rien. | construction, jury |
| **R12 Test de lecture en 5 s** | Sur les captures, le jury répond : que fait l'entreprise ? quels sont ses services ? comment la contacter ? Une réponse qui demande un effort = F1 usabilité (calculé par le workflow). | jury (critique), collection |

## G01 à G14 (retours EG v3, v4)

| Règle | Exigence vérifiable (seuils) | Où |
| --- | --- | --- |
| **G01 Signature visible, jamais perdue** | L'idée du site se lit au premier écran sans aucune action, sur une capture fixe à 1440×900 comme à 390. Le cahier nomme l'endroit de l'accueil où elle s'exprime en grand, au bureau et sur mobile (`v3.signature.premier_ecran {bureau, mobile}`). Une révision qui retire un procédé (schéma, épinglage) porte l'idée par un autre moyen visible ; elle ne supprime jamais la signature majeure pour régler un défaut de lisibilité : elle la recompose. Signature perdue ou cachée derrière un clic = **F1**. | cahier (04, 05, matrice `v4_G01`), jury (07 : accueil construit contre maquette du cahier), révision (08) |
| **G02 Interaction prouvée** | Pour chaque interaction (bascule, survol, bande qui s'agrandit, sélecteur), deux captures avant / après et l'information apparue nommée. Information non nommable = **F1** : l'interaction révèle un contenu caché au repos, ou on la retire. Une commande en a l'allure : état actif, curseur, verbe ; jamais l'allure d'un titre. | construction (06, garantie R4), jury (07 : preuve avant / après dans `PREUVES.md`) |
| **G03 Échelle franche, vraie marque** | Titre principal ≥ **1,5 ×** titre de section, à 1440 et à 390 ; chaque niveau nettement plus grand que le suivant. Paragraphes de lecture ≥ **16 px** ; listes, libellés et légendes peuvent rester à 14–15 px s'ils sont lisibles et contrastés ; **pas de taille minimale imposée aux noms de service**. Police de caractère (mono, fantaisie) réservée aux petites étiquettes. Sans logo fourni, le nom est composé en logotype (graisse forte, ≥ 20 px), jamais le texte le plus faible de l'en-tête. Titre cliquable non souligné en permanence : flèche et état de survol. | cahier (04 : `v3.echelle` ; matrice `v4_G03`), socle (`tokens.css`), construction, contrôle (`echelle-titres`, `paragraphe-sous-16px`) |
| **G04 Aucune section creuse ; déroulé propre au service** | Une section n'apparaît qu'avec un intertitre et au moins deux lignes de contenu utile (2 éléments de liste ou ~120 caractères) ; le socle masque d'office une section maigre (`lib/sections.ts`). Aucune version réduite d'un composant sans titre ni appel (le déroulé « en une ligne » est supprimé). **Un déroulé a des étapes propres au service ou au cas** (ce qui se passe réellement pour une extension, une toiture, une salle de bain), tirées de ses données (`services[].etapes`) ; jamais un « Échange · Devis · Chantier » générique répété sur toutes les pages ; sans matière propre, pas de déroulé : un bloc d'appel suffit. Page réalisation : le service au-dessus du titre, en grand, lié à sa page. Toute page service finit par un appel complet : titre propre au service, une phrase, un bouton, le téléphone. | socle (`Deroule.astro`, `services/[id]`, `realisations/[slug]`), 06b, contrôle (`section-creuse`, `deroule-generique`), jury |
| **G05 (refusée)** | Un formulaire sur l'accueil reste permis ; on n'impose pas de bloc d'appel court à la place. | — |
| **G06 Photos de qualité** | Le héros d'un nouveau site montre une réalisation terminée, bien éclairée, du cœur de métier, jamais un chantier en cours ni des abords (la règle ne force pas à remplacer une photo de héros qui porte déjà le concept). Netteté et définition de chaque photo dans `actifs.json` ; une photo floue n'est jamais affichée en grand (480 px servis au plus) ; aucune image affichée plus grande que son fichier (facteur > 1,15 signalé, cover compris) ; une même photo une fois par page ; galerie de chantier dans l'ordre des phases. | 01c, cahier (04, matrice `photo_ouverture`), socle (`Photo.astro`, chargeur), construction, contrôle (`image-agrandie`, `photo-repetee`) |
| **G07 Langage visuel sans ornement générique** | Le relief vient des plans de fond, du cadrage et des superpositions propres à la direction ; jamais d'ornement systématique sur toutes les vignettes (aplat décalé derrière chaque photo, ombre floue sur des cartes « au trait », double filet sur tous les blocs). Le motif signature sert en majeur une fois par page ; un même ornement sur plus de **3 blocs** est signalé. On n'impose pas de tirer l'accent des photos. | cahier, construction (R8 précisée), jury, contrôle (`motif-repete`) |
| **G08 Chaque fait une fois, en bénéfice client** | Sur une page, aucune phrase ni aucun fait répété (récit, étapes, travaux dédoublonnés ; `sansRedite()` du socle). Données administratives (BCE, TVA, capacités) jamais en bloc dans le corps : une garantie lisible, le détail au pied. Bloc d'engagements interchangeable : remplacé par des faits propres au client, ou retiré. Une légende ou un sous-titre ne répète jamais un titre du même écran. Page service : au plus deux courts paragraphes en plus de la liste des travaux. | 01b, socle, 06b, contrôle (`phrase-double`), jury |
| **G09 Premier écran conforme et équilibré** | Le premier écran construit correspond à la maquette du cahier (même photo, même disposition) : le jury place les deux captures côte à côte. Colonnes équilibrées avec le contenu réel (une colonne plus courte d'un tiers reçoit un bloc utile). Sous-titre sur sa ligne, appels sur leur rangée. Un panneau d'information ne couvre jamais la partie de l'image qu'il commente. Sur mobile : titre, appel et début de la liste des services. | construction (06, fin de phase 1), jury (07), planche des héros (09b) |
| **G10 Mobile** | À 390 px, en-tête sur une ligne : le nom sans retour à la ligne et au plus deux commandes (Appeler, Menu). Galerie de plus de trois éléments : ligne défilante, carte suivante visible. Aucune section de l'accueil au-delà de deux hauteurs d'écran. | socle (`EnTete.astro`), construction, contrôle (`entete-mobile-deux-lignes`, `section-mobile-longue`) |
| **G11 Pages listes lisibles** | Page Services = sommaire : tous les services en deux écrans au plus, une carte chacun (photo, nom, une ligne, lien). Registre des réalisations : filtres au-dessus de la grille, au plus 6 options sur une ligne, sans barre qui répète l'état du filtre. Une carte porte deux niveaux de texte au plus. Une grille suit le nombre d'éléments, sans colonne vide. Galerie d'accueil : une pièce maîtresse et des vignettes plutôt qu'une grille uniforme. | socle (`services.astro`, `RangeeRealisations`, registre), 06b, jury |
| **G12 Séquences qui méritent leur place** | Une séquence au défilement exige au moins **3 étapes**, chacune avec son image et une phrase d'au moins **15 mots** ; sinon une rangée de photos légendées (le socle bascule seul). Visuel ≥ la moitié de la largeur à 1440. Échelle de la direction ; fin sur l'ouvrage fini. | socle (`Sequence.astro`), construction, jury |
| **G13 Finitions** | Horaires sur une ligne (jours abrégés et heures), jamais en grille étirée. Flèche de lien en élément séparé ; un seul style par type de lien. Chaque gabarit sert sa propre 404, aux couleurs et au nom de l'entreprise (sans toucher à `vercel.json` : une 404 générique servie par Vercel pour un sous-dossier se signale, ne se contourne pas). | socle (`Horaires.astro`, `base.css` `.fleche`, `404.astro`), contrôle (`404-sans-nom`) |
| **G14 Beauté et structure du premier écran** | Le jury juge explicitement la beauté et la structure du premier écran (composition, équilibre, hiérarchie, qualité de la photo, finition). Un héros jugé laid ou bancal est un **F1 design**, même si toutes les autres règles sont tenues ; sa correction refait la composition (structure), pas seulement des détails, en gardant palette, direction artistique et idée. | jury (critique : grille `beaute_premier_ecran`, F1 calculé), révision (08), collection (09b) |

Les détails que Benito a refusé de corriger sur les sites EG v3 (noms de service à 20 px de d08, listes de d10, en-tête
mobile de d08, horaires de d11, flèche de d12, photo du héros de d11) ne sont pas des contre-exemples : la règle vaut
pour les nouveaux sites, elle ne force pas à reprendre ces détails.


## Garde-fous de méthode

Repris des runs v2 (consultants-gestion, entreprise-generale-v2) :
- **Jamais de méta-discours** : aucun texte sur l'origine des chiffres ou des photos (« chiffre déclaré par », « sur son
  site », « d'après les photos », « N photos », « sur les photos du chantier », « vérifiable sur KBO, consulté le … »),
  jamais `source` d'un chiffre affiché ; contrôle `meta-discours` (WARN à classer F0 s'il est confirmé ; il ne voit pas
  tout : grep `sur les photos\|les photos\|consulté` dans `src/`).
- **Études de cas sans formule de communiqué** (« a eu le plaisir », « est fier de ») : contrôle `formule-communique`.
- **Tout compteur se calcule sur ce que la page montre** (éléments rendus), jamais sur une source parallèle.
- **Objet collant seulement ≥ 900 px** ; tout texte SVG ≥ 12 px une fois l'échelle appliquée.
- Un bloc identique sur toutes les fiches (méthode, « nos atouts ») : une ligne commune au plus (et jamais le déroulé, G04).

Tirés des runs EG v3 (leçons `agents/lecons/portfolio-*.md` et amendements des jurys, intégrés en v4) :
- **Aucune promesse absente des données** : « vous rappelle », « répondons sous 24 h », visite avant devis, tour de fin
  de chantier n'apparaissent que si `donnees.json` le dit ; grep `vous rappel\|recontact\|répondons` dans `dist/`.
  Textes écrits à la main (légendes, étapes, FAQ, « travaux réalisés ») : chaque phrase relue contre `realisations[]`
  et le `sujet` / `chantier` de la photo dans `actifs.json` (une « histoire » non tirée des données est une invention).
- **Photos** : en `object-fit: cover`, le `sizes` se calcule sur la largeur peinte (max(largeur du cadre, hauteur du
  cadre × ratio du fichier)), plafonné à `largeur_max` ; une vue `floue` reste petite (480 px servis au plus) et n'est
  jamais posée seule au milieu d'un passe-partout vide ; l'agrandissement se mesure sur la largeur réelle du fichier
  servi (`currentSrc`), pas sur `naturalWidth` (corrigé par la densité du srcset). Le chargeur v4 garde `nettete` et
  `hauteur_source` ; un gabarit d'avant v4 les relit dans `actifs.json` brut.
- **État actif à la position, pas à une bande d'IntersectionObserver** (séquence, panneau ou liste collante, ligne
  « au milieu ») : un saut de défilement (ancre, clavier, capture) traverse une bande étroite sans la déclencher. Deux
  objets collants côte à côte ont le même `top` et la même hauteur (une variable commune).
- **Soulignement réservé aux liens** ; une phrase de signature se marque par la couleur, la graisse ou un fond.
- **Mots coupés** : un titre trop long pour 360 px se règle par la taille (`min(…, Nvw)`), jamais par la coupure
  (`overflow-wrap: anywhere` seulement pour e-mails, téléphones et URL) ; contrôle `mot-coupe`, à remesurer à 1024 et
  390 après tout retrait d'image ou de colonne.
- **Restyler un composant du socle** depuis la feuille du gabarit : le style scopé Astro gagne à spécificité égale
  (media queries comprises) ; doubler la classe ou préfixer par l'id de section, puis prouver la grandeur mesurée dans
  le navigateur, jamais par le code. Toute preuve de texte se fait sur `innerText` mesuré, pas sur le HTML de `dist/`.
- **Un composant commun se corrige dans le socle, puis se recopie** ; un script d'injection de gabarit vérifie que
  l'élément n'existe pas déjà (7 libellés pour le même bouton dans EG v3).
- **Build** : `scripts/build-site.mjs` écrit dans `dist/gabarits/` que servent les contrôles ; `pnpm --dir … build`
  seul écrit dans le `dist/` du paquet (on contrôlerait l'ancien build). Nom de journal q.sh avec l'id du gabarit.
- **Formulaire** : l'envoi par brouillon d'e-mail (Préparer l'e-mail, Copier ma demande) est une garantie du socle pour
  une maquette statique ; jamais F0/F1, au plus F3 sur la clarté du message de succès.
