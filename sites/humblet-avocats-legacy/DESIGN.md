# DESIGN.md · Cabinet d’avocats Humblet · variante legacy

## Picks
**Hallmark · v2.0.0 · variante legacy KYW**
- Redesign : full. Before : `.hallmark/before.txt`, `AUDIT.md`. Keeps : routes, wiring (tel, mailto, MeetLaw, réseaux), photos, logo, copie publiée (promesses retirées). Files : `src/`.
- Shape : Photographic, pages multiples (kept). Draw 6beba4 (Feature Stack · Poster · search-led bar · mast) : Poster et mast pris ; search-led bar refusée (pas de recherche, on garde la barre logo + liens + bouton) ; Switcher midi/soir sans objet ; « prochaines plages en boutons » remplacé par les deux liens MeetLaw (aucune plage inventée).
- Theme : brand (noir #0d121a et or #d3af53 lus dans `01-logo.svg`). Deal editorial, seed `law-firm-namur-lawyers-2629·8427b6db·2026-12-24·r0` : Editorial écarté (vert d’imprimeur contre la marque) ; Darkroom écarté (fond sombre et ambre, le site d’origine est clair) ; Grid écarté (outremer et rouge).
- Chrome : barre + mast. Hero : Poster. Signature : les trois chaises blanches, une seule grande photo noir et blanc. Sections accueil : affiche, approche (duo), domaines (index), honoraires (décalé), rendez-vous (bande encre). Material : photo. Comp : c1. Sweep : 0 FAIL, 0 REFLEX (voir Phase 3).

## Approche
- Macrostructure Photographic. Empreinte : `Jost 300 | Source Sans 3 18px | filet 1px | aplat or carré | photo noir et blanc | aucune révélation`.
- Posture : calme, statique ; diaporama remplacé par une photo (gate 18) ; les autres poses servent sur Équipe.
- Routes : accueil, cabinet, equipe (+3), matieres (ex-expertises.htm, renommée : « expertises » frôle le vocabulaire interdit « expert »), honoraires, contact, rendez-vous, mentions-legales. **Dropped** : Actus (flux d’éditeur non vérifié), plan du site, articles, captcha.
- Test miroir : un voisin avec le même gabarit n’a pas cette photo ; la composition part d’elle.

## Couleurs, typographie, espace (depuis `src/styles/tokens.css`)
paper `oklch(98.5% .002 250)` · paper-2 `94%` · ink `oklch(18% .018 260)` · muted `45%` · rule `82%` · accent or `oklch(76% .115 85)` (aplat avec encre, ou soulignement ; jamais en texte sur fond clair) · focus = encre (or sur bandes sombres).
Display Jost 300 (géométrique fine, parente du logo), corps Source Sans 3 400/600 à 18 px. Échelle `--space-*`, bandes `--bande: clamp(56px, 8vw, 128px)`, conteneur 72rem.

## Composants
- Matières : Index sur l’accueil (noms), Rows sur la page (sous-matières). Aucune attribution par avocat (déduite, non publiée).
- Avocats : portraits du cabinet, trois colonnes ; fiches : serment, parcours, matières, formation, fonctions, publications.
- Horaires : `<dl>`, mercredi en muted avec la phrase du cabinet, une seule fois (contact), liés depuis le pied.
- Honoraires : reproduits en entier (méthodes, taux, barème en table, provisions, TVA, art. 446ter). Références au droit français retirées.
- Formulaire : `mailto:`, `data-endpoint=""`, mise en garde au-dessus du bouton, sans pièce jointe ni partie adverse.
- Pied : mast « BH avocats » + adresses, secrétariat, liens, BCE, crédits ; puis KywFooter.

## Sur-utilisation
- [x] 1. Audit avant dessin · preuve : `AUDIT.md`, `.hallmark/before.txt`
- [x] 2. Direction tirée au sort via le journal · preuve : seed ci-dessus, draw 6beba4
- [x] 3. Deux comps capturées et choix écrit · preuve : `comp.md`
- [x] 4. Stamp et critique pré-émission · preuve : `src/styles/page.css:1-7`
- [x] 5. sloplint source · preuve : `.logs/hum-slop3.log`
- [x] 6. sloplint `--render` sur 10 routes : 0 FAIL, 0 REFLEX, 0 WARN (waivers 44c, 59, 77, 78, 79, 49b) · preuve : `src/styles/page.css` (tête), `.logs/sloplint.log`
- [x] 7. Fallback reduced motion, rien de caché sans script (27, 62) · preuve : `src/styles/base.css` (media reduce), `page.css:199-200`, menu ouvert sans JS (QA)
- [x] 10a. Aucune `transition: all` ni géométrie · preuve : `page.css:51,88,193`
- [x] 17. Hero en `dvh` (6a) · preuve : `page.css:82` · [x] 19, 20, 21, 22, 24. sans objet (pas de sticky, onglets, vidéo, reveal, tooltip, rotation)
- [x] 23. États d'input (39a) · preuve : `page.css:168-178` · [x] 29. Aucun faux envoi (70) · preuve : `contact.astro` (status « Rien n’a été envoyé »)
- [x] 30. Aucun SVG décoratif · [x] 48, 49. un signal par élément, `:active`, `:disabled`, 44 à 52 px · preuve : `page.css:189-198`
- [x] 56, 58. un seul style de primaire rempli, une recette (carré) · [x] 63. `::selection`, caret, scrollbar · preuve : `base.css:3-6`
- [x] 72. Responsive 320 à 1920 sans débordement, menu Popover sous 68rem (seuil calé sur la largeur de l'en-tête) · preuve : QA navigateur, `page.css:44-66`

## Phase 2 : interactions
- **Motion** : posture calme, aucune révélation (le site d'origine n'avait qu'un diaporama). Menu : fondu et 8 px ; boutons : couleur et 1 px ; fondu entre pages (`@view-transition`) ; tout coupé ou réduit en mouvement réduit.
- **Signature** : les noms sous les trois chaises (centres 20,2 %, 49,3 %, 77,1 %), trait or qui s'élargit au survol ou au focus du nom ; la photo n'est jamais rognée en largeur, 15 % au plus en hauteur.
- **États** : page Matières, trait or sur la matière visée par l'ancre ; formulaire validé au blur puis à la saisie, select « Matière » (liste du cabinet), message honnête après `mailto:`.
- **Comp c1** : Masse = photo pleine largeur ; Intervalle = bande titre resserrée pour que la photo et les noms tiennent au premier écran à 1440 × 900 ; Entrée = aucune. Écart principal : titre passé de 84 à 68 px. Revue du héros auto-notée (`self`, pas de sous-agent) : ship.

## Phase 3 : sweep et finition
- finish-review: self (pas de sous-agent) · ship · 4 findings · 4 resolved 0 unresolved (favicon, og, lien X, chapeau Rendez-vous) · gap: titre 68 px au lieu de 84.
- [x] 1. Couleurs par tokens · preuve : 0 hex/rgb dans `page.css` · [x] 3, 9, 41. ni italique ni capitales · preuve : grep `italic`/`uppercase` = 0
- [x] 4. `overflow-x: clip` · preuve : `base.css:2`, `page.css:18` · [x] 28. aucun tiret long dans `src/` · preuve : grep
- [x] 8. Rien d'inventé · preuve : grep déontologie relu · [x] 26, 66. aucune image cassée, titre et description, favicon, og · preuve : QA Playwright
- [x] 5, 11-16, 18, 25, 27, 31-40, 42-47, 50-55, 57, 59-62, 64, 65, 67-71. sans FAIL ni REFLEX ouvert · preuve : `.logs/sloplint.log` (contrôles outillés ; les clauses jugées sont auto-notées sur captures)
- Sweep : 0 FAIL, 0 REFLEX, 3 WARN (voir RAPPORT.md).
