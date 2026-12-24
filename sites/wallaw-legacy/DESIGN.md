# Design: Wallaw (legacy)

## Picks
**Hallmark · v2.0.0 · variante legacy KYW**
- **Redesign** · full · 7 pages d'origine + mentions légales + 404
- **Before** · 11 FAIL · 7 REFLEX · marteau, texte à 9 px, débordement mobile ; les fiches et l'accès sont bons et restent
- **Keeps** · routes, textes, lignes directes, e-mails, liens vivants, brun du logo, photo des associés
- **Files** · create: sites/wallaw-legacy/ · delete: none
- **Shape** · multi-pages gardé · genre editorial · job book
- **Theme** · brand (logo #8f4927). Deal `law-firm-namur-lawyers-6ac9·8427b6db·2026-12-24·r0` : Vellum (encre ultramarine, gothique : contredit la marque), Grid (bleu et rouge, contredit), Coral (corail, contredit) ; tous écartés, la marque prime (redesign.md).
- **Chrome** · nav : logo et lignes directes, bandeau de pages (popover sous 62rem) · footer : clôture de lettre, les deux lignes liées par « & »
- **Hero** · Stage : texte à gauche, photo des associés à droite dans le carré brun
- **Signature** · le carré du logo, qui porte les associés puis les quatre verbes
- **Sections** · Hero · Matières (Index groupé) · Quatre verbes (Statement) · Étude à taille humaine (Rows) · Équipe (Grid) · Venir et honoraires (Split) · pied
- **Material** · réel : textes, portraits, logo · absent : horaires, montants, photo des locaux
- **Comp** · 2, c1 retenue · **Sweep** · phase 2 : 0 FAIL, 0 REFLEX sur 8 routes (3 WARN 77 : charte, contact, liens) ; phase 3 : 0 FAIL, 0 REFLEX, 5 WARN écartés (RAPPORT.md)

## Approche
Macrostructure : multi-pages à index de matières. Empreinte Heading Alegreya 500 | Body Alegreya Sans 18px | Divider filets 1 et 2px | Button plein brun / contour | Image native, jamais agrandie | Reveal un seul : les quatre verbes, une fois.
Posture : mêmes routes ; calme. Dérogations : fond sombre abandonné (lisibilité), marteau et ampoule retirés (déontologie § 8). Test miroir : un voisin n'aurait ni le carré du logo portant ses associés, ni les quatre verbes, ni l'esperluette.

## System
- Genre: editorial · Shape of the first page: Stage · Theme: brand · Axes: light/serif/terracotta · posture: committed

## Tokens
`src/styles/tokens.css` fait foi : papier oklch(97.2% 0.006 110), encre oklch(23% 0.008 60), accent oklch(47% 0.105 47), display Alegreya, body Alegreya Sans, rayon 2px, ombre aucune.

## Controls
- Primary: brun plein · 2px · 48px · Secondary: contour brun, même rayon et hauteur

## Motion
- Character: still. Un seul reveal (les quatre verbes se posent à la suite, une fois, classe posée par le script : rien de caché sans JS) ; menu téléphone en fondu ; reduced motion : rien ne bouge.

## Composants
Matières : Rows/Index (layout.md § 5.5, 5.15), sans Switcher (le cabinet ne sépare pas particuliers et entreprises). Avocats : portrait client, titre, barreau, matières. Horaires : non publiés, section absente. Pied : letter close. Photo : figure, width/height, hero fetchpriority high.

## Sur-utilisation
- [x] 1. Audit sloplint --before · preuve : .hallmark/before.txt
- [x] 2. Deal avec journal partagé · preuve : .logs/wallaw-legacy-theme.log
- [x] 3. Scaffold --brand, redesign full · preuve : src/styles/base.css
- [x] 4. Deux comps avant build · preuve : comp.md
- [x] 5. Stamp et critique · preuve : src/styles/page.css:1
- [x] 6. sloplint --render sur 4 routes · preuve : .logs/wallaw-legacy-lint-full.log

## Hero review et comp (phase 2, auto-notation, pas d'outil Agent)
`hero-review: fix · 2 findings · 2 resolved (self)` sur les quatre captures `--stage hero` :
1. resolved : photo à coins arrondis incrustés dans un carré aux coins droits ; recadrée de 6 px (436x398).
2. resolved : marge haute du carré (64 px) plus lourde que les côtés (40 px) ; égalisée.
Titre : six mots, contenu repris de l'ancien site. Le cabinet peut fournir une phrase plus propre à lui.
Comp c1 à 1280x800 : Masse (carré à droite, environ 40 % de la largeur) tenue ; Intervalle (texte centré sur la photo) tenu ; Entrée (titre puis carré) tenue. Plus grand écart : la comp n'avait pas de boutons sous l'accroche ; gardés (parcours prioritaire « écrire »). Au bureau les lignes directes ne sont plus répétées dans le hero (elles sont dans l'en-tête) ; elles le ferment au téléphone.

## Sur-utilisation (phase 2)
- [x] 2. Ni `transition: all` ni géométrie animée · preuve : src/styles/page.css (.btn, reveal : transform et opacity)
- [x] 6. `:focus-visible` instantané (26a, 15) · preuve : src/styles/base.css ; anneau des champs en retrait, non transitionné
- [x] 7. Reduced motion et contenu sans script (27, 62) · preuve : .logs/wallaw-legacy-mesure.log (« sans-js verbes 1 », « reduit verbes 1 »)
- [x] 17. Aucun `vh` dans le hero (6a) · preuve : src/styles/page.css
- [x] 19. Aucun sticky (56) · preuve : src/styles/page.css
- [x] 20. Aucun switcher radio (53) · raison : le cabinet ne sépare pas particuliers et entreprises
- [x] 21. Aucune vidéo (28a, 28b)
- [x] 22. Reveal sous `.js.reveal-on` (62) · preuve : src/styles/page.css
- [x] 23. États des champs : bordure constante, anneau en retrait, erreur liée par `aria-describedby` (39a) · preuve : src/pages/contact.astro
- [x] 24. Aucun tooltip ni rotation automatique (17, 18)
- [x] 29. Aucun faux envoi : `mailto:` composé par `encodeURIComponent`, bouton désactivé sans script (70) · preuve : mesure.log « mailto Nom : Zoé & fils »
- [x] 30. Aucun SVG décoratif (33)
- [x] 48. Un signal de survol, sous `(hover: hover)` (11, 12, 16) · preuve : src/styles/page.css
- [x] 49. `:active`, `:disabled`, contrôles 48 px (26b, 39b)
- [x] 56. Un seul primaire rempli par écran (F4) · preuve : captures hero
- [x] 58. Un conteneur, rayon 2 px, aucun pattern de scroll (F7, F8)
- [x] 63. `::selection`, `caret-color`, `scrollbar-color` (F16) · preuve : src/styles/base.css
- [x] 72. Seuils 60rem et 40rem, survol sous capacité, aucun débordement à 320-1440 (9 routes, 8 largeurs) · preuve : .logs/wallaw-legacy-mesure.log

## Sur-utilisation (phase 3)
Preuve « lint » : .logs/wallaw-legacy-sloplint.log (0 FAIL, 0 REFLEX, rendu exécuté). « captures » : planches 390 et 1440 lues en phase 3.
- [x] 1. Couleurs via tokens · preuve : grep hex et rgb de page.css = 0
- [x] 3. Aucun italique · preuve : grep italic de page.css = 0
- [x] 4. overflow-x: clip · preuve : src/styles/base.css:2
- [x] 5. minmax(0, …) et overflow-wrap · preuve : src/styles/page.css:19, :60
- [x] 8. Rien d'inventé · preuve : RAPPORT.md § 5
- [x] 9. Aucun eyebrow ni capitales trackées · preuve : lint, captures
- [x] 10. Pas de puces « · », de flèche ni de point de statut · preuve : lint, captures
- [x] 11. Pas de dégradé violet, carte dans carte, emoji ni faux navigateur · preuve : lint, captures
- [x] 12. Titre, phrase, actions à 1280x800 · preuve : lint (rendu), captures
- [x] 13. ~80 mots par écran : hero tenu ; listes d'équipe et légales plus denses · raison : lint NOTE 58, contenu du cabinet non coupé
- [x] 14. Conteneur plafonné · preuve : src/styles/base.css:17
- [x] 15. Stamp, critique, waivers en tête · preuve : src/styles/page.css
- [x] 16. Rendu : 0 FAIL, 0 REFLEX ouvert · preuve : lint
- [x] 18. Neutres teintés · preuve : src/styles/tokens.css, lint
- [x] 25. Contraste AA · preuve : QA-build.md (axe 0), lint
- [x] 26. Aucune image cassée, photos du cabinet · preuve : QA-build.md, captures
- [x] 27. Aucun bouton ni lien de nav replié · preuve : lint, captures
- [x] 28. Ni tiret cadratin ni tells français · preuve : lint, contrôle métier
- [x] 31. Display Alegreya · preuve : src/styles/tokens.css
- [x] 32. Deux familles, mesure de prose · preuve : src/styles/tokens.css, lint
- [x] 33. Pas de carte-tell · preuve : lint
- [x] 34. Hero en deux colonnes, posture stampée · preuve : captures, src/styles/page.css
- [x] 35. Forme distincte des derniers journaux · preuve : .hallmark/log.json (entrée wallaw-legacy)
- [x] 36. Coutures variées · waive 59 (pied KYW)
- [x] 37. Espacements par --space-* · preuve : lint
- [x] 38. Accent : posture committed · waive 23
- [x] 39. Ni glow ni orbe · preuve : lint, captures
- [x] 40. Aucun mot accentué en titre · preuve : captures
- [x] 41. Pas de mono, texte ≥ 17 px · preuve : .logs/wallaw-legacy-small.log
- [x] 42. Titres lisibles, pas de bande morte · waive 44c
- [x] 43. Têtes et boîtes aérées · preuve : lint, captures
- [x] 44. Ni illustration ni compteur · preuve : captures
- [x] 45. Aucun faux produit · preuve : captures
- [x] 46. Clôture : coordonnées et rendez-vous · preuve : src/components/Pied.astro
- [x] 47. Chrome nommé · preuve : section Picks ci-dessus
- [x] 50. Aucune icône · preuve : src/components
- [x] 51. Pas de texte de décoration · preuve : captures
- [x] 52. Lignes directes répétées en en-tête et pied · raison : parcours prioritaire « appeler »
- [x] 53. Aucun cadre d'appareil ni matériau imité · preuve : captures
- [x] 54. Ni texte en dégradé ni swatch par défaut · preuve : lint
- [x] 55. Guillemets, balance et pretty · preuve : src/styles/base.css:11, page.css:19
- [x] 57. Chiffres tabulaires : aucun horaire ni prix publié · preuve : src/styles/base.css:18
- [x] 59. Aucun avatar factice ni Lottie · preuve : captures
- [x] 60. Soulignements fins, alignements · preuve : lint
- [x] 61. Outlier à un rôle : l'esperluette du pied · preuve : captures
- [x] 62. Invariants de page · preuve : captures
- [x] 64. Aucun sliver ni slot vide · preuve : lint
- [x] 65. Ni orphelin ni niveau sauté · preuve : lint
- [x] 66. lang, title, description · preuve : dist/wallaw/legacy/index.html
- [x] 67. Rien de caché à 375 · preuve : lint (rendu), captures 390
- [x] 68. Deux familles, font-display · preuve : src/styles/base.css, lint
- [x] 69. OKLCH et posture · preuve : src/styles/tokens.css
- [x] 70. Un axe primaire, rayon 2 px, sans ombre · preuve : src/styles/tokens.css
- [x] 71. Photos client, hero en fetchpriority, légende factuelle · preuve : src/pages/index.astro

## Révision 1 (24/12/2026)

Sous 60 rem, les pages intérieures portent les deux lignes directes sur une rangée sous le logo (deux colonnes) et le menu les redonne avec les noms ; l'accueil ne les répète pas dans l'en-tête, le hero les porte déjà. La charte est citée mot pour mot.
