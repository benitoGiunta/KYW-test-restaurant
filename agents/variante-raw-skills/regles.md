<!-- Copie de rd/design-lot2/d5.md (harnais « D5 potentiel », retenu par le porteur le 27/12/2026 et passé en production sous le nom raw-skills). Dans la variante raw-skills : « D5 » = raw-skills ; la boîte à outils est dans outils.md (et non d4.md) ; les règles D1 ne s.appliquent pas. -->
# D5 potentiel : D4 + les 15 conclusions « Vers 9 »

Version **temporaire**, à évaluer par le porteur face à D3 et D4 (27/12/2026). Elle reprend D4 (`d4.md`) et y intègre **toutes** les conclusions de l'onglet « Vers 9 · D4 » de l'artefact R&D, sans arbitrage. Ces conclusions viennent d'une analyse des 12 sites D4 : note estimée 6,5 et 152 modifications pour atteindre 9 au jury.

Selon le résultat, le porteur gardera D5 tel quel, reviendra à D4, ou tranchera les conclusions une à une pour une autre D5.

Ce fichier remplace `d4.md` pour D5. Quand les deux divergent, **d5.md l'emporte**, et **le socle D5 prime aussi sur les règles D1** (contrôle D1 : mesure seulement).

Le point de départ reste la direction tirée d'un objet réel du lieu (D3, étape 1). Ce qui change : l'objet ne se contente plus d'inspirer la palette. Il devient le système graphique du site (R1).

## A. Socle D5 : obligatoire sur chaque site

Écris ces règles dans « Do's and Don'ts » du DESIGN.md **avant de coder**, puis contrôle-les (section C).

### Direction et composition
| n° | Règle | Contrôle |
|---|---|---|
| R1 | **L'objet directeur devient un système.** Le concept tient en une phrase tirée d'un fait du lieu. Il produit **au moins 3 composants nommés dans DESIGN.md** (masque d'image, cadre, séparateur, fond de titre, grille, transition…), réutilisés sur **chaque page**. Un site qui resterait valable pour un autre restaurant en changeant les textes est refusé. Un objet photographié doit être visible en entier. | Sur capture, l'objet est visible comme composant (et pas seulement en photo) dans au moins un écran de chaque page. |
| R2 | **Pas de charpente commune.** La séquence « héros nom géant + moitié photo / moitié texte → liste de plats à filets → bloc photo/texte → bande d'appel au numéro géant → pied en colonnes » est **interdite** telle quelle. Chaque page a une ouverture propre et au moins une section dont la forme n'existe nulle part ailleurs sur le site. Chaque accueil a une **scène pleine page** tirée de l'objet. Au plus 2 sections photo/texte par page, jamais 2 de suite. Une page qui ne fait que résumer les autres est fusionnée. | Liste des motifs de section par page (QA section-layout-systems), comparée entre les pages. |
| R3 | **Premier écran plein.** À 1440×900, aucune zone vide de plus de 200 px dans une colonne. Le héros remplit l'écran ou déborde volontairement. Le titre et l'image sont composés ensemble (chevauchement, surimpression), pas posés côte à côte. Aucune section ne laisse la moitié de sa largeur vide sans intention. | Mesure DOM des boîtes du premier écran + capture. Bloquant. |
| R4 | **Titre du héros dominant** (ancien S1). Le h1 est l'élément typographique le plus gros du premier écran. Il dit le nom ou une phrase « quoi + où » de 4 à 8 mots, jamais une copie du logo. Il fait au moins 88 px à 1440. | Taille calculée. |

### Image
| n° | Règle | Contrôle |
|---|---|---|
| R5 | **Photos classées, les meilleures en grand.** Classe toutes les photos par qualité **avant** la mise en page. La meilleure va au plus grand emplacement, et chaque photo écartée est justifiée dans DESIGN.md (table photo → emplacement). Affichage maximal = largeur source / 1,5, avec un srcset jusqu'à la largeur native. Les photos amateurs reçoivent un traitement commun (étalonnage, grain, duotone, recadrage serré) et restent en petit format. Jamais de filet autour d'une photo. Aucune photo en héros sur deux pages. | Script : naturalWidth ≥ 1,5 × largeur affichée en DPR 2. |
| R6 | **Le héros montre le produit ou le lieu** (remplace S4). Le premier écran de l'accueil montre le produit principal en couleur (une pizza pour une pizzeria) ou le lieu signature, avec la meilleure photo disponible. Jamais d'objet vide ni de photo floue en grand. | Capture. |
| R7 | **Sans photo : une stratégie assumée.** S'il n'y a aucune photo de plat ou du lieu, choisis et écris dans DESIGN.md une stratégie parmi trois : système typographique fort, illustration d'auteur (une seule technique, texture, scène composée) ou meilleure photo d'ambiance. **Jamais d'icône SVG en formes primitives agrandie en héros.** Au plus 6 pictos du même gabarit par site. | Capture + Impeccable (aucun `shape-assembled-illustration`). |

### Typographie, couleur, matière
| n° | Règle | Contrôle |
|---|---|---|
| R8 | **Deux voix typographiques.** Une voix d'affiche et une voix de lecture qui contrastent, justifiées par le logo ou l'enseigne réels. Pas deux sans-serif voisines. Aucun texte de contenu sous 15 px, contraste AA. Échelle à 5 niveaux au plus. Un effet d'échelle extrême (plus de 100 px) apparaît **une seule fois par page**, sans se répéter à l'identique d'une page à l'autre. Un prix n'est jamais plus grand que le nom du plat. | Styles calculés. |
| R9 | **Palette du lieu, peu d'aplats, de la matière** (remplace S2 et S3). L'accent et le fond d'au moins un bandeau viennent des photos (fichier noté dans DESIGN.md). Au plus 3 fonds de section et 1 accent. Les fonds alternent toujours (au moins 2 changements sur l'accueil, et au moins une section claire même en direction sombre). Au moins une **matière** tirée du lieu (grain, motif, texture, lumière). Les changements de section sont dessinés (forme, chevauchement), sans filet systématique. | Liste des fonds. |

