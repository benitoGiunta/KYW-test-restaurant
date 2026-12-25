# DESIGN · Laurent Strepenne, avocat (variante legacy)

**Hallmark · v2.0.0 · variante legacy KYW**

- **Redesign** · full · 2 routes (/ et /mentions-legales/) plus 404
- **Before** · page d'attente : 16 FAIL, 12 REFLEX (statique, avant) ; orange sur gris, texte en capitales, téléphones non cliquables, adresse seulement dans la carte
- **Keeps** · orange rouge et orange du logo, gris du nom, Montserrat, logo LS, slogan, secteurs, e-mail, téléphones, TVA
- **Files** · créés : sites/strepenne-avocat-legacy/ ; supprimé : rien
- **Shape** · conservée : une page (présentation, matières, secteurs, contact) · genre editorial · job book
- **Theme** · brand (couleurs lues dans le logo et le CSS). Deal seed law-firm-namur-tax-7cec·8427b6db·2026-12-25·r0, écartés : Almanac (magenta contre l'orange du cabinet), Ink (sarcelle, sans lien avec la marque), Grid (outremer et blanc d'affiche, contre la marque)
- **Chrome** · nav : pilule flottante (collante dès 40rem, dans le flux au téléphone) · pied : clôture de lettre
- **Hero** · couloir centré (/) ; settled (/mentions-legales/)
- **Signature** · la colonne grise du logo, qui porte le monogramme LS : elle pend depuis le haut de la page, derrière la barre (accueil : se déroule une fois ; mentions : à droite, fixe ; téléphone : accueil seulement)
- **Motion** · calm : un seul reveal (déroulé de la colonne, clip-path, 900 ms ease-out, CSS seul), défilement doux vers les ancres, transitions de couleur 120 ms sur les boutons ; rien sous prefers-reduced-motion
- **Sections** · accroche, parole (statement), matières (rows), secteurs (grille sur bande), contact (split), clôture
- **Material** · réel : logo, slogan, phrase du cabinet, matières de l'annuaire, secteurs, coordonnées ; images : le logo seul ; absent : portrait, photos, textes de matières, honoraires, horaires
- **Comp** · .hallmark/comps/c1 (centré, retenu) et c2 (asymétrique) : voir comp.md
- **Sweep** · / et /mentions-legales/ : 0 FAIL, 0 REFLEX, 4 WARN (41 jeton accent-ink/accent jamais superposés, F3 balance posée dans base.css non suivie, F20 liste), 2 waivers

## Approche

Macrostructure conservée : page unique à la première personne. Empreinte `Montserrat|Source Serif|filet|rectangle 4px|logo seul|aucun`.
Draw 22fa81 : repris Corridor, pilule, clôture de lettre ; refusés Marquee Hero (forme d'origine gardée), « le hero mène par la question » (déontologie § 2), index de projets avec photos (aucun projet, secret professionnel).
Dérogations : carte Google intégrée remplacée par un lien d'itinéraire ; « expertise » retiré (déontologie § 3). Nav au téléphone : nom puis trois liens visibles, sans menu (responsive.md : trois liens courts restent dans la barre ; le nom ne tient pas sur leur ligne à 320, public peu à l'aise avec un menu).
Test miroir : un voisin n'obtiendrait pas la colonne du logo ni les deux listes séparées (matières de l'annuaire, secteurs du site).

## Format

- Couleurs : `src/styles/tokens.css` (paper, paper-2, ink, accent, accent-deep pour texte et boutons, focus = accent-deep).
- Typographie : Montserrat (titres, boutons, listes), Source Serif 4 (texte), woff2 auto-hébergés ; corps 18 px, minimum 17 px.
- Espacements : échelle 4 px du scaffold ; sections 96 à 144 px.
- Rayons : 4 px (boutons), pilule (nav au bureau).

## Composants

