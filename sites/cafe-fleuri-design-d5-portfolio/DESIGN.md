---
version: alpha
name: Café Fleuri · D5
description: Café-brunch au 38, rue des Fossés Fleuris, Namur. Le café porte le nom de sa rue ; la plaque de rue émaillée devient l'enseigne, le cadre et le rythme du site.
colors:
  email: "#1B3A6B"
  citron: "#F3ECCB"
  framboise: "#B3123F"
  rose: "#F5DCE1"
  encre: "#152039"
  blanc-email: "#FFFDF6"
  primary: "{colors.framboise}"
  surface: "{colors.citron}"
  on-surface: "{colors.encre}"
  plaque: "{colors.email}"
  on-plaque: "{colors.blanc-email}"
typography:
  affiche-xl:
    fontFamily: Big Shoulders Display
    fontSize: 168px
    fontWeight: 800
    lineHeight: 0.86
    letterSpacing: 0.01em
  affiche-l:
    fontFamily: Big Shoulders Display
    fontSize: 88px
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: 0.01em
  affiche-m:
    fontFamily: Big Shoulders Display
    fontSize: 48px
    fontWeight: 800
    lineHeight: 1
    letterSpacing: 0.02em
  etiquette:
    fontFamily: Big Shoulders Display
    fontSize: 20px
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: 0.08em
  lecture:
    fontFamily: Literata
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.6
  lecture-forte:
    fontFamily: Literata
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.5
rounded:
  plaque: 22px
  numero: 12px
  bouton: 999px
spacing:
  xs: 8px
  s: 16px
  m: 32px
  l: 64px
  xl: 120px
motion:
  survol:
    duration: 200ms
    timingFunction: ease
  entree:
    duration: 700ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  transition-page:
    duration: 520ms
    timingFunction: cubic-bezier(0.77, 0, 0.175, 1)
components:
  plaque:
    backgroundColor: "{colors.email}"
    textColor: "{colors.on-plaque}"
    rounded: "{rounded.plaque}"
    padding: 32px
  numero:
    backgroundColor: "{colors.email}"
    textColor: "{colors.on-plaque}"
    rounded: "{rounded.numero}"
    size: 96px
  bouton-appel:
    backgroundColor: "{colors.framboise}"
    textColor: "{colors.blanc-email}"
    rounded: "{rounded.bouton}"
    padding: 16px
  bouton-appel-hover:
    backgroundColor: "{colors.encre}"
    textColor: "{colors.blanc-email}"
  page:
    backgroundColor: "{colors.citron}"
    textColor: "{colors.encre}"
    typography: "{typography.lecture}"
  bandeau-rose:
    backgroundColor: "{colors.rose}"
    textColor: "{colors.encre}"
---

# Café Fleuri · DESIGN.md (D5)

## Overview

### Concept en une phrase (R1)
**Le Café Fleuri porte le nom de sa rue : la plaque émaillée de la rue des Fossés Fleuris, avec son numéro 38, devient l'enseigne, le cadre des titres et le rythme des sections.** Fait d'appui : `donnees.json` → `adresse` (rue des Fossés Fleuris, 38) et `nom` (Café Fleuri). Un autre café ne peut pas reprendre ce site en changeant les textes : son nom, sa rue et son numéro n'y seraient plus.

### Direction artistique (website-art-direction, étapes 1 à 5)

**Cadre.** Site vitrine de 4 pages + 404 pour un café-brunch du centre de Namur. Public : clients du brunch, étudiants (offre du mardi), passants du centre. Décision : quel parti pris visuel. Contraintes : faits seulement dans `donnees.json`, aucune photo, Astro statique vanilla.

