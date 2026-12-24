# DESIGN · Proesmans Avocats · variante legacy

## Picks
**Hallmark · v2.0.0 · variante legacy KYW**
- **Redesign** · full · 1 page + Mentions légales + 404
- **Before** · 21 FAIL, 16 REFLEX · one-page Mobirise ; la citadelle, le logo et la devise sont clairs et restent
- **Keeps** · tel, mailto, ordre des sections, logo bordeaux, EB Garamond et Jost (polices d'origine), photos du cabinet
- **Files** · create : src/** · delete : aucun
- **Shape** · kept (one-page) · genre editorial · job : contacter (book)
- **Theme** · brand (bordeaux #922c46 lu dans le logo). Deal seed `law-firm-namur-lawyers-de45·8427b6db·2026-12-24·r0` écarté : 1 Editorial (vert d'imprimeur, contredit la marque), 2 Specimen (bleu encre, idem), 3 Ink (teal, idem). Draw 3ff8a7 : nav slab et pied colophon repris ; Split Studio refusé (forme gardée), Ledge refusé (recadrerait la photo CC BY-ND), « offre et prix » et créneaux refusés (aucun tarif, aucun agenda).
- **Chrome** · nav slab (filet bordeaux) · pied colophon block
- **Hero** · Stage : texte col. 1 à 5, photo entière au ratio d'origine col. 6 à 12 (colonnes 5/8 dès 85rem)
- **Signature** · « avant » et « après » en bordeaux dans la devise du cabinet
- **Sections** · Hero · Le cabinet · Domaines (rows) · Avocat · Solutions · Honoraires et aide juridique · Formulaire · Appeler ou venir · Colophon
- **Material** · réel : textes du site, annuaire, BCE, 3 photos, logo · absent : horaires, montants, avis, photos des bureaux
- **Comp** · 2 comps sans clé ; c1 retenu (voir comp.md)
- **Sweep** · phase 3 (phase 2 : sloplint 0 FAIL)

## Approche
Macrostructure : one-page de cabinet gardée (empreinte `Garamond|Jost|Hairline|Square 4px|Uncropped|None`). Posture calme.
Dérogations : Poster vers Stage (licence CC BY-ND : ni recadrage ni voile sur la citadelle) ; « Nos domaines d'expertise » vers « Domaines d'intervention » (déontologie) ; citation latine retirée ; version NL non reprise (maquette en français, le néerlandais reste dit sur la fiche) ; carte Google et envoi mobirise.eu remplacés par un lien de carte et un brouillon mailto ; photo de route retirée (banque d'images) ; texte 2009 sur la continuité des entreprises non repris (périmé, livre XX CDE).
Test miroir : un cabinet voisin n'aurait ni cette devise en signature, ni cette photo entière, ni ce bordeaux de logo.

## System (depuis `src/styles/tokens.css`)
Couleurs : papier oklch(97.5% 0.006 80), encre oklch(23% 0.015 15), accent #922c46. Polices auto-hébergées : EB Garamond (titres, 600), Jost (corps 18 px, secondaire 17 px). Rayon 4px, filets 1px, aucune ombre.

## Composants
- Domaines : rows (titre col. 1 à 5, liste du cabinet à droite), filets ; `layout.md` § 5.
- Avocat : portrait + `<dl>` ; matières du site et matières préférentielles de l'annuaire séparées ; la famille n'est rattachée à personne.
- Formulaire : `method=post action=mailto:`, bouton désactivé sans JS, mise en garde, `encodeURIComponent` ; aucun placeholder.
- Pied : colophon dans `<section aria-label>`, puis KywFooter.

- Nav : collante ; sous 60rem, `nav popover` (bouton « Menu », fermé au clic sur un lien) ; téléphone toujours visible ; section courante en `aria-current`.
- Motion : une seule, la signature (surligneur sous « avant » puis « après », 0,5 s et 1,1 s, une fois) ; aucun reveal au défilement ; défilement doux hors reduced motion.

## Sur-utilisation
- [x] 1. sloplint --before sur le site actuel · preuve : .hallmark/before.txt
- [x] 2. deal et draw avec journal partagé · preuve : src/styles/page.css:1
- [x] 3. scaffold --brand --redesign full · preuve : src/styles/tokens.css
- [x] 4. deux comps capturées · preuve : .hallmark/comps/
- [x] 5. stamp, critique, waivers en tête · preuve : src/styles/page.css:1
- [x] 6. sloplint --render sur les deux routes, 0 FAIL · preuve : .logs/proesmans-avocat-legacy-slop.log
- [x] 2. ni `transition: all` ni géométrie animée (10a) · preuve : src/styles/page.css:33, 37, 56
- [x] 6. `:focus-visible` partout, instantané (26a, 15) · preuve : src/styles/base.css `:focus-visible`, champs page.css
- [x] 7. reduced motion et contenu visible sans script (27, 62) · preuve : page.css:57, base.css:25, mesure JS coupé
- [x] 17. hero en `svh` (6a) · preuve : src/styles/page.css:46
- [x] 19. un seul élément collant, `scroll-padding-top` calé (56) · preuve : page.css:25
- [x] 20. radios-onglets : sans objet (aucun switcher)
- [x] 21. vidéo de fond : sans objet (aucune vidéo)
- [x] 22. reveal : aucun reveal au défilement, rien de caché au repos (62) · preuve : page.css:54
- [x] 23. états d'input (39a) · preuve : page.css:91, capture form-erreurs
- [x] 24. tooltip et auto-rotation : sans objet (17, 18)
- [x] 29. aucun faux envoi (70) : brouillon mailto, « Zoé & fils » vérifié · preuve : src/pages/index.astro
- [x] 30. aucun SVG décoratif en ligne (33)
- [x] 48. un signal de survol, sous `(hover: hover)` (11, 12, 16) · preuve : page.css:98
- [x] 49. `:active`, `:disabled`, contrôles 44 à 52 px (26b, 39b) · preuve : page.css:39, 42 ; 0 cible sous 44 px (320 à 1920)
- [x] 56. un seul primaire rempli par vue (F4) · preuve : hero et formulaire, jamais côte à côte
- [x] 58. un rayon 4 px, aucun pattern de scroll (F7, F8) · preuve : src/styles/tokens.css
- [x] 63. `::selection`, `caret-color`, `scrollbar-color` (F16) · preuve : src/styles/base.css:3-5
- [x] 72. breakpoints en rem, menu Popover sous 60rem, safe-area non requise (pas de `viewport-fit=cover`) · preuve : page.css:131
- Sloplint phase 2 : `src` + `--render` sur les 2 routes, 0 FAIL, 2 WARN (59, 77), 2 waivers · preuve : .logs/proesmans-avocat-legacy-slopdet.log


### Phase 3 (points restants)
- [x] 1, 18. couleurs en tokens · preuve : grep hex/rgb, seule occurrence dans le stamp (page.css:2)
- [x] 3, 4, 5. pas d'italique de titre, `overflow-x: clip`, `min-width: 0` · preuve : base.css:2, 8
- [x] 8, 26, 29. rien d'inventé, images chargées et créditées · preuve : RAPPORT § 5, verif (0 image cassée)
- [x] 9, 10, 11, 28. ni eyebrow, ni pastille, ni dégradé, ni tiret cadratin · preuve : sloplint 0 FAIL
- [x] 12, 27. titre, devise, actions à 1280x720, nav sur une ligne · preuve : mesures 961 à 1440 (actions à 583 px à 1280)
- [x] 13. environ 80 mots par écran · answered : NOTE 58, listes et devise du cabinet gardées
- [x] 14, 15, 16. conteneur 1440 et gouttière 64, stamp et waivers, sloplint render · preuve : tokens.css:9, page.css:1-7
- [x] 25. contrastes · preuve : audit axe 0 violation sur les 2 pages
- [x] 31 à 39. display du thème, 2 familles, pas de carte-tell ni glow · preuve : tokens.css:15, sloplint
- [x] 35. forme one-page gardée · answered : waive 8 (ordre de l'ancien site)
- [x] 40 à 47. accent seulement dans la devise (signature), chrome nommé, clôture = coordonnées · preuve : captures home-1440
- [x] 50 à 54. aucune icône, aucun faux produit, faits non décoratifs · preuve : src/pages/index.astro
- [x] 55, 57, 59 à 62. typographie, `balance`/`pretty`, soulignements fins · preuve : base.css:8, 11 ; sloplint
- [x] 64 à 67. pas d'orphelin ni niveau sauté, `lang`, title, description, rien de caché à 390 · preuve : capture home-390, audit
- [x] 68 à 71. 2 familles auto-hébergées, OKLCH, posture calme, photos du cabinet, hero `fetchpriority` · preuve : page.css:15-16, index.astro:19
- finish-review: self · 1 finding (chapô des Mentions) · 1 resolved 0 unresolved · gap: aucun entre stamp et page
- Sweep : phase 3, 0 FAIL, 0 REFLEX, 5 WARN écartés (RAPPORT § 3)

## Révision 1
- « Domaines » gagne une rangée « Matières de Me Jean Proesmans » (huit intitulés, lien vers la fiche), même composition que les deux groupes ; les huit sont aussi dans le formulaire.
- « Mandat écrit » devient « Honoraires et aide juridique », avec une entrée « Honoraires » dans la barre (une ligne vérifiée à 961 px).
- Numéros d'entreprise retirés du pied (nommés dans les Mentions) ; JSON-LD `LegalService`.
