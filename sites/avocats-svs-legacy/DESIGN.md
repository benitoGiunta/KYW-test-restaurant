# DESIGN · SVS Avocats · variante legacy

## Picks
**Hallmark · v2.0.0 · variante legacy KYW**
- Redesign : full. Before : page d'attente (`AUDIT.md`). Keeps : une page, logo, couleurs, Lato en corps, coordonnées, trois noms. Files : `src/pages/{index,mentions,404}.astro`.
- Shape : une page, contact en premier (draw Manifesto écarté : aucun manifeste publié). Theme : marque du cabinet (deal Wayfind, Rim, Terrazzo écartés : ils remplaceraient la marque).
- Chrome : barre simple (pilule flottante du draw écartée : 4 liens + téléphone), pied mast. Hero : Counter. Signature : le trait ascendant du logo.
- Sections : hero, matières (index), avocats (trois colonnes inégales), honoraires et aide juridique (duo), contact (duo), mast. Page Mentions.
- Material : typographie (words), aucune photo. Switcher midi/soir, heures libres et photo plein cadre du draw refusés (restaurant, sans objet). Comp : c1 (`comp.md`). Sweep : phase 3.

## Approche
- Empreinte : Heading Figtree 800 | Body Lato 400 | Divider filet | Button rectangle 4 px | Image aucune | Reveal le tracé du trait (une fois).
- Posture calme. Dérogations : pages Mentions et 404 ajoutées (déontologie § 7) ; matières reprises de l'annuaire AVOCATS.BE ; lien carte ajouté ; second numéro retiré.
- Test miroir : un voisin n'obtiendrait ni le trait du logo ni le comptoir adresse + noms.

## Tokens (`src/styles/tokens.css`)
| Rôle | Valeur |
| --- | --- |
| paper / paper-2 / paper-3 | oklch(100% 0 0) / (96.5% .006 230) / (93% .01 230) |
| ink / ink-2 / muted | oklch(29% .018 230) / (39% .019 230) / (47% .017 230) |
| accent = focus | oklch(48% .19 14), carmin du logo |
| display / body | Figtree 800 / Lato 400, 700 (auto-hébergées) ; corps 17 px |

Figtree s'ajoute à Lato : formes rondes proches des lettres du logo, deux familles (gate 1).

## Composants
- Matières : Index (nom, explication générale, avocat), filets (`layout.md` § 5).
- Avocats : Rows en colonnes, sans portrait ; « spécialiste » pour Me Versailles seul (annuaire).
- Pied : mast (`Colophon.astro`), puis KywFooter. Aucun formulaire (la page d'origine n'en a pas). Aucun horaire (non publié).

## Sur-utilisation
- [x] 1. Audit avant · preuve : `.hallmark/before.txt`
- [x] 2. Deal et draw journalisés · preuve : `.hallmark/log.json` (draw 97aee3)
- [x] 3. Scaffold --brand · preuve : `src/styles/tokens.css`
- [x] 4. Deux comps · preuve : `.hallmark/comps/c1.png`, `c2.png`
- [x] 5. Stamp et critique · preuve : `src/styles/page.css:1`
- [x] 6. sloplint statique et rendu sans FAIL ni REFLEX (1 waive 44c, motivé) · preuve : `src/styles/page.css:5`, `.logs/legacy-sloplint.log`
- [x] 2 (10a). Pas de `transition: all` ni de géométrie animée · preuve : `src/styles/page.css` (.btn : transform ; menu : opacity, transform)
- [x] 7 (26a, 15). `:focus-visible` instantané · preuve : `src/styles/base.css` (outline 2 px, jamais en transition)
- [x] 8 (27, 62). Mouvement réduit et sans script · preuve : mesure Playwright (trait `animation: none` en reduce ; animation CSS sans JS ; menu Popover natif)
- [x] 17 (6a). Hero en `svh` · preuve : `src/styles/page.css` (.hero)
- [x] 19 (56). Un seul sticky (barre, `--z-sticky-nav`), `scroll-padding-top` 96 px · preuve : ancre #avocats à 96 px après clic
- [x] 20, 21, 23, 24 (53, 28, 39a, 17/18). Sans objet : ni onglets, ni vidéo, ni champ, ni tooltip ou rotation
- [x] 22 (62). Aucun contenu caché au repos · preuve : le reveal est un `stroke-dashoffset` en `backwards`
- [x] 29, 30 (70, 33). Aucun formulaire ; trait `aria-hidden` · preuve : `src/pages/index.astro`
- [x] 48, 49 (11, 12, 26b, 39b). Hover sur liens et boutons seuls, sous `(hover: hover)` ; `:active`, `:disabled` ; contrôles 48 à 52 px · preuve : `src/styles/page.css`
- [x] 56, 58, 63 (F4, F7, F16). Un primaire rempli ; rayon 4 px ; `::selection`, `caret-color`, `scrollbar-color` · preuve : `src/styles/base.css`
- [x] 72. Responsive 60rem / 40rem / 22.5rem · preuve : mesures 320, 390, 768, 1024, 1280 sans débordement ; cibles 44 px (hors lien du pied KYW partagé, 24 px)

## Interactions (phase 2)
- Signature : le trait se trace au chargement. Barre collante avec le numéro ; sous 60rem, menu Popover (Échap, clic dehors, fermeture au choix d'une ancre).
- Révision 1 : logo à 110 px (96 sous 60rem, 80 sous 22.5rem) ; sous 60rem le trait passe après l’adresse et fait 40 px de haut ; au bureau il occupe 55 % de la colonne.
- Matières : le nom de l'avocat mène à sa fiche, mise en évidence par `:target`.
- Hero review : auto-notation (`self`, pas d'outil sous-agent).

### Phase 3 (QA, 23/12/2026) · points restants de la liste
Preuve « S » : `.logs/svs-legacy-sloplint5.log` (0 FAIL, 0 REFLEX ouvert, 0 WARN, rendu exécuté). Preuve « C » : captures, auto-notation (`self`).
- [x] P1, P4, P5 (48, 34, 50) · grep : 0 couleur hors tokens dans `page.css` et `base.css` ; `overflow-x: clip` (`base.css:2`)
- [x] P3, P9 à P11 (38i, 54, 67, 63, 2a, 4, 30a, 47a) · S, C : ni italique, ni eyebrow, ni dégradé visible, ni emoji
- [x] P8 (46a) · grep déontologie : seule occurrence « spécialiste » (Me Versailles, annuaire) ; `2032%` et `205000%` = encodage de l'URL de carte
- [x] P12, P14 (44b, 44d) · S ; accueil et mentions dans l'écran à 1440 et 1920
- [ ] P13 (58) · NOTE S conservée : l'index des matières dépasse 80 mots par écran (contenu utile au visiteur)
- [x] P15, P16 (20) · stamp et waivers en tête de `page.css` ; S
- [x] P18, P25 à P27 (7a, 22, 40, 41, 76, 73, 49a) · contraste mesuré : minimum 5,49:1 (accueil, mentions, 404) ; 0 image cassée à 320, 375, 1440
- [x] P28 (19) · 0 tiret cadratin ou demi-cadratin dans les trois HTML
- [x] P31 à P47, P50 à P55 (gates Reflex) · S, C ; waivers 44c (hero typographique) et 77, 78 (page de mentions)
- [x] P46 (85) · clôture : téléphone, e-mail, adresse, rendez-vous
- [x] P57, P59 à P62, P64 à P71 (Finish et craft) · S, C ; P57 sans objet (ni prix ni horaire) ; P66 : `lang`, titre, description, canonical, Open Graph
