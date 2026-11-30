**Hallmark · v2.0.0 · variante legacy KYW**

- **Redesign** · full, contenu et routes gardés ; système et composition changent.
- **Before** · site WordPress/Enfold sombre bordeaux, hero Revolution Slider, pop-up de déménagement (AUDIT.md).
- **Keeps** · 7 routes (accueil, carte, boissons-vins, menus, photos, take-away-noel, contact), lien Resto.be, `tel:`, Facebook, copie de la carte, horaires.
- **Files** · `src/styles/{tokens,base,page}.css`, `src/data/{site.ts,carte.json}`, `src/components/`, `src/pages/`.
- **Shape** · Feature Stack (draw 424bdc), job book.
- **Theme** · Spore, dealt 1/3, seed `restaurant-namur-french-cuisine-847b·c6dfb890·2026-11-30·r0`, colourway cellar. Écartés : Vellum (clair, blackletter, contre la salle sombre), Darkroom (capitales condensées, froid pour un bistrot).
- **Chrome** · nav masthead (marque Young Serif, liens et pill Réserver) ; footer statement (adresse en grand, infos à droite).
- **Hero** · Counter : titre, une phrase, deux actions, et les deux services du jour posés dans un puits. Dérogation au Poster d'origine : aucune photo du client n'a de définition pour un plein écran.
- **Signature** · le comptoir des deux services (midi, soir) en Young Serif rose.
- **Sections** · Hero · Annonce du déménagement · Rows (5 plats) · Photo salle · Schedule · Réservation · Footer.
- **Material** · real : carte, prix, horaires, adresse, téléphone, Resto.be · pictures : 11 photos du client, tailles natives, une par section · absent : avis, note, équipe, carte des boissons, prix des formules, photos du nouveau local.
- **Comp** · non construites en phase 1 (voir comp.md).
- **Sweep** · phase 3.

## Approche conservée
Macrostructure : multipage éditorial (empreinte non lue en phase 1). Posture calme, aucune chorégraphie. Dérogations : slider supprimé (gate 18), pop-up remplacé par un bandeau, `vh` absent (6a), faux envoi absent (70). Test miroir : un voisin avec le même site aurait un hero photo plein écran ; ici le hero est un comptoir d'heures, la décision changée.

## Thème
Spore (cellar) : sol brun-noir `oklch(15% 0.012 60)`, encre parchemin, accent rose `oklch(77% 0.09 30)` proche du bordeaux d'origine, Young Serif sur Instrument Sans. Tokens dans `src/styles/tokens.css` (source de vérité).

## Composants
- **Carte** : Rows (nom en Young Serif colonne 1, prix à droite en rose, `tabular-nums`), filets 1px ; index de pills en tête de page, pas de tuiles.
- **Horaires** : Schedule en `<dl>` avec `<time>`, jours fermés en `--color-muted`, jamais barrés ; dits sur l'accueil et le contact ; jour courant en phase 2.
- **Pied** : statement (adresse en 40 à 56 px), infos pratiques, paiement ; pas de « Tous droits réservés » ; puis KywFooter.
- **Photo** : `<figure data-slot data-alt>`, `width`/`height`, `aspect-ratio`, largeur maximale = taille native (jamais agrandie), hero sans photo, `fetchpriority` sur la première photo de la page galerie.
- **Boutons** : paire pill rose pleine / pill cerclée ; états hover, active, focus-visible.

## Sur-utilisation
- [x] 1. Stamp en première ligne de page.css · preuve : src/styles/page.css:1
- [x] 2. Couleurs et polices par tokens · preuve : sloplint src/styles/*.css, 0 FAIL
- [x] 3. noindex et KywFooter sur les 8 routes · preuve : grep dist/ (noindex=1, kyw=1 partout)
- [x] 4. Aucun tiret cadratin ou demi-cadratin · preuve : grep src/ vide
- [ ] 5. Contraste et fold mesurés · phase 2
- [ ] 6. Comps c1/c2 construites · phase 2
