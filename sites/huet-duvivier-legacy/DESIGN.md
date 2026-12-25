# DESIGN.md · Avocats Huet-Duvivier (legacy)

**Hallmark · v2.0.0 · variante legacy KYW**

- **Redesign** · full ; contenu et câblage gardés, système et composition changés.
- **Before** · `AUDIT.md` (99 FAIL, 7 REFLEX, 9 WARN).
- **Keeps** · page unique à ancres + politique à part (`/rgpd/`), ancres `#domaines #histoire #honoraires #contact #confidentialite` (+ `#equipe`), liens `tel:`, `mailto:` (rendez-vous avec sujet), Google Maps.
- **Files** · `src/{data,layouts,components,pages,styles}`, `public/{fonts,photos,kyw}`.
- **Shape** · conservée (long document à index). Draw 87b059 : Index-First pris pour les matières ; Corridor, nav slab et barre de réservation collante refusés (posture et barre d'origine gardées, pas de réservation en ligne) ; pied colophon pris.
- **Theme** · brand (violet et lilas lus dans le CSS et le logo du cabinet) : pas de deal, la couleur est imposée. Scaffold `--brand`.
- **Chrome** · barre collante : logo, nom, 5 ancres, numéro ; menu popover sous 68rem. Pied : colophon.
- **Hero** · conservé : baseline à gauche, consultations (deux numéros, adresse, permanences) à droite ; au téléphone elles passent avant le texte.
- **Signature** · la lignée des serments : 1967, 1998, 2024.
- **Sections** · Hero · Matières (index à filets) · Histoire (lignée, lilas) · Équipe (deux fiches en miroir) · Honoraires (registre) · Contact (encre) · Protection des données · Colophon.
- **Material** · réel : logo, deux portraits, textes du site, annuaire. Absent : bureaux, accès, langues, tarifs.
- **Comp** · 2 construites, c1 (`comp.md`).
- **Motion** · calm. Trois gestes : trait de la lignée (une fois, moins de 1,5 s), menu en opacité et translation, pression de bouton. Défilement doux vers les ancres.
- **Sweep** · phase 3 : sloplint sur 3 URL, 0 FAIL, 0 REFLEX ouvert, 7 WAIVED, 2 REJECTED (waiver 78 non retenu côté CSS), 2 WARN `kept`, 4 NOTE 58.

## Approche
Macrostructure : long document. Empreinte Heading serif à gauche | Body humaniste 18 px | Divider filet | Button plein violet + contour | Image portrait | Reveal un seul (le trait de la lignée).
Dérogations : photo de décor du hero retirée (lieu qui n'est pas le cabinet) ; eyebrows fondus dans les titres ; avis, citation, chiffres, comptes bancaires retirés.
Test miroir : la lignée des trois serments n'existe que pour ce cabinet.

## Format (depuis `src/styles/tokens.css`)
- Couleurs : paper #fbfafc, paper-2 #f1e8fc, paper-3 #d8b4f8, ink #27222e, muted #5c5566, rule #cfc5da, accent #7644a8. Contact inversé sur encre (accent = paper-3).
- Polices : Literata (titres), Atkinson Hyperlegible Next (texte), auto-hébergées. Corps 1.125rem, minimum 1.0625rem (pied KYW compris).
- Espacements : échelle `--space-*`, conteneur 1280 px, `--bar-h` 80px = `scroll-padding-top`.

## Composants
Matières : Rows/Index, nom puis phrase du cabinet, sans liste d'avocats (attributions non prouvées par personne). Fiches : seules les « matières préférentielles » de l'annuaire, pour Me Duvivier. Portrait de Me Huet limité à 360 px (source 395 px). Permanences : `<dl>`. Aucun formulaire (l'original n'en a pas). Aide juridique : annuaire, lien avocats.be.

## Sur-utilisation
- [x] 1. Audit `--before` · preuve : `.hallmark/before.txt`
- [x] 2. Draw consigné et échanges nommés · preuve : ci-dessus, `.logs/huet-duvivier-legacy-draw.log`
- [x] 3. Scaffold et stamp · preuve : `src/styles/page.css:1`
- [x] 4. Deux comps capturées · preuve : `comp.md`
- [x] 5. sloplint sur les routes construites (accueil, rgpd, mentions) · preuve : `.logs/huet-duvivier-legacy-sloplint.log`, 0 FAIL, 0 REFLEX, waivers 44c, 77, 78 (`src/styles/page.css`, pages juridiques)
- [x] 2 (10a). Pas de `transition: all` ni d'animation de géométrie · preuve : `src/styles/page.css` (`transform`, `opacity`, couleurs)
- [x] 6. `:focus-visible` partout, instantané · preuve : `src/styles/base.css:6`
- [x] 7. Mouvement réduit et contenu visible sans script · preuve : `src/styles/base.css:25`, `page.css:133` ; mesure Playwright (JS coupé, menu et lignée visibles)
- [x] 17. Hero en `svh` · preuve : `src/styles/page.css:85`
- [x] 19. Un seul élément collant, `scroll-padding-top` = barre · preuve : `page.css:33` ; ancres mesurées à 80 px
- [x] 20, 21, 23, 24. Sans objet : ni radios-onglets, ni vidéo, ni champ, ni tooltip, ni rotation
- [x] 22. Reveal sous `.js` seulement, texte jamais caché · preuve : `page.css:128`
- [x] 29. Aucun formulaire, aucun faux envoi · preuve : `src/pages/index.astro` (liens `mailto:` et `tel:`)
- [x] 30. Aucun SVG décoratif · preuve : grep `src`
- [x] 48. Hover : un signal par élément (soulignement, bordure ou fond) · preuve : `page.css` blocs `(hover: hover)`
- [x] 49. `:active`, `:disabled`, contrôles 48 px · preuve : `page.css:16`, `:26`, `:29`
- [x] 56. Un primaire rempli par écran · preuve : « Prendre rendez-vous » (hero), e-mail de rendez-vous (contact)
- [x] 58. Une recette de conteneur, aucune pilule · preuve : `--radius-card` seul
- [x] 63. `::selection`, `caret-color`, `scrollbar-color` · preuve : `base.css:3-5`
- [x] 72. Breakpoints en rem, capacités, safe-area, 320 à 1440 et 844x390 sans débordement ni recouvrement d'en-tête · preuve : mesures Playwright

## Phase 2
- Nav : forme d'origine gardée (redesign) ; lien de la section en cours (`aria-current`), menu fermé par Échap, clic sur un lien, sortie du focus, passage au bureau ; nom sur deux lignes sous 40rem.
- Coordonnées en tête des pages juridiques et de la 404 (`src/components/Coord.astro`) : téléphone et adresse au premier écran de chaque route.
- États : les contrôles sont des liens et un bouton de menu ; chargement, erreur, succès sans objet (aucune requête).
- Hero review (auto-notation `self`, pas d'outil de sous-agent) : `fix`. 1. h1 sur 5 lignes à 1440 avec « à » isolé : resolved (taille plafonnée, insécable). 2. Aucune image au premier écran : unresolved, contenu gardé ; le cabinet pourrait fournir une photo de ses bureaux.

## Phase 3 (QA)
- [x] 8, 26. Rien d'inventé, aucune image cassée · preuve : grep déontologie sur `dist/`, contrôle métier, mesure navigateur (4 pages x 4 largeurs)
- [x] 3, 4, 9, 11, 54. Pas d'italique, de `100vw`, de capitales forcées ni de dégradé · preuve : grep `page.css`, `base.css` (0)
- [x] 16, 28. sloplint `--render` sans FAIL ni REFLEX, 0 tiret cadratin ou demi-cadratin dans les 4 HTML · preuve : `.logs/huet-duvivier-legacy-sloplint.log`
- [x] 25, 27, 31, 39, 68. Contraste (axe 0 violation, `QA-build.md`), texte d'au moins 17 px, polices auto-hébergées, aucun débordement à 320, 390, 1024 et 1440 · preuve : `.logs/huet-duvivier-legacy-qa.log`
- Finish review : auto-notation `self` (pas d'outil de sous-agent) · `ship` · 0 finding bloquant.
- Les autres points de la liste de phase 3 n'ont pas été vérifiés un à un (contrôle couvert par sloplint seulement).
