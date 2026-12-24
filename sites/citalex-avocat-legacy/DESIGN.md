---
name: CITALEX
theme: Grid (Hallmark), deal 1/3
colors: { paper: "oklch(97.5% 0.005 90)", paper-2: "oklch(94.2% 0.006 90)", ink: "oklch(19% 0.022 266)", muted: "oklch(47% 0.016 266)", field: "oklch(44% 0.2 266)", field-ink: "oklch(97.5% 0.005 90)", mark: "oklch(63% 0.158 250)" }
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
- Sections accueil : hero (noms et adresse), photo d’équipe sans titre, matières, avocates, adresse et horaires, rendez-vous avec photo
- Material : photos du client ; absent : avis, chiffres, e-mail, aide juridique
- Comp : c1 (comp.md) ; Sweep : phase 3

# Approche
Macrostructure d’origine gardée (multi-pages, hero calme). Dérogations : diaporama remplacé par une photo (18) ; cartes matières par index (8, 83) ; accordéon et atouts retirés (superlatifs) ; formulaire sans envoi, `data-endpoint=""` (70).
Test miroir : un autre cabinet n’aurait pas cette vue de Namur avec ses associées ; le champ outremer reprend le bleu du client.

# Composants
- Matières : Index en rangées (layout.md § 5), mandats groupés. Avocates : portrait, barreau, matières, fonctions. Horaires : liste `dl` (§ 5.16), jour fermé en muted. Pied : mât. Photos natives, pas de duotone (answered).
- Un seul champ outremer par page ; bleu du logo du client (arc) réservé au logo, au favicon et aux états choisis ; le logo du cabinet remplace le mot-marque du thème (revue 1, R2).

# Sur-utilisation
- [x] 1. Sloplint avant · preuve : `.hallmark/before.txt`
- [x] 2. Deal puis draw avec journal partagé · preuve : page.css:1
- [x] 3. Deux comps capturés · preuve : comp.md
- [x] 4. Stamp et critique en tête de CSS · preuve : page.css:1-4
- [x] 5. Sloplint rendu sur le build : 0 FAIL, 4 REFLEX avant retouche du hero · preuve : `.logs/citalex-sloplint-build.log`
- [x] 6. `:focus-visible` partout, instantané, contraste (26a, 15) · preuve : page.css:23-24, 119
- [x] 2 (phase 2). Ni `transition: all` ni animation de géométrie (10a) : `translate`, `opacity`, `transform` seuls · preuve : page.css:45, 82
- [x] 7. Mouvement réduit et sans script : contenu toujours visible (27, 62) · preuve : base.css:25, Base.astro:87 (capture `reducedMotion: reduce` : aucun `reveal-on`, filets pleins)
- [x] 17. Hero en `dvh` (6a) · preuve : page.css:55
- [x] 19. Sticky non superposés : nav en haut, barre d’appel en bas, `scroll-padding` des deux côtés (56) · preuve : page.css:29, 178
- [x] 20. Sans objet : pas de radios-onglets ; 21. pas de vidéo ; 24. pas de tooltip ni d’auto-rotation
- [x] 22. Reveal sous `.js.reveal-on` seulement (62) · preuve : page.css:81-82
- [x] 23. États d’input : survol, focus en outline inset, actif, désactivé (trois canaux), erreur (39a) · preuve : page.css:116-123
- [x] 29. Aucun faux envoi (70) · preuve : contact.astro:21, 81 (« Rien n’a été envoyé »)
- [x] 30. Carré du mot-marque `aria-hidden` (33), aucun SVG décoratif en page · preuve : Base.astro (`.mot__carre`)
- [x] 48-49. Hover : un signal (soulignement, ou fond du bouton), sous `(hover: hover)` ; `:active`, `:disabled`, contrôles 48 px (11, 12, 16, 26b, 39b) · preuve : page.css:45-48, 143
- [x] 56. Un seul primaire rempli ; au téléphone, celui du hero est masqué, la barre le porte (F4) · preuve : page.css `.hero__rdv`
- [x] 58. Aucun arrondi, pas de pilule ; aucun pattern de scroll (l’original n’en avait pas) (F7, F8) · preuve : tokens.css
- [x] 63. `::selection`, `caret-color`, `scrollbar-color` (F16) · preuve : base.css:3-5
- [x] 72. Breakpoints 60rem et 40rem, capacités, `dvh`, safe-area ; seuil du menu mesuré à 70rem (à 1121 px tout tient) · preuve : page.css:143-182, contrôle 320 à 1440 sans débord
- [x] Hero review (auto-notation `self`, sans outil Agent) : ship ; 1 finding (adresse repliée à 320 px), résolu. Comp c1 reproduite à 1280x800 (Masse 5/12 + 7/12, Intervalle titre, ligne, actions, Entrée photo à droite) ; plus grand écart : la nav et les actions, absentes du comp
- [x] Sloplint rendu (dev) : 0 FAIL, 0 REFLEX ; 2 WARN statiques (28a image paresseuse sous le pli, 49 libellé déjà `nowrap`) · preuve : `.logs/citalex-sloplint2.log`