**Inventaire des preuves et limites.**
- `photos/index.json` : vide. **Aucune photo du lieu, des plats ni de l'enseigne.**
- `site-actuel/` : uniquement la page de blocage Cloudflare (403). Aucune couleur, aucun logo, aucune typographie récupérable.
- `dossier.md` : petit lieu « cocooning », terrasse (matière d'ambiance seulement, non affirmée sur le site).
- Faits utilisables (`donnees.json`) : nom, adresse (rue des Fossés Fleuris 38), trois brunchs décrits, pancakes au saumon gravlax, plateau apéritif, deux formules chiffrées (brunch 21,95 €, petit-déjeuner 11,95 €), spécialités maison (gravlax, granola, limonades et thé glacé), offre étudiants du mardi, histoire (2020, second lieu du Bistro Bisou), note Google 4,2 sur 223 avis, un avis cité (« Wonderful place! »), un titre du Vif Weekend.
- Limites : pas de logo, pas d'horaires fiables (contradictoires), deux numéros de téléphone (on retient le fixe cité par deux sources), statut d'activité incertain. Conséquence : aucun horaire, aucun statut ouvert/fermé n'est affiché.

**Audit.**
- Observations : aucune identité visuelle existante ; le nom du café et celui de la rue partagent le mot « Fleuri » ; l'offre est le brunch (salé, sucré, mixte) ; les seules couleurs nommées dans les faits sont alimentaires (limonade à la framboise, saumon, épinards, sirop d'érable).
- Hypothèses de design : sans photo, l'image doit être typographique ; l'adresse est le seul « objet réel » documenté et elle explique le nom ; la framboise (limonade maison citée dans les avis) est la couleur la plus propre au lieu.

**Trois directions, chacune sur un objet réel nommé.** (Aucun fichier photo n'existe : l'objet est attesté par `donnees.json`, champ indiqué.)
1. **La plaque de la rue des Fossés Fleuris** (`adresse.rue`, `adresse.numero`, `nom`). Plaque émaillée bleue, lettres capitales condensées, vis aux coins, plaque de numéro « 38 ». Système : titres sur plaques, numéro en cadre, vis en repères, « fossé » comme découpe entre sections. Singularité forte (le nom vient de la rue), faisable sans photo, la carte se lit sur une grande plaque-ardoise.
2. **Le verre de limonade framboise maison** (`extraits_avis[2]`, `specialites`). Rose framboise, bulles, verre. Éliminée : transposable à n'importe quel café qui sert une limonade ; un verre dessiné serait une illustration de formes primitives (R7).
3. **Le brunch mixte, mélange du salé et du sucré** (`carte[0].plats[2]`). Deux moitiés qui se croisent, typographie en deux colonnes qui se mêlent. Éliminée comme direction principale : tout café-brunch a une formule mixte ; elle est **gardée comme forme exclusive de la page carte** (le croisement salé/sucré).

**Comparaison** (critères : singularité, faisabilité sans photo, lisibilité de la carte, capacité à devenir un système de composants R1).
| Direction | Singularité | Sans photo | Carte lisible | Système R1 |
|---|---|---|---|---|
| Plaque de rue | forte (nom = rue) | oui, typographique | oui (plaque-ardoise) | 4 composants |
| Limonade framboise | faible | non (illustration) | moyenne | 1 (couleur) |
| Brunch mixte | faible | oui | oui | 1 (croisement) |

**Choix : la plaque de la rue des Fossés Fleuris.** Couleur framboise gardée comme accent (fait : limonade maison), croisement salé/sucré gardé comme forme exclusive de la carte.

**Références d'exécution (Refero, sans MCP : références de craft embarquées).** Lecture appliquée : pas d'indigo (bleu émail désaturé vers le cobalt), pas de cartes par défaut, mode clair par défaut, pas de « serif calme éditorial + crème » (la voix d'affiche est une grotesque condensée de signalétique, le serif n'est que la voix de lecture). Repères d'exécution retenus : signalétique émaillée (capitales condensées, fort interlettrage sur les étiquettes, liseré intérieur clair), affiches de rue (échelle extrême une fois), ardoise de café (une seule composition).

### Implementation principles
- **Typographie** : voix d'affiche Big Shoulders Display 800 (capitales condensées des plaques de rue émaillées) ; voix de lecture Literata 400/600 et italique 400 (texte long, chaleureux, chiffres elzéviriens). Échelle à 5 niveaux : 168/88/48/20/18 px (desktop). Corps 18 px, jamais sous 15 px.
- **Couleur** : bleu émail pour les plaques, citron pour le fond dominant, rose framboise pour un bandeau, framboise pour l'action et l'accent. Mode clair.
- **Espacement** : rythme 8/16/32/64/120 ; les sections ne partagent pas un padding uniforme, la scène d'accueil occupe l'écran.
- **Imagerie** : aucune photo ; l'image est la plaque (stratégie R7 : système typographique fort).
- **Hiérarchie** : un titre sur plaque par page, une action pleine framboise par écran.

## Colors

