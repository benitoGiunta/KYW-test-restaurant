**Hallmark · v2.0.0 · variante legacy KYW**
- Redesign : full, mode kept (routes et wiring conservés)
- Before : `.hallmark/before.txt`, 41 FAIL, 8 REFLEX ; captures `.hallmark/site-actuel/.hallmark/before/`
- Keeps : six routes, cartes par établissement, tel/mailto/commande en ligne/TripAdvisor/Maps, copie du client (Qui sommes-nous, Traiteur, Contact), formulaire de contact
- Files : `src/layouts/Base.astro`, `src/components/*`, `src/pages/*`, `src/data/*`, `src/styles/{tokens,base,page}.css`
- Shape : Index first (13), kept (l'accueil choisit entre deux adresses) ; draw c27b75 proposait Conversational FAQ, hero Stage, nav search-led : échangés contre Index, barre simple, pour garder la macrostructure
- Theme : Werkstatt, dealt 1/3 (seed restaurant-namur-thai-kitchen-20d7·8754fa88·2026-12-13·r0). Écartés : Piste (blanc froid et cobalt, trop clinique pour un traiteur), Hum (papier grainé jaune, trop enfantin)
- Chrome : barre en haut, filet 2 px, wordmark Jost, six routes d'origine, action « Commander » ; pied en lettre de clôture
- Hero : Index (cellules Namur et Grez-Doiceau sous la photo)
- Signature : chaque adresse est une cellule primaire (orange Namur, bleu Grez-Doiceau, jaune traiteur)
- Sections : hero, deux adresses, promesse, carte, formats, traiteur, horaires et adresses, pied
- Material : photos du client en couleur (le noir et blanc du thème cacherait le plat) ; cellules plates ; filets carrés
- Comp : c1 (voir comp.md)
- Sweep : phase 3

# Approche
Macrostructure 13 Index first, empreinte `Heading|Body|Divider|Button|Image|Reveal` (Reveal absent en phase 1). Posture : calme, statique, aucune chorégraphie de scroll. Routes gardées : accueil, namur, grez-doiceau, galerie, contact, traiteur, carte-namur, carte-grez-doiceau. Dérogations : fond illustré remplacé par cellules primaires ; « Se connecter » abandonné (boutique Weebly) ; formulaire sans envoi (`data-endpoint=""`, gate 70). Test miroir : un voisin avec le même site aurait un hero Poster plein écran ; ici le hero est un index de deux adresses en couleurs codées, changé pour cela.

# Thème
Werkstatt, putty. Seul écart aux tokens : `--color-accent-2` passe du vermillon au orange lu dans les logos du client (`15-logo-namur.jpg`, pixel 239, 92, 12), texte encre dessus. Orange = Namur, bleu = Grez-Doiceau, jaune = traiteur ; jamais en texte, jamais en teinte. Photos en couleur (écart déclaré au « photo: mono »).

# Composants
- Carte : Rows, numéro col. 1, nom et description, prix à droite en `tabular-nums` ; deux prix étiquetés sur l'accueil ; détail des garnitures sous le plat ; piquant écrit en toutes lettres ; filets 1 px, pas de bordure + ombre.
- Horaires : Schedule en `<dl>` avec `<time>`, jour fermé en `--color-muted`, jamais barré ; jour courant par étape de surface en phase 2.
- Pied : lettre de clôture (« Bon appétit ! », adresses avec logos, e-mail, liens, `data-credits`), puis KywFooter.
- Photo : `<figure>` + `<div data-slot data-alt>`, `width`/`height`, hero `fetchpriority="high"`, autres lazy, légende = ce que montre la photo.
- Formats : trois cellules à chiffres encadrés (aucune couleur : un ensemble de même nature).

# Sur-utilisation
- [x] 1. Hallmark Floor lu et appliqué · preuve : sloplint src --render, 0 FAIL (FAIL 34 d'abord faux positif, règle ajoutée dans Base.astro et page.css)
- [x] 2. Deal/draw/scaffold/stamp · preuve : `src/styles/page.css:1-3`, `.logs/legacy-deal.log`, `legacy-draw.log`
- [x] 3. Audit avant (`--before`) · preuve : `.hallmark/before.txt`
- [x] 4. Comp avant build, deux comps · preuve : `.hallmark/comps/planche.png`
- [x] 5. Render sloplint avec `--url` · preuve : `.logs/legacy-sloplint5.log` (0 FAIL, 2 REFLEX 44c/79 jugés faux : la capture 1440 x 900 montre le hero au bord du pli)
- [ ] 6. Revue hero en contexte neuf · reste : phase 2 (pas d'outil Agent)
