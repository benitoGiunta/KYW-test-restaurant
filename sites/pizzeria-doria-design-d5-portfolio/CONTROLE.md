# Contrôle D5 : Pizzeria Doria (section C de d5.md)

Build local servi par `serve.mjs` (jury). Captures 1440 × 900 et 390 × 844 (premier écran et pleine page) des 5 pages, accueil en reduced-motion, carte sans JS, transition de page image par image. Mesures par script Playwright jetable (hors dépôt) et `controle/livraison.mjs` (R19).

## Tableau R1 à R20 (après 2 tours de correction)

| R | Tenu ? | Preuve |
|---|---|---|
| R1 | tenu | Concept en une phrase (DESIGN.md). 6 composants nommés ; mur de casiers visible dans un écran de chaque page : scène (accueil), barre d'index (carte), bloc d'ouverture (maison), grille des jours (infos), mur vide (404) ; joint de casiers sur chaque page ; casier ouvert sur accueil, carte, maison, infos. |
| R2 | tenu | Motifs par page (plan de sections ci-dessous) : aucune forme partagée hors appel de fin ; scène pleine page sur l'accueil ; 2 sections photo/texte au plus (maison), séparées par la citation. |
| R3 | tenu | 1440 × 900 : le mur remplit l'écran, le h1 (y 128 à 453) passe sur la porte du casier ouvert ; aucune colonne vide (le motif couvre tout). |
| R4 | tenu | h1 « Pizzeria Doria » 181 px, plus gros texte du premier écran. |
| R5 | tenu | Classement et table dans DESIGN.md ; affichage ≤ natif / 1,5 : salle 380 px (640), friture 620 px (1 440), bouchons 420 px (1 800), carpaccio 200 px (921), plan 608 px (960) ; srcset jusqu'à la largeur native ; traitement commun ; aucune photo en héros sur deux pages ; aucun filet autour d'une photo (retrait intérieur de casier). |
| R6 | tenu | Premier écran de l'accueil : la salle des coffres (lieu signature), meilleure photo du dossier. Aucune photo de pizza du restaurant n'existe. |
| R7 | tenu | Stratégie typographique écrite ; aucune icône agrandie ; 0 pictogramme répété ; Impeccable : aucun `shape-assembled-illustration`. |
| R8 | tenu | Archivo étendue / Source Serif 4 ; aucun texte de contenu sous 15 px (flèches ↗ exclues) ; 5 niveaux ; un effet > 100 px par page, différent : h1 (accueil), « Maradona » (carte), h1 (maison), téléphone (infos) ; prix toujours plus petits que les noms. |
| R9 | tenu | Fonds : tôle, graphite, bois (+ accent brique pour l'action) ; accueil : tôle → graphite → bois → tôle (3 changements) ; matière : acier brossé et mur de casiers ; changements dessinés par le joint de casiers. |
| R10 | tenu | Entrée (lumière sur le mur, porte qui s'ouvre, nom qui glisse) ; tiroirs qui sortent au défilement (`view()`) ; tiroirs de la carte (boutons qui tournent) ; `view-transition-name: titre`, 520 ms, fondus décalés (aucune superposition illisible sur les images de transition) ; survols à 2 propriétés sur tous les liens du site (le seul lien à 0 changement est celui du pied KYW, non modifiable) ; tout coupé en reduced-motion. |
| R11 | tenu | 181 lignes : 12 familles repliables, filtre, sélection en tête (vedette + 3 signatures dont une avec photo), index collant en mobile avec indice de défilement ; hauteur mobile à l'ouverture 4 210 px ; rubriques insécables (grille, pas de column-count) ; libellés normalisés. |
| R12 | tenu | 181 prix sur 181 retrouvés dans le HTML de la carte, sur la ligne de leur plat. |
| R13 | tenu | Accueil : Margherita 9,50 €, Doria 15,00 €, Lasagna maison 17,00 €, Tiramisu maison 6,00 € (tiroirs), plus les cornets et paninis. |
| R14 | tenu | Suggestions de novembre 2026 affichées seulement en novembre 2026 (build du 27/12 : masquées) ; pas de statut ouvert/fermé ; jour courant seulement mis en évidence ; offre à emporter dite sans le détail contradictoire ; aucune mention de méthode. |
| R15 | tenu | Tableau des horaires seulement sur infos, une ligne dans le pied ; adresse en entier une fois par page hors pied ; pas de frise ; une citation par page ; fr-BE (12 h à 13 h 30, 9,50 €) ; titres propres au lieu. |
| R16 | tenu | Un bouton plein brique par écran ; téléphone en très grand une seule fois (infos) ; appel de fin propre à chaque page ; en-tête sticky avec le logo réel ; liens externes signalés (↗ + « nouvel onglet ») ; plan stylisé (OpenStreetMap en duotone) ; Facebook et Tripadvisor sur infos et dans le pied ; pied complet au-dessus du pied KYW inchangé. |
| R17 | tenu | 390 × 844 : logo, h1, photo (object-position 50 % 62 %) et bouton d'appel dans le premier écran ; aucun débordement horizontal ; index défilant avec dégradé d'indice ; commandes d'en-tête au même style. |
| R18 | tenu | h1 des pages intérieures : bas à 272 px (carte), 439 px (maison), 264 px (infos). |
| R19 | tenu | `node controle/livraison.mjs` : OK (og:* + og.png 1 200 × 630 composée, favicon, apple-touch-icon, canonical, JSON-LD Restaurant, 404, polices 52,6 Ko woff2 préchargées, AVIF/WebP). |
| R20 | tenu | Relecture ci-dessous, deux tours. |

## Plan de sections (section-layout-systems) et motifs rendus

| Page | Section → forme du contenu → motif |
|---|---|
| Accueil | Ouverture → lieu → **scène pleine page** (mur + casier ouvert) · Plats → 4 plats → **tiroirs tirés du mur** · Avis → une phrase → **grande citation sur bois** · Midis → prix groupés → **registre à deux colonnes** · Fin → action → appel |
| Carte | Ouverture → titre + mode d'emploi → **en-tête typographique** · Navigation → 12 familles → **barre collante filtre + index de plaques** · Sélection → 1 vedette + 3 → **vedette en affiche + casiers signatures** · Carte → 181 lignes → **tiroirs repliables à 2 colonnes** · Fin → appel |
| Maison | Ouverture → titre + objet → **h1 en affiche + mur** · Histoire → 2 dates → **bordereau de deux dépôts** · Cuisine → photo + produits → **dossier photo/texte** · Avis → **grande citation** · Cave → photo + boissons → **dossier inversé** · Fin → appel |
| Infos | Ouverture → adresse + téléphone → **plaque du téléphone géant** · Horaires → 7 jours irréguliers → **grille de jours en casiers** · Accès → plan → **casier ouvert du plan + liens** · Fin → appel à emporter |
| 404 | **mur vide + casier** |

Aucun motif trois fois de suite ; aucune rangée de cartes identiques.

## QA photo (design-imagery-photography)
Ratios rendus : 4:5 (salle, bouchons), 3:2 (friture, carpaccio), 8:5 (plan). Point focal : la table de la salle reste visible à 390 (object-position 50 % 62 %) et à 1440. Aucun texte posé sur une photo. Aucune image agrandie (voir R5).

## Relecture visuelle R20 (composant par composant, 1440 et 390)
Tour 1 : fond des sections sombres écrasé par `background` (motif du mur absent) → `background-color` ; photo des bouchons à largeur nulle (grille + justify-self) → largeur 100 % ; plaques de dates illisibles sur le bordereau (couleur héritée) → sélecteur corrigé ; citations sur une colonne étroite avec la moitié droite vide → largeur 26 em ; carte signature avec photo : texte écrasé → photo sur deux rangées ; débordement horizontal à 390 (vedette, téléphone) → `minmax(0, 1fr)` et tailles minimales réduites ; textes à 13 px (jours, index) → 15 px ; photo du héros mobile sous 200 px → 60 vw ; transition de page : titre superposé à la nouvelle page → fondus décalés, en-tête figé.
Tour 2 : adresse en double sur infos (h1) et maison (plaque) → h1 et plaque reformulés ; h3 trop proches du corps (carte, infos) → 24 px ; descriptions trop longues ; tirets cadratins des horaires → « à ».
Restant : rien de bloquant relevé. Tableaux (registre, jours) avec padding, boutons lisibles, aucune image sous 200 px hors logo.
Tour 3 (après la mesure jury, défauts de rendu) : grille des jours à 390 px (noms des jours sur les libellés) → nom au-dessus de « aujourd'hui », colonne de 150 px ; survol de « Commander à emporter » blanc sur fond clair (sélecteur `.scene`) → couleur brique ; notes des horaires sur la grille de points → plaque graphite ; lien d'évitement au-dessus de l'en-tête.

## Mesures

- **Impeccable 4.13.20** (build final) : 5 pages, 33 constats (slop 25, quality 8). Top : nested-cards 14, cramped-padding 6, cream-palette 5, repeating-stripes-gradient 5, tight-leading 2. Aucun `shape-assembled-illustration`.
- **jury** (critique aveugle, sous-agent frais ; mesuré avant le tour 3) : global 7,15 ; Design 7, Usability 7, Creativity 7,5, Content 7,5 ; accueil : LCP 260 ms desktop, 1 032 ms mobile bridé, CLS 0, axe 0 violation. Idée lue par le critique : « le site est construit en casiers de coffre », conforme au concept.

## Règles D1 (mesure seule, le socle D5 prime) : 20/25
| # | Tenue | Preuve |
|---|---|---|
| 1 | oui | motifs différents, accueil : fond perdu (scène), asymétrique (tiroirs), typographique (citation) |
| 2 | oui | pas de serif d'affiche ni d'italique ; fond tôle justifié par `01-salle-des-coffres.jpg` |
| 3 | **non** | accueil : photo du héros 380 px sur 1 440 (26 %) ; la photo native fait 640 px (R5 l'interdit plus grand) |
| 4 | oui | aucun mot interdit dans le texte rendu |
| 5 | oui | ornements tous tirés des casiers ou du logo |
| 6 | **non** | plaques en capitales : accueil 8 blocs, carte 6, infos 16 (composant « plaque gravée » de l'objet) |
| 7 | oui | horaires complets sur infos seulement ; adresse et téléphone ≤ 2 fois par page |
| 8 | oui | ≤ 1 bouton plein par écran, appel avant le pied partout |
| 9 | oui | scrollWidth = clientWidth sur les 5 pages à 390 et 1 440 |
| 10 | **non** | infos : téléphone en chiffres d'affiche (115 px), exigé par R16 |
| 11 | **non** | carte 1 440 : environ 250 px vides sous la vedette, à côté des signatures |
| 12 | oui | 2 colonnes, index collant, 5 465 px à 1 440 |
| 13 | oui | sources d'images uniques par page, salle seulement sur l'accueil |
| 14 | oui | aucune banque d'images |
| 15 | oui | 3 ratios notés, traitement commun |
| 16 | oui | h3/corps ≥ 1,33, h2/corps ≥ 2,1 |
| 17 | oui | jamais deux bandes sombres contiguës |
| 18 | oui | logo réel recadré, sans pavé |
| 19 | **non** | carte sans JS : familles repliées (`details` fermés), exigé par R11 |
| 20 | oui | pas de galerie |
| 21 | oui | aucune image au-delà de natif / 1,5 |
| 22 | oui | aucun texte sous 15 px, axe 0 violation de contraste (accueil) |
| 23 | oui | accueil : 4 tiroirs + 5 lignes de registre |
| 24 | oui | chiffres tabulaires, prix et heures insécables |
| 25 | oui | suggestions de novembre masquées en décembre |
