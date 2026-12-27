---
version: alpha
name: Yayami Sushi — la barquette à cases
description: Site vitrine de Yayami Sushi (Namur), composé comme la barquette noire compartimentée de ses menus à emporter.
colors:
  laque: "#0d0d0e"
  case: "#18181a"
  arete: "#2a2a2d"
  riz: "#f2f1ec"
  saumon: "#f0703c"
  rouge: "#df0505"
  encre: "#0d0d0e"
  texte-clair: "#f2f1ec"
  texte-doux: "#b4b1aa"
  texte-doux-clair: "#55534e"
typography:
  affiche:
    fontFamily: Unbounded
    fontSize: 128px
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: -0.02em
  titre:
    fontFamily: Unbounded
    fontSize: 52px
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: -0.01em
  sous-titre:
    fontFamily: Unbounded
    fontSize: 24px
    fontWeight: 600
    lineHeight: 1.15
  lecture:
    fontFamily: Zen Old Mincho
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.6
  detail:
    fontFamily: Zen Old Mincho
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.45
rounded:
  case: 18px
  coupelle: 999px
  bouton: 999px
spacing:
  arete: 12px
  marge-mobile: 20px
  marge-bureau: 40px
  section: 120px
motion:
  survol:
    duration: 200ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  entree:
    duration: 700ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  transition-page:
    duration: 500ms
    timingFunction: cubic-bezier(0.77, 0, 0.175, 1)
components:
  case:
    backgroundColor: "{colors.case}"
    textColor: "{colors.texte-clair}"
    rounded: "{rounded.case}"
    padding: 28px
  bouton-commande:
    backgroundColor: "{colors.rouge}"
    textColor: "#ffffff"
    rounded: "{rounded.bouton}"
    padding: 16px
  bouton-commande-hover:
    backgroundColor: "#b80404"
  bande-saumon:
    backgroundColor: "{colors.saumon}"
    textColor: "{colors.encre}"
  page-claire:
    backgroundColor: "{colors.riz}"
    textColor: "{colors.encre}"
---

# Yayami Sushi — DESIGN.md (D5)

## Overview
**Implementation principles** (de `DIRECTION.md`, website-art-direction) :
- Concept, en une phrase tirée d'un fait : Yayami vend à emporter et livre (commande en ligne, livraison gratuite dès 30 €, −10 % à emporter), alors le site se compose comme la barquette noire à cases dans laquelle partent ses menus (`03-menu-matsu.jpg`, `09-plateau-barquette.jpg`).
- Typographie : Unbounded (affiche, large comme le logo) + Zen Old Mincho (lecture). Capitales pour le nom seulement.
- Couleur : noir laqué, riz, saumon pour les fonds ; rouge du logo pour l'action seulement.
- Espacement : des cases qui se touchent par des arêtes de 12 px, jamais des cartes qui flottent.
- Imagerie : un héros par page, dans une case ou une coupelle ; jamais de filet autour d'une photo.
- Hiérarchie : une case dominante par écran.

## Colors
Palette relevée sur les photos (R9) :
- **Laque** `#0d0d0e` et **case** `#18181a` : le plastique noir des barquettes (`03-menu-matsu.jpg`, bords ; `09-plateau-barquette.jpg`) et le fond des photos studio (`23-nigiri-saumon-noir.jpg`).
- **Riz** `#f2f1ec` : le riz des nigiri et maki (`23`, `02-chirashi-bowl.jpg`). Blanc froid, pas crème.
- **Saumon** `#f0703c` : la chair du saumon (`23-nigiri-saumon-noir.jpg`, `04`). Fond de bandeau, texte noir (contraste 6,6:1).
- **Rouge** `#df0505` : le rouge du logo et du site actuel (`logo.png`). Seulement pour l'action principale (bouton plein, texte blanc 5,05:1) et l'encoche. Jamais un fond de section, jamais du petit texte sur noir (3,85:1).
Trois fonds de section au plus : laque, riz, saumon. Un accent : rouge.

