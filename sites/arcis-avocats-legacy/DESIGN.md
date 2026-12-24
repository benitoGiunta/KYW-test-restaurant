# Design: Arcis Avocats

**Hallmark · v2.0.0 · variante legacy KYW**

## Picks
- **Redesign** · full · accueil, 2 fiches, mentions, confidentialité, 404
- **Before** · 65 FAIL · 25 REFLEX · chiffres et témoignages interdits, pages matières vides
- **Keeps** · ordre des sections, liens tel:, mailto:, WhatsApp, routes des fiches, mentions et confidentialité, logo et bleu-vert, photos
- **Files** · créés dans ce paquet ; rien de supprimé dans le dépôt
- **Shape** · long accueil et pages personnelles (gardé) ; tirage c72b8b « Conversational FAQ » refusé (aucune FAQ publiée)
- **Theme** · brand (logo #3092b0 lu dans le fichier). Écartés du deal (seed law-firm-namur-two-9a95·8427b6db·2026-12-24·r0) : Editorial (vert imposé), Vellum (blackletter, cliché), Grid (bleu outremer contre la marque)
- **Chrome** · nav : bord à bord, ancres et Rendez-vous ; pied : colonnes (tirage)
- **Hero** · Stage : texte colonnes 1 à 5, photo du duo 6 à 12 ; « Poster » du tirage refusé (photo sur fond blanc, posture d'origine)
- **Signature** · le registre « qui pratique quoi » : une colonne par avocate, chaque nom appelle ; filtre par avocate (phase 2)
- **Sections** · Hero · Les avocates · Matières · Nos valeurs · Prendre rendez-vous · « Arx » · Pied
- **Material** · réel : noms, matières, titres, téléphones, adresse, biographies, contributions ; absent : horaires, honoraires, accès, textes par matière
- **Comp** · 2, c1
- **Sweep** · 0 FAIL, 0 REFLEX ouvert, 4 WARN écartés (RAPPORT.md § 3)

## Approche
Macrostructure gardée (long accueil, fiches). Empreinte : Heading Montserrat 800 · Body Source Serif 4 17 px · Divider filets et barre bleu-vert · Button plein rectangulaire · Image photos du cabinet · Reveal un seul : le trait de section se tire à l’arrivée (thème calm), jamais le texte.
Test miroir : la combinaison registre à deux colonnes d'avocates et valeurs sur encre sombre tient à ce cabinet.
Dérogations : témoignages et compteurs retirés (46a) ; carrousel de matières remplacé par le registre (18) ; 12 pages matière vides et /page-test/ non reprises (noms tenus par le registre) ; colonnes « engagement » et « disponibilité » retirées (promesses) ; gate 8 : séquence gardée, composition neuve.

## Jetons
Voir `src/styles/tokens.css` : paper oklch(98.6% .004 220), ink oklch(24% .035 232), accent oklch(45% .082 222), brand oklch(61% .1 222, surfaces et filets), night oklch(29% .05 228). Polices woff2 dans `public/fonts/`.

## Composants
- Matières : Rows groupées (layout.md § 5), sans tuiles ; fonction publique et pénal social sans nom.
- Avocates : deux portraits, nom, titre, résumé, lien fiche. Fiche : contacts, matières, parcours, formation, contributions.
- Pied : colonnes, adresse, contacts, BCE, mentions, confidentialité, code, crédit ; puis KywFooter.
- Photos : `Portrait.astro` (srcset, hero `fetchpriority=high`).
- Nav : sous 68rem, `<nav popover>` unique et bouton « Menu » (microinteractions.md § Menu) ; « Rendez-vous » reste dans la barre à partir de 22rem.
- Filtre du registre : trois boutons `aria-pressed`, masqués sans script (liste complète affichée).
- Contrôles : repos, survol, focus, appui, choisi (`aria-pressed`), désactivé ; pas de chargement, erreur ni succès (aucun envoi, aucun formulaire).
- Pages légales : une rubrique par rangée (index à gauche, texte à droite).

## Sur-utilisation
- [x] 1. Audit sloplint --before · preuve : AUDIT.md, `.hallmark/before.txt`
- [x] 2. Deal, draw, scaffold, stamp · preuve : `src/styles/page.css:1`
- [x] 3. Deux comps · preuve : comp.md
- [x] 4. sloplint --render sur 5 routes · preuve : `.logs/arcis-avocats-legacy-sloplint.log` (phase 2 : 0 FAIL, 0 REFLEX sur les 5 routes ; WARN 77 sur les 2 pages légales, courtes faute de contenu)
- [x] 2 (commun). Pas de `transition: all` ni d'animation de géométrie (10a) : `transform` seul · preuve : `src/styles/page.css:45`, `:91`
- [x] 6. `:focus-visible` partout, instantané (26a, 15) · preuve : `src/styles/base.css:6`
- [x] 7. Fallback reduced motion ; contenu visible sans script (27, 62) · preuve : `src/styles/page.css:93`, `base.css:25`, essai sans JS et en `reduce` (menu et registre complets)
- [x] 17. Hero en `svh` (6a) · preuve : `src/styles/page.css:63`
- [x] 19. Aucun sticky (56) ; 20, 21, 23, 24, 29 : sans objet (ni radios-onglets, ni vidéo, ni champ, ni tooltip, ni envoi)
- [x] 22. Reveal sous `.js.reveal-on` seulement (62) · preuve : `src/styles/page.css:90`, `src/scripts/interactions.ts`
- [x] 30. SVG décoratif `aria-hidden` (33) · preuve : `src/components/Nav.astro`
- [x] 48. Un signal de survol par contrôle, sans rebond ni toast (11, 12, 16) · preuve : `src/styles/page.css:49`, `:82`
- [x] 49. `:active`, `:disabled`, contrôles 44 à 52px (26b, 39b) · preuve : `src/styles/page.css:46-47`, mesure Playwright 320 à 1920 (aucune cible sous 44px)
- [x] 56. Un seul primaire rempli (F4) ; 58. Une recette de conteneur (rayon 4px), pas de pattern de scroll · preuve : `src/styles/page.css:48`
- [x] 63. `::selection`, `caret-color`, `scrollbar-color` · preuve : `src/styles/base.css:3-5`
- [x] 72. Responsive (68rem, 60rem, 40rem, 22rem, safe-area) · preuve : aucun débordement à 320, 360, 390, 900, 1024, 1100, 1280, 1440, 1920 sur 6 pages
- [x] Hero review : `ship` (auto-notation `self`, pas d'outil Agent), 2 findings : icône du menu écrasée à 375 (resolved), titre peu propre au cabinet (contenu fixe en redesign, unresolved)
- [x] Comp : masse (photo 7/12 à droite), intervalle (une gouttière de 32px), entrée (titre en haut à gauche) reproduits à 1280x800 ; plus grand écart : les deux numéros sous le bouton allongent la colonne de texte, gardés (téléphone au premier écran)

### Phase 3 (preuve commune « sloplint » : `.logs/arcis-avocats-legacy-sloplint3.log`, 0 FAIL, 0 REFLEX ouvert, 5 routes ; « captures » : planches QA et pages reprises en 390 et 1440)
- [x] 1, 18. Tokens seuls, pas de `#000`/`#fff` hors tokens · preuve : grep hex/rgb de page.css et base.css = 0
- [x] 3, 4, 5. Pas d'italique de titre, `overflow-x: clip`, `minmax(0, 1fr)` · preuve : `base.css:2`, `page.css:16`, `:56`
- [x] 8. Rien d'inventé · preuve : dossier.md, contrôle métier sans ALERTE, matières identiques à `data/avocats/arcis-avocats/donnees.json`
- [x] 9, 10, 11. Pas de surtitre en capitales, de chaîne à points médians, de dégradé violet ni d'emoji-icône · preuve : sloplint, captures
- [x] 12, 13. Hero complet à 1280x800 ; notes 58 (85 à 168 mots par écran : registre et bibliographie) laissées, contenu réel · preuve : sloplint NOTE 58
- [x] 14, 15, 16. Conteneur plafonné, stamp et waivers en tête de CSS, sloplint rendu propre · preuve : `page.css:1-11`, sloplint
- [x] 25, 26, 27, 28. Contraste, images chargées et créditées, boutons sur une ligne, aucun tiret cadratin ni demi-cadratin dans dist · preuve : audit (0 FAIL), captures, grep Python
- [x] 31, 32, 33, 34. Polices du thème (Montserrat, Source Serif), prose mesurée, pas de carte-tell, hero asymétrique · preuve : sloplint ; 44c levé (`page.css:7`)
- [x] 35, 36, 37, 38, 39, 40, 41. Forme gardée de l'original, coutures et espacements variés, accent rare, pas de glow, mot accentué ni mono · preuve : sloplint, planche accueil
- [x] 42, 43, 44, 45, 46, 47. Titres lisibles, pas de bande morte, ni compteur ni faux produit, clôture = coordonnées et rendez-vous, chrome nommé · preuve : captures ; 78 levé (`page.css:6`), WARN 77 écarté
- [x] 50, 51, 52, 53, 54. Icône unique du menu en `currentColor`, pas de texte de décoration, pas de slot vide, de cadre d'appareil ni de gradient text · preuve : sloplint, captures
- [x] 55, 57, 59, 60, 61, 62. Guillemets « », `text-wrap`, pas d'avatar factice, soulignements fins, invariants · preuve : `base.css:11`, sloplint
- [x] 64, 65, 66, 67. Pas de sliver ni d'orphelin signalé, `lang`, titres, descriptions, rien de caché à 375 · preuve : sloplint, audit, captures 390
- [x] 68, 69, 70, 71. Deux familles, OKLCH, un axe, photos du client avec hero `fetchpriority` · preuve : `tokens.css`, `Portrait.astro`
- [x] Finish review : auto-notation `self` (pas d'outil Agent), 1 finding ouvert (titre de hero peu propre au cabinet)
