**Hallmark · v2.0.0 · variante legacy KYW**

- **Redesign** · full · 14 pages (accueil, le-cabinet, domaines-expertise, 6 fiches, faq, frais-et-honoraires, contact, mentions-legales, privacy) et 404
- **Before** · Floor 189 FAIL · Reflex 190 · hero de banque, neuf polices, superlatifs ; la maison, les portraits et les dates restent
- **Keeps** · logo et ocre du cabinet · Raleway · routes · tel, e-mail, formulaire (champs nom, prénom, e-mail, téléphone, message)
- **Files** · create: tout le paquet `sites/bouvier-avocats-legacy/` · delete: none
- **Shape** · multi-pages conservé (tirage « Letter » refusé : l’original est un site à routes) · job : joindre le cabinet
- **Theme** · brand (couleurs et Raleway du cabinet). Deal, seed `law-firm-namur-lawyers-ad95·8427b6db·2026-12-24·r0` : Grid écarté (ultramarine et rouge contre l’ocre du logo), Editorial écarté (vert d’imprimeur, condensée), Vellum écarté (gothique, parchemin : cliché)
- **Chrome** · nav : bandeau nuit non collant, téléphone visible à toutes largeurs, menu popover sous 75rem · footer : statement (l’adresse en grand)
- **Hero** · Stage : titre colonnes 1 à 5, façade 6 à 12 (tirage « Ledge » refusé : la façade est le matériau)
- **Signature** · la maison et ses trois adresses datées (1967, 1986, 2008)
- **Sections** · Hero · Trois adresses (bande) · Domaines (Index) · Avocats (galerie de portraits) · Prendre rendez-vous (lettre) · Pied
- **Material** · réel : photos du cabinet, dates, matières des fiches, horaires · absent : tarif chiffré, accès, publications, avis
- **Comp** · 2 construites, c1 (voir comp.md)
- **Sweep** · phase 3

# Design: Cabinet d’avocats Bouvier

## Approche
Macrostructure conservée : site à routes, accueil « hero photo, sommaire, équipe, contact ». Empreinte : Heading Raleway 650 | Body Source Sans 3 18 px | Divider filet 1 px, filet ocre 4 px sur les dates | Button aplat ocre | Image photos du cabinet | Reveal aucun (phase 2). Posture calme. Dérogations : clichés et banque retirés (83), compteurs retirés (46a), textes génériques des matières non repris (seules les listes « Cela peut inclure »), « Droit du travail » relié à Henri Lesne par l’annuaire. Test miroir : un voisin n’aurait ni ces trois adresses ni cette maison.

## System
- Genre: editorial · Theme: brand · Axes: light/geometric-sans/ochre · posture: restrained

## Tokens
`src/styles/tokens.css` fait foi : paper oklch(97.5% 0.004 80), ink oklch(28% 0.025 275), night oklch(29% 0.022 275), accent oklch(75.5% 0.128 75), accent-deep oklch(46% 0.095 65) (texte), Raleway / Source Sans 3, rayon 4 px. Corps 18 px, petit 17 px (pied KYW compris).

## Controls
- Primary: aplat ocre · 4 px · 48 px. Secondary: lien texte ocre foncé · 44 px.

## Motion
- Calm. Une chorégraphie : le filet ocre 4 px des trois adresses (accueil) et de la chronologie (Le cabinet) se trace une fois à l’entrée (`.js [data-trace] > li.is-in`, scaleX, 700 ms, décalage 180 ms en colonnes) ; le texte reste toujours peint ; état final sous reduced motion et sans script. Panneau de menu : entrée 220 ms. Pas de défilement lissé (l’arrivée sur une ancre reste immédiate).
- La même ligne ocre marque la matière atteinte par une ancre (`.rang:target`).

