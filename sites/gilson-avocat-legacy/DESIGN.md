# DESIGN · gilson-avocat · variante legacy

**Hallmark · v2.0.0 · variante legacy KYW**

- **Redesign** : full (contenu et câblage gardés, système et composition changés).
- **Before** : 21 FAIL, 13 REFLEX (AUDIT.md) ; bannière de colonnes, débordement à 320 px, contrastes faibles.
- **Keeps** : routes (compétences, avocats, fiches, publications, liens, contact), libellés de nav, numéro « nouveaux clients », lignes directes, liens externes, liens vers les listes de publications.
- **Files** : `sites/gilson-avocat-legacy/` seulement.
- **Shape** : kept (nom, numéro, matières, principes, équipe), draw 692587 · genre editorial · job book : appeler, dans le hero et sur la page contact.
- **Theme** : Editorial, dealt 3/3, seed law-firm-namur-lawyers-bb27·8427b6db·2026-12-24·r0. Écartés : Vellum (blackletter et parchemin, cliché « vieux droit »), Grid (aplats bleu et rouge d'affiche, trop démonstratif). Accent vert remplacé par le bordeaux du bandeau d'origine, sans or.
- **Chrome** : nav masthead (nom, numéro, rang de liens, filet épais) · pied statement (« Consultations sur rendez-vous. »).
- **Hero** : posture gardée (le contact ouvre) : titre et numéro à gauche, mosaïque des portraits à droite.
- **Signature** : deux portes, « nouveau client » (numéro en très grand sur aplat bordeaux) et « dossier déjà ouvert » (lignes directes).
- **Sections** : Hero · Deux portes · Compétences (index 2 colonnes) · Principes (rangs) · Pied.
- **Material** : réel : 7 portraits, adresse, numéros, e-mails, 3 ouvrages · absent : photo du cabinet, horaires, tarif, avis.
- **Comp** : 2 construits, c1 choisi (comp.md).
- **Sweep** : phase 3, 0 FAIL, 0 REFLEX sur 8 routes, 13 WARN écartés (RAPPORT.md § 3) ; 44c waivé (page.css:7).
- **Motion** : aucun reveal, rien au défilement ; soulignements, fonds de bouton, panneau de menu, filet de la porte visée (`--dur-long`), coupés en mouvement réduit (base.css).
- **Hero review** : `self` (pas d'outil Agent) · fix · 1 finding (les deux boutons s'empilaient à 1280) · 1 resolved.

## Approche
Macrostructure d'origine gardée (accueil d'information à une page plus pages). Empreinte : Heading gras condensé (wdth 75) · Body serif · Divider filets 4 px et 1 px · Button carré · Image portraits (4/5 en mosaïque, carrés ailleurs) · Reveal aucun (thème Editorial « state only »).
Dérogations : bannière retirée (cliché, texte en image) ; page Mentions ajoutée ; bloc coordonnées des avocats de l'accueil réduit aux lignes directes (69) ; draw « booking bar », « Switcher midi/soir », photo de salle : refusés (ni agenda ni photo de lieu).
Test miroir : un cabinet voisin n'aurait pas les deux portes téléphoniques ni cette équipe en mosaïque.

## Système (depuis tokens.css)
- Couleurs : paper oklch(97% 0.007 86), ink oklch(16% 0.012 280), accent bordeaux oklch(32% 0.085 22).
- Polices auto-hébergées, sous-ensemble latin : Bricolage Grotesque en deux instances statiques (titre 800 chasse 75 ; nav et boutons 600 chasse normale, pile `--font-ui`), Source Serif 4 400/600 (texte). Corps et petits textes 17 px.
- Rayons 0, aucune ombre, filets 1 et 4 px. Conteneur 1440, gouttière 64/24/16.

