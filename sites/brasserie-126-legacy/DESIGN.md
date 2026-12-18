**Hallmark · v2.0.0 · variante legacy KYW**

- **Redesign** · full, one-page conservée (+ /privacy et 404)
- **Before** · .hallmark/before.txt (39 FAIL, 8 REFLEX, 5 WARN)
- **Keeps** · nom, baseline, texte d'accueil (reformulé en questions), horaires, adresse, tel:, mailto:, lien Maps, Facebook, /privacy
- **Files** · src/pages (index, privacy, 404), src/components, src/data/site.ts, src/styles
- **Shape** · Conversational FAQ (draw 560cbd), chaque section répond à une question du visiteur ; job: book
- **Theme** · Midnight, dealt 1/3 (matière : le fond bleu nuit de l'original). Écartés : Darkroom (noir chaud et ambre, perd le bleu d'origine), Overprint (papier journal clair, contredit le site nocturne). Accent : le rose #FF3366 lu dans page.html, en oklch, à la place de l'azur.
- **Chrome** · nav : marque, quatre ancres, un appel (swap : la barre de recherche n'a rien à chercher sur une page) · pied : colophon block puis KywFooter
- **Hero** · Ledge : bandeau photo plein écran en haut, titre posé en bas
- **Signature** · « 14 h 30 à 18 h 00 » en coupe d'affichage 300 : la cuisine non-stop
- **Sections** · Hero · Cuisine (Rows) · Non-stop (énoncé chiffré) · Terrasse (texte + slot) · Soirées (trois de front) · Horaires et réservation (Schedule) · Colophon
- **Material** · real : horaires, adresse, spécialités, soirées · pictures : 1 photo client (851 px) + 1 slot terrasse · absent : carte, prix, avis, GPS
- **Comp** · c1 choisi (voir comp.md)
- **Sweep** · phase 3

# Approche
Macrostructure one-page kept ; posture calme, aucune chorégraphie de scroll. Dérogations : bandeau de consentement supprimé (dropped : pas d'outil de mesure) ; crédit « Créé avec Resto1Click » supprimé (dropped : plateforme d'origine) ; chiffre « 01 » décoratif supprimé (82). Test miroir : une brasserie voisine n'aurait pas une FAQ dont la pièce maîtresse est l'horaire non-stop en titre.

# Tokens (src/styles/tokens.css)
Ground paper oklch(14% .048 264), paper-2/3 par paliers, ink oklch(95% .016 250), accent oklch(68% .22 14), rule/rule-2, Mona Sans 300 étendu (125 %) pour h1/h2, 400/500 largeur normale pour le reste, rayon 0.

# Composants
- Carte : pas de carte ni de prix fournis ; Rows de spécialités sans prix + slot texte .fill « Carte et prix : à fournir » (F6 respecté dès que les prix existent).
- Horaires : Schedule en dl, jour fermé en --color-muted, dits une fois, en fin de page ; jour courant en phase 2.
- Pied : colophon block (nom, baseline, adresse, Facebook, crédit photo `data-credits`), puis KywFooter.
- Photo : figure data-slot data-alt, width/height, hero eager et fetchpriority high, terrasse placeholder.

# Sur-utilisation
- [x] 1. Hallmark audit lancé (sloplint --before) · preuve : .hallmark/before.txt
- [x] 2. deal/draw/scaffold avec journal partagé · preuve : .logs/deal.log, draw.log, scaffold.log
- [x] 3. Stamp en première ligne de page.css · preuve : src/styles/page.css:1
- [x] 4. Deux comps, choix écrit · preuve : comp.md, .hallmark/comps/c1.png c2.png
- [x] 5. sloplint --render sur le rendu local · preuve : 0 FAIL (voir ETAT.md)
- [ ] 6. Motion, états, revues : phase 2 et 3