### Mouvement
| n° | Règle | Contrôle |
|---|---|---|
| R10 | **Mouvement signé** (remplace S16). Chaque site livre : 1 séquence d'entrée, 1 révélation au défilement liée à l'objet, 1 interaction signature tirée du concept, et 1 transition de page **avec élément partagé** (`view-transition-name` sur le titre ou l'image de tête, 400 à 700 ms). Les survols changent au moins 2 propriétés (forme, et pas seulement couleur) sur **tous** les liens, pied compris. Tout est coupé sous `prefers-reduced-motion`. | getComputedStyle de chaque survol + capture image par image de la transition (aucune superposition illisible). |

### Carte et contenu
| n° | Règle | Contrôle |
|---|---|---|
| R11 | **La forme de la carte suit sa quantité** (remplace S9 et S10). **Moins de 15 lignes** : une seule composition (ardoise, offre du moment), sans sous-navigation. **Plus de 60 lignes** : familles repliables, filtre, sélection illustrée en tête, index collant aussi en mobile, moins de 6 000 px de hauteur mobile à l'ouverture. Entre les deux : grille régulière et navigation collante qui suit la lecture. Toujours 3 niveaux (vedette, signatures avec photo, reste) et des rubriques insécables (jamais de column-count sur la carte entière). « Prix sur place » une seule fois. Données normalisées : casse, œ, ponctuation, format fr-BE. | Capture pleine page à 1440 et 390, hauteur mobile. |
| R12 | **Tous les prix connus** (ancien S8). Chaque prix de donnees.json figure sur la ligne de son plat. | Comptage. |
| R13 | **Plats nommés sur l'accueil** (ancien S11). L'accueil nomme au moins 3 plats ou formules réels, avec leur prix quand il existe, sous une forme propre au concept. | Comptage. |
| R14 | **Ne jamais affirmer ce qui n'est pas sûr.** Un champ inconnu ou contradictoire de donnees.json ne devient jamais une affirmation : le composant (tableau horaire, pastille « aujourd'hui », statut) ne s'affiche que s'il a une vraie valeur, sinon une phrase client. Pour une saison ou une fermeture, prévois deux états, et l'état affiché dépend de la date de build. Un lieu fermé n'affiche jamais d'horaires actifs. Un exemple reste un exemple. Une donnée temporelle ne contredit jamais un appel à l'action. Rien de visible ne parle de « à confirmer », de « source » ou de méthode. | Relecture du texte rendu face à donnees.json. |
| R15 | **Chaque fait à un seul endroit** (remplace S12, S14 et le contenu de S17). Une information n'apparaît en entier qu'une fois par page, et chaque fait n'est développé qu'à un seul endroit du site. Horaires : un tableau seulement si les jours diffèrent, sinon une phrase. Le jour courant est mis en évidence uniquement s'il a une vraie valeur. Le tableau complet va sur la page infos, et le pied les résume en une ligne. Une frise demande au moins 3 dates réelles. Une citation unique se traite en grande citation. Heures, dates et prix au format fr-BE (9 h 30, 21,95 €). Les titres de section sont des phrases propres au lieu, jamais des reformulations de plat. Le texte rendu passe une relecture orthographique automatique. | Relecture. |

### Navigation et mobile
| n° | Règle | Contrôle |
|---|---|---|
| R16 | **Une action principale par écran, adaptée au métier** (remplace S5, S6 et S13). Le bouton principal est plein, dans la couleur d'accent, et reflète l'offre réelle (réserver, commander, appeler, offre du moment). Un seul appel à l'action principal par écran, et **le numéro de téléphone en très grand une seule fois sur tout le site**. Chaque page se termine par un appel propre à la page. L'en-tête est sticky et porte le **logo réel** s'il existe, sinon le nom en texte HTML. Le CTA est collant en mobile pour un restaurant de commande ou de livraison, et les conditions sont visibles là où l'on choisit. Les liens externes sont signalés. La page infos a un bloc d'accès visuel (plan stylisé). Les canaux réels (Instagram…) sont mis en avant. Le pied du restaurant reste complet (adresse, horaires en une ligne, téléphone, action, réseaux, pages) au-dessus du pied KYW, qui reste inchangé. | Capture. |
| R17 | **Héros mobile composé** (remplace S7). Il est composé à part, avec un object-position explicite. À 390×844 : marque, image et CTA principal dans le premier écran, aucun titre coupé au pli, rien de tronqué par accident. Les barres d'onglets montrent un indice de défilement. Préfère des carrousels aux grilles 2×2. Les commandes d'en-tête ont toutes le même style. | Capture 390×844 de chaque page. Bloquant. |
| R18 | **Pages intérieures sans détour** (ancien S15). À 1440×900, le h1 d'une page intérieure tient dans les 500 premiers pixels. | Position du h1. |