## Composants
- Matières : Index en colonnes (accueil), Rows nom / situations / avocats (page Domaines), listes d’avocats dérivées des libellés exacts des fiches (`src/data/site.ts`). Deux libellés voisins (familial et famille, circulation, responsabilité civile) partagent une rubrique où chaque nom garde le libellé de sa fiche (revue 1, F1-1 et F2-1) : 23 entrées.
- Avocats : galerie 6 (accueil), registre 2 colonnes (cabinet), fiche portrait à droite.
- Horaires : une ligne (identiques cinq jours). FAQ : `details` à intitulés nominaux. Formulaire : mailto composé par script, bouton désactivé sans script.
- Pied : statement, puis KywFooter.

- Nav : sous 75rem, `<nav popover>` en panneau droit avec « Fermer » (microinteractions.md § Menu, interaction-and-states.md § Popovers) ; fermé au choix d’un lien et au passage en bureau. Cartes avocat : toute la carte mène à la fiche, un seul signal (le nom).
- Champs : aide `min-height: 1lh`, `aria-invalid`, validation au blur puis à l’input (patterns.md § A form that posts nowhere yet) ; aucun message d’envoi.
- Logo : version sur fond sombre (`logo-clair.png`, mot en clair, emblème intact).

## Exports
`src/styles/tokens.css`.

## Sur-utilisation
- [x] 1. Audit avant et record `--before` · preuve : AUDIT.md, .hallmark/before.txt
- [x] 2. Deal et draw avec le journal partagé · preuve : .logs/bouvier-avocats-legacy-theme.log
- [x] 3. Scaffold `--brand` et tampon en tête · preuve : src/styles/page.css:1
- [x] 4. Deux comps et choix écrit · preuve : comp.md, .hallmark/comps/
- [x] 5. Pages statiques et build · preuve : dist/bouvier-avocats/legacy/
- [x] 2b. Pas de `transition: all` ni de géométrie animée (10a) · preuve : src/styles/page.css (transitions listées, transform seul)
- [x] 6. `:focus-visible` instantané (26a, 15) · preuve : src/styles/base.css, page.css (champs en ring inset)
- [x] 7. Reduced motion et sans script (27, 62) · preuve : page.css § prefers-reduced-motion ; contrôle navigateur transform none
- [x] 17. Hero en dvh (6a) · preuve : page.css .stage__image
- [x] 19. Aucun sticky (56) · preuve : en-tête statique
- [x] 22. Reveal sous `.js`, décor seul (62) · preuve : page.css [data-trace]
- [x] 23. États d’input (39a) · preuve : page.css .formulaire
- [x] 29. Aucun faux envoi (70) · preuve : contact.astro (mailto composé, bouton désactivé sans script)
- [x] 48. Hover : un signal, sous `(hover: hover)` · preuve : page.css
- [x] 49. `:active`, `:disabled`, contrôles 44 à 52 px · preuve : page.css ; contrôle navigateur 320 à 1440
- [x] 56. Un primaire rempli (F4) ; [x] 58. une recette de conteneur, un motif de scroll · preuve : page.css .bouton
- [x] 63. `::selection`, `caret-color`, `scrollbar-color` · preuve : base.css
- [x] 72. Responsive rem, safe-area, aucun débordement à 320, 390, 1024, 1440 · preuve : .logs/bouvier-avocats-legacy-check.log
- [x] Hero review (self, sans outil Agent) : ship · 0 finding à l’accueil ; les 44c/78 des pages intérieures sont à trier en phase 3
- [x] Floor 1, 3, 4, 5, 8 à 16, 18, 25 à 28 · preuve : .logs/bouvier-avocats-legacy-sloplint.log (0 FAIL, 15 pages), contrôle métier 0 ALERTE
- [x] Reflex 31 à 47, 50 à 54 · preuve : même journal (0 REFLEX ; waivers 44c, 49b, 77, 78, 79 en tête de src/styles/page.css)
- [x] Finish 55, 57, 59 à 62, 64 à 67 · preuve : même journal (4 WARN) ; script QA 320 à 1920 sans écart
- [x] Craft 68 à 71 · preuve : src/styles/tokens.css, base.css ; photos du cabinet seules ; relecture `self` des planches
- [x] Sweep phase 3 · finish-review : self (pas d'outil Agent) · 4 findings · 4 resolved 0 unresolved
