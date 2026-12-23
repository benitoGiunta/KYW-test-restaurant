# DESIGN · Pierre Lothe, avocat (variante legacy)

**Hallmark · v2.0.0 · variante legacy KYW**

- **Redesign** · full : contenu et routes gardés, système et composition changés.
- **Before** · 92 FAIL, 89 REFLEX (AUDIT.md).
- **Keeps** · accueil, à propos, matières (6 pages), aide juridique, honoraires, contact ; mailto ; itinéraire.
- **Files** · src/{pages,layouts,components,data,styles}, public/photos.
- **Shape** · gardée (accueil avec matières, puis pages). Tirage 322635 « Narrative Workflow » refusé : la matière n'a pas de processus à raconter.
- **Theme** · Editorial, dealt 3/3, seed law-firm-namur-solo-e2ed·26ef0be0·2026-12-23·r0 ; accent vert remplacé par le bleu du logo. Écartés : Grid (rouge suisse, affiche), Almanac (magenta, registre de données). Choix fait sur les descriptions, images non ouvertes.
- **Chrome** · nav bandeau (6 liens, visibles au téléphone) · pied « letter close ».
- **Hero** · Index : titre et action en colonnes 1 à 5, matières en 6 à 12.
- **Signature** · l'index des matières en lignes réglées au premier écran.
- **Sections** · héros, présentation (portrait), vue de Namur, aide / honoraires / contact, clôture.
- **Material** · réel : textes, parcours, tarif publié, portrait, vue aérienne. Absent : téléphone (conflit), langues, accès.
- **Comp** · 2, c1 (comp.md).
- **Motion** · still : les filets de l’index se tracent une fois au chargement (CSS, texte jamais caché) ; au survol ou au focus un filet d’accent de 4px sous la ligne.
- **Sweep** · phase 3 : 0 FAIL, 2 WARN (kept non comparé aux HTML d’origine sauvegardés, écartés), 32 waivers, 9 NOTE.

## Approche
Multi-pages conservé, site calme, aucune animation de scroll. Dérogations : carrousel de tuiles remplacé par des lignes (18, 8), tuiles photo clichées et icônes retirées (3, 83), matières en liste. Test miroir : l'index éditorial en héros distingue d'un gabarit héros-image.

## Tokens (src/styles/tokens.css)
Papier oklch(97% .007 86), encre oklch(16% .012 280), accent oklch(34% .08 253), filets 1px et 4px, rayon 0, Bricolage Grotesque 800 et Source Serif 4 auto-hébergées (public/fonts, sous-ensemble latin, aucune requête tierce), corps 17px. Héros (révision 1) : adresse, e-mail et horaires suivent le bouton ; la colonne gauche est alignée en haut, l'index porte la hauteur.

## Composants
Matières : lignes (components/Index.astro). Parcours et mentions : dl à filets. Menu : Popover sous 68rem (marche sans script, Échap). Bouton : une recette pleine, variante discrète sur la page contact (pied). Formulaire : data-endpoint vide, validation au blur puis à la saisie, mailto composé côté navigateur, « Rien n’a été envoyé », mise en garde avant le bouton, select de matière (patterns.md § A form that posts nowhere yet). Aucun switcher (le cabinet ne sépare pas particuliers et entreprises), aucune boucle, aucun tooltip. Portrait à taille native (255px).

