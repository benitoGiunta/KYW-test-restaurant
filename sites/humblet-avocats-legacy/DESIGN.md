# DESIGN.md · Cabinet d’avocats Humblet · variante legacy

## Picks
**Hallmark · v2.0.0 · variante legacy KYW**
- Redesign : full. Before : `.hallmark/before.txt`, `AUDIT.md`. Keeps : routes, wiring (tel, mailto, MeetLaw, réseaux), photos, logo, copie publiée (promesses retirées). Files : `src/`.
- Shape : Photographic, pages multiples (kept). Draw 6beba4 (Feature Stack · Poster · search-led bar · mast) : Poster et mast pris ; search-led bar refusée (pas de recherche, on garde la barre logo + liens + bouton) ; Switcher midi/soir sans objet ; « prochaines plages en boutons » remplacé par les deux liens MeetLaw (aucune plage inventée).
- Theme : brand (noir #0d121a et or #d3af53 lus dans `01-logo.svg`). Deal editorial, seed `law-firm-namur-lawyers-2629·8427b6db·2026-12-24·r0` : Editorial écarté (vert d’imprimeur contre la marque) ; Darkroom écarté (fond sombre et ambre, le site d’origine est clair) ; Grid écarté (outremer et rouge).
- Chrome : barre + mast. Hero : Poster. Signature : les trois chaises blanches, une seule grande photo noir et blanc. Sections accueil : affiche, approche (duo), domaines (index), honoraires (décalé), rendez-vous (bande encre). Material : photo. Comp : c1. Sweep : phase 3.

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
- [ ] 6. sloplint `--render`, reviews, motion · phases 2 et 3
