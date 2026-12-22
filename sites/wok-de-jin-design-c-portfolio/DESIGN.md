---
version: alpha
name: Wok de Jin · Laque et vermillon
description: Système visuel du site vitrine de Wok de Jin, buffet asiatique à volonté à Jambes (Namur). Laque noire, vermillon des chaises de la salle, papier crème pour lire les prix.
colors:
  primary: "#B5231B"
  primary-strong: "#8E1A13"
  on-primary: "#FFF8EE"
  ink: "#15100D"
  ink-raised: "#221A16"
  on-ink: "#F4ECDF"
  on-ink-muted: "#BFB2A4"
  paper: "#F6EFE4"
  paper-sunk: "#EDE3D4"
  on-paper: "#1C1512"
  on-paper-muted: "#5C5048"
  gold: "#D7A54A"
  rule-paper: "#716255"
typography:
  display-xl:
    fontFamily: Instrument Serif
    fontSize: 104px
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: -0.01em
  display-lg:
    fontFamily: Instrument Serif
    fontSize: 64px
    fontWeight: 400
    lineHeight: 1.02
    letterSpacing: -0.005em
  heading-md:
    fontFamily: Instrument Serif
    fontSize: 36px
    fontWeight: 400
    lineHeight: 1.1
  price-xl:
    fontFamily: Instrument Serif
    fontSize: 56px
    fontWeight: 400
    lineHeight: 1
    fontFeature: '"lnum" 1, "tnum" 1'
  body-lg:
    fontFamily: Instrument Sans
    fontSize: 20px
    fontWeight: 400
    lineHeight: 1.55
  body-md:
    fontFamily: Instrument Sans
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.6
  body-sm:
    fontFamily: Instrument Sans
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
  label-md:
    fontFamily: Instrument Sans
    fontSize: 13px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0.12em
    fontVariation: '"wdth" 85'
  button:
    fontFamily: Instrument Sans
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: 0.01em
rounded:
  none: 0px
  sm: 3px
  full: 999px
spacing:
  2xs: 4px
  xs: 8px
  sm: 16px
  md: 24px
  lg: 40px
  xl: 64px
  2xl: 104px
  gutter: 16px
  measure: 66ch
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 160ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
  page-change:
    duration: 320ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
components:
  page-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    typography: "{typography.body-md}"
  page-ink-muted:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink-muted}"
  panel-ink-raised:
    backgroundColor: "{colors.ink-raised}"
    textColor: "{colors.on-ink}"
  page-paper:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.on-paper}"
    typography: "{typography.body-md}"
  page-paper-muted:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.on-paper-muted}"
  panel-paper-sunk:
    backgroundColor: "{colors.paper-sunk}"
    textColor: "{colors.on-paper}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    padding: 14px
    height: 48px
  button-primary-hover:
    backgroundColor: "{colors.primary-strong}"
    textColor: "{colors.on-primary}"
  button-ghost-on-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    rounded: "{rounded.full}"
    height: 48px
  eyebrow-on-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.gold}"
    typography: "{typography.label-md}"
  eyebrow-on-paper:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.primary}"
    typography: "{typography.label-md}"
  price-table:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.on-paper}"
    typography: "{typography.price-xl}"
  price-table-rule:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.rule-paper}"
  seal:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.sm}"
    size: 88px
---

# Wok de Jin · Laque et vermillon

## Overview

Le site parle comme la salle : laque noire, chaises vermillon, nappes et papier clair. Deux climats alternent. Les sections « ambiance » (accueil, salle, wok et teppanyaki, réveillon) sont sur fond laque, les photos y tiennent la scène. Les sections « à lire » (prix, horaires, conditions) passent sur papier crème, plus calme, où les chiffres sont composés grands et alignés comme sur une ardoise de comptoir.

Le parti pris : **les prix ne se cachent pas**. Le site actuel les range derrière des onglets ; ici, la grille des six tarifs (trois services, deux formules) est la pièce maîtresse de l'accueil, juste sous la photo d'ouverture. Le public est familial et local : on veut savoir combien, quand, où se garer, si les enfants paient. Le ton visuel reste chaleureux et généreux, jamais « luxe » : pas de doré partout, pas de caractères chinois décoratifs plaqués.

## Colors

La palette part des photos de la salle (rouge des chaises, noir des plafonds) et du logo noir et blanc.

