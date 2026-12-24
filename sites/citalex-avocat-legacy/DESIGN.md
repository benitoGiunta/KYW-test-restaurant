---
name: CITALEX
theme: Grid (Hallmark), deal 1/3
colors: { paper: "oklch(97.5% 0.005 90)", paper-2: "oklch(94.2% 0.006 90)", ink: "oklch(19% 0.022 266)", muted: "oklch(47% 0.016 266)", field: "oklch(44% 0.2 266)", field-ink: "oklch(97.5% 0.005 90)", mark: "oklch(57% 0.215 29)" }
typography: { display: "Radio Canada Big 700", body: "Radio Canada 400 et 500, 17px / 1.5" }
rounded: 0
spacing: { section: "96px (64px au téléphone)", gutter: "64px (20px)", container: "1440px" }
---
# Picks
**Hallmark · v2.0.0 · variante legacy KYW**
- Redesign : full ; contenu et routes gardés, système et composition neufs
- Before : 61 FAIL (AUDIT.md) ; Keeps : routes, matières, tarif, horaires, photos ; Files : `src/`, `public/photos/`
- Shape : kept (multi-pages) ; draw 647e42 ; job : book
- Theme : Grid, dealt 1/3, seed law-firm-namur-lawyers-c655·8427b6db·2026-12-24·r0. Écartés : Almanac (ardoise et magenta, tableaux de données que le cabinet n’a pas), Vellum (blackletter, cliché patrimonial)
- Chrome : nav bord à bord avec téléphone (échange : « search-led » du draw, pas de recherche) ; pied mât ; barre d’appel collante au téléphone (action du draw ; pas de créneaux, aucun publié)
- Hero : Stage ; Signature : les deux associées face à la Meuse, puis champ outremer des matières
- Sections accueil : hero, photo d’équipe sans titre, matières, avocates, adresse et horaires, rendez-vous avec photo
- Material : photos du client ; absent : avis, chiffres, e-mail, aide juridique
- Comp : c1 (comp.md) ; Sweep : phase 3

# Approche
Macrostructure d’origine gardée (multi-pages, hero calme). Dérogations : diaporama remplacé par une photo (18) ; cartes matières par index (8, 83) ; accordéon et atouts retirés (superlatifs) ; formulaire sans envoi, `data-endpoint=""` (70).
Test miroir : un autre cabinet n’aurait pas cette vue de Namur avec ses associées ; le champ outremer reprend le bleu du client.

# Composants
- Matières : Index en rangées (layout.md § 5), mandats groupés. Avocates : portrait, barreau, matières, fonctions. Horaires : liste `dl` (§ 5.16), jour fermé en muted. Pied : mât. Photos natives, pas de duotone (answered).
- Un seul champ outremer par page ; rouge réservé au carré du mot-marque et aux états choisis.

# Sur-utilisation
- [x] 1. Sloplint avant · preuve : `.hallmark/before.txt`
- [x] 2. Deal puis draw avec journal partagé · preuve : page.css:1
- [x] 3. Deux comps capturés · preuve : comp.md
- [x] 4. Stamp et critique en tête de CSS · preuve : page.css:1-4
- [x] 5. Sloplint rendu sur le build : 0 FAIL, 4 REFLEX avant retouche du hero · preuve : `.logs/citalex-sloplint-build.log`