## Composants
Nav masthead : rang de liens au bureau, sous 60rem `popover` plein haut avec « Fermer le menu » (fonctionne sans script). Boutons : un primaire plein par écran, secondaire au filet, carrés, 48 px (microinteractions.md § Menu, patterns.md § Controls). Signature « deux portes » : « Dossier déjà ouvert » mène à `#dossier-ouvert`, la porte visée trace son filet ; la huitième case de la mosaïque nomme le portrait survolé ou au focus.
Matières : Index sur l'accueil, rangs deux colonnes sur la page (layout.md § 5), avocats liés seulement si la source les nomme, avec la partie prouvée pour « Contrats et droit commercial ». Avocats : portrait, titre, matières, ligne, e-mail ; fiche par avocat. Pas de formulaire (le site d'origine n'en a pas). Pas d'horaires (non publiés).

## Reformulé ou retiré (dropped / reworded)
- « meilleurs spécialistes », « avis les plus avisés », « meilleur rapport qualité-coût », « évite toute surprise financière », « nécessaire de se spécialiser », « dans les meilleurs délais » : retirés (déontologie § 2).
- « concordat judiciaire » devient « réorganisation judiciaire » ; « droit familial » retiré de la présentation (aucun avocat ni liste).
- Justine Nienhaus (activité arrêtée) et Raphaëlle Coomans de Brachène : non présentées.
- Lien « Barreau de Namur » du site d'origine : URL en 404, remplacé par l'annuaire AVOCATS.BE ; ucl.ac.be devient uclouvain.be.
- Pied d'origine (plan du site, liste d'avocats, crédit Infocom) : remplacé.