## Typography
- Voix d'affiche : **Unbounded** 500–800 (variable, sous-ensemble latin, 20 Ko). Large et géométrique comme les capitales du logo.
- Voix de lecture : **Zen Old Mincho** 400 et 700 (12 Ko chacun) : contraste de structure (empattements) avec l'affiche ; le mincho est la lettre de lecture des cartes japonaises.
- Échelle à 5 niveaux : affiche (88–140 px, une fois par page), titre (34–56 px), sous-titre (20–26 px), lecture (17–18 px), détail (15 px). Aucun texte sous 15 px.
- Prix en Zen Old Mincho 700, chiffres tabulaires, jamais plus grands que le nom du plat.
- Polices auto-hébergées en woff2, préchargées, `font-display: swap`, 44 Ko au total.

## Layout
- Conteneur fluide : la barquette occupe toute la largeur moins 20 px (390) à 40 px (1440) de marge.
- Grille de cases : `gap: 12px` = l'arête ; le fond de la barquette (laque) se voit dans l'arête.
- Les sections changent de fond par un bord dessiné (baran), pas par un filet.

## Elevation & Depth
Pas d'ombre portée. La profondeur vient du moulage : chaque case a un liseré intérieur clair en haut et sombre en bas (`box-shadow: inset`), comme le plastique moulé.

## Shapes
- Case : rayon intérieur 18 px.
- Coupelle : cercle à bord plissé (masque à 36 dents).
- Baran : bord dentelé en dents de scie irrégulières, haut de section.

## Motion & Micro-interaction
Voir R10. Séquence d'entrée « on remplit la barquette » (les cases s'ouvrent l'une après l'autre, 60 ms de décalage), révélation au défilement (le contenu des cases monte depuis le fond de la case), interaction signature (sur la page esprit, pointer un élément de la composition éclaire sa case dans la photo), transition de page avec élément partagé (`view-transition-name: titre-page` sur le h1, `logo` sur le logo, 500 ms). Survols : couleur + soulignement qui s'épaissit (liens), fond + translation (boutons). Tout coupé sous `prefers-reduced-motion`.

## Voice & Content Strategy
Français de Belgique, phrases courtes, vouvoiement. Faits seulement depuis `donnees.json`. Ce qui manque est omis. Titres de section : phrases propres au lieu (la barquette, la rue de Bruxelles, la commande), jamais une étiquette seule.

