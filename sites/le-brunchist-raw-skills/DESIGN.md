---
version: alpha
name: Le Brunchist · D5 « L'assiette parlante »
description: Café-brunch de la place d'Armes à Namur. Chaque page est posée sur une assiette de faïence chinée dont le décor imprimé devient le système graphique du site.
colors:
  primary: "#1D3577"
  on-primary: "#F2F4F3"
  secondary: "#F3B21C"
  on-secondary: "#14244F"
  surface: "#F2F4F3"
  on-surface: "#14244F"
  muted: "#43507A"
  rim: "#1D3577"
  well: "#FBFCFB"
typography:
  display:
    fontFamily: Corben
    fontSize: 152px
    fontWeight: 700
    lineHeight: 0.92
    letterSpacing: -0.02em
  headline:
    fontFamily: Corben
    fontSize: 56px
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: -0.01em
  title:
    fontFamily: Corben
    fontSize: 30px
    fontWeight: 700
    lineHeight: 1.15
  body:
    fontFamily: Instrument Sans
    fontSize: 19px
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: Instrument Sans
    fontSize: 15px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0.02em
rounded:
  none: 0px
  sm: 6px
  pill: 999px
spacing:
  xs: 8px
  sm: 16px
  md: 32px
  lg: 64px
  xl: 128px
motion:
  enter:
    duration: 640ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  hover:
    duration: 220ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  page:
    duration: 560ms
    timingFunction: cubic-bezier(0.65, 0, 0.35, 1)
components:
  button-primary:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.on-secondary}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: 16px 28px
  button-primary-hover:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
  band-dark:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
  band-yolk:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.on-secondary}"
  page:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
  page-muted:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.muted}"
  assiette-rim:
    backgroundColor: "{colors.rim}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.pill}"
  assiette-well:
    backgroundColor: "{colors.well}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.pill}"
---

# Le Brunchist · D5 · L'assiette parlante

## Overview

### Cadre (website-art-direction, étape 1)
- Site : vitrine de 4 pages + 404 pour Le Brunchist, café-brunch et café de spécialité, Place d'Armes 8, 5000 Namur. Public : Namurois et visiteurs qui cherchent un brunch en journée (mercredi à dimanche, 9 h 30 – 15 h 30).
- Décision : direction visuelle d'un site neuf (pas de refonte possible, voir audit). Décideur : l'agent, sur critères écrits (le « stop for approval » est remplacé par le choix motivé ci-dessous).
- Contraintes : faits uniquement depuis `donnees.json` ; aucune photo ; aucune carte avec prix ; site actuel inaccessible.

