**Hallmark · v2.0.0 · variante legacy KYW**

- **Redesign** · full : contenu et wiring gardés, système et composition changés
- **Before** · `.hallmark/before.txt` : 8 FAIL, 10 REFLEX, 3 WARN
- **Keeps** · one-page ; fond sombre noir et or ; routes `#menu` (devient `#carte`), `#about` (`#histoire`), `#contact` ; trois PDF ; `tel:081211113` ; Facebook ; lien d'itinéraire ; formulaire à quatre champs
- **Files** · `src/styles/{tokens,base,page}.css`, `src/components/*`, `src/pages/{index,404}.astro`, `src/data/{site.ts,carte.json}`
- **Shape** · Letter (draw b8f910), macrostructure d'origine : one-page à sections empilées ; empreinte `H|P|rule|Button|Image|-`
- **Theme** · Darkroom, dealt 1/3, seed `restaurant-namur-wood-fired-pizza-bbc1·70c92b5d·2026-11-30·r0`. Écartés : Vellum (clair, papier, contredit le noir de la marque), Midnight (bleu froid, l'or du client devient l'ambre de Darkroom)
- **Chrome** · nav : masthead, logo à gauche (fondu `lighten` sur le fond), trois ancres et le téléphone · pied : lettre de clôture
- **Hero** · Index (draw) : titre de sept mots, une phrase, deux actions, et l'index des neuf rubriques de la carte avec le prix de départ
- **Signature** · l'index de la carte du hero, chaque rubrique une ligne à filet avec son « dès » prix
- **Sections** · Hero (index) · Four (photo pleine largeur, sans titre) · Carte (feuille de collection en Rows + trois PDF) · Histoire (texte, photo, trois valeurs) · Horaires et adresse + formulaire · Pied
- **Material** · real : carte de 86 plats, horaires, adresse, téléphone, « depuis 12 ans », photo du client · pictures : photo du client (illustrative), une photo de bibliothèque créditée · absent : avis, notes, GPS, e-mail, fondateurs
- **Comp** · 2 built, no key · c1 chosen
- **Sweep** · phase 3

## Thème
Darkroom (amber). Ground `--color-paper` oklch(12.5% 0.008 55), ink `--color-ink`, signal ambre `--color-accent` (l'or du client, ramené à l'ambre du thème). Écartés : voir Picks.

## Approche
Macrostructure one-page (Letter). Posture : hero Index (la carte ouvrait la conversation), calme, aucun pattern de scroll. Dérogations : carrousel et fond Pexels abandonnés (83), cartes à icônes remplacées par Rows et trois PDF en bandes (3), bandeau de septembre supprimé (périmé), `waive 8` sur la séquence du client.

## Composants
- **Carte** : Rows, titre de rubrique col. 1 à 4, plats col. 5 à 12, prix tabulaires à droite, filets (F6, F24). « Nouveau » en texte ambre, sans pastille.
- **Horaires** : Schedule en `<dl>`, jour fermé en `--color-muted`, jours fériés en note ; dits une fois, à la fin.
- **Pied** : lettre de clôture (mot d'adieu, adresse, téléphone, Facebook, crédits photo) puis KywFooter.
- **Photo** : `<figure data-slot data-alt>`, `width`/`height`, WebP, noir et blanc par `base.css`, légende = un fait et le crédit.
- **Barre de réservation** : fixe en bas, téléphone et lien vers le formulaire.

## Sur-utilisation
- [x] 1. Hallmark audit lancé (sloplint --before) · preuve : `.hallmark/before.txt`
- [x] 2. Deal, draw, scaffold, stamp · preuve : `src/styles/page.css:1-4`, journal `$LOG`
- [x] 3. Comp avant build (2 comps, choix écrit) · preuve : `comp.md`
- [x] 4. Photos de bibliothèque par `theme.mjs photos --seed b8f910` · preuve : `src/components/Four.astro`
- [ ] 5. sloplint --render sur le build : reporté en phase 3 (waiver 8 et 44c signalés « malformed » par sloplint, à reformuler) 