### Finition et contrôle
| n° | Règle | Contrôle |
|---|---|---|
| R19 | **Liste de livraison bloquante.** Le build échoue s'il manque l'un de ces éléments : og:* complet avec og:image 1200×630 composée, favicon + apple-touch-icon, canonical, JSON-LD Restaurant (+ Event pour une offre datée) avec seulement des champs sûrs, **404 de marque propre au site**. Polices auto-hébergées en woff2 sous-ensemble, préchargées, ≤ 60 Ko au total, jamais de CSS Google externe. Images en AVIF/WebP. | Script de contrôle sur dist/. |
| R20 | **Relecture visuelle composant par composant.** Après le build, fais des captures pleine page à 1440 et 390 de chaque page. Relis chaque tableau, grille, colonne, bouton et ornement au repos. Aucune image sous 200 px hors icônes, aucun bouton illisible, aucun tableau sans padding. Note la liste de contrôle dans le rapport. Deux tours de correction au plus. | Liste jointe au rapport. |
| R21 | **Aucune icône en caractère Unicode** (décision du porteur du 30/12/2026, approche 9.1). iOS affiche les flèches et symboles Unicode en emoji (↗ devient ↗️). Dans les boutons, liens, CTA, en-tête et pied : jamais de ↗ → ➜ ✓ ✔ ☎ ✉ ★, ni de `content: "\2197"` en CSS. Les flèches de CTA et le repère de lien externe restent autorisés, **sous forme d'icône SVG inline** (trait 1,5 à 2 px, `stroke="currentColor"`, `fill="none"`, ~0,8 em, `aria-hidden="true"`, alignée sur le texte), une seule source par site (composant), avec le texte masqué « (nouvel onglet) » pour un lien externe. | `grep -c` des glyphes sur dist/ = 0 ; capture iPhone 13 sans emoji. Bloquant. |
| R22 | **Images et mise en page robustes à la largeur** (décision du porteur du 30/12/2026, approche 9.1). Chaque image recadrée (`object-fit: cover`) a un `aspect-ratio` raisonnable et un `object-position` explicite qui garde le sujet visible à 390, 768 et 1280 px (jamais de gros plan accidentel). Aucun élément ne dépasse son conteneur ; pas de largeur calculée en JS sur `resize`/`innerWidth`/`visualViewport` ni en `vw` qui casse quand la fenêtre change ; les débordements se traitent sur un conteneur, jamais en masquant `overflow-x` sur `html`/`body` (iOS les révèle au dézoom). | À 390, 768 et 1280 px puis 390 → 800 → 390 px : `scrollWidth` = largeur, aucun élément au-delà du bord, captures des images recadrées. Bloquant. |

## B. Boîte à outils (inchangée, sauf O13)

Reprends la boîte de `d4.md` (O1 à O12) : choisis **3 à 6 outils** qui servent le concept, et note dans DESIGN.md (« Outils D5 ») les outils retenus et écartés, avec une raison pour chacun.

Deux changements par rapport à D4 :
- **O13 est retiré** : R16 limite le numéro géant à une seule apparition sur le site.
- **O8** : un statut ouvert/fermé n'apparaît que s'il respecte R14.

Les outils servent R1 : ils prennent la forme de l'objet directeur, pas celle d'un gabarit.

## C. Contrôle D5 (après le premier build)

1. Captures 1440×900 et 390×844 (premier écran et pleine page) de **chaque** page, plus l'accueil en reduced-motion.
2. Mesures par script (Playwright, Chromium préinstallé) :
   - boîtes du premier écran et vides (R3, R4) ;
   - naturalWidth / largeur affichée (R5) ;
   - tailles de texte et contrastes (R8) ;
   - fonds des sections (R9) ;
   - survols de tous les liens et images de la transition de page (R10) ;
   - hauteur de la carte en mobile (R11) ;
   - prix retrouvés (R12) ;
   - nombre d'apparitions du numéro en grand (R16) ;
   - premier écran mobile (R17) ;
   - balises, fichiers et poids des polices (R19) ;
   - glyphes Unicode d'icônes dans dist/ = 0 (R21) ;
   - largeurs 390, 768, 1280 et 390 → 800 → 390 px : débordements et recadrages (R22).
3. Tableau `R1…R22 → tenu / échec + preuve`, corrections, deux tours au plus. Le tableau va dans le rapport (`socle_d5`).
4. Relecture visuelle R20 jointe.
