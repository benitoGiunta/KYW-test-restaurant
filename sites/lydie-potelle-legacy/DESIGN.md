# DESIGN · Lydie Potelle (legacy)

## Picks
**Hallmark · v2.0.0 · variante legacy KYW**
- **Redesign** · full · /, /a-propos/, /domaines-dexpertise/, 4 pages /expertise/*, /faqs/, /contact/, /mentions-legales/, 404
- **Before** · editorial · 310 FAIL, 96 REFLEX (CSS WordPress compris) ; photos réelles et quatre matières restent
- **Keeps** · routes, tel:, mailto:, champs du formulaire, vert d'eau, crème, Montserrat, monogramme
- **Files** · créés sous sites/lydie-potelle-legacy/ ; route `/blog` et articles retirés (textes inexacts, dossier)
- **Shape** · multi-pages conservé · job : book
- **Theme** · brand. Tirage `law-firm-namur-woman-3c6a·8427b6db·2026-12-25·r0` écarté : Almanac 1/3 (ardoise et magenta), Editorial 2/3 (vert imprimeur), Ink 3/3 (noir sans teinte) ; aucun ne porte le vert d'eau du cabinet
- **Chrome** · nav : banner collante, menu popover sous 68rem · footer : statement sur fond encre
- **Hero** · Stage (l'original était un plein écran ; source de 1280 px)
- **Signature** · le filet double, repris des deux traits du monogramme (marques de liste), avec le monogramme dans la nav
- **Sections** · photo de Namur, registre des matières, écoute, première consultation, deux adresses
- **Material** · photos 03, 04, 05, 06, 08, 11 du site du cabinet
- **Comp** · c1 (comp.md)
- **Sweep** · phase 3

Draw 851375 (Conversational FAQ, Ledge, Switcher midi/soir) refusé : la matière impose les routes d'origine ; seuls nav banner et footer statement sont gardés.

## Approche
Macrostructure d'origine conservée (site à pages, hero photo puis matières). Empreinte : Heading sans léger | Body sans | Divider filet | Button plein et contour | Image cadrée | Reveal : les filets du monogramme se tracent (décor seul, phase 2). Dérogations : onglet latéral remplacé par une action dans le hero ; pluie de reveals supprimée ; FAQ limitée aux réponses exactes. Miroir : un cabinet voisin n'aurait ni ce vert, ni ce monogramme, ni ces portraits à Namur.

## Système (tokens.css)
Papier crème oklch(97.6% .012 88), bloc vert d'eau oklch(75% .035 188), encre oklch(24% .028 210), accent oklch(40% .062 190), focus bleu oklch(45% .13 255). Montserrat variable (300 à 600), corps 17 px. Conteneur 1440, gouttières 64/24/16, filet 1 px.

## Composants
Matières : Rows (registre) sur l'accueil, fiches titre/texte sur les pages. Avocate : une seule, sur À propos. Lieu : deux `<address>`, sans horaires (non publiés). Pied : statement. Photo : figure, width/height, srcset, hero prioritaire. Formulaire : `post mailto:`, bouton désactivé sans script, mise en garde.

Adresse au premier écran (révision 1) : sous le h1 du bloc de titre (Lieu.astro) et non plus en ligne isolée sous l’en-tête ; Contact porte les deux cabinets dans son bloc de titre, le formulaire a son h2 « Écrire au cabinet » ; accueil et Contact ne montrent la ligne courte qu’en écran bas.

## Sur-utilisation
- [x] 1. Audit avant · preuve : .hallmark/before.txt
- [x] 2. Deal et draw contre le journal · preuve : .logs/lydie-potelle-legacy-theme.log (écarts motivés ci-dessus)
- [x] 3. Scaffold `--brand` · preuve : src/styles/tokens.css
- [x] 4. Stamp et critique · preuve : src/styles/page.css:1
- [x] 5. Deux comps · preuve : .hallmark/comps/, comp.md
- [x] 6. sloplint et revue hero (auto-notation, pas d’outil Agent) · preuve : .logs/lydie-potelle-legacy-sloplint.log (0 FAIL ; waivers 44c, 49b, 78) ; fix 79 (hero arrêté tôt) résolu, page.css:69
- [x] Phase 2 · 2. Pas de `transition: all` ni d’animation de géométrie (10a) · preuve : page.css:53
- [x] 6. `:focus-visible` instantané (26a, 15) · preuve : base.css:6, page.css:121
- [x] 7. et 22. Mouvement réduit et contenu visible sans script (27, 62) · preuve : page.css:139, Base.astro:51 ; mesuré (0 filet en attente en mouvement réduit)
- [x] 17. Hero en `svh` · preuve : page.css:68
- [x] 19. Un seul élément collant, `scroll-padding-top` · preuve : page.css:13 ; Maj+Tab mesuré
- [x] 20, 21, 24. Sans objet : ni radios-onglets, ni vidéo, ni info-bulle, ni rotation automatique
- [x] 23. États des champs (39a) · preuve : page.css:119, Formulaire.astro
- [x] 29. Aucun faux envoi (70) · preuve : Formulaire.astro (mailto composé, bouton désactivé sans script)
- [x] 30. Décor `aria-hidden` (33) · preuve : index.astro (.signe), Nav.astro
- [x] 48, 49. Un signal de survol, `:active`, `:disabled`, contrôles 48 px · preuve : page.css:163
- [x] 56, 58, 63. Un primaire rempli par vue, rayon unique, surfaces navigateur · preuve : page.css:52, base.css:3 à 5
- [x] 72. Breakpoints en rem, `svh`, gouttières 16 px, mesuré à 320, 390, 844x390, 1024, 1440 sur 11 pages

## Checklist de phase 3 (numéros de phase-3.md § 4)
- [x] 1. Couleurs via tokens · preuve : grep hex/rgb dans page.css = 0
- [x] 4, 5, 12, 27. Débordement, premier écran, pas de repli des boutons · preuve : mesures 320 à 1440, sloplint 0 FAIL
- [x] 8. Rien d'inventé · preuve : contrôle métier sans ALERTE, grep § 9 jugé (RAPPORT.md § 5)
- [x] 14, 15. Conteneur plafonné, stamp et levées en tête de CSS · preuve : tokens.css, page.css:1-9
- [x] 16. sloplint --render · preuve : .logs/lydie-potelle-legacy-slopfull.log (0 FAIL, 0 REFLEX)
- [x] 25, 26. Contraste et images · preuve : axe 0 violation sur les 3 pages auditées, aucune réponse 4xx au chargement
- [x] 31, 46. Police du thème auto-hébergée, clôture sur coordonnées · preuve : mesure `document.fonts`, Pied.astro
- [x] 67. Rien de caché au téléphone · preuve : planche-390.png
- [ ] 3, 9, 10, 11, 13, 18, 28, 32 à 45, 47, 50 à 55, 57, 59 à 62, 64 à 66, 68 à 71 · non jugés un à un ; couverts seulement pour ce que sloplint détecte (0 FAIL, 0 REFLEX, levées 44c, 49b, 78)

finish-review: self · 1 findings · 1 resolved 0 unresolved · gap: en-têtes de page au téléphone (corrigé)
