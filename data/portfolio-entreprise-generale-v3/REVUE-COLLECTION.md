# Revue de la collection entreprise-generale-v3 (étape 8, 26/12/2026)

Verdict : **A_REVISER**. Les 15 gabarits sont en `escalade`. Notes strictes de 5,45 à 6,7 (médiane 6,4, seuil strict
7,2). Aucun gabarit n'est accepté. Chacun garde au moins 2 F0/F1 ouverts, et `finition_pro` est en défaut chez les
15. Depuis la barrière des héros du tour 2, les révisions ont fait converger les ouvertures (0 paire proche au tour 2,
13 aujourd'hui).

Preuves de cette revue : `revue-collection/planche-heros-bureau.png`, `planche-heros-mobile.png`, `heros.json`,
`planche-signatures.png` (une frame d'interaction signature par gabarit, tirée de `jury/p3/planches`). Scripts du
scratchpad, journaux `.logs/entreprise-generale-v3-revue-*.log` : débordements à 390 et 360 sur les 285 pages,
mots coupés à 1440, 1366, 1024, 768, 390 et 360, méta-discours, phrases communes. Pour les 15, le `controle.json`
de la passe p3 est plus récent que le dernier changement de `src/` et de `dist/` : aucune relance n'était nécessaire.
On compte 0 FAIL partout.

## 1. Diversité vue (planche des héros)

| Paire en vignette | Ce qui se confond | Qui bouge, et ce qui change |
| --- | --- | --- |
| d05, d06, d08, d11, d12 | Même photo d'ouverture `annexe-05` (annexe bardée de bois) sur 5 accueils, donc 5 accueils sur le chantier `annexe-bois-terrasse`. La règle 5 en permet 2. | Restent sur ce chantier d08 (son trait est dessiné sur cette photo) et d05. **d06** revient à `transformation-08` (cahier). **d11** revient à `annexe-07` (cahier). **d12** passe à la vue terminée de la grange (« Façade refermée », `batiment-en-pierre`, mais pas `transformation-02`, déjà au héros de d07). |
| d05 / d08 | Fond clair, même photo `annexe-05` en grand, titre à côté | **d05** prend une autre vue du même chantier (`annexe-01` ou `annexe-08`), autrement cadrée |
| d08 / d11 | Mono (T6) sur fond clair et même `annexe-05` | Réglé par le retour de **d11** à `annexe-07` et à son panneau kraft encadré |
| d01 / d04 | Même photo `neuf-01`, maison à baie cintrée. Le chantier `maison-brique-baie-cintree` ouvre 3 accueils (d01, d04, d10). | **d01** bouge : sa photo par défaut redevient celle du cahier (salle de bain sous toiture). d04 en est propriétaire au cahier. |
| d02 / d09 | Même structure : trois photos en rangée puis trois colonnes Construire, Rénover, Aménager | **d02** bouge : il revient à l'emboîtement de son cahier (un grand cadre `garage-piscine-05` qui contient ou ouvre les deux autres), au lieu de cadres juxtaposés |
| d01 / d13 | Fond sombre, liste à gauche, photo à droite (le script signale fond et accent proches) | Réglé par le changement de photo de d13 (voir ses corrections) |

Photo d'ouverture réelle (`heros.json`) comparée au cahier : **7 écarts**.
- d01 : `neuf-01` au lieu de `sanitaire-05`.
- d02 : `neuf-08` au lieu de `garage-piscine-05`.
- d03 : aucune photo au premier écran au lieu de `exterieur-07`.
- d06 : `annexe-05` au lieu de `transformation-08`.
- d11 : `annexe-05` au lieu de `annexe-07`.
- d12 : `annexe-05` au lieu de `terrasse-03`.
- d13 : `terrasse-03` alors que le cahier ne prévoit pas de photo.

Au tour 2, d06, d11, d12 et d13 étaient conformes : ces changements datent des révisions qui ont suivi les jurys.

## 2. Niveau

| Rang | Gabarit | Note stricte | Étalon | F0/F1 | F2 design/usab. |
| --- | --- | --- | --- | --- | --- |
| 1 | d13 | 6,70 | en dessous | 3 | 9 |
| 2 | d11 | 6,65 | en dessous | 4 | 7 |
| 3 | d06 | 6,60 | en dessous | 5 | 7 |
| 3 | d09 | 6,60 | proche | 3 | 4 |
| 5 | d03 | 6,55 | en dessous | 3 | 6 |
| 6 | d08 | 6,50 | en dessous | 3 | 8 |
| 7 | d15 | 6,45 | en dessous | 8 | 7 |
| 8 | d05 | 6,40 | en dessous | 2 | 5 |
| 9 | d02 | 6,35 | en dessous | 3 | 8 |
| 10 | d10 | 6,30 | en dessous | 4 | 7 |
| 11 | d04, d07, d12 | 6,20 | en dessous | 6 / 9 / 6 | 8 / 7 / 7 |
| 14 | d14 | 6,10 | proche | 7 | 5 |
| 15 | d01 | 5,45 | en dessous | 5 | 5 |

Aucun gabarit n'est à plus d'un point sous la médiane : d01 est à −0,95. Les 15 sont pourtant en `escalade` et 13 sont
« en dessous » de leur étalon. **Les 15 sont donc des cibles** : la règle « tout F0/F1 est une cible » l'emporte sur la
limite d'une moitié.

## 3. Couverture

Segments dans les cahiers :
- reno-globale : 10.
- extension : 13.
- neuf-sur-plan : 8.
- renov-energetique : 6.
- artisan-tous-travaux : 8.

Parcours principaux : V2 pour 8 gabarits, V5 pour 6. **Aucun gabarit n'étant accepté, aucun segment ni parcours
n'atteint les 2 gabarits acceptés.** Segments non démontrables (`cle-sur-porte`, `patrimoine-haut-de-gamme`) :
aucune mention dans `dist/gabarits/entreprise-generale-v3-*` (grep « clé sur porte », « haut de gamme »,
« villa d », « patrimoine » : 0).

## 4b. Règles v3 sur la collection

- **Tous les services partout (R1)** : `services_lies_accueil` vaut 6/6 chez les 15. Mesure au navigateur à
  1440 × 900 : les 6 noms de `donnees.json` sont présents sur les deux premiers écrans de chaque accueil (premier à
  y ≤ 804 px, dernier à y ≤ 1 582 px).
  - Le premier écran de d04 n'en montre que 2 : F1 (jury).
  - À 390, d14 n'en montre que 2 : F1 (jury).
  - À 768, 390 et 360, d01 les rend illisibles : F0 (jury, confirmé par script).
  - Aucune entrée principale par matière ou par cas. Le sélecteur de d14 démarre sur la salle de bain (voir d14).
- **Aucun segment dominant (R10)** :
  - Réalisations mises en avant : 6 ou 7 par accueil, tous segments présents. Sur les trois premières : extension
    13, neuf 12, réno 10, extérieurs 6, intérieur 4. Pas de domination.
  - Héros : le chantier `annexe-bois-terrasse` ouvre 5 accueils sur 15, soit un tiers de la collection, et
    `maison-brique-baie-cintree` en ouvre 3. C'est un **défaut de collection**, corrigé par les mouvements du § 1.
  - d13 tient sur un seul segment au héros (terrasse au repos, au mobile et pendant le questionnaire) : F1.
- **Test des 5 s sur la planche (R12)** : métier, services et contact se lisent sur 13 accueils.
  - d01 au mobile : services coupés en miettes (« CONSTR/UCTION »).
  - d14 : la phrase géante dit « salle de bain », les services sont en petites puces.
  - d01 et d14 : F1 usabilité, déjà portés par les jurys.
  - d05 et d15 n'ont pas les services au premier écran, mais leur chapô les énumère : réussi.
- **Finition (R8)** : côte à côte, les plus crus sont d10 (beige, filets, petite photo centrale, grands vides), d03
  (fond #e6e6e2, aucun accent mesuré, sections peu distinctes) et d02 (aplat turquoise à cernes noirs). F1 design
  pour chacun (voir leurs listes).
- **Méta-discours et formules de communiqué** : script de 18 motifs sur le texte visible des 285 pages (comptes de
  photos, « déclaré par », « sur son site », « d'après les photos », « même type », « a eu le plaisir », « est fier
  de », « source : », « non confirmé », « à confirmer », etc.). **0 occurrence.**

## 5. Honnêteté

- `controle.json` p3 : 0 FAIL sur les 15, aucun WARN `meta-discours` ni `formule-communique`. Les `cliche-metier`
  (47) sont des faits présents dans les données du client.
- Phrases de plus de 40 caractères identiques dans 3 gabarits ou plus : 61, hors `<title>`. Toutes viennent de
  `donnees.json` (inclus des services, légendes des réalisations, équipe, zone) ou de `exemples.json` (conseils,
  FAQ), plus les messages du formulaire du socle. Le socle du métier n'a pas de texte en dur répété hors données.
- Lecture humaine de 3 accueils (d06, d12, d14) : rien d'inventé. « 25 ans de métier » est conforme à
  `experience_annees: 25`. Le bloc des 5 engagements de d06 (« c'est une vocation ») est une donnée du client, mais
  aucune de ses phrases n'apprend quelque chose : F3.
- Débordement à 390 et 360 sur les 285 pages : **0** page. Mais le script des mots coupés trouve **41 coupures en
  plein mot** :
  - d01 : accueil à 768, 390 et 360 (H2 de 22 à 25 px).
  - d07 : accueil à 1024, et H1 de la fiche bâtiment en pierre (59 px).
  - d14 : 4 H1 de 59 à 72 px, à 1024 et 1440.
  - Cause : `overflow-wrap: break-word` sur `body` dans `gabarits/_socle-portfolio/src/styles/base.css`. Il coupe
    le mot au lieu de laisser déborder, si bien que le contrôle `scrollWidth` reste muet.
- **Données des réalisations (à opposer aux jurys)** : sur les 9 réalisations, seuls `titre`, `type`, `texte` et
  `photos` sont renseignés. `commune`, `annee`, `surface_m2`, `duree_mois`, `budget_fourchette`, `architecte` et
  `contrainte` sont null partout. Écrire une commune, une durée, une surface, un budget ou une « difficulté » dans
  une fiche = **F0 d'invention**. La correction « commune, durée » demandée par le jury de d14 n'est donc pas à
  appliquer telle quelle.

## 6. Galerie (`scripts/portfolio.mjs`)

- **Profils** : 15 phrases distinctes. `portfolio.mjs` (l. 109-115) fait un intertitre par profil, soit 15
  intertitres d'une carte. À regrouper en 4 profils dans `directions.json` :
  - « Montrer tous les métiers d'un coup d'œil » : d03, d06, d09, d12.
  - « Guider un projet précis » : d07, d10, d13, d14.
  - « Faire parler les chantiers » : d02, d05, d08, d15.
  - « Une présence nette et directe » : d01, d04, d11.
- **Libellés courts** (`fiche-metier.json`, affichés sous « Activités ») :
  - « Rénovation énergétique » promet ce que la fiche dit manquer (ni PEB, ni primes, ni châssis, une seule photo).
    Remplacer par « Toiture et isolation ».
  - « Rénovation lourde » n'est pas démontré (ni époque, ni coordination écrite). Remplacer par « Rénovation et
    transformations ».
  - « Petits travaux de rénovation » : remplacer par « Aménagements intérieurs », le service réel.
- **pitch_galerie** : les 15 sont lisibles. Celui de d02 (« Trois chantiers emboîtés ») ne sera vrai qu'après le
  retour à l'emboîtement.
- **photo_ouverture** : aligner le cahier et le rendu après les mouvements du § 1. d03 passe à `null`, puisque son
  héros est typographique. d12 et d13 prennent leur nouvelle photo.
- **apercu.png périmés** : d01 (186 min avant le dernier `src/`) et d09 (54 min). À régénérer avant la clôture.

## Corrections par gabarit (F0 et F1 ouverts, puis ce qu'ajoute la collection)

Les corrections marquées « socle » se font une fois (voir « Défauts communs »), puis on propage. Elles restent
listées ici pour que chaque gabarit soit vérifié.

**d01** (5,45)
- F0 usabilité : sous 900 px, la liste des services de l'accueil coupe les noms en plein mot (31 coupures, H2 de
  22 à 25 px ; `coupures.json`, `accueil-normal-pleine.jpg`). Passer à une colonne, titre pleine largeur,
  `overflow-wrap: normal` sur les titres.
- F1 design : fiches `annexe-brique-foncee` et `combles-amenages`, bloc « D'autres vues » : vignettes minuscules et
  disparates dans une bande vide. Grille à ratio unique ; une vue seule rejoint le héros.
- F1 design (collection) : la photo par défaut `neuf-01` est le héros de d04 (planche, paire d01/d04). Revenir à la
  photo du cahier, la salle de bain sous toiture (`sanitaire-05`, ou la couverture `sanitaire-08` retenue en 7b).
- F2 contenu (galerie) : régénérer `apercu.png`.

**d02** (6,35)
- F1 design : photos du héros rognées en bandeaux (`accueil-1366x768-haut.jpg`). Cadres en 3:2 ou 4:3, photos de face.
- F1 design (R8) : aplat turquoise, cernes noirs épais, double passe-partout. Fond blanc cassé ou anthracite,
  turquoise en accent, cerne retiré.
- F1 créativité (R4, diversité vue) : l'animation d'emboîtement n'apprend rien, et les cadres juxtaposés suivis de
  3 colonnes répètent d09. Revenir à un vrai emboîtement depuis un grand cadre `garage-piscine-05` (cahier) qui
  s'ouvre sur les services.

**d03** (6,55)
- F1 usabilité : à 390, le « + » part à droite, à côté de la flèche. Le coller au dernier mot ou faire de toute la
  ligne le déclencheur.
- F1 technique (socle) : « Préparer l'e-mail » n'envoie rien.
- F1 design (R8, planche) : fond #e6e6e2 sans accent ni relief, sections peu distinctes. Plan de fond pour la table
  des services, alternance claire et foncée.
- F3 contenu (galerie) : `photo_ouverture: null` dans `directions.json`.

**d04** (6,20)
- F0 technique : fiche `batiment-en-pierre` à 1440, « Rénovation et transformations » sur deux lignes qui se
  chevauchent. Interligne ≥ 1,15.
- F1 design : fiches `batiment-en-pierre` et `combles-amenages` sans photo au premier écran.
- F1 usabilité : 2 services sur 6 au premier écran à 1440, 1366 et 1280 (mesure : de y = 727 à y = 1 186). Photo
  réduite et trois familles en trois colonnes.

**d05** (6,40)
- F1 design : à 768, l'image des cartes ne couvre que ~70 % de la largeur (services toiture-facade, intérieur,
  rénovation, fiche salle de bain). `width: 100%`, `object-fit: cover` (socle `Photo.astro`).
- F1 design (R8) : flèches orphelines, vides entre les étapes, vignettes délavées.
- F2 design (collection) : même `annexe-05` que d08 sur fond clair. Prendre `annexe-01` ou `annexe-08`.

**d06** (6,60)
- F1 usabilité : à 390, 360 et 768, les six services sont listés deux fois (index du héros puis aplats). Garder les
  aplats seuls en mode empilé.
- F1 design : la vignette « Rénovation et transformations » est plus étroite que sa voisine. Largeur 100 %, ratio
  unique.
- F1 contenu : « Échange / Devis / Chantier » est identique sur chaque page service, et la page des abords parle de
  murs et de doublage. Écrire les étapes depuis `services.inclus` et `exemples.json`, sans délai ni démarche non
  confirmés.
- F1 design (collection) : la photo d'ouverture `annexe-05` est le 4e accueil sur ce chantier. Revenir à
  `transformation-08` (cahier).

**d07** (6,20)
- F0 design : mots coupés à 1024 : H2 « Construction », « Aménagements », « transformations » à l'accueil, H1
  « Transformation » (59 px) sur la fiche bâtiment en pierre (`coupures.json`). Deux colonnes ou une liste sous
  1366 px, `overflow-wrap: normal`.
- F0 technique : à 390 et 768, toucher la toiture aboutit à « Aménagements intérieurs » ou à « Extensions ». Le
  choix touché l'emporte sur le pilotage au défilement.
- F0 design : bande grise sous la photo de tête des fiches annexe-bois-terrasse, annexe-brique-foncee,
  garage-et-piscine et abords. Cadre calé sur le ratio de l'image.
- F1 usabilité : à 390 et 768, la coupe et la carte sont séparées par toute la liste. Ouvrir le détail dans la
  ligne active.
- F1 design : fiche `combles-amenages` sans photo de tête.
- F1 usabilité (R2) : « Demander un devis » deux fois à 150 px d'écart au premier écran ; « Nos services » au-dessus
  des six services.

**d08** (6,50)
- F1 design : héros dans cet ordre : titre, sous-titre, « Demander un devis » (primaire), « Voir les réalisations »
  (secondaire). Le déclencheur du trait devient une légende posée sur la photo.
- F1 contenu : « Pour quels travaux » se réduit à une liste (2 mots pour les extensions), et les mêmes 3 étapes
  reviennent partout. Un paragraphe propre par service, tiré de `services.inclus`.
- F1 design (R8) : rangées à moitié vides et rendu fil de fer (fiche bâtiment en pierre, service extensions).

**d09** (6,60)
- F1 technique : la photo de tête ne remplit pas son cadre (fiches bâtiment en pierre et combles, salle de bain à
  768). `object-fit: cover` ou source plus grande.
- F1 design : « Sous d'autres angles » en vignettes inégales, en escalier. Grille à ratio unique.
- F2 contenu (galerie) : régénérer `apercu.png`.

**d10** (6,30)
- F1 usabilité : après un clic sur le filtre du registre, la page défile et le filtre sort de l'écran. Barre de
  filtre collante avec le filtre actif et « Tout afficher ».
- F1 design (R8, le plus cru de la planche) : photo centrale < 1/4 de la largeur, grands vides, bande vide sous la
  bascule. Agrandir la photo, resserrer les rangées.
- F1 design : séquence du garage dans un cadre trop haut (bandes de ~75 px). Cadre au ratio de la photo.
- F1 usabilité (R2) : « Dehors » et « Dedans » écrits deux fois (têtes de colonne et boutons).

**d11** (6,65)
- F0 technique : à 390 et 360, « Par service » n'est suivi d'aucun filtre sur `/realisations/`. Afficher les
  filtres ou retirer l'intertitre.
- F1 technique : à 768, « Transformation d'un bâtiment » dépasse la carte (services rénovation et toiture-façade).
  Empiler image et titre.
- F1 usabilité (socle) : formulaire « il reste à l'envoyer ».
- F1 design (collection) : héros sur `annexe-05` en mono, jumeau de d08. Revenir à `annexe-07` (cahier).
- F1 design (R8) : photos verticales à bandes vides, cartes seules dans des bandes à moitié vides.

**d12** (6,20)
- F0 design : entre 900 et 1270 px, les titres de bande sortent de l'aplat (blanc sur baignoire et terrasse
  claires), y compris en mouvement réduit. Titre contraint à l'aplat.
- F1 usabilité : au bureau, « Façade refermée » reste grisée. Déclencher la 3e vue quand son texte entre.
- F1 design : le voile bleu couvre la moitié des photos de `/realisations/`. Le réduire à un bas de cartouche.
- F1 contenu : la rénovation est illustrée par des isolants nus, les extensions par des coques vides. Mettre les vues
  terminées en bande et en héros.
- F1 design (collection) : 5e accueil sur `annexe-05`. Ouvrir sur la grange refermée (`batiment-en-pierre`, autre
  vue que `transformation-02`) et mettre à jour `photo_ouverture`.

**d13** (6,70)
- F1 design et contenu (R10) : la photo de tête `terrasse-03` (absente du cahier) est floue et délavée, et 5
  réponses sur 7 la gardent au survol. Une photo nette par métier. Au repos, pas de terrasse : ni
  `terrasses-et-allees` (déjà d09), ni `annexe-05`. Choisir `combles-amenages` ou `abords-pierre-bleue`, qui
  n'ouvrent aucun accueil, ou garder un héros sans photo (cahier).
- F1 usabilité (R2) : barre de six segments avant toute réponse, sept choix de même poids sans appel primaire.
  Masquer la barre avant la première réponse et donner un appel primaire.

**d14** (6,10)
- F0 design : H1 coupés en plein mot (59 à 72 px) : services rénovation à 1440 et 1024, intérieur, extérieur et
  fiche bâtiment en pierre à 1024 (`coupures.json`). Corps fluide, `overflow-wrap: normal`.
- F1 usabilité (socle) : formulaire « il reste à l'envoyer ».
- F1 usabilité (R12) : la phrase de départ dit « salle de bain », les services sont en puces peu signalées, 2 sur 6
  à 390. Les six noms visiblement cliquables et compacts. La rotation démarre sur une situation large (maison ou
  annexe), pas sur la salle de bain.
- F1 contenu : fiches de 167 à 218 mots. N'ajouter que `type`, `texte`, les légendes de `actifs.json` et les inclus
  du service lié. **Commune, durée et difficulté sont null : les écrire serait un F0.**

**d15** (6,45)
- F0 contenu : sur la fiche Rénovation, « Dans le même service » affiche Combles aménagés (aménagement intérieur).
  Filtrer par `serviceDe()`, sinon masquer le bloc.
- F1 design : quand le bloc n'a qu'une carte, le titre flotte et la catégorie tombe (5 fiches). Reprendre la carte
  verticale.
- F1 design : maison-brique, annexe-bois-terrasse et annexe-brique-foncee sans photo de tête.
- F1 contenu : l'annexe finie (« Ouverte sur la terrasse ») est rangée sous « Avant les finitions ». La monter en tête.

## Défauts communs

1. **Convergence des ouvertures après la barrière.** Cause : une règle de rôle (08 révision). Les jurys demandent
   « une photo de bâti fini », et les réviseurs prennent la meilleure disponible (`annexe-05`) sans relancer
   `planche-heros.mjs` ni lire la matrice. Le tour 2 avait 0 paire proche, aujourd'hui il y en a 13. À ajouter au
   rôle 08 : `photo_ouverture` et `chantier_ouverture` du cahier sont opposables, et tout changement passe par la
   planche et la règle des 2 accueils par chantier.
2. **Mots coupés invisibles au contrôle** (d01, d07, d14 ; chevauchement chez d04). Cause : le socle commun,
   `overflow-wrap: break-word` sur `body` (`_socle-portfolio/src/styles/base.css`). Correctif unique :
   `h1, h2, h3, [class*=titre] { overflow-wrap: normal; hyphens: manual }`, plus une règle `mot-coupe`
   (`Range.getClientRects`) dans `controle-gabarit.mjs`.
3. **Fiches réalisation et cartes d'image mal finies** (d01, d04, d05, d06, d07, d09, d10, d11, d15) : photo de tête
   absente, image qui ne remplit pas son cadre, galerie secondaire disparate, bloc à une carte disloqué. C'est la
   principale cause du `finition_pro` en défaut chez les 15. Cause : le socle du métier (`realisations/[slug].astro`,
   `Photo.astro`, `RangeeRealisations.astro`) n'impose ni cadre à ratio fixe, ni image à 100 % en `cover`, ni photo
   terminée en tête, ni présentation large pour une carte seule. À corriger une fois, puis propager.
4. **Formulaire `mailto`** (« il reste à l'envoyer » sur les 15) : les jurys le classent F1 chez d03, d11 et d14,
   F2 chez d01. Décision unique à prendre par la session mère au socle commun (`Formulaire.astro`) : un envoi réel,
   ou une limite de maquette acceptée et classée F3 partout, avec « Copier le texte » et l'adresse affichée.
5. **Bloc identique sur toutes les pages service** (« Échange / Devis / Chantier », `Deroule.astro` et
   `exemples.json` ; d06, d08). Il enfreint le garde-fou v3 « une ligne commune au plus ». Cause : le socle du
   métier.
6. **Pages pauvres** : 10 à 16 pages par gabarit, fiches de 167 à 245 mots. Cause : les données. Seuls `type`,
   `texte` et `photos` sont renseignés, donc on comble avec les inclus du service et les légendes, jamais avec des
   champs null.
7. **Niveau** : médiane 6,4 pour un seuil de 7,2 ; `finition_pro` en défaut chez les 15 ; 4 à 9 F2 design ou
   usabilité par gabarit. Corriger d'abord les points 2 et 3 au socle, puis lancer les révisions par gabarit.

## Contrôle final (26/12/2026, après révision de collection et jury final 3)

Preuves : `heros/final/planche-heros-bureau.png`, `heros/final/planche-heros-mobile.png`, `heros/final/heros.json`
(15 héros, **8 paires proches** ; 13 à la revue, 0 au tour 2). Les `gabarits/…-dNN/jury/final3/controle.json` sont
postérieurs au dernier changement de `src/` : `"fail": []` chez les 15, WARN de 2 (d02, d15) à 32 (d12).
Les 15 verdicts `JURY-final3.md` restent `A_REVISER` (notes strictes sous 7,2) : la collection n'est pas acceptée.

### Vérifié (résolu)

| Paire de la revue | Constat | Preuve |
| --- | --- | --- |
| d05, d06, d11, d12 sur `annexe-05` | Les quatre l'ont quittée : d05 `exterieur-08`, d06 `transformation-08`, d11 `annexe-03`, d12 `neuf-01` | `heros.json`, champ `photo_ouverture` ; planche bureau |
| d05 / d08 | Photos, cadrages et mises en page différents | les deux planches |
| d08 / d11 | d11 en panneau crème encadré avec brique foncée, d08 sur annexe bois : distincts | les deux planches |
| d01 / d04 | d01 ouvre sur `annexe-02`, plus sur `neuf-01` | `heros.json` |
| d01 / d13 | Photos différentes, liste contre grille de choix ; plus signalée par le script | planche bureau |

d07 / d08 (« fond moyen et accent proches », signalé par le script) : pas de confusion à l'œil (axonométrie contre
photo annotée).

### Restant

1. **`annexe-05` / chantier `annexe-bois-terrasse` : 4 accueils** (d02, d08, d13, et la moitié droite de d15), règle
   des 2 toujours dépassée. `heros.json` : « d02 / d08 », « d02 / d13 », « d08 / d13 : même photo d'ouverture
   annexe-05 ». Le défaut a changé de gabarits (d02 et d13 l'ont prise).
2. **Chantier `maison-brique-baie-cintree` : 3 ouvertures** (d04, d10, d12, toutes `neuf-01`), plus un cadre de d09
   (`neuf-08`). `heros.json` : « d04 / d10 », « d04 / d12 », « d10 / d12 : même photo d'ouverture neuf-01 ».
3. **d01 / d14 : nouvelle paire**, même photo `annexe-02` (`heros.json`). Avec d11 (`annexe-03`), le chantier
   `annexe-brique-foncee` ouvre 3 accueils.
4. **d02 / d09 non résolue** : d02 montre de nouveau trois photos alignées sur trois colonnes Construire, Rénover,
   Aménager (planche bureau), comme d09. L'emboîtement a été retiré en révision finale 3 sur un F1 du jury
   (`gabarits/entreprise-generale-v3-d02/REVISION-final3.md`, lignes 8 à 15).
5. **Écarts à `directions.json` : 4** (7 à la revue) : d01 (`annexe-02` pour `sanitaire-05`), d02 (`annexe-05` pour
   `garage-piscine-05`), d10 (`neuf-01` pour `neuf-03`), d12 (`neuf-01` pour `terrasse-06`).
6. Observation, non signalée par la revue : d13 et d14 partagent une structure (fond sombre, titre et grille de choix
   de travaux à gauche, photo encadrée à droite) ; seules la couleur et la typo les séparent.

Cause commune des points 1 à 3 : les révisions finales choisissent la photo d'ouverture gabarit par gabarit. Il faut
une attribution unique des photos d'ouverture, décidée au niveau de la collection, et opposable aux jurys.
