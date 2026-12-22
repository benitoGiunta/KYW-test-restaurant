---
version: alpha
name: Maison des Desserts — la carte de comptoir
description: Système visuel de la maquette KYW de La Maison des Desserts (Namur), salon de thé-pâtisserie, boulangerie et chocolaterie rue Haute Marcelle.
colors:
  primary: "#1F4636"
  on-primary: "#F6F1E7"
  primary-hover: "#163428"
  surface: "#F6F1E7"
  surface-raised: "#FBF8F2"
  on-surface: "#221F1B"
  on-surface-muted: "#5E564C"
  rule: "#D8CDB9"
  inverse-surface: "#2A2724"
  on-inverse-surface: "#F1EADC"
  gilt: "#C9A36A"
  focus: "#1F4636"
typography:
  display:
    fontFamily: Libre Caslon Display
    fontSize: 4.5rem
    fontWeight: 400
    lineHeight: 1.02
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Libre Caslon Display
    fontSize: 3rem
    fontWeight: 400
    lineHeight: 1.08
  headline-md:
    fontFamily: Libre Caslon Display
    fontSize: 2rem
    fontWeight: 400
    lineHeight: 1.15
  headline-sm:
    fontFamily: Libre Caslon Display
    fontSize: 1.5rem
    fontWeight: 400
    lineHeight: 1.2
  body-lg:
    fontFamily: Source Sans 3
    fontSize: 1.25rem
    fontWeight: 400
    lineHeight: 1.55
  body-md:
    fontFamily: Source Sans 3
    fontSize: 1.0625rem
    fontWeight: 400
    lineHeight: 1.6
  body-sm:
    fontFamily: Source Sans 3
    fontSize: 0.9375rem
    fontWeight: 400
    lineHeight: 1.5
  label-md:
    fontFamily: Source Sans 3
    fontSize: 0.8125rem
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0.08em
  price:
    fontFamily: Source Sans 3
    fontSize: 1.0625rem
    fontWeight: 600
    lineHeight: 1.4
    fontFeature: '"tnum" 1, "lnum" 1'
rounded:
  none: 0px
  sm: 2px
  full: 999px
spacing:
  2xs: 0.25rem
  xs: 0.5rem
  sm: 0.75rem
  md: 1rem
  lg: 1.5rem
  xl: 2.5rem
  2xl: 4rem
  3xl: 6.5rem
  gutter: 1rem
  measure: 65ch
  page-max: 1240px
motion:
  state-change:
    duration: 160ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 320ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0.7, 0.2, 1)
  page-transition:
    duration: 240ms
    delay: 0ms
    timingFunction: ease-in-out
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.sm}"
    padding: 0.875rem
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
    textColor: "{colors.on-primary}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.sm}"
    padding: 0.875rem
  menu-line:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
  menu-price:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.price}"
  menu-note:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface-muted}"
    typography: "{typography.body-sm}"
  band-dark:
    backgroundColor: "{colors.inverse-surface}"
    textColor: "{colors.on-inverse-surface}"
  band-dark-accent:
    backgroundColor: "{colors.inverse-surface}"
    textColor: "{colors.gilt}"
  divider:
    backgroundColor: "{colors.rule}"
    height: 1px
  focus-ring:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.focus}"
    size: 3px
  card-paper:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.none}"
    padding: 1.5rem
---

# La Maison des Desserts — la carte de comptoir

## Overview

La référence est un objet précis : **la carte imprimée du comptoir et l'étiquette de la boîte à gâteaux d'une vieille pâtisserie-chocolaterie namuroise**, posées dans le salon de thé de la rue Haute Marcelle : murs rayés anthracite et crème, lambris blancs, appliques en laiton, enseigne émaillée vert bouteille au-dessus de la vitrine, et la marque dorée « E. de Hucorne » sur le ruban de chaque boîte.

Le site se comporte comme cette carte : on la consulte debout au comptoir, téléphone en main, pour savoir ce qui est servi, à quel prix, et quand la porte est ouverte. Il est posé et fier de la maison, mais ne se donne jamais en spectacle. Les photos des vrais gâteaux, pains et salles portent l'appétit ; la typographie porte la dignité ; le reste se tait.

Public : Namurois qui choisissent où déjeuner ou prendre le thé, visiteurs du vieux Namur (quartier Saint-Loup) qui cherchent une maison avec une histoire, familles qui commandent cougnous, bûches ou pralines pour les fêtes. Beaucoup arrivent sur téléphone.

Émotion visée : le calme d'une maison familiale bien tenue. Marges généreuses, vrais prix en colonnes nettes, aucun compte à rebours, aucun badge, aucun éloge inventé.

## Colors

Un système papier et encre, avec une couleur de maison et un accent précieux.