### Inventaire des preuves et limites (étape 2)
| Pièce | Contenu | Limite |
|---|---|---|
| `photos/index.json` | vide | **Aucune photo** du lieu, des plats ni de l'enseigne. |
| `site-actuel/*.png` (7 fichiers identiques, 20 792 o) | page « Confirm you are human » | Aucun logo, aucune palette, aucune typo du site actuel. |
| `dossier.md` (matière visuelle seulement) | « vaisselle vintage, lieu cosy » (ELLE.be 2025), terrasse | Indice visuel, pas un fait affiché. |
| `donnees.json` | nom, adresse, téléphone, horaires, réseaux, spécialités (eggs benedict, granola maison, jus frais, toast à l'avocat, pancakes), valeurs (local, fait maison), presse (ELLE.be 2025, Namur.top 2023), adresse précédente rue des Brasseurs 39 | Pas de prix, pas de carte complète, fondateurs et date d'ouverture non sûrs (non affichés, R14). |

### Audit (étape 3)
- Observations : il n'existe aucune identité visible récupérable (pas de logo, pas de photo, site actuel bloqué). Les seuls objets concrets du lieu sont textuels : la vaisselle chinée (dossier), les assiettes de la carte (spécialités), l'adresse sur une place du centre, la journée de service 9 h 30 – 15 h 30.
- Hypothèses de design : sans photo, le site doit fabriquer son image à partir d'un objet du lieu, sinon il retombe sur le gabarit « brunch » (pastel, œuf dessiné, typo ronde). Le risque principal est l'illustration en formes primitives (interdite, R7).

### Trois directions (étape 4)
1. **L'assiette parlante** — objet : la vaisselle chinée du café (dossier.md, « vaisselle vintage » ; pas de photo, objet décrit). Concept : chaque page est servie sur une assiette de faïence ; le marli porte imprimés les plats de la maison, comme les assiettes parlantes. Système : assiette à marli festonné et godronné (cadre de héros), marli parlant (texte en couronne), feston (bord de section), cachet de dos d'assiette (sceau), tour d'assiette (transition). Palette : bleu de faïence imprimé + porcelaine + jaune d'œuf (eggs benedict). Risque : effet « déco rétro » si l'assiette devient un simple rond. Parade : l'assiette est construite (marli, godrons, aile, bassin) et porte du vrai contenu.
2. **Le jaune d'œuf** — objet : l'œuf poché des eggs benedict (donnees.json, spécialités). Concept : un disque jaune qui coule d'une page à l'autre. **Éliminée** : transposable à n'importe quel brunch de Belgique, et pousse vers l'illustration d'œuf en formes primitives (R7).
3. **La journée 9 h 30 – 15 h 30** — objet : la plage de service (donnees.json, horaires). Concept : le site comme une frise de journée, la lumière qui tourne. **Éliminée** comme direction : vaut pour tout café de jour ; ne produit pas 3 composants. Gardée comme outil (O8) sur la page infos.

### Comparaison et choix (étape 5)
| Critère | Assiette parlante | Jaune d'œuf | Journée |
|---|---|---|---|
| Singularité (non transposable) | forte : vaisselle chinée + plats du lieu imprimés sur le marli | faible | faible |
| Faisabilité sans photo | forte : objet construit en CSS/SVG, porteur de texte réel | moyenne (illustration risquée) | forte |
| Lisibilité de la carte | forte : la carte courte tient « sur une assiette » (R11 : < 15 lignes = une composition) | moyenne | faible |
| Devient un système (R1) | 5 composants | 1 | 1–2 |
**Choix : L'assiette parlante.** Phrase du concept (R1) : « Au Brunchist, on sert sur de la vaisselle chinée : chaque page du site arrive sur une assiette dont le marli parle de la maison. »

Refero (exécution seulement, MCP indisponible : références de craft embarquées + références nommées) : assiettes parlantes de faïence (Gien, Sarreguemines, Boch La Louvière) pour le texte en couronne et le cachet de dos ; impression « transfer-ware » bleu de cobalt pour la couleur unique sur blanc ; menus de diner imprimés pour l'échelle d'affiche. Trait dominant conservé : une seule encre bleue sur porcelaine, avec le jaune réservé à l'action.

### Implementation principles
- Typographie : Corben 700 (lettrage peint de faïence, rond et gras) pour l'affiche ; Instrument Sans pour lire. Jamais d'italique de mise en valeur.
- Couleur : une encre (bleu de faïence), un support (porcelaine), un accent (jaune d'œuf) réservé à l'action et à un bandeau.
- Espacement : sections de 96 à 160 px ; l'assiette déborde volontairement du cadre, le texte jamais.
- Imagerie : aucune photo. L'assiette est l'image ; elle porte toujours du contenu réel (plats, adresse, nom).
- Hiérarchie : un seul très gros niveau par page (nom ou phrase quoi + où), le reste en deux tailles.

### Direction photo (design-imagery-photography + R5, R6, R7)
- Inventaire : 0 photo (`photos/index.json` = `[]`). Classement par qualité (R5) : sans objet. Table photo → emplacement : vide. Aucune photo écartée, aucune banque d'images.
- **Stratégie sans photo (R7) : système typographique fort**, porté par l'objet. Le texte réel est « imprimé » sur l'assiette (marli parlant, bassin, cachet). Pas d'illustration de nourriture, aucune icône SVG agrandie, pictos ≤ 6 du même gabarit (flèches de lien externe seulement).
- Ratios : 1:1 (assiettes, cachet), 1200×630 (image OG composée). Héros par page : une assiette, jamais la même composition (pleine, demi, pile, plan).
- Traitement commun : encre unique bleu de faïence, grain d'émail (bruit 5 %) sur la porcelaine.
- Substitut graphique : l'assiette elle-même, sur chaque page.

## Colors
Pas de photo : la palette vient des objets nommés, pas d'un fichier image (R9, exception notée). Source écrite : `dossier.md` (vaisselle vintage → bleu de faïence imprimé et porcelaine) et `donnees.json` spécialités (eggs benedict → jaune d'œuf).
- `primary` bleu de faïence `#1D3577` : encre, marli, bandeau sombre, texte de titre.
- `surface` porcelaine `#F2F4F3` (blanc froid, pas crème) ; `well` bassin `#FBFCFB`.
- `secondary` jaune d'œuf `#F3B21C` : bouton principal + un bandeau (citation) ; jamais décoratif ailleurs.
- `on-surface` encre profonde `#14244F` (13,9:1 sur porcelaine), `muted` `#43507A` (7,3:1).
Fonds de section : porcelaine, bleu, jaune (3 au plus). Contrastes : bleu sur jaune 6,1:1 ; porcelaine sur bleu 10,6:1.

## Typography
web-typography : deux contextes (affiche / lecture), deux familles qui contrastent (serif ronde grasse / grotesque), mesure 60–72 caractères, interlignage 1,55 en lecture, 0,92 en affiche, `text-wrap: balance` sur les titres, `pretty` sur la prose.
Échelle à 5 niveaux : display 152 px (clamp 64 → 152, une fois par page, différent par page), headline 56 px, title 30 px, body 19 px, label 15 px. Rapports : H2/corps ≈ 2,9 ; H3/corps ≈ 1,6. Chiffres tabulaires sur heures et téléphone, `white-space: nowrap` sur plages et numéros.
Polices auto-hébergées : `corben-700.woff2` (27,7 Ko) + `instrument-sans.woff2` (30 Ko, variable 400–600), sous-ensemble latin + français, préchargées, total 58 Ko.

## Layout
Grille 12 colonnes, marge 5 vw, gouttière 24 px, largeur de lecture 66 ch. Pas de conteneur de 1 200 px centré partout : chaque page compose sa scène.

### Plan de sections (section-layout-systems)
| Page | Section | Forme du contenu | Motif |
|---|---|---|---|
| Accueil | Héros | nom + promesse + action | **Scène d'assiette pleine page** (assiette débordante, h1 en surimpression) — exclusive |
| Accueil | Ce qu'on vient chercher | 5 plats nommés (sans prix) | **Ledger d'affiche + assiette qui tourne** (interaction signature) — exclusive |
| Accueil | Namur.top 2023 | une citation (titre d'article) | **Grande citation sur bandeau jaune** avec cachet — exclusive |
| Accueil | Passez place d'Armes | adresse, horaires en une ligne, action | Appel de fin (porcelaine, asymétrique) |
| Carte | Ouverture | h1 + vedette | **Demi-assiette au bord droit, vedette dans le bassin** — exclusive |
| Carte | Signatures et le reste | 3 + 2 lignes | **Composition d'ardoise unique** (R11 < 15 lignes) |
| Carte | Fin | prix sur place + action | Appel de fin |
| Esprit | Ouverture | h1 quoi + où | **Pile de deux assiettes** = deux adresses (Brasseurs 39 → Armes 8) — exclusive |
| Esprit | Local, fait maison | 2 valeurs | **Typogramme bord à bord** sur bleu — exclusive |
| Esprit | ELLE.be 2025 | une parution | **Cachet de presse** (dos d'assiette) |
| Esprit | Fin | action | Appel de fin |
| Infos | Ouverture | adresse + plan | **Plan stylisé dans le bassin d'une assiette** — exclusive |
| Infos | La semaine | 7 jours, 2 fermés | **Rangée de 7 soucoupes** (O8, items répétés justifiés) — exclusive |
| Infos | Téléphone et réseaux | numéro géant unique du site | **Numéro d'affiche** sur bleu — exclusive |
| Infos | Fin | itinéraire | Appel de fin |
Aucun motif trois fois de suite ; photo/texte : 0. Seul motif partagé : l'appel de fin (R16 l'exige), rédigé différemment par page.

## Elevation & Depth
Aucune ombre de carte. Profondeur par superposition : l'assiette passe sous le titre ; une ombre portée douce et unique sous l'assiette (lumière du jour, 0 24px 48px bleu 18 %).

## Shapes
Cercle (assiette, soucoupe, cachet), feston (bord de section), pilule (bouton). Aucun rectangle arrondi pour encadrer une section.

## Motion & Micro-interaction
- Entrée (accueil) : l'assiette se pose (translate + rotation −8° → 0, 640 ms), puis le h1 (décalé de 120 ms) ; le texte est visible avant animation (transform seulement, jamais d'opacité 0 initiale).
- Révélation au défilement liée à l'objet : le marli parlant tourne avec le défilement (`animation-timeline: scroll()`), la demi-assiette de la carte et la pile de l'esprit pivotent en entrant (`view()`).
- Interaction signature : « tourner l'assiette » — survol ou focus d'un plat de la liste d'accueil : l'assiette tourne pour amener ce plat en haut du marli, et le bassin l'écrit.
- Transition de page : `@view-transition` multipage, élément partagé `view-transition-name: assiette` (l'assiette glisse d'une position à l'autre) et `titre` (h1), 560 ms.
- Survols : 2 propriétés au moins sur tous les liens du site (couleur + soulignement épaissi et décalé, ou fond + translation). Le pied KYW reste intact.
- `prefers-reduced-motion: reduce` : aucune rotation ni translation ; transition de page coupée ; seules les couleurs changent.

## Voice & Content Strategy
Tutoiement non ; vouvoiement chaleureux, phrases courtes, rien d'inventé. Titres de section = phrases propres au lieu. Ce qui manque est dit en formule client (« La carte complète et ses prix sont affichés sur place »). Format fr-BE : 9 h 30, 0474 06 92 27. Jamais « à confirmer », « source » ni méthode visible.

## Components
Système de l'objet (R1), réutilisé sur chaque page :
1. **Assiette** (`Assiette.astro`) : disque à bord festonné (path unique), marli à godrons (`repeating-conic-gradient`), aile, bassin porcelaine. Variantes : pleine (accueil), demi au bord (carte), pile (esprit), plan (infos), cassée (404).
2. **Marli parlant** : texte réel en couronne (`textPath`) sur le marli : plats, adresse ou valeurs selon la page.
3. **Feston** : bord de section découpé comme le bord d'assiette (`mask` radial), à chaque changement de fond.
4. **Cachet** (`Cachet.astro`) : marque de dos d'assiette (double anneau, texte en couronne) : pied de chaque page, presse, 404, favicon, image OG.
5. **Tour d'assiette** : transition de page à élément partagé (assiette + titre).

## Do's and Don'ts

### Socle D5 (R1–R20)
- R1 Do : l'assiette est un système (5 composants ci-dessus) visible comme composant dans un écran de chaque page ; concept en une phrase tirée de la vaisselle chinée. Don't : un site valable pour un autre café en changeant les textes.
- R2 Do : une ouverture propre par page et une forme exclusive par page (plan ci-dessus), une scène pleine page sur l'accueil. Don't : la charpente héros 50/50 → liste à filets → photo/texte → numéro géant → pied en colonnes.
- R3 Do : premier écran plein, assiette et titre composés ensemble par chevauchement. Don't : vide > 200 px dans une colonne à 1440×900.
- R4 Do : h1 de l'accueil = le nom, ≥ 88 px à 1440, plus gros élément typographique. Don't : copie d'un logo.
- R5 Do : classer les photos avant la mise en page — ici aucune ; table vide notée. Don't : filet autour d'une photo, photo agrandie, même héros sur deux pages.
- R6 Do : sans photo de produit, le héros montre l'objet du lieu portant les plats réels (R7). Don't : objet vide ou flou en grand.
- R7 Do : stratégie écrite = système typographique fort sur l'assiette. Don't : icône SVG en formes primitives agrandie ; plus de 6 pictos du même gabarit.
- R8 Do : deux voix (Corben / Instrument Sans), contenu ≥ 15 px, AA, 5 niveaux, un seul effet > 100 px par page, jamais identique d'une page à l'autre. Don't : prix plus grand que le plat.
- R9 Do : 3 fonds au plus (porcelaine, bleu, jaune) et 1 accent ; ≥ 2 changements de fond sur l'accueil ; grain d'émail ; changements dessinés par feston. Don't : filet systématique entre sections.
- R10 Do : entrée, révélation, interaction signature, transition à élément partagé 400–700 ms, survols à 2 propriétés partout ; tout coupé en reduced-motion. Don't : survol en couleur seule.
- R11 Do : carte < 15 lignes = une seule composition sans sous-navigation, 3 niveaux (vedette, signatures, reste), « prix sur place » une seule fois. Don't : column-count sur la carte.
- R12 Do : tout prix de donnees.json sur la ligne de son plat — donnees.json n'en a aucun. Don't : inventer un prix.
- R13 Do : l'accueil nomme au moins 3 plats réels (5 sur le marli et dans la liste).
- R14 Do : n'afficher que les faits sûrs ; pas de fondateurs ni d'année d'ouverture ; pas de statut « ouvert maintenant » ; jour courant mis en évidence seulement parce qu'il a une vraie valeur. Don't : affirmer la réservation.
- R15 Do : un fait développé à un seul endroit ; horaires en phrase (jours identiques) + rangée de jours sur infos ; pied en une ligne ; fr-BE. Don't : frise sans 3 dates réelles.
- R16 Do : un bouton plein jaune par écran (Appeler), numéro en très grand une seule fois (infos), appel de fin propre à chaque page, en-tête sticky avec le nom en HTML, liens externes signalés (↗), plan stylisé sur infos, Instagram et Facebook mis en avant, pied complet au-dessus du pied KYW inchangé.
- R17 Do : héros mobile composé à part (assiette recentrée en bas), nom + assiette + bouton dans 390×844 ; commandes d'en-tête au même style.
- R18 Do : h1 des pages intérieures dans les 500 premiers pixels.
- R19 Do : og:* + og:image 1200×630 composée, favicon + apple-touch-icon, canonical, JSON-LD Restaurant (champs sûrs), 404 de marque, polices woff2 sous-ensemble préchargées ≤ 60 Ko, pas de CSS Google externe.
- R20 Do : relecture visuelle composant par composant à 1440 et 390, deux tours au plus.

### Outils D5
| Outil | Décision | Raison |
|---|---|---|
| O1 Nom en affiche | **Retenu** | Nom court (« Le Brunchist ») et aucune photo : le nom en affiche sur l'assiette fait l'image. |
| O7 Plats signatures en affiche | **Retenu** | 5 spécialités réelles ; liste de grand corps qui pilote la rotation de l'assiette (sans prix : aucun connu). |
| O8 Horaires en image | **Retenu** | Deux jours fermés et cinq jours identiques : 7 soucoupes, jour courant allumé ; sans statut ouvert/fermé (jours fériés inconnus, R14). |
| O5 Note et distinctions en clair | **Retenu (forme presse)** | Pas de note, mais deux parutions réelles (Namur.top 2023, ELLE.be 2025) traitées en citation et en cachet, avec lien. |
| O2, O3, O10, O11 | Écartés | Aucune photo. |
| O4 Bandeau de chiffres | Écarté | Pas 3 chiffres réels. |
| O6 Grille de tarifs | Écarté | Aucun prix. |
| O9 Contraste d'échelle des titres | Écarté | Ferait un second effet > 100 px par page (R8). |
| O12 Index de carte | Écarté | Carte de 6 lignes (R11). |