## Components
Composants du système de l'objet (R1), réutilisés sur chaque page :
1. **Case** (`.case`, `Barquette.astro`) : compartiment noir à rayon intérieur 18 px et liseré moulé ; une case tient une seule chose. Accueil : scène du héros, barquette des menus. Carte : une case par rubrique. Esprit : la Sakana Box en pièces détachées. Infos : codes postaux, plan, paiement. 404 : la case vide.
2. **Barquette** (`.barquette`) : grille de cases séparées par des arêtes de 12 px sur fond laque. Accueil : héros et menus ; carte : rubriques ; esprit : boîte détaillée ; infos : zone de livraison.
3. **Coupelle plissée** (`.coupelle`) : masque circulaire à bord plissé (papier des coupelles de wasabi et gingembre, `03`) pour les photos d'accompagnement, ≥ 220 px. Accueil : à côté des sushis ; carte : signatures ; esprit : 08 ; infos : repère du plan.
4. **Baran** (`Baran.astro`) : bord dentelé (lame d'herbe en plastique, `08`) qui dessine le changement de fond entre deux sections. Sur chaque page.
5. **Couvercle** (`.couvercle`) : l'en-tête collant, une bande laque translucide (flou) posée sur la barquette, avec le logo réel.

## Do's and Don'ts
Socle D5 (d5.md, section A), à tenir et contrôler :
- **R1** L'objet directeur devient un système : concept en une phrase tirée d'un fait, ≥ 3 composants nommés ici (case, barquette, coupelle, baran, couvercle) réutilisés sur chaque page ; refusé s'il vaut pour un autre restaurant ; un objet photographié se voit en entier.
- **R2** Pas de charpente commune (héros nom géant + moitié photo → liste à filets → photo/texte → bande au numéro géant → pied en colonnes, interdit). Chaque page a une ouverture propre et une section de forme exclusive. Une scène pleine page tirée de l'objet par accueil. Au plus 2 sections photo/texte par page, jamais de suite.
- **R3** Premier écran plein à 1440×900 : aucune zone vide > 200 px dans une colonne ; titre et image composés ensemble.
- **R4** h1 de l'accueil = plus gros texte du premier écran, nom ou « quoi + où » de 4 à 8 mots, ≥ 88 px à 1440.
- **R5** Photos classées avant la mise en page, la meilleure au plus grand emplacement, écarts justifiés (table ci-dessous). Affichage ≤ largeur source / 1,5, srcset jusqu'à la largeur native. Photos amateurs traitées et petites. Jamais de filet autour d'une photo. Aucune photo en héros sur deux pages.
- **R6** Le héros de l'accueil montre le produit en couleur, avec la meilleure photo.
- **R7** Sans photo, stratégie assumée. Ici, sans objet : il y a des photos de plats (stratégie « meilleure photo produit »). Jamais d'icône SVG primitive agrandie en héros ; au plus 6 pictos du même gabarit.
- **R8** Deux voix (Unbounded / Zen Old Mincho), aucun texte < 15 px, AA, 5 niveaux, effet > 100 px une seule fois par page, jamais identique d'une page à l'autre ; prix jamais plus grand que le nom.
- **R9** Palette du lieu (fichiers notés plus haut), 3 fonds et 1 accent, fonds qui alternent (≥ 2 changements sur l'accueil, une section claire), une matière (grain sur les photos amateurs, liseré moulé des cases), changements de section dessinés (baran).
- **R10** Séquence d'entrée, révélation liée à l'objet, interaction signature, transition avec élément partagé 400–700 ms, survols sur 2 propriétés sur tous les liens (pied compris), coupure sous reduced-motion.
- **R11** Carte de 56 lignes (entre 15 et 60) : grille régulière de rubriques insécables + navigation collante qui suit la lecture ; 3 niveaux (vedette, signatures avec photo, reste) ; données normalisées (casse, œ, fr-BE).
- **R12** Tous les prix de donnees.json sur la ligne de leur plat.
- **R13** L'accueil nomme ≥ 3 plats ou formules réels avec prix, sous une forme propre au concept (la barquette des menus).
- **R14** Ne jamais affirmer l'incertain (pas de formule à volonté, pas de réservation de table, pas de statut ouvert/fermé faute de jours fériés connus) ; aucune note de méthode visible.
- **R15** Chaque fait à un seul endroit : horaires identiques chaque jour = une phrase (page infos), pied en une ligne ; prix et heures au format fr-BE ; titres = phrases propres au lieu ; relecture orthographique.
- **R16** Une action principale par écran (« Commander en ligne », rouge plein) ; numéro en très grand une seule fois (page infos) ; chaque page finit par un appel propre ; en-tête collant avec le logo réel ; CTA collant en mobile avec ses conditions ; liens externes signalés ; plan stylisé sur la page infos ; pied du restaurant complet au-dessus du pied KYW inchangé.
- **R17** Héros mobile composé à part (object-position explicite), marque + image + CTA dans 390×844, rien de coupé ; barres d'onglets avec indice de défilement ; carrousels plutôt que grilles 2×2 ; commandes d'en-tête au même style.
- **R18** Pages intérieures : h1 dans les 500 premiers pixels à 1440×900.
- **R19** Livraison bloquante : og:* + og:image 1200×630 composée, favicon + apple-touch-icon, canonical, JSON-LD Restaurant (champs sûrs), 404 de marque ; polices woff2 sous-ensemble préchargées ≤ 60 Ko ; images AVIF/WebP. Le layout fait échouer le build s'il en manque un.
- **R20** Relecture visuelle composant par composant sur captures pleine page 1440 et 390 ; aucune image < 200 px hors icônes ; deux tours de correction au plus.

Don'ts propres à la direction : pas de fleur de cerisier, pas d'écriture manuscrite, pas de rouge en fond, pas de cartes à ombre, pas de numéros décoratifs (les numéros de plats de la boutique sont incohérents : non repris).

## Direction photo (design-imagery-photography, R5–R7)
DA photo : plats seuls, vus de près ou de dessus, sur fond noir ; lumière neutre à chaude ; contraste fort ; aucune présence humaine. Ratios : **4:3** (cases photo), **1:1** (coupelles), **plein cadre de case** pour les héros (recadrage par `object-position`). Traitement commun des photos amateurs : contraste +6 %, saturation +8 %, grain 5 % en surimpression (classe `.amateur`), affichage petit.

| Rang | Photo | Qualité | Largeur max affichée (/1,5) | Emplacement |
|---|---|---|---|---|
| 1 | 23-nigiri-saumon-noir (1280) | studio, net | 853 px | **Héros accueil** (case A) ; carte : signature Nigiri (coupelle) |
| 2 | 03-menu-matsu (1440) | téléphone, net, l'objet même | 960 px | **Héros esprit** (photo annotée) |
| 3 | 02-chirashi-bowl (1440) | téléphone, net | 960 px | **Héros carte** (vedette Chirashi bowl) |
| 4 | 21-gyoza-noir (1280) | studio | 853 px | Accueil coupelle (raviolis grillés) ; carte signature Plats chauds |
| 5 | 17-salade-wakame (1280) | studio | 853 px | Accueil coupelle ; carte signature Salades |
| 6 | 20-ramune (1280) | studio | 853 px | Accueil coupelle ; carte signature Boissons |
| 7 | 22-biere-asahi (1280) | studio | 853 px | Carte signature Bières |
| 8 | 18-california-roll-noir (1280) | studio | 853 px | Carte : bandeau Menus |
| 9 | 19-maki-assortiment-noir (1280) | studio | 853 px | Accueil : case des menus ; 404 |
| 10 | 10-udon-poulet (1440) | téléphone | 960 px | Accueil : plats chauds (amateur traité) |
| 11 | 11-udon-scampis (1440) | téléphone | 960 px | Carte signature (amateur traité) |
| 12 | 01-maki-grille-wasabi (1080) | téléphone | 720 px | Carte signature Maki (amateur traité) |
| 13 | 09-plateau-barquette (1440) | téléphone | 960 px | Infos : case « à emporter » (amateur traité) |
| 14 | 08-plateau-rond (1080) | téléphone, baran visible | 720 px | Esprit : coupelle (amateur traité) |
| 15 | 14-tempura-crevettes (1299) | amateur | 866 px | Carte : Plats chauds, petite (amateur traité) |
| — | 04, 05, 06, 07 | détourages fond blanc, 519–677 px | — | Écartées : trop petites, fond blanc hors DA |
| — | 12, 13, 15, 16 | amateurs ternes, plat non identifiable avec certitude | — | Écartées : sujet incertain |
| — | 24-fond-sakura | décor | — | Écartée : décor transposable, pas de produit |

## Outils D5 (boîte de d4.md, O13 retiré)
Retenus (4) :
- **O6 Grille complète des tarifs** : les 9 menus ont des prix fixes ; ils forment la barquette des menus de l'accueil (largeur des cases proportionnelle au prix), prix en chiffres d'affiche ≥ 48 px en riz, pas en rouge (le rouge reste à l'action).
- **O7 Plats signatures en affiche** : les plats chauds (udon, karaage, canard) en liste de grand corps sur l'accueil, une ligne par plat avec son prix.
- **O10 Pages intérieures en côte à côte** : esprit, h1 et chapeau à gauche, photo annotée du Menu Matsu jusqu'au bord droit.
- **O12 Index de carte enrichi** : 8 rubriques ; index collant dont le marqueur est une case qui se remplit.
Écartés :
- O1 Nom en affiche bord à bord : le nom est déjà porté par le logo dans le couvercle ; un nom bord à bord écraserait la photo héros.
- O2 Héros photo à fond perdu : aucune photo assez large (1440 / 1,5 = 960 px).
- O3 Photo pleine largeur à mi-accueil : même raison de résolution.
- O4 Bandeau de chiffres réels : pas de note, d'année ni de distinction ; un bandeau de 30 € / −10 % ferait un compteur décoratif.
- O5 Note et distinctions : aucune dans donnees.json.
- O8 Horaires en image : les horaires sont identiques chaque jour, une phrase suffit (R15) ; pas de statut sans jours fériés connus (R14).
- O9 Contraste d'échelle des titres : l'effet > 100 px est réservé une fois par page (R8).
- O11 Une section par espace : aucune photo de salle, de bar ou de terrasse.