- **Papier de comptoir** {colors.surface} est le fond : la crème chaude du carton de la carte et des lambris du salon, jamais du blanc pur. {colors.surface-raised} est une feuille un peu plus claire, réservée à la carte des horaires et à la carte des commandes de fêtes.
- **Encre du salon** {colors.on-surface} est l'anthracite chaud des murs rayés ; elle porte tout le texte. Le texte secondaire (description sous un plat, mention « à confirmer ») utilise {colors.on-surface-muted}, qui reste AA sur le papier.
- **Vert enseigne** {colors.primary} est le vert bouteille de l'enseigne. C'est la seule couleur interactive : liens, bouton principal, anneau de focus ({colors.focus}), entrée de navigation active. Il ne remplit jamais de grande surface, sauf le bouton principal.
- **Mur du salon** {colors.inverse-surface} avec {colors.on-inverse-surface} sert à une seule bande sombre par page au plus (la bande horaires/adresse de l'accueil), en écho à la salle rayée.
- **Ruban doré** {colors.gilt} n'apparaît que sur le mur sombre : filet fin, petite étiquette, chiffre. Le doré sur le papier échoue au contraste et fait bon marché : interdit.
- **Filet** {colors.rule} est le trait fin entre lignes de carte et entre sections, comme les points de conduite d'une liste de prix imprimée.

## Typography

Deux familles, pour deux métiers (le texte « d'un instant » et le texte « avec lequel on vit »).

- **Libre Caslon Display** (titres uniquement, 1,5 rem et plus). Une Caslon à fort contraste qui rappelle les lettres gravées des vieilles enseignes belges et le titre de l'identité de la maison, sans la copier. Jamais sous 1,5 rem : ses déliés disparaissent en petit. Titres en `text-wrap: balance`.
- **Source Sans 3** (texte, interface, prix). Une humaniste de travail, grand œil, ouvertures franches, vrais chiffres tabulaires. Texte courant à 1,0625 rem (17 px) au moins, interlignage 1,6, justification limitée à 65 caractères. Les prix utilisent le style `price` (chiffres tabulaires alignés) pour que « 8,60 € » et « 18,20 € » s'alignent en colonne.
- **Étiquettes** (surtitres de section, jours) en `label-md` : capitales espacées (0,08 em), graisse 600, toujours courtes.
- Échelle d'un rapport d'environ 1,33 à 1,5 : 1,0625 → 1,5 → 2 → 3 → 4,5 rem. Les tailles d'affichage sont fluides (`clamp()`) entre téléphone et écran de 1440 px ; les valeurs ci-dessus sont les maxima de bureau.
- Polices auto-hébergées en WOFF2 (sous-ensemble latin), `font-display: swap`, les deux fichiers critiques préchargés ; repli Georgia / sans système avec `font-size-adjust: from-font` pour limiter le saut à l'échange. Poids total sous 80 Ko.

## Layout

Une colonne centrée d'au plus {spacing.page-max}, avec une gouttière de {spacing.gutter} sur téléphone (2,5 rem sur bureau). Le texte courant ne dépasse jamais {spacing.measure}.

- L'accueil s'ouvre sur un héros partagé : la photo de la vitrine de Noël d'un côté, le nom et une phrase sur le papier de l'autre. Sur téléphone la photo vient d'abord, recadrée en 4:5.
- La carte est une liste de prix en deux colonnes sur bureau (index des catégories collant à gauche, lignes à droite) et en une colonne sur téléphone, où l'index devient une rangée de liens défilant horizontalement.
- Rythme vertical selon l'échelle d'espacement : {spacing.2xl} entre sections sur téléphone, {spacing.3xl} sur bureau ; {spacing.lg} entre un titre et son contenu.
- Aucune hauteur fixe : le contenu fixe la hauteur, le texte survit au zoom à 200 %.

## Elevation & Depth

Plat, comme du papier sur un comptoir. Aucune ombre portée sur les cartes ; la séparation vient du changement de ton du papier ({colors.surface-raised}), des filets ({colors.rule}) et de l'unique bande sombre. Les photos sont posées à fond perdu dans leur cadre, sans bordure ni coin arrondi.

## Shapes

Coupé à angle droit, comme une carte imprimée. Coins {rounded.none} pour images et cartes ; boutons en {rounded.sm} pour qu'ils se lisent comme touchables. La pilule ({rounded.full}) est réservée aux puces de catégories de la carte sur téléphone.

## Motion & Micro-interaction

Le mouvement est presque absent, à dessein.

- Les changements d'état (soulignement de lien, ton du bouton) utilisent `state-change`.
- Le tiroir de navigation sur téléphone glisse par le mécanisme natif de défilement aimanté (scroll-snap), son voile suivant le geste.
- La navigation de page en page utilise une transition de vue inter-documents (court fondu, `page-transition`), seulement sous `prefers-reduced-motion: no-preference`.
- Ni apparition au défilement, ni parallaxe, ni carrousel automatique.

## Voice & Content Strategy

Français, vouvoiement, phrases déclaratives courtes, dans le registre de la maison (« Toutes nos réalisations sont fabriquées par nos équipes passionnées »). Uniquement des faits tirés des sources de la maison ; quand elles se contredisent (dates de fondation 1946 / 1987 / 1993), le site le dit simplement au lieu de trancher. Ce qui est inconnu est omis ou marqué « à confirmer ». Aucun avis, aucune note, aucun formulaire de réservation : les vrais canaux sont le téléphone 081 22 74 51, l'adresse e-mail et la boutique en ligne existante.

## Components

- **button-primary** : vert enseigne, texte papier ; un seul par écran au plus (« Appeler le 081 22 74 51 »).
- **button-secondary** : papier, bord vert d'1 px, texte vert, pour l'action secondaire.
- **menu-line** / **menu-price** / **menu-note** : nom du plat à gauche, prix aligné à droite en chiffres tabulaires, description atténuée dessous ; lignes séparées par le **divider** ({colors.rule}).
- **band-dark** / **band-dark-accent** : la bande « mur du salon » avec étiquettes dorées.
- **card-paper** : la feuille de papier relevée pour les horaires et les commandes de fêtes.
- **focus-ring** : anneau de 3 px vert enseigne, décalé de 3 px, sur tout élément focalisable.

## Do's and Don'ts

- Montrer les vrais prix tels qu'imprimés sur la carte de la maison, en chiffres tabulaires.
- Garder le doré pour la bande sombre uniquement.
- Marquer « à confirmer » en texte atténué plutôt que cacher ou inventer.
- Ne pas ajouter d'avis, d'étoiles, de compteurs ni de faux formulaire de réservation.
- Ne pas composer Libre Caslon Display sous 1,5 rem ni en longs paragraphes.
- Pas plus d'une bande sombre par page ; pas de vert en fond de grandes surfaces.