## Sur-utilisation
- [x] 1. Audit avant tout · preuve : AUDIT.md, `.hallmark/before.txt`
- [x] 2. Deal avec journal partagé · preuve : seed ci-dessus
- [x] 3. Draw · preuve : 692587, stamp de page.css
- [x] 4. Scaffold du thème · preuve : src/styles/tokens.css, base.css
- [x] 5. Stamp et critique en tête · preuve : src/styles/page.css:1-4
- [x] 6. Deux comps capturés · preuve : comp.md
- [x] 7. sloplint --render par route · preuve : `.logs/gilson-avocat-legacy-check.log` (0 FAIL)
- [x] 8. Reviews hero et finale · preuve : stamp page.css:3 (toutes deux `self`, pas d'outil Agent)
- [x] 9. (2) Pas de `transition: all` ni d'animation de géométrie (10a) · preuve : src/styles/page.css:37,41,87 (transform, opacity, couleurs)
- [x] 10. (6) `:focus-visible` partout, instantané (26a, 15) · preuve : base.css `:focus-visible`, page.css:70
- [x] 11. (7) Mouvement réduit et contenu visible sans script (27, 62) · preuve : base.css:26, menu testé JS coupé
- [x] 12. (17) Hero en `svh` (6a) · preuve : page.css:54
- [x] 13. (30) Pas de `<svg>` ni `<canvas>` ; pas de formulaire (29), pas de vidéo, radios ou sticky (19 à 24 sans objet)
- [x] 14. (48, 49) Hover sur le conteneur sous `@media (hover: hover)`, `:active`, `:disabled`, contrôles 44 à 56 px · preuve : page.css:41-50, mesure 320 à 1440 sans cible sous 44 px
- [x] 15. (56, 58) Un primaire rempli, filets seuls, aucun pattern de scroll · preuve : captures 1440
- [x] 16. (63) `::selection`, `caret-color`, `scrollbar-color` · preuve : base.css:3-6
- [x] 17. (72) Breakpoints 60rem et 40rem, safe-area du menu, aucun débordement à 320/360/390/768/961/1024/1100/1440

## Checklist phase 3 (numéros de phase-3.md § 4)

Floor :
- [x] 1. couleurs par tokens · preuve : grep hex/rgb hors tokens dans page.css
- [x] 3. pas d’italique en titre · preuve : aucun italic dans page.css
- [x] 4. overflow-x clip · preuve : .logs/gilson-avocat-legacy-sloplint.log (0 FAIL, 0 REFLEX)
- [x] 5. minmax et overflow-wrap · preuve : .logs/gilson-avocat-legacy-pages.log (15 pages, 4 largeurs, aucun écart)
- [x] 8. rien d’inventé · preuve : .logs/gilson-avocat-legacy-metier.log et RAPPORT.md § 5
- [x] 9. ni eyebrow ni capitales trackées · preuve : planches .shots-gilson-avocat-legacy-qa/ et -build/, jugé à l’œil
- [x] 10. ni A · B · C ni flèche collée · preuve : planches .shots-gilson-avocat-legacy-qa/ et -build/, jugé à l’œil
- [x] 11. ni dégradé ni carte dans carte ni emoji · preuve : planches .shots-gilson-avocat-legacy-qa/ et -build/, jugé à l’œil
- [x] 12. titre, phrase, action à 1280x800 · preuve : .logs/gilson-avocat-legacy-sloplint.log (0 FAIL, 0 REFLEX)
- [x] 13. hero court · preuve : planches .shots-gilson-avocat-legacy-qa/ et -build/, jugé à l’œil
- [x] 14. conteneur plafonné · preuve : .logs/gilson-avocat-legacy-sloplint.log (0 FAIL, 0 REFLEX)
- [x] 15. stamp et waivers en tête · preuve : src/styles/page.css:1-7
- [x] 16. sloplint render · preuve : .logs/gilson-avocat-legacy-sloplint.log (0 FAIL, 0 REFLEX)
- [x] 18. ni #000 ni #fff hors tokens · preuve : .logs/gilson-avocat-legacy-sloplint.log (0 FAIL, 0 REFLEX)
- [x] 25. contrastes · preuve : axe 0 violation (accueil, compétences : QA-build.md) et .logs/gilson-avocat-legacy-sloplint.log (0 FAIL, 0 REFLEX)
- [x] 26. aucune image cassée · preuve : .logs/gilson-avocat-legacy-pages.log (15 pages, 4 largeurs, aucun écart)
- [x] 27. aucun bouton ni lien de nav replié · preuve : .logs/gilson-avocat-legacy-pages.log (15 pages, 4 largeurs, aucun écart)
- [x] 28. pas de tells ni de tiret cadratin · preuve : .logs/gilson-avocat-legacy-sloplint.log (0 FAIL, 0 REFLEX)

Reflex :
- [x] 31. display du thème · preuve : Bricolage, tokens.css:2
- [x] 32. mesure, familles, graisses · preuve : 2 familles, graisses 400/600/800 ; .logs/gilson-avocat-legacy-sloplint.log (0 FAIL, 0 REFLEX)
- [x] 33. pas de carte-tell · preuve : .logs/gilson-avocat-legacy-sloplint.log (0 FAIL, 0 REFLEX)
- [x] 34. rupture dans le hero · preuve : planches .shots-gilson-avocat-legacy-qa/ et -build/, jugé à l’œil
- [x] 35. forme distincte des derniers logs · preuve : planches .shots-gilson-avocat-legacy-qa/ et -build/, jugé à l’œil
- [x] 36. coutures variées · preuve : planches .shots-gilson-avocat-legacy-qa/ et -build/, jugé à l’œil
- [x] 37. --space-* · preuve : .logs/gilson-avocat-legacy-sloplint.log (0 FAIL, 0 REFLEX)
- [x] 38. accent contenu · preuve : planches .shots-gilson-avocat-legacy-qa/ et -build/, jugé à l’œil
- [x] 39. ni glow ni crème-serif-terracotta · preuve : planches .shots-gilson-avocat-legacy-qa/ et -build/, jugé à l’œil
- [x] 40. pas de mot accentué · preuve : planches .shots-gilson-avocat-legacy-qa/ et -build/, jugé à l’œil
- [x] 41. pas de mono, texte ≥ 17 px · preuve : .logs/gilson-avocat-legacy-pages.log (15 pages, 4 largeurs, aucun écart)
- [x] 42. titres et sections · preuve : .logs/gilson-avocat-legacy-sloplint.log (0 FAIL, 0 REFLEX) ; WARN 77 écartés
- [x] 43. têtes aérées · preuve : planches .shots-gilson-avocat-legacy-qa/ et -build/, jugé à l’œil
- [x] 44. ni illustration ni compteur · preuve : planches .shots-gilson-avocat-legacy-qa/ et -build/, jugé à l’œil
- [x] 45. pas de faux produit · preuve : planches .shots-gilson-avocat-legacy-qa/ et -build/, jugé à l’œil
- [x] 46. clôture = coordonnées · preuve : Footer.astro
- [x] 47. chrome nommé · preuve : DESIGN.md § Chrome
- [x] 50. aucune icône · preuve : planches .shots-gilson-avocat-legacy-qa/ et -build/, jugé à l’œil
- [x] 51. pas de texte décoratif · preuve : planches .shots-gilson-avocat-legacy-qa/ et -build/, jugé à l’œil
- [x] 52. un fait dit une fois · preuve : planches .shots-gilson-avocat-legacy-qa/ et -build/, jugé à l’œil
- [x] 53. aucun cadre d’appareil · preuve : planches .shots-gilson-avocat-legacy-qa/ et -build/, jugé à l’œil
- [x] 54. ni gradient text ni swatch · preuve : .logs/gilson-avocat-legacy-sloplint.log (0 FAIL, 0 REFLEX)

Finish :
- [x] 55. guillemets, balance, pretty · preuve : .logs/gilson-avocat-legacy-sloplint.log (0 FAIL, 0 REFLEX)
- [x] 57. chiffres tabulaires · preuve : WARN F6 écarté : un numéro isolé
- [x] 59. ni avatar factice ni Lottie · preuve : planches .shots-gilson-avocat-legacy-qa/ et -build/, jugé à l’œil
- [x] 60. soulignements ≤ 2px · preuve : .logs/gilson-avocat-legacy-sloplint.log (0 FAIL, 0 REFLEX)
- [x] 61. outlier à un rôle · preuve : .logs/gilson-avocat-legacy-sloplint.log (0 FAIL, 0 REFLEX)
- [x] 62. invariants de page · preuve : .logs/gilson-avocat-legacy-sloplint.log (0 FAIL, 0 REFLEX)
- [x] 64. pas de sliver · preuve : .logs/gilson-avocat-legacy-sloplint.log (0 FAIL, 0 REFLEX)
- [x] 65. orphelins et niveaux · preuve : WARN F20 écartés (RAPPORT.md § 3)
- [x] 66. lang, title, description · preuve : .logs/gilson-avocat-legacy-sloplint.log (0 FAIL, 0 REFLEX)
- [x] 67. rien de caché à 375 · preuve : .logs/gilson-avocat-legacy-pages.log (15 pages, 4 largeurs, aucun écart)

Craft :
- [x] 68. type : 2 familles · preuve : tokens.css
- [x] 69. OKLCH · preuve : tokens.css
- [x] 70. un axe, pas d’ombre · preuve : page.css
- [x] 71. portraits du cabinet seulement · preuve : site.ts, aucun filtre inversé

## Révision 1 (revue passe 1)

- Polices en `font-display: optional` avec préchargement : pas de décalage (CLS 0). Le repli « Bricolage Repli » (Arial, `size-adjust: 71%`) ne sert qu'aux titres de 24 px et plus (17 px rendus au minimum) ; l'interface retombe sur le sans-serif sans `size-adjust` (revue 2, F1-1 : boutons rendus à 11,9 px). Source Serif : un seul fichier variable pour 400 à 600.
- Sous 60rem, l'adresse et le numéro de l'en-tête sont sur deux lignes ; sur les fiches, le nom et la ligne directe passent avant le portrait.
- Listes de publications et de conférences reprises sur place (`publications/[liste].astro`, `data/listes.json`), elles ne dépendent plus des anciennes adresses du cabinet.