## Sur-utilisation
- [x] 1. Audit avant refonte · preuve : AUDIT.md, .hallmark/before.txt
- [x] 2. Deal et draw avec journal partagé · preuve : src/styles/page.css:1
- [x] 3. Scaffold du thème · preuve : src/styles/tokens.css, base.css
- [x] 4. Deux comps, une choisie · preuve : comp.md
- [x] 5. sloplint statique · preuve : phase 1, les FAIL 34 et 50 sur src/ sont revus sur dist/ ; rendu en phase 2
- [x] 2. Ni transition: all ni géométrie animée (10a) · preuve : src/styles/page.css (.button, .rows li::after : transform seul)
- [x] 6. :focus-visible partout, instantané (26a, 15) · preuve : page.css:25, sloplint --render 0 FAIL
- [x] 7. Mouvement réduit et contenu visible sans script (27, 62) · preuve : contrôle Playwright (animationName none ; menu et lignes sans script)
- [x] 17. Héros en svh, jamais vh (6a) · preuve : page.css .hero min-height min(100svh - 77px, 52rem)
- [x] 19. Aucun élément sticky (56) · preuve : page.css
- [x] 20. Aucun radio-onglet (53), 21. aucune vidéo (28a, 28b) · sans objet
- [x] 22. Reveal : animation CSS des filets seulement, rien de caché sans script (62)
- [x] 23. États d’input, bordure constante, ring inset, aria-invalid (39a) · preuve : page.css .form
- [x] 24. Ni tooltip ni auto-rotation (17, 18) · sans objet
- [x] 29. Aucun faux envoi (70) · preuve : pages/contact.astro, statut « Rien n’a été envoyé »
- [x] 30. Aucun SVG ni canvas (33) · sans objet
- [x] 48. Un signal au survol, sur le conteneur, sans rebond ni toast (11, 12, 16)
- [x] 49. :active, :disabled, contrôles 44 à 52px (26b, 39b) · preuve : contrôle 320 et 390, 0 cible sous 44px hors liens en texte et pied KYW
- [x] 56. Une recette de primaire rempli (F4) · preuve : page.css .button
- [x] 58. Une recette de conteneur, ni pilule ni pattern de scroll (F7, F8)
- [x] 63. ::selection, caret-color, scrollbar-color (F16) · preuve : src/styles/base.css
- [x] 72. Responsive : 60rem et 40rem, plus 68rem pour la nav (elle passait à 108px à 961) ; 320, 390, 961, 1090, 1280 sans débordement. Safe-area : sans viewport-fit=cover, le navigateur la gère.


### Phase 3 (liste de contrôle de la phase 3, auto-jugée)
- [x] 8, 46a. · preuve : rien d’inventé ; grep déontologie sur dist (RAPPORT.md § 5)
- [x] 9, 10, 11. · preuve : ni eyebrow, ni « A · B · C », ni dégradé violet, carte imbriquée ou emoji · sloplint --render, 10 URL : 0 FAIL, 0 REFLEX ouvert ; captures 1440 et 375
- [x] 12, 13, 14, 15. · preuve : héros : titre, phrase, action à 1280x800 ; conteneur plafonné ; stamp, critique et waivers en tête de page.css ; NOTE 58 (97 mots) acceptée
- [x] 16, 18, 25, 26, 27, 28. · preuve : sloplint --render, 10 URL : 0 FAIL, 0 REFLEX ouvert ; contrôle 320 à 1440 sans débordement ; aucun tiret cadratin affiché
- [x] 31, 32, 33, 34, 35. · preuve : sloplint --render, 10 URL : 0 FAIL, 0 REFLEX ouvert ; Bricolage Grotesque et Source Serif 4 ; forme et thème distincts des trois derniers logs (jugé, self)
- [x] 36, 37, 38, 39, 40, 41. · preuve : sloplint --render, 10 URL : 0 FAIL, 0 REFLEX ouvert ; waive 59 (contact et matières) ; jugé sur captures (self)
- [x] 42, 43, 44, 45, 46, 47. · preuve : sloplint --render, 10 URL : 0 FAIL, 0 REFLEX ouvert ; waive 44c et 77 sur pages courtes ; pied : adresse, e-mail, horaires
- [x] 50, 51, 52, 53, 54. · preuve : aucune icône, aucun texte de décoration, aucun slot vide, aucun cadre d’appareil ni gradient text · captures (self)
- [x] 55, 57, 59, 60, 61, 62. · preuve : sloplint --render, 10 URL : 0 FAIL, 0 REFLEX ouvert ; Finish jugés sur captures (self)
- [x] 64, 65, 66, 67. · preuve : aucun sliver ; titre « Règles professionnelles » coupé en plein mot à 1024 et 1440, remplacé par « Déontologie » ; lang fr, title et description ; rien de caché à 375 (planche mobile)
- [x] 68, 69, 70, 71. · preuve : type, couleurs en tokens OKLCH, un axe, photos du client d’abord ; polices servies par Google Fonts (RAPPORT.md)

## Revue du héros et comp (self, pas de sous-agent)
- Héros : fix, 3 constats, 3 résolus (héros arrêté à 478px sur 900 ; titre, bouton et adresse collés ; nav sur deux lignes à 961).
- Masse : titre à gauche (5/12), index à droite (7/12), comme c1. Intervalle : les six lignes remplissent l’écran, l’adresse s’aligne sur la dernière. Entrée : le titre, puis l’index dont les filets se tracent.
- Plus grand écart avec c1 (1280x800) : résumés, bouton et adresse ajoutés ; lignes étirées à la hauteur de l’écran. Gardé : ils servent les parcours contacter et trouver la matière.
- sloplint --render (accueil, contact) : 0 FAIL ; 44c, 59, 77 (contact) levés avec raison dans page.css ; NOTE 58 (97 mots au premier écran) acceptée.
