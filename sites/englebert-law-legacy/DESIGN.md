# Design: Englebert

**Hallmark · v2.0.0 · variante legacy KYW**
- Redesign : full. Before : slider plein écran, menu caché, dossiers nommés. Keeps : routes, orange, photos, copie, posture Index + photo. Files : src/.
- Shape : multi-pages conservées (macrostructure Index : les matières ouvrent). Theme : brand (orange client #FB4F14 ; écartés du deal editorial : Vellum, Almanac, Specimen, aucun ne porte la marque).
- Chrome : nav en liens visibles + téléphone ; pied colophon block. Hero : Index sur photo, partagé. Signature : la carte orange embossée.
- Sections accueil : ouverture, cause (statement + trois entrées), matières (liste du héros seule, ancre #matieres : la section Rows redisait les mêmes titres, revue 1 F2-5), cabinet (bande ardoise), appel. Material : photos client. Comp : c1. Sweep : phase 3.

## Approche
Empreinte : Heading sans 700 | Body sans 400 | Divider filet 1 px et filet orange 3 px | Button aplat orange | Image photo client bord à bord | Reveal aucun (phase 2 : un seul).
Draw d7538e (Feature Stack, Stage, pilule flottante) : pris le colophon block ; refusés Stage et pilule (la posture d'origine est Index, 7 liens ne tiennent pas en pilule), Switcher midi/soir et barre de réservation (sans objet).
Dérogations : carrousel et menu plein écran retirés (18) ; « Mes causes » et « À la Une » retirés (déontologie § 2.2, 2.3) ; ajout d'une page Honoraires (conditions générales publiées). Test miroir : un voisin n'aurait pas la carte embossée ni l'ordre doctrine / opinions / actualité.

## System
- Genre: editorial
- Theme: brand
- Axes: light/grotesk-sans/chromatic-orange · posture: calme

## Tokens (source : src/styles/tokens.css)
```css
  --color-error: oklch(52% 0.19 27); --color-success: oklch(50% 0.12 150);
  --color-paper: oklch(98.6% 0.004 240); --color-paper-2: oklch(94.5% 0.01 235); --color-paper-3: oklch(36% 0.035 235);
  --color-ink: oklch(19% 0.012 250); --color-ink-2: oklch(32% 0.02 245); --color-muted: oklch(44% 0.025 240);
  --color-rule: oklch(84% 0.015 235);
  --color-accent: oklch(66% 0.21 38); --color-accent-ink: oklch(19% 0.012 250); --color-focus: oklch(52% 0.17 38);
  --color-accent-deep: oklch(50% 0.165 38);
  --font-display: "Schibsted Grotesk", ui-sans-serif, system-ui, sans-serif; --font-body: "Schibsted Grotesk", ui-sans-serif, system-ui, sans-serif; --font-outlier: var(--font-body);
```
Accent #FB4F14 en aplat (texte encre dessus) ; `--color-accent-deep` pour tout texte orange.

## Composants
- Matières : Rows (nom col. 1 à 5, phrase et sujets à droite), layout.md § 5.
- Avocat : fiche unique, portrait client 600 px jamais agrandi, liste de définitions.
- Horaires : aucun (non publiés). Formulaire : aucun (l'original n'en a pas).
- Pied : colophon block, puis KywFooter.

## Sur-utilisation
- [x] 1. Audit before · preuve : .hallmark/before.txt, AUDIT.md
- [x] 2. Deal et draw dans le journal partagé · preuve : .logs/legacy-deal.log, .logs/legacy-draw.log
- [x] 3. Scaffold brand et stamp · preuve : src/styles/page.css:1
- [x] 4. Deux comps capturées · preuve : .hallmark/comps/c1.png, c2.png
- [x] 2. Pas de transition: all ni de géométrie animée (10a) : transform et opacity seuls · preuve : src/styles/page.css:163
- [x] 6. :focus-visible partout, instantané (26a, 15) · preuve : src/styles/base.css (:focus-visible) ; src/styles/page.css:143
- [x] 7. Repli reduced motion, contenu visible sans script (27, 62) · preuve : src/styles/page.css:155 ; script Playwright : reveal absent et animation none en reduce, opacité 1 sans JS
- [x] 17. Hero en dvh, jamais vh (6a) · preuve : src/styles/page.css:44
- [x] 19. Un seul bandeau collant, scroll-padding-top 96 px (56) · preuve : src/styles/page.css:30
- [x] 22. Reveal posé par le script sous .js.reveal-on, un bloc par page (62) · preuve : src/layouts/Base.astro (script) ; src/styles/page.css:160
- [x] 29. Aucun formulaire, donc aucun faux envoi (70) ; 20, 21, 23, 24 sans objet (ni onglets, ni vidéo, ni champ, ni tooltip) · preuve : original sans formulaire
- [x] 30. Décoratif masqué (33) : traits en pseudo-élément, .titre--matiere en aria-hidden · preuve : src/components/Matiere.astro
- [x] 48. Un signal de survol par élément, sur le conteneur, sans rebond ni toast (11, 12, 16) · preuve : src/styles/page.css:145
- [x] 49. :active et :disabled, contrôles de 48 px (26b, 39b) · preuve : src/styles/page.css:28
- [x] 56. Un seul primaire rempli (F4) : le numéro de l’en-tête est en contour · preuve : src/styles/page.css:37
- [x] 58. Une recette de conteneur, pas de pilule, aucun pattern de scroll (F7, F8) · preuve : original sans chorégraphie au scroll
- [x] 63. ::selection, caret-color, scrollbar-color (F16) · preuve : src/styles/base.css
- [x] 72. Responsive : ruptures en rem (76, 60, 40, 22.5), hover par capacité, safe-area ; 320 à 1920 sans débordement · preuve : script Playwright 7 largeurs x 14 pages, aucune erreur console

## Phase 2
Signature : la carte se pose dans sa pince à l’ouverture (une fois, sans rebond) ; les trois traits du logo (long, court, long) marquent les trois matières (ouverture, titres de page) et s’allongent au survol.
Comp c1 (1440x900, auto-contrôle) : masse (texte et carte à parts égales) et entrée (le titre) reproduites ; écart principal : l’en-tête, la phrase et le contact ajoutent de la hauteur au texte, corps du h1 ramené à --text-display.
Nav : menu Popover sous 76rem (sept liens) ; sous 40rem « Appeler » + bandeau numéro et adresse (masqué à l’accueil, déjà dans l’ouverture).
Sloplint --render : 0 FAIL sur les routes passées ; waivers 59, 49b, 44c (les lignes « WAIVER 59 REJECTED » viennent de doublons du CSS) ; REFLEX 77 restant sur mentions, vie privée, crédit (pages de texte), à trancher en phase 3.

## Phase 3 (sweep, contrôle final)
Sweep : sloplint --render --kept sur 13 routes, puis les trois pages légales après correction : 0 FAIL, 0 REFLEX. Intertitres juridiques ramenés de --text-section à 2,5rem. Waive 77 (pages légales : un bloc de texte sous le titre).
finish-review: self (pas d'outil Agent) · 2 findings (intertitres légaux disproportionnés ; motifs « dropped » trop courts) · 2 resolved 0 unresolved · gap: écrans denses (NOTE 58, 84 à 183 mots) sur les pages de texte.
Gates jugées (auto-notation, planches) : 8/32 forme différente des trois derniers logs (nav en liens, hero partagé) ; 16, 23, 29, 63-70, 80-85 sans écart constaté ; 19 : titres relus, aucun tell français.

- [x] 5. minmax(0, …) et overflow-wrap (50) · preuve : page.css:45, base.css:8
- [x] 8. Rien d'inventé (46a) · preuve : RAPPORT.md § 5
- [x] 9. Ni eyebrow ni capitales trackées (54, 67) · preuve : aucun uppercase dans styles/
- [x] 10. Pas de flèche collée ni point de statut (63) · preuve : planches 13 pages
- [x] 11. Pas de dégradé violet, carte dans carte, emoji (2a, 4, 30a, 47a) · preuve : planches
- [x] 12. Titre, phrase, action du hero à 1280x800 (44b) · preuve : .hallmark/shots/d-01-hero.png
- [ ] 13. ~80 mots par écran (58) · raison : NOTE 58 sur les pages de texte (contenu du cabinet, listes et pages légales)
- [x] 14. Conteneur 1440, gouttière 64 (44d) · preuve : tokens.css:9, base.css:17
- [x] 15. Stamp, critique, waivers en tête de CSS (20) · preuve : page.css:1-12
- [x] 16. sloplint --render 0 FAIL, 0 REFLEX · preuve : .logs/eng-sloplint.log, eng-sloplint3.log
- [x] 18. Pas de #000/#fff hors tokens (7a, 22) · preuve : grep styles/, sloplint
- [x] 20. Sans objet (pas d'onglets) · preuve : src/pages
- [x] 21. Sans objet (pas de vidéo) · preuve : src/pages
- [x] 23. Sans objet (pas de champ) · preuve : src/pages
- [x] 24. Sans objet (pas de tooltip) · preuve : src/pages
- [x] 25. Contrastes (40, 41) · preuve : sloplint 0 FAIL ; axe 0 sur accueil et cabinet (QA-build.md)
- [x] 26. Aucune image cassée, crédits (73, 76) · preuve : script 13 routes x 2 largeurs ; /credit-photographique/
- [x] 27. Aucun bouton ni lien de nav replié (49a) · preuve : sloplint 0 FAIL
- [x] 28. Aucun tiret cadratin ni tell · preuve : 0 U+2013/2014 dans dist/englebert-law/legacy
- [x] 31. Display hors liste (1) · preuve : Schibsted Grotesk, tokens.css
- [x] 32. Prose 65ch, une famille, ≤ 3 graisses · preuve : page.css:87
- [x] 33. Pas de carte-tell (3) · preuve : planches
- [x] 34. Hero partagé, posture stampée (6b, 44a, 44c) · preuve : page.css:2 et 45
- [x] 35. Forme différente des 3 derniers logs (8, 32) · preuve : .hallmark/log.json
- [x] 36. Coutures variées (9, 59) · preuve : waive 59 pour le seul écart avant le pied KYW
- [x] 37. --space-* (24a, 24b) · preuve : sloplint
- [x] 38. Accent restreint (23) · preuve : d-01-hero.png (hors photo de la carte)
- [x] 39. Pas de glow ni crème + serif (29, 65) · preuve : planches
- [x] 40. Pas de mot accentué en titre (38iii) · preuve : planches
- [x] 41. Pas de mono, texte ≥ 12px (64, 75) · preuve : sloplint
- [x] 42. Titres ≥ 40px à 1440 (78) · preuve : page.css:204 (2.5rem)
- [x] 43. Têtes et boîtes aérées (71, 72) · preuve : planches
- [x] 44. Ni illustration, image vide, compteur (80-83) · preuve : planches
- [x] 45. Pas de faux produit (84) · preuve : planches
- [x] 46. Clôture coordonnées et adresse (85) · preuve : components/Appel.astro
- [x] 47. Chrome nommé (42) · preuve : DESIGN.md (tête), page.css:2
- [x] 50. Aucune bibliothèque d'icônes (30b) · preuve : traits en pseudo-éléments, page.css:132
- [x] 51. Pas de texte de décoration (66) · preuve : planches
- [x] 52. Aucun slot vide (68, 69) · preuve : planches ; le téléphone est répété par parcours (appel)
- [x] 53. Aucun cadre d'appareil ni matériau imité (47b, 47c) · preuve : planches
- [x] 54. Pas de gradient text ni swatch Tailwind (2b, 74) · preuve : tokens.css
- [x] 55. Guillemets, balance/pretty (F1-F3, F26) · preuve : base.css:8-11
- [x] 57. Chiffres tabulaires disponibles ; ni prix tabulé ni horaires (F6) · preuve : base.css:18
- [x] 59. Pas d'avatar factice ni Lottie · preuve : photos client seules
- [x] 60. Soulignement ≤ 2px (F11, F12) · preuve : sloplint
- [x] 61. Outlier à un rôle (F13, F14) · preuve : --font-outlier = --font-body, tokens.css
- [x] 62. Invariants de page (F15) · preuve : layouts/Base.astro commun
- [x] 64. Pas de sliver (F17, F18) · preuve : sloplint
- [x] 65. Ni niveau sauté ni justifié (F20-F22) · preuve : sloplint 0 FAIL, 0 REFLEX
- [x] 66. lang, title, description (F23, F24) · preuve : layouts/Base.astro:14-20
- [x] 67. Rien de caché à 375 (F25) · preuve : planche mobile 390
- [x] 68. Type : une famille, corps 17px · preuve : page.css (body 1.0625rem)
- [x] 69. OKLCH, posture calme · preuve : tokens.css
- [x] 70. Un axe, ≤ 1 ombre, z-index nommés, pas de texture · preuve : page.css:26-38
- [x] 71. Photos client, sans filtre invert · preuve : components/Image.astro