- **Vermillon (`primary`, #B5231B)** : action principale (Réserver, Appeler), sceau du logo, filets d'accent. Une seule action vermillon par écran. Texte crème dessus : contraste AA.
- **Vermillon profond (`primary-strong`, #8E1A13)** : survol et état pressé.
- **Laque (`ink`, #15100D) et laque relevée (`ink-raised`)** : fonds des sections d'ambiance et de la navigation.
- **Crème (`on-ink`) et taupe clair (`on-ink-muted`)** : textes sur laque.
- **Papier (`paper`, #F6EFE4) et papier creusé (`paper-sunk`)** : sections à lire, carte, infos.
- **Encre (`on-paper`) et brun gris (`on-paper-muted`)** : textes sur papier.
- **Or mat (`gold`, #D7A54A)** : réservé aux petites étiquettes (sur-titres) sur fond laque. Jamais en aplat, jamais sur papier (contraste insuffisant).
- **Filet (`rule-paper`)** : séparateurs de la grille des prix, au moins 4,5:1 sur le papier pour servir aussi de texte secondaire.

## Typography

Deux familles d'une même fonderie (Instrument), pour un contraste de structure net et un ADN commun : **Instrument Serif** pour les titres et les prix (empattements fins, dessin étroit, voix de carte de restaurant soignée), **Instrument Sans** variable (graisse 400 à 700, largeur 75 à 100) pour tout ce qui se lit et se clique.

- Corps à 18 px minimum (`body-md`), interlignage 1,6, mesure plafonnée à 66 caractères.
- Échelle de quarte (1,333) à partir de 18 px : 24, 32 (≈ `heading-md` 36), 56–64 (`display-lg`), 104 (`display-xl`). Les tailles de titre sont fluides (`clamp()`), la valeur du jeton est le maximum à 1440 px ; à 390 px, `display-xl` descend à 52 px et `display-lg` à 40 px.
- Prix en chiffres alignés (`lnum`, `tnum`) dans le serif, grands : le chiffre est le titre.
- Étiquettes (`label-md`) en capitales espacées, sans étroit (`wdth` 85), toujours courtes.
- Chargement : polices auto-hébergées en WOFF2, sous-ensemble latin, `font-display: swap`, serif préchargé (titre de l'accueil), `font-size-adjust: from-font` pour limiter le saut au remplacement. Budget total ≈ 100 Ko.
- Titres en `text-wrap: balance`, paragraphes en `text-wrap: pretty`.

## Layout

Grille fluide à 12 colonnes au-delà de 960 px, une colonne en dessous, gouttière latérale de 16 px sur mobile (`gutter`), contenu plafonné à 1320 px. Rythme vertical sur l'échelle `spacing` (4, 8, 16, 24, 40, 64, 104) ; les sections respirent en `xl` sur mobile et `2xl` sur desktop. Les photos sont posées à fond perdu ou en colonnes asymétriques (7/5), jamais en vignettes égales alignées.

## Elevation & Depth

Pas d'ombres portées. La profondeur vient du contraste laque/papier et d'un léger dégradé noir sur les photos pour lire le texte posé dessus. La navigation collée en haut prend un fond laque translucide flouté au défilement.

## Shapes

Angles vifs pour les photos et les panneaux (`rounded.none`) : la laque est tranchée. Seuls les boutons sont en pilule (`rounded.full`), pour être reconnus comme actions au premier coup d'œil. Le sceau vermillon (logo) a un arrondi minimal (`rounded.sm`), comme un tampon.

## Motion & Micro-interaction

Mouvement sobre. Retour d'état sur les boutons et liens en 120 ms (couleur, soulignement). Le menu mobile entre en 280 ms en décélérant et sort en 160 ms. Entre les pages, un fondu court par View Transitions inter-documents (`page-change`). Rien ne boucle, pas d'apparition au défilement. Tout le mouvement spatial est désactivé sous `prefers-reduced-motion: reduce` ; les changements de couleur restent.

## Voice & Content Strategy

Français de Belgique, tutoiement exclu, vouvoiement simple. Phrases courtes, concrètes : ce que l'on mange, ce que cela coûte, quand c'est ouvert. Aucun superlatif invérifiable, aucun avis client, aucune date d'ouverture ni histoire de famille : elles ne sont pas connues. Ce qui manque est omis ou marqué « à confirmer ». Les heures s'écrivent 12:00–14:00, les prix « 16,80 € ». Boutons à l'infinitif ou au nom d'action : « Réserver le réveillon », « Appeler le 081 30 68 88 ».

## Components

- **Bouton principal** (`button-primary`) : pilule vermillon, texte crème, 48 px de haut minimum (cible tactile).
- **Bouton fantôme sur laque** (`button-ghost-on-ink`) : contour crème, fond transparent.
- **Sur-titre** (`eyebrow-on-ink`, `eyebrow-on-paper`) : étiquette au-dessus des titres de section.
- **Grille des prix** (`price-table`, `price-table-rule`) : vrai tableau HTML (services en colonnes, formules en lignes), qui s'empile en cartes sous 600 px de conteneur.
- **Sceau** (`seal`) : logo rond Wok de Jin dans la navigation.
- **Navigation** : une seule liste de liens, en ligne quand elle tient, en popover natif sinon ; page courante marquée par `aria-current` et un trait.

## Do's and Don'ts

- Do afficher les six tarifs en clair, avec « par personne, hors boissons » ou le détail des boissons.
- Do garder une seule action vermillon par écran.
- Do maintenir le contraste AA (4,5:1 texte courant, 3:1 grands titres et filets).
- Don't utiliser l'or sur fond papier ni en aplat.
- Don't inventer de plats, de notes d'avis, d'historique ou de chiffres.
- Don't montrer les photos de convives (visages, droit à l'image non confirmé).
- Don't ajouter d'animation au défilement ni de carrousel automatique.