Aucune photo n'existe (`photos/index.json` vide, `site-actuel/` = page de blocage) : la palette (R9) est tirée des **objets nommés dans donnees.json**, champ noté.
- `email` #1B3A6B : bleu d'émail de la plaque de rue (objet directeur, `adresse`). Fond des plaques et d'un bandeau plein par page.
- `framboise` #B3123F : la limonade à la framboise maison (`extraits_avis[2]`). **Seul accent** : bouton d'appel, soulignés, prix.
- `rose` #F5DCE1 : la même limonade, diluée. Fond d'un bandeau (accueil, carte).
- `citron` #F3ECCB : la limonade et le thé glacé maison (`specialites`). Fond dominant.
- `encre` #152039 : texte.
- `blanc-email` #FFFDF6 : lettres des plaques.

Fonds de section : 3 au plus (citron, rose, émail). Contrastes mesurés : encre/citron 13,6 ; framboise/citron 5,75 ; blanc/framboise 6,7 ; blanc/émail 11,1 ; framboise/rose 5,3.

**Matière (R9)** : grain d'émail (bruit SVG très léger, 4 %) et reflet de tôle (dégradé radial) sur chaque plaque ; liseré intérieur clair des plaques émaillées.

## Typography

Deux voix (R8). Affiche : Big Shoulders Display 800, capitales, pour les plaques, les noms de plats, les étiquettes. Lecture : Literata, pour tout le texte courant, les descriptions et les prix (chiffres tabulaires dans les listes). Polices auto-hébergées en woff2, sous-ensemble latin + français, 4 fichiers, 57,6 Ko au total, préchargées (affiche + lecture 400). `font-display: swap`, repli `Arial Narrow`/`Georgia` aux métriques proches.

