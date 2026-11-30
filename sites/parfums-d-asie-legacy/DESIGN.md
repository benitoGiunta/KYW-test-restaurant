**Hallmark · v2.0.0 · variante legacy KYW**
- **Redesign** : full (contenu et wiring gardés, système et composition changés).
- **Before** : `.hallmark/before.txt` (20 FAIL, 9 REFLEX) ; AUDIT.md.
- **Keeps** : one-page ; carte 116 plats numérotés avec prix ; menus A, B, D, thaïlandais ; lunch 9 € / 8 € ; horaires ; tel:, mailto:, Facebook, commander en ligne (https://parfumsdasie.be) ; formulaire de réservation.
- **Files** : src/pages/index.astro, 404.astro ; components/ ; styles/ ; data/.
- **Shape** : Marquee Hero, une page (macrostructure d'origine gardée, draw d02f55).
- **Theme** : Darkroom, dealt 2/3 (seed restaurant-namur-chinese-thai-0aeb·9f22d5ef·2026-11-30·r0), colourway red (signal oklch 62 % 0,19 32, proche du rouge du logo et des lanternes). Écartés : Vellum (blackletter, étranger à la cuisine), Midnight (bleu, effacerait le rouge de marque).
- **Chrome** : nav barre collante nom, trois liens, bouton Réserver (retrait au scroll : phase 2) ; footer statement.
- **Hero** : Stage, titre en 200 sur six colonnes, photo de salle en couleur colonnes 7 à 12, offre (lunch 9 €) dans la phrase, appeler et commander en actions.
- **Signature** : le lunch à 9 € en chiffre géant et la salle aux lanternes rouges, sur le premier écran et au premier panneau du Switcher.
- **Sections** : Hero · Midi et menus (Switcher) · Plats à retenir (Rows) · Carte (rubriques repliables) · Salle (4 planches, mono) · Horaires et adresse (Schedule) · Réservation et dernière photo · Pied.
- **Material** : real : adresse, téléphone, horaires, prix, plats ; pictures : 5 photos client ; absent : avis, presse, photos de plats, histoire.
- **Comp** : c1 retenu (comp.md). **Sweep** : phase 3.

## Approche
Macrostructure 08 one-page, empreinte Heading|Body|Divider|Button|Image|Reveal. Posture : Counter (réservation en nav et hero), calme, aucun pattern de scroll. Dérogations : carrousel d'avis vide supprimé (dropped) ; `vh` remplacés par `dvh` ; formulaire `data-endpoint=""` (70) ; iframe Google remplacée par un lien (dropped) ; Switcher Midi/Menus au lieu de midi/soir (aucun horaire de menu connu). Test miroir : un voisin Darkroom aurait un bar à vin ; ici la combinaison lunch géant + planches monochromes + signal rouge de marque ne se retrouve pas.

## Thème
Tokens dans `src/styles/tokens.css` (Darkroom, colourway red). Polices Sofia Sans Extra Condensed 200/400 et Barlow 300/400, locales. Hero en couleur (réponse : le rouge des lanternes est le signal) ; autres photos en monochrome par le thème.

## Composants
- **Carte** : rubriques `<details>` (Index) ; Rows n° (col. 1), nom, prix tabulaire à droite ; deux colonnes en bureau ; aucune tuile ni bordure+ombre.
- **Menus** : Switcher `role=tablist`, les deux panneaux visibles sans script.
- **Horaires** : Schedule `<dl>` + `<time>`, midi du mardi en `--color-muted` (non barré), jour courant par étape de surface (`is-now`, script phase 2).
- **Pied** : statement (nom 200 géant, adresse, horaires, téléphone, Facebook, crédits) puis `<KywFooter>`.
- **Photo** : `<figure><div data-slot data-alt><img width height></div><figcaption>`, hero `fetchpriority="high"`, autres lazy.

## Sur-utilisation
- [x] 1. Hallmark SKILL.md et references lus · preuve : stamp page.css:1-6
- [x] 2. deal/draw/scaffold via journal partagé · preuve : .logs/legacy-deal.log, legacy-draw.log
- [x] 3. sloplint --render sur le build · preuve : 0 FAIL, 0 REFLEX (.logs/legacy-sloplint.log)
- [x] 4. comps c1/c2 capturées avant build · preuve : .hallmark/comps/c1.png, c2.png
- [ ] 5. revues hero et finish : phase 3
