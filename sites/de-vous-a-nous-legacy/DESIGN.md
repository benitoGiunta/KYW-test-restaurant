**Hallmark · v2.0.0 · variante legacy KYW**
- **Redesign** : full (contenu et wiring gardés, système et composition neufs).
- **Before** : `.hallmark/before.txt` (31 FAIL, 8 REFLEX, 5 WARN, thème WordPress), `AUDIT.md`.
- **Keeps** : one-page et ses ancres (#apropos, #menu, #suggestions, #photos, #contact), carte et prix, téléphone, e-mail, liens resto.be, Facebook, Michelin, Gault&Millau, hero poster avec réservation.
- **Files** : `src/pages/index.astro`, `404.astro`, `src/components/`, `src/data/site.ts`, `src/styles/{tokens,base,page}.css`, `public/photos/*.webp`.
- **Shape** : one-page, galerie en Bento Grid (draw : Bento Grid ; on l'applique à la galerie, la page garde sa séquence).
- **Theme** : Atelier, dealt 1/3, seed `restaurant-namur-french-contemporary-acb2·d62cf403·2026-12-04·r0`. Écartés : Vellum (gothique, trop médiéval pour un restaurant de chef contemporain), Carnival (jeux, affiches).
- **Chrome** : nav banner en ancres (le draw proposait « banner over a retracting bar » : la barre rétractable est reportée en phase 2).
- **Hero** : Poster (swap du draw « Counter » : l'original ouvrait sur une photo plein écran).
- **Signature** : le Menu Dégustation en table réglée, chaque plat une paire « ou » à côté d'une carte de prix sur papier de coton.
- **Sections** : à propos (statement + texte, lettrine ardoise), bande salle sans titre, Menu Dégustation, suggestions (switcher entrées/plats), galerie bento, horaires et adresse + réservation, colophon.
- **Material** : photo (client), papier chaux, encre brune, un seul accent ardoise (< 4 % de l'écran).
- **Comp** : 2 built, no key · c1 chosen (`comp.md`).
- **Sweep** : phase 3.
- **Draw** : a14d44 ; pris : hero du draw remplacé, « la salle en pleine largeur sans titre » juste après l'à-propos, horaires et adresse en section propre, colophon block ; laissé de côté : Steps and Figures (respecté), sticky booking bar (phase 2, avec la nav).

## Approche
Macrostructure d'origine : one-page à défilement, hero poster, blocs plein-largeur alternés (empreinte `Heading|Body|Divider|Button|Image|Reveal`). Posture : calme, une seule chorégraphie envisagée (reveal) en phase 2. Dérogations : carrousel inexistant ; `vh` remplacé par `dvh` (6a) ; bandeaux parallaxe supprimés (un reveal) ; stock : photos 100 % du client ; faux formulaire : aucun. Test miroir : un voisin avec le même site n'aurait pas la table de choix en paires « ou » ni la lettrine ardoise sur papier de chaux ; décision changée : la salle en bande sans titre avant la carte.

## Thème (tokens.css)
Papier `oklch(94.5% 0.010 76)`, encre `oklch(19% 0.024 52)`, accent ardoise `oklch(41% 0.075 248)`, Sentient 300/400 (titres), Hanken Grotesk 400 (texte). Voile du hero lifté en tokens `--scrim-*`.

## Composants
- **Carte** : suggestions en Rows (titre col. 1 à 5, description, prix à droite `tabular-nums`), switcher `role="tablist"` entrées/plats, premier panneau visible sans script (les deux sans JS). Menu Dégustation : table de prix sur carte + liste réglée de choix.
- **Horaires** : Schedule en `<dl>` sous filet encre, `<time>`, jour fermé en `--color-muted` jamais barré, dits une fois, en fin de page ; jour courant en phase 2.
- **Pied** : colophon block (nom, adresse, téléphone, e-mail, liens, crédit `data-credits`) puis KywFooter.
- **Photo** : `<figure>`, `width`/`height`, `sizes`, hero `fetchpriority="high"`, autres lazy ; WebP 1600 px.

## Sur-utilisation
- [x] 1. Audit lancé : `sloplint --before` · preuve : `.hallmark/before.txt`
- [x] 2. Deal et draw journalisés · preuve : `.hallmark/log.json` (racine), seed a14d44
- [x] 3. Scaffold et stamp · preuve : `src/styles/page.css:1-5`
- [x] 4. Comp avant build · preuve : `comp.md`, `.hallmark/comps/`
- [x] 5. sloplint src · preuve : 5 FAIL de première passe corrigés (48 x3 scrim, 54 eyebrow), F6 et 24b corrigés ; relance en phase 2 avec `--url`
- [ ] 6. Rendu sloplint (`--render`) : non fait, « no HTML page to render » ; à faire sur un serveur en phase 2.
