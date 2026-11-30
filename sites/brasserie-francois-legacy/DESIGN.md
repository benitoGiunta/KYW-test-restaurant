**Hallmark · v2.0.0 · variante legacy KYW**

- **Redesign** · full · 7 routes (/, /la-carte/, /brunchs/, /salle-de-receptions/, /contact/, /reserver/, 404) + Hébergement (lien externe conservé)
- **Before** · 255 FAIL, 118 REFLEX (CSS tiers pour l'essentiel) ; bande de trois pictos, widget plein écran
- **Keeps** · toutes les routes, tel:, mailto:, lien Zenchef (rid 369303), Facebook, bnbcity.be, la carte et les prix, l'or du logo (lu dans 11-logo.png, ~rgb 216 168 72), le noir
- **Files** · create : tout `sites/brasserie-francois-legacy/` · delete : none
- **Shape** · Photographic (08), gardée ; le draw proposait Conversational FAQ, refusé (original photographique, cinq routes)
- **Theme** · Darkroom, dealt 2/3, seed restaurant-namur-french-brasserie-318b·e0eb9a5c·2026-11-30·r0 ; écartés : Vellum (parchemin clair, contredit le noir de l'original), Midnight (bleu froid, contredit l'or). Accent déplacé de l'ambre au hue 82 du logo ; photos gardées en couleur (celles du client)
- **Chrome** · nav : bannière (adresse, téléphone) sur barre (logo, cinq routes, Hébergement, action) ; retrait au défilement en phase 2 · footer : mast
- **Hero** · Ledge : photo de table plein cadre, titre poster en bas à gauche, phrase et deux actions à droite
- **Signature** · la photo de table sous le nom en capitales hairline à taille d'affiche, un seul filet d'or
- **Sections** · Hero · Switcher (famille de plats) · figures du brunch · feuille de salle + photo · horaires (Schedule) · close Poster terrasse
- **Material** · réel : carte, prix, horaires, adresse, photos client · illustratif : aucun · absent : avis, histoire, équipe, GPS
- **Draw** · 61ea9e : hero Ledge pris ; nav bannière-barre prise ; footer mast pris ; action barre de réservation fixe prise ; Switcher midi/soir remplacé par Switcher par famille de plats (carte non répartie par service)
- **Comp** · 2 built, no key · c1 chosen
- **Sweep** · phase 3

## Approche
Macrostructure Photographic (08) : `Heading petit/titre d'affiche|Body|Divider bord d'image|Button lien-verbe|Image plein cadre|Reveal aucun`. Posture : immersif calme, mêmes routes que l'original. Dérogations : widget Zenchef ouvert remplacé par lien (action fixe en bas), faux envoi : `data-endpoint=""`, `vh` → `dvh`. Test miroir : un voisin avec le même site aurait un hero centré et trois pictos ; ici titre bas-gauche, carte en Switcher, réservation fixe.

## Thème
Darkroom (sol noir chaud, encre fibre, Sofia Sans Extra Condensed 200 en capitales sur Barlow, rayon 0, un filet de lumière d'or).

## Tokens (src/styles/tokens.css)
Sol oklch(12.5% 0.008 55), puits 16 %, surface 20,5 %, encre 92 %, accent oklch(76% 0.125 82), accent-deep oklch(52% 0.1 80), règle 29 %. Polices : display Sofia Sans Extra Condensed 200/400, corps Barlow 300/400. Container 1440, gouttière 64, colonnes 32.

## Composants
- Carte : Rows (nom col. 1, prix à droite en tabular-nums, filets, F6) ; Switcher `role=tablist` en accueil (tous les panneaux visibles sans script) ; index sticky par famille en page carte.
- Horaires : Schedule en `<dl>`, sans icône, dits dans la section Horaires uniquement (accueil, brunchs, contact, réserver).
- Pied : mast (nom à 200 hairline), quatre colonnes (adresse, réserver, le site, paiements et crédits `data-credits`), puis KywFooter.
- Photo : `<figure data-slot data-alt>`, width/height, hero `fetchpriority=high`, autres lazy, légende = un fait.
- Réservation : barre fixe en bas (téléphone et action) sur toutes les pages.

## Sur-utilisation
- [x] 1. Hallmark audit lu et lancé · preuve : AUDIT.md, .hallmark/before.txt
- [x] 2. deal/draw/scaffold/stamp · preuve : src/styles/page.css:1-6, .hallmark/log.json
- [x] 3. Comp avant build · preuve : comp.md, .hallmark/comps/c1.png
- [x] 4. Photos du client uniquement, alt = champ sujet · preuve : src/data/site.ts
- [x] 5. Floor 7/16 sloplint statique · preuve : .logs/legacy-sloplint.log (FAIL 34 et 50 : faux positifs, règles dans base.css et page.css)
- [ ] 6. sloplint --render, motion, reveal, états de formulaire : phase 2 et 3