Échelle : affiche extrême, une seule fois par page et jamais le même objet d'une page à l'autre (nom sur la plaque d'accueil à 19,6vw, soit 282 px à 1440 ; « 38 » commémoratif sur la maison, numéro de téléphone sur infos et « 404 », 168 px), 88 px (h1 des pages intérieures), 48 px (noms de plats, h2), 20 px (étiquettes), 18 px (lecture). Mesure 62ch au plus.

## Layout

Grille 12 colonnes fluide, gouttière 24 px, marges `clamp(20px, 5vw, 72px)`. Pas de conteneur unique de 1 200 px : chaque section choisit sa largeur (pleine page, plaque décentrée, colonne de lecture).

### Plan de sections (section-layout-systems)
| Page | Section | Forme du contenu | Motif |
|---|---|---|---|
| Accueil | Ouverture | identité + action | **Scène pleine page « le coin de rue »** : grande plaque nom, plaque de rue, plaque 38 (exclusive) |
| Accueil | Trois brunchs | 3 formules décrites + prix | Liste d'affiche (O7) sur bandeau rose |
| Accueil | Ce qu'on en dit | 1 titre de presse + 1 note | Manchette sur bandeau émail (O5) |
| Accueil | Mardi étudiants | 1 offre | Ticket-plaque décentré, asymétrie |
| Accueil | Fin | appel | Appel propre à la page |
| Carte | Ouverture | h1 + 2 formules chiffrées | Plaque titre + grille de tarifs (O6) |
| Carte | La carte entière | 7 lignes | **Une seule composition : plaque-ardoise** (vedette, signatures, reste) |
| Carte | Salé, sucré, mixte | 3 brunchs qui se croisent | **Croisement salé/sucré** (exclusive) |
| Carte | Fin | appel | Appel propre à la page |
| Maison | Ouverture | h1 + histoire courte | Plaque titre + prose |
| Maison | Ici en 2020 | 4 faits d'histoire | **Plaque commémorative** (exclusive) |
| Maison | L'avis | 1 citation | Grande citation sur bandeau émail |
| Maison | Fait maison | 4 préparations | Ledger (rangées étiquette/valeur) |
| Maison | Fin | appel | Appel propre à la page |
| Infos | Ouverture | adresse | Plaque de rue = h1 |
| Infos | Le plan | accès | **Plan stylisé de la rue en HTML/CSS (façades, chaussée, plaque 38)** (exclusive) |
| Infos | Appeler | téléphone, horaires | Numéro en très grand (unique sur le site) + phrase horaires |
| Infos | Fin | itinéraire | Appel propre à la page |

Aucun motif trois fois de suite ; au plus une section photo/texte (aucune ici) ; aucune rangée de cartes.

## Elevation & Depth

Pas d'ombres portées sur le contenu. Les plaques ont une ombre courte de tôle fixée au mur (0 2px 0 encre 25 %) et un liseré intérieur. Rien d'autre ne flotte.

## Shapes

Plaque : rectangle à coins 22 px, liseré intérieur 3 px à 10 px du bord, deux ou quatre vis. Numéro : carré à coins 12 px. Fossé : découpe en creux trapézoïdale (largeur 38 % de la section, profondeur 28 px) sur le bord haut d'une section. Boutons : pilule.

## Motion & Micro-interaction

R10, Emil (emil-design-eng) : courbes `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)` et `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)`, jamais `ease-in`, jamais `transition: all`, transform/opacity seulement (exception documentée : clip-path du fossé).
- **Séquence d'entrée** (rare, une fois par visite) : les plaques de la scène d'accueil se posent (translateY 12 px → 0, opacité), les vis tournent d'un quart de tour, 700 ms, décalage 80 ms.
- **Révélation au défilement liée à l'objet** : le fossé se creuse quand la section entre (clip-path du bord, `animation-timeline: view()`), forme finale statique sans support.
- **Interaction signature** : la grande plaque d'accueil se balance sur sa vis haute gauche au survol du pointeur (rotation ≤ 2,5°, appareils à survol seulement).
- **Transition de page avec élément partagé** : `@view-transition { navigation: auto }`, `view-transition-name: plaque-titre` sur la plaque du h1 de chaque page, 520 ms.
- **Survols** : liens = couleur + épaisseur et décalage du souligné ; boutons = fond + translateY(-2px) ; liens de navigation = couleur + barre basse (scaleX). 200 ms `ease`.
- `prefers-reduced-motion: reduce` : tout coupé (animations, transitions de page, balancement).

## Voice & Content Strategy

Tutoiement exclu, vouvoiement chaleureux, phrases courtes, aucun superlatif inventé. Format fr-BE : 21,95 €, 081 65 89 15. Aucun horaire, aucun statut, aucune mention de méthode. Formules client quand une donnée manque : « Prix des plats affichés sur place », « Horaires et réservations par téléphone ».

## Components

Système de l'objet (R1), présent sur chaque page :
1. **Plaque** (`.plaque`, `Plaque.astro`) : fond du h1 de chaque page (scène d'accueil, « La carte », « Né des brunchs du Bisou », plaque de rue sur infos, 404) et logo d'en-tête. Porte `view-transition-name: plaque-titre`.
2. **Vis** (`.vis`) : deux ou quatre vis de plaque ; repères des listes de la carte et du ledger.
3. **Numéro** (`.numero`) : plaque carrée du 38 ; en-tête, scène d'accueil, maison (168 px), plan d'accès, 404 (numéro introuvable).
4. **Fossé** (`.fosse`) : découpe en creux du bord haut d'une section ; un changement de fond par page au moins.
5. **Transition plaque** : élément partagé entre pages.

Autres : bouton d'appel (pilule framboise pleine, icône téléphone ; en-tête : même pilule au contour framboise, pour garder une seule action pleine par écran), ledger, note Google dite en phrase, pied du restaurant sur fond émail (adresse, horaires en une ligne, téléphone, action, pages) au-dessus du pied KYW inchangé.

### Photos (design-imagery-photography, R5 à R7)
- Inventaire : `photos/index.json` = `[]`. Aucune photo à classer, aucune écartée, aucun emplacement photo. Table photo → emplacement : vide.
- **Stratégie sans photo (R7) : système typographique fort.** La plaque émaillée remplace le héros photographique sur chaque page ; aucune illustration en formes primitives, aucune icône agrandie ; pictos : téléphone et flèche externe seulement (2 gabarits).
- Image OG 1200×630 composée à partir de la plaque.

### Outils D5
| Outil | Décision | Raison |
|---|---|---|
| O1 Nom en affiche | **retenu** | Nom court en deux mots, devient la grande plaque de l'accueil (≥ 85 % de la largeur à 1440). |
| O5 Note et distinctions en clair | **retenu** | Note Google 4,2 sur 223 avis et titre du Vif Weekend : faits réels, en clair, sous forme de manchette. |
| O6 Grille complète des tarifs | **retenu** | Deux formules chiffrées (brunch 21,95 €, petit-déjeuner 11,95 €) : grille en ouverture de carte. |
| O7 Plats signatures en affiche | **retenu** | Trois brunchs décrits : liste d'affiche sur l'accueil. |
| O2, O3, O10, O11 | écartés | Aucune photo. |
| O4 Bandeau de chiffres | écarté | Pas 3 chiffres sûrs ; la note est déjà en O5. |
| O8 Horaires en image | écarté | Horaires contradictoires : aucun horaire affiché (R14). |
| O9 Contraste d'échelle des titres | écarté | R8 limite l'échelle extrême à une fois par page ; déjà prise par la plaque. |
| O12 Index de carte | écarté | 7 lignes : une seule composition (R11). |

## Do's and Don'ts

Socle D5 (d5.md, recopié avant le code) :
- **R1** L'objet directeur devient un système : concept en une phrase tiré d'un fait du lieu, au moins 3 composants nommés réutilisés sur chaque page ; refusé s'il reste valable pour un autre restaurant ; un objet photographié visible en entier.
- **R2** Pas de charpente commune (héros nom géant + moitié photo/texte → liste à filets → photo/texte → bande au numéro géant → pied en colonnes interdit). Ouverture propre à chaque page, une forme exclusive par page, une scène pleine page sur l'accueil, au plus 2 sections photo/texte non consécutives, pas de page résumé.
- **R3** Premier écran plein à 1440×900 : pas de vide > 200 px dans une colonne, titre et image composés ensemble.
- **R4** h1 de l'accueil dominant, nom ou « quoi + où » de 4 à 8 mots, ≥ 88 px à 1440.
- **R5** Photos classées, meilleure au plus grand emplacement, affichage ≤ largeur source / 1,5, srcset, traitement commun pour les amateurs, jamais de filet autour d'une photo, pas de héros photo sur deux pages.
- **R6** Le héros montre le produit ou le lieu ; jamais d'objet vide ni de photo floue en grand.
- **R7** Sans photo, une stratégie assumée et écrite ; jamais d'icône SVG primitive agrandie en héros ; au plus 6 pictos du même gabarit.
- **R8** Deux voix typographiques contrastées ; aucun texte de contenu sous 15 px ; contraste AA ; 5 niveaux au plus ; échelle > 100 px une fois par page, différente d'une page à l'autre ; prix jamais plus grand que le nom du plat.
- **R9** Palette du lieu (fichier noté), au plus 3 fonds et 1 accent, fonds qui alternent (≥ 2 changements sur l'accueil, au moins une section claire), une matière du lieu, changements de section dessinés.
- **R10** Mouvement signé : entrée, révélation liée à l'objet, interaction signature, transition avec élément partagé (400 à 700 ms), survols à 2 propriétés sur tous les liens, tout coupé en reduced-motion.
- **R11** Forme de la carte selon la quantité : < 15 lignes → une seule composition sans sous-navigation ; 3 niveaux ; rubriques insécables ; « prix sur place » une seule fois ; données normalisées.
- **R12** Tous les prix connus sur la ligne de leur plat.
- **R13** Au moins 3 plats ou formules réels nommés sur l'accueil.
- **R14** Ne jamais affirmer ce qui n'est pas sûr : pas d'horaire, de statut ni de pastille sans vraie valeur ; aucune mention de méthode.
- **R15** Chaque fait à un seul endroit ; horaires en phrase si pas de tableau ; frise seulement avec 3 dates réelles ; citation unique en grande citation ; format fr-BE ; titres propres au lieu ; relecture orthographique.
- **R16** Une action principale par écran (pleine, accent, métier) ; numéro de téléphone en très grand une seule fois sur le site ; appel propre à chaque fin de page ; en-tête sticky avec logo réel ou nom en HTML ; liens externes signalés ; bloc d'accès visuel sur infos ; pied du restaurant complet au-dessus du pied KYW inchangé.
- **R17** Héros mobile composé à part (object-position explicite) : marque, image et CTA au premier écran 390×844, aucun titre coupé, commandes d'en-tête au même style.
- **R18** h1 des pages intérieures dans les 500 premiers pixels à 1440×900.
- **R19** Liste de livraison bloquante : og:* + og:image 1200×630, favicon + apple-touch-icon, canonical, JSON-LD Restaurant (champs sûrs), 404 de marque, polices woff2 sous-ensemble préchargées ≤ 60 Ko, pas de CSS Google externe, images AVIF/WebP.
- **R20** Relecture visuelle composant par composant sur captures pleine page 1440 et 390 ; aucune image sous 200 px hors icônes, aucun bouton illisible, aucun tableau sans padding ; deux tours de correction au plus.

Propres au lieu :
- Do : téléphone fixe 081 65 89 15 seulement (deux sources concordantes) ; aucun e-mail ; aucun horaire ; aucun statut.
- Don't : pas d'italique coloré dans les titres, pas de sur-titres en capitales au-dessus de chaque section, pas de numéros « 01 · », pas de cartes.
