# ANTISLOP, Épices & Nous, portfolio (Delivery Gate)

Skills : antislop 4.1.4 (miqdadbadjuber/anti-slop@39f240b) avec ui, copywriting, human, layoutmobile ; frontend-design (anthropics/skills@c82f95b) ; avoid-ai-writing-fr 1.0.0 (jurigis/avoid-ai-writing-multilingual@1dac06d).
Design Read : vitrine d'une maison gastronomique familiale, langage feutré brun et cuivre, ENERGY 2 / RHYTHM 3 / MOTION 2 (voir DESIGN.md).
Impeccable 4.13.20 : 28 signalements avant (7 slop, 21 quality), 5 après (5 quality : contraste statique du remplissage de bouton masqué au repos, non reproduit dans le navigateur ; 2 photos des onglets en fondu, `aria-hidden`).

## Changements
- Libellés : fin des capitales espacées (`.petite-cap`, boutons, nav, onglets, formulaire, valeurs) ; Source Serif italique, casse normale. Capitales gardées pour le nom de la maison et les titres de page (motif).
- Eyebrows supprimés : l'adresse ne coiffe plus le h1 d'accueil ; le `sur` des pages intérieures passe sous le titre.
- Contraste : bouton « Réserver » de l'en-tête sur la page réservation (encre brune sur brun, 1,5:1) rendu plein orange ; nav mobile 32 px portée à 44 px ; interlignage des sous-titres Boska 1,15 porté à 1,3 ; gouttière en padding de `.wrap` (même colonne).
- Copy réécrite (14 textes) : accroche du hero (le slogan « Là où la passion… » remplacé par les faits), CTA « Découvrir la maison » x2 remplacés par l'action réelle, espaces (« dynamique », « bat son plein »), histoire (« reflète la passion »), bio, 404, bloc « Ce qui compte » (trois puces nominales encadrées) devenu une phrase.

## Block 1, Hard Gate
- R-02 PASS : 0 tiret cadratin dans le texte des 7 pages construites (contrôle sur le HTML de dist).
- R-03 PASS : débordement horizontal 0 px à 390 et 1440 px (Playwright) ; cibles de nav 44 px.
- R-17 / R-18 / R-36 / R-38 PASS : chiffres (3, 52, 2, 1999, 13,5/20) et citation Gault&Millau sourcés dans le dossier ; aucun avis inventé ; aucun fait ajouté.
- R-23 PASS : aucun logo ni portrait créé ; photos du client.
- R-24 / R-26 PASS : nav vers 4 pages existantes ; réservation = lien externe réel ; onglets et bouton pause fonctionnels (code inchangé).
- R-25 PASS : contrôle des couleurs calculées dans Chromium sur accueil, carte, réservation : aucun texte sous 4,5:1 (3:1 grands textes).
- R-27 PASS (N/A) : pas de vue de données dynamique.
- R-28 PASS (N/A) : pas de FAQ.
- R-32 PASS : `:focus-visible` 2 px orange clair ; Échap ferme le menu mobile ; `#main:focus` sans contour uniquement sur la cible du lien d'évitement (non interactive).
- R-33 PASS : modifications écrites dans les sources Astro/CSS.
- R-34 PASS (N/A) : un seul thème, sombre par identité de marque (brun du logo).
- R-35 PASS, par inspection et capture : build OK, 0 erreur console sur accueil, histoire, réservation ; clic réel non enregistré élément par élément (contrôle partiel, signalé).
- R-37 PASS : DESIGN.md écrit depuis la direction existante.
- R-39 PASS : `lang`, un h1 par page, landmarks, alt sur toutes les images, `cursor: pointer` sur `.btn` et onglets, `prefers-reduced-motion` respecté.
- R-40 PASS : toutes les `<img>` ont width/height (contrôle dist) ; hero `fetchpriority="high"` non lazy ; aucune métrique annoncée.

## Block 2, Purpose-Gate
- R-01 PASS : aucun dégradé d'aplat. R-04 PASS : pas d'icônes. R-06 PASS : capitales réservées au nom (identité). R-07 PASS. R-08 PASS : une seule flèche « ↓ », sur le lien qui défile vers le menu. R-09 PASS : plus d'étiquette au-dessus du h1. R-10/12/13 PASS. R-14 PASS : chapitres asymétriques, pas de cartes. R-19 PASS : rideau et chiffre, réduits en reduced motion. R-22 PASS.

## Block 3, Liveliness
Dials déclarés PASS ; rythme varié (chapitres inversés, citation, onglets, galerie) PASS ; un point focal par écran (chiffre) PASS ; un accent (orange) PASS ; motif (chiffre + rideau) PASS ; Design Read PASS.

## Block 4, Craftsmanship
C-1 à C-5 PASS ; R-05 PASS ; R-11 PASS (radius 0, logo rond) ; R-15 PASS (CTA explicites) ; R-16 PASS ; R-20 PASS ; R-21 PASS (sombre justifié par la marque) ; R-29 PASS (brun, ivoire, orange) ; R-30 PASS ; R-31 PASS (raisons dans DESIGN.md et commentaires CSS).

**Gate : PASS** (réserve : R-35 vérifié par capture et inspection, pas par un clic enregistré de chaque contrôle).