- Matières : Rows (layout.md § 5.5), titre col. 1 à 4, liste col. 5 à 12, filets ; aucune carte ni icône.
- Avocat : une seule personne, signature sous la parole (barreau exact de l'annuaire, langue).
- Secteurs : grille 2x2 sur bande ; ce ne sont pas des matières, aucun croisement. Révision 1 : items au corps des matières (`--text-title`), pour qu'ils ne les dominent pas ; matières en pleine largeur jusqu'à 68rem (« préférentielles » coupé sinon).
- Contact : split, `<dl>` des trois voies, adresse, itinéraire. Pas de formulaire (l'original n'en a pas), pas d'horaires (non publiés).
- Pied : clôture de lettre en `<section aria-label>`, puis KywFooter (surcharge 17 px).

## Sur-utilisation

- [x] 1. Audit before · preuve : .hallmark/before.txt (tier rendu non exécuté : bloqué sur les ressources externes de l'ancienne page)
- [x] 2. Deal et draw · preuve : .logs/strepenne-avocat-legacy-theme.log, -draw.log
- [x] 3. Scaffold brand et stamp · preuve : src/styles/page.css:1
- [x] 4. Deux comps · preuve : .hallmark/comps/c1.png, c2.png (faites après le premier build, depuis les mêmes tokens)
- [x] 5. sloplint --render par route · preuve : .logs/strepenne-avocat-legacy-mesure.log
- [x] 6. Revue du hero (auto-revue, pas d'outil Agent), motion, états des contrôles · preuve : page.css:3 (stamp), comp.md
- [x] 2 (10a). Pas de `transition: all` ni d'animation de géométrie (clip-path et transform seuls) · preuve : page.css:41-52
- [x] 6 (26a, 15). `:focus-visible` instantané · preuve : base.css:6 ; Tab et Maj+Tab à 390, 900, 1440 : 0 écart
- [x] 7 (27, 62). Reduced motion et contenu sans script · preuve : page.css:45, base.css:25 ; captures reduit et sans-js (0 animation)
- [x] 17 (6a). Hero en `svh` · preuve : page.css:39, 108
- [x] 19 (56). Un seul sticky (barre), dans le flux au téléphone · preuve : page.css:26 ; ancres à 900 et 1440 : h2 sous la barre
- [x] 20-24, 29. Sans objet : ni radios-onglets, ni vidéo, ni reveal au défilement, ni champ, ni tooltip, ni formulaire
- [x] 30 (33). Aucun SVG ; colonne des mentions `aria-hidden` · preuve : mentions-legales.astro
- [x] 48 (11, 12, 16). Un signal de survol, pointeur fin seulement · preuve : page.css:54
- [x] 49 (26b, 39b). `:active` sur boutons et liens, contrôles 44 à 48 px ; aucun contrôle désactivable · preuve : page.css:51-60
- [x] 56 (F4). Un primaire rempli par écran · preuve : capture 1280x800
- [x] 58 (F7, F8). Rayon 4 px (pilule : barre seule) ; aucun pattern de scroll · preuve : tokens.css
- [x] 63 (F16). `::selection`, `caret-color`, `scrollbar-color` · preuve : base.css:3-5
- [x] 72. Breakpoints 40 et 60rem, paysage bas, premier écran (téléphone et adresse) vérifié à 10 tailles sur 3 routes · preuve : page.css:131, .logs/strepenne-avocat-legacy-ecrans.log (30 ok)

## Checklist de phase 3 (mesures : .logs/strepenne-avocat-legacy-p3.log, -mesure.log ; captures .hallmark/strepenne-avocat-legacy-p2/p3-*.png)

- [x] 1. Couleurs et polices en tokens (48) · preuve : 0 hex ou rgb() dans page.css
- [x] 3. Aucun italique · preuve : p3.log, italique 0
- [x] 4. `overflow-x: clip`, ni hidden de page ni 100vw · preuve : page.css:15-16, base.css:2 ; scrollWidth = largeur à 320, 390, 1440
- [x] 5. `minmax(0, 1fr)`, `overflow-wrap`, `min-width: 0` · preuve : page.css (.grille, h1-h3)
- [x] 8. Rien d'inventé (46a) · preuve : site.ts contre donnees.json
- [x] 9. Ni eyebrow ni capitales trackées · preuve : aucun text-transform dans src
- [x] 10. Ni « A · B · C », ni flèche, ni point de statut · preuve : captures
- [x] 11. Ni dégradé violet, ni carte imbriquée, ni emoji, ni faux navigateur · preuve : captures
- [x] 12. Titre, phrase, action à 1280x800 · preuve : .hallmark/shots, ecrans 30 ok
- [x] 13. Moins de 80 mots par écran ; hero = nom, titre, actions, adresse · preuve : p3-accueil-1440.png
- [x] 14. Conteneur 1440, gouttière 64 · preuve : tokens.css
- [x] 15. Stamp, critique, waivers en tête de CSS · preuve : page.css:1-6
- [x] 16. sloplint --render : 0 FAIL, 0 REFLEX, rendu exécuté · preuve : mesure.log
- [x] 18. Pas de #000 ni #fff hors tokens · preuve : tokens.css (oklch teintés)
- [x] 25. Contraste : texte et boutons en accent-deep ; axe 0 violation · preuve : QA-build.md ; WARN 41 écarté (accent-ink jamais posé sur accent)
- [x] 26. Aucune image cassée ; logo du cabinet seul · preuve : p3.log, img 0
- [x] 27. Aucun bouton ni lien de nav qui replie · preuve : p3.log, plie 0
- [x] 28. Liste 19 sans tell ; aucun tiret cadratin · preuve : grep src, mesure.log
- [x] 31. Display Montserrat (police du cabinet) · preuve : p3.log, fonts loaded
- [x] 32. Prose 45 à 75ch, 2 familles (hors pied KYW), 2 graisses (400, 650) · preuve : p3.log
- [x] 33. Pas de carte-tell · preuve : captures
- [x] 34. Hero centré avec la colonne du logo pour rupture, posture stampée · preuve : page.css:1-3
- [x] 35. Ni gabarit IA ni forme récente · preuve : -draw.log, .hallmark/log.json
- [x] 36. Coutures variées (filet, bande, rien) ; waive 59 · preuve : p3-accueil-1440.png
- [x] 37. Échelle `--space-*` · preuve : page.css
- [x] 38. Accent sous 5 % · preuve : captures
- [x] 39. Pas de glow ; fond crème sans terracotta ni serif de titre · preuve : captures
- [x] 40. Aucun mot accentué dans un titre · preuve : index.astro
- [x] 41. Pas de mono ; texte 17 px au moins, interligne 1,3 ou plus sur le texte · preuve : p3.log, min 17
- [x] 42. h1 et h2 à 48 px ou plus à 1440, sans bande morte signalée · preuve : p3.log, mesure.log
- [x] 43. Têtes et boîtes aérées · preuve : captures
- [x] 44. Ni illustration, ni image vide, ni compteur, ni mur · preuve : captures
- [x] 45. Aucun faux produit · preuve : captures
- [x] 46. Clôture = coordonnées et adresse ; aucun rendez-vous détaillé publié · preuve : Pied.astro
- [x] 47. Chrome nommé : pilule, clôture de lettre · preuve : page.css:25, 99
- [x] 50. Aucune icône ni pastille · preuve : captures
- [x] 51. Aucun texte de décoration · preuve : index.astro
- [x] 52. Aucun slot vide ; coordonnées répétées seulement aux points d'action et au pied · preuve : index.astro
- [x] 53. Aucun cadre d'appareil ni matériau imité · preuve : captures
- [x] 54. Pas de texte en dégradé · preuve : page.css
- [x] 55. Guillemets et apostrophes typographiques, `balance` et `pretty` (WARN F3 écarté : posé dans base.css) · preuve : base.css
- [x] 57. Tabulaires : sans objet (ni prix ni horaires)
- [x] 59. Ni avatar factice ni Lottie · preuve : captures
- [x] 60. Soulignement de 2 px au plus, `align-items: center` · preuve : page.css:29, 57
- [x] 61. Une seule signature (colonne grise) · preuve : page.css:40-44
- [x] 62. Invariants de page identiques sur les 3 routes · preuve : Base.astro
- [x] 64. Aucun sliver ni slot · preuve : captures
- [x] 65. Aucun saut de niveau, rien de justifié ; WARN F20 (4 + 1) écarté, aucun orphelin visible à 1440 · preuve : p3.log, p3-accueil-1440.png
- [x] 66. `lang`, titre, description ; pas de filet sous ombre · preuve : p3.log
- [x] 67. Rien d'utile caché à 375 (colonne décorative des mentions seule) · preuve : page.css:113
- [x] 68. 2 familles, corps 18 px à 1,6 ; tracking -0,015em (écart à -0,02 : Montserrat se touche plus serré) · preuve : tokens.css
- [x] 69. OKLCH, posture restrained · preuve : tokens.css
- [x] 70. Un axe, aucune ombre, niveaux z nommés · preuve : tokens.css
- [x] 71. Logo du cabinet en LCP `fetchpriority`, sans filtre · preuve : index.astro:7
