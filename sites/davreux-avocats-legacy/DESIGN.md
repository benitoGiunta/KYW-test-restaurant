# DESIGN · THALES Namur · variante legacy

**Hallmark · v2.0.0 · variante legacy KYW**

- **Redesign** · full · accueil, avocats-namur, avocat/<5>, matieres, vision, contact, informations-juridiques, 404
- **Before** · 32 FAIL, 33 REFLEX (AUDIT.md) ; la page Namur ne liste que des noms
- **Keeps** · logo, bleu nuit et or, Cormorant, énoncé en ouverture, portraits, liens tel et e-mail
- **Files** · créé : `sites/davreux-avocats-legacy/` ; rien supprimé hors actualités et recrutement (liens sortants)
- **Shape** · Marquee Hero conservé (draw e1a738) · genre editorial · job : prendre contact
- **Theme** · brand (couleurs lues dans le logo #232947 et #b49446), dealt écartés : 1 Vellum (parchemin et blackletter, cliché juridique), 2 Ink (sarcelle contraire au logo), 3 Specimen (bleu d'encre et Bodoni, abandonnerait la marque)
- **Chrome** · nav : bandeau bleu nuit, logo, téléphone, liens · pied : letter close
- **Hero** · draw « Poster » remplacé par Stage : aucune photo de façade de Namur, la photo ne porte pas le texte ; révision 1 : détail de luminaires au héros (la salle, de ville non précisée, passe sur « Le cabinet » à côté de la mention des trois bureaux) et image de partage typographique
- **Signature** · l'index des matières de Namur, chaque matière reliée à l'avocat qui la pratique
- **Sections** · Hero · Matières (Index) · Avocats (rangée de portraits) · Le cabinet (énoncé) · Coordonnées (clôture) · Pied
- **Material** · réel : 5 portraits, salle de réunion au logo, luminaires ; absent : façade, horaires, honoraires
- **Comp** · 2 (comp.md), c1 retenue
- **Sweep** · phase 3

## Approche
Macrostructure 03 Marquee Hero ; empreinte Heading serif grand|Body index à filets|Divider fond teinté|Button plein et contour|Image salle en colonne|Reveal aucun. Posture calme, mêmes intentions de routes. Dérogations : actualités et recrutement non reproduits (rien de Namur), bandeau cookies et langues retirés, photo de Bruxelles non reprise. Route `specialites` renommée `matieres` (déontologie, vocabulaire). Écarts au draw : Band et Split gardés pour « Le cabinet » et la fiche.
Test miroir : un cabinet voisin avec portraits obtiendrait la rangée de portraits, pas l'index matière vers avocat en tête de page.

## System
- Genre editorial · Theme brand · Axes light/serif/navy · posture calme
- Tokens : `src/styles/tokens.css` (papier froid, encre bleu nuit, or réservé aux fonds sombres et aux filets)
- Polices auto-hébergées : Cormorant 600, Hanken Grotesk 400 à 600 (variable)
- Controls : primaire plein bleu nuit, secondaire contour, rayon 4 px, 48 px
- Motion : still, aucun reveal (le thème calme prime sur « un reveal par page ») ; survols 220 ms, filet de signature 420 ms, panneau de menu 220 ms ; coupé en mouvement réduit (`base.css`)
- Exports : tokens.css

## Composants
- Signature interactive : pointer ou focaliser un nom dans l'index allume (filet or, fond papier) toutes les matières de cet avocat ; CSS `:has`, sans script.
- Nav : une ligne logo, téléphone, adresse, liens ; sous 72rem menu Popover (bouton « Menu »), sous 40rem téléphone et adresse passent sur une seconde ligne. Téléphone et adresse au premier écran sur toutes les pages, 320 à 1920 px.
- Matières : Index en deux colonnes (`layout.md` § 5), filets, tout visible au téléphone ; matières du cabinet en rangées avec `<details>`.
- Avocats : portraits réels à leur taille (298 px au plus), Me seulement si barreau prouvé (pas François Davreux).
- Horaires : aucun (non publiés). Formulaire : aucun (le site d'origine n'en a pas).
- Pied : clôture en lettre puis section `aria-label`, puis KywFooter.

## Sur-utilisation
- [x] 1. audit avant refonte · preuve : AUDIT.md, `.hallmark/before.txt`
- [x] 2. deal journalisé · preuve : `.logs/davreux-avocats-legacy-deal.log`
- [x] 3. draw · preuve : `.logs/davreux-avocats-legacy-draw.log` (e1a738)
- [x] 4. scaffold --brand et stamp en tête · preuve : `src/styles/page.css:1`
- [x] 5. deux comps · preuve : comp.md
- [x] 6. sloplint --render par route · preuve : `.logs/davreux-avocats-legacy-sloplint.log`, 11 routes et stage hero, 0 FAIL, 0 REFLEX (waivers 44c, 59, 77, 78 en tête de `src/styles/page.css` ; 23 non déclenché avec la posture restrained)
- [x] 2 (liste complète). aucune `transition: all` ni géométrie animée · preuve : `src/styles/page.css` (opacity, transform, couleurs)
- [x] 6 (liste complète). `:focus-visible` 2 px, or sur fonds sombres · preuve : `src/styles/base.css`, `page.css` nav
- [x] 7. mouvement réduit et sans script · preuve : `base.css` media reduce ; menu ouvert JS coupé (mesure Playwright)
- [x] 17. hero en `svh` · preuve : `page.css` `.hero .photo img`
- [x] 19. aucun sticky · preuve : `page.css`
- [x] 30. SVG décoratif : aucun dans les pages
- [x] 48. un signal de survol, sur les liens et boutons · preuve : `page.css`
- [x] 49. `:active`, `:disabled`, contrôles 48 à 52 px · preuve : `page.css` ; mesure : aucun bouton hors 44 à 52
- [x] 56. un primaire plein par page · preuve : `src/pages/index.astro`, `contact.astro`
- [x] 58. une recette de conteneur, aucune pilule, aucun pattern de scroll · preuve : `tokens.css`
- [x] 63. `::selection`, `caret-color`, `scrollbar-color` · preuve : `base.css`
- [x] 72. responsive 72rem, 60rem, 48rem, 40rem ; 12 tailles x 12 pages : aucun débordement, aucun texte sous 17 px, aucune cible sous 44 px
- Cases 20 à 24, 29 (radios-onglets, vidéo, reveal, inputs, tooltip, envoi) : sans objet, aucun de ces composants.

## Hero review et comp
- `hero-review: fix · 1 finding · 1 resolved` (self, pas d'outil Agent) : titre petit face à la photo, porté à `clamp(2.75rem, 5.2vw, 5.25rem)`.
- `comp: 2 built, no key · c1 chosen · reproduced (checked at 1280x800)`. Masse : photo à droite sur 7 colonnes, oui (luminaires depuis la révision 1). Intervalle : texte et photo à 48 à 120 px, oui. Entrée : titre, langues, actions, oui. Plus grand écart : l'adresse est passée dans le bandeau (visible sur toutes les pages), le hero ne la répète plus.