# Mouvement et états (phase 2)
- Caractère calme : un seul reveal (les filets blancs de l’index des matières se tracent, 420 ms, 70 ms d’écart), entrée du menu 220 ms, appui des boutons 120 ms. Rien sur le texte ni sur le LCP.
- Jour courant des horaires (heure de Bruxelles) : carré bleu et graisse, « aujourd’hui » ; aucune mention « ouvert » ou « fermé » déduite.
- Formulaire : validation au départ du champ puis à la saisie ; pas d’état chargement ni succès puisque rien ne part.

## Checklist, phase 3 (points restants)
- [x] 8-11. Rien d'inventé ; aucun eyebrow ni capitales trackées (mot-marque CITALEX excepté, nom propre) ; pas de « A · B · C », flèche, point de statut, dégradé, carte dans carte, emoji · preuve : grep déontologie (RAPPORT § 5), planches 1440 et 375
- [x] 12-16. Titre, phrase et action au premier écran ; conteneur `--container` 1440 ; stamp et waivers en tête de page.css ; rendu 0 FAIL, 0 REFLEX · preuve : .logs/sloplint.log (13 : écrans à plus de 80 mots sur pages de texte, NOTE 58 laissée)
- [x] 18. Pas de #000/#fff hors tokens · preuve : grep page.css = 0
- [x] 25-28. Contraste AA (axe : aucune violation de contraste sur accueil et fiche), aucune image cassée sur 21 pages à 3 largeurs, aucun débord à 320/375/1024/1440, aucun tiret cadratin dans src · preuve : QA-build.md, script Playwright de phase 3
- [x] 31-33. Radio Canada Big et Radio Canada (2 familles), prose 62ch, pas de carte-tell · preuve : page.css
- [x] 34-47. Hero à rupture (texte / photo), coutures variées, espacements par tokens, accent réservé, pas de glow, mono, illustration, compteur ni faux produit ; clôture = coordonnées et rendez-vous · preuve : planches ; 44c, 59, 77, 78, 79 levés par waive (page.css)
- [x] 50-55. Pas d'icônes ; aucun slot vide ; aucun frame d'appareil ni gradient text ; apostrophes typographiques et `balance`/`pretty` · preuve : planches, page.css:13-17
- [x] 57, 59-62, 64-67. Horaires alignés ; pas d'avatar factice ; soulignement 2px ; `lang`, `<title>`, description par page ; rien de caché à 375 hors « aujourd'hui » (lisible aux lecteurs d'écran) · preuve : Base.astro, page.css
- [x] 68-71. 2 familles en 400/500/700, OKLCH en tokens, sans ombre ni texture, photos du client, hero non différé · preuve : tokens.css, index.astro
- Gates jugées (auto-notation `self`) : 8/32 forme conservée de l'original (multi-page), 85 clôture conforme ; 19 titres français sans tell.
- House style à retenir pour les pages intérieures courtes : têtes sans visuel (waivers 44c, 77, 79).
- Finish review (`self`, pas d'outil Agent) : ship · 3 findings (nom accessible du mot-marque, descriptions meta courtes, libellé du bouton d'appel repliable) · 3 résolus · écart : fiches d'avocates proches d'une liste.
