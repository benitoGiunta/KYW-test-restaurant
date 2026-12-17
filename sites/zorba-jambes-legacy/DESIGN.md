**Hallmark · v2.0.0 · variante legacy KYW**
- **Redesign** · full · 8 routes (/, /carte, /entrees, /plats, /grillades, /desserts, /contact, 404)
- **Before** · 293 FAIL, 74 REFLEX, 40 WARN (rendu sans CSS externe) · gabarit WordPress, carte en images ; la phrase d'accueil, les photos et les horaires restent
- **Keeps** · liens (`tel:`, `mailto:`, Facebook), routes, copie du client, photos du client · rien de supprimé hors lignes `dropped` du stamp
- **Files** · create: tout `sites/zorba-jambes-legacy/` · delete: none
- **Shape** · Photographic (08), kept : bandes photo pleine largeur alternant avec des sections portées par la matière du thème. Le tirage `264dd7` donnait Bento Grid : échangé, la source étant une page à bandes photo et la matière ne se découpe pas en tuiles.
- **Theme** · Vellum, `dealt 1/3, seed restaurant-namur-greek-family-01c5·8560adef·2026-12-17·r0`. Écartés : Hedgerow (fond vert sombre, rien de grec ni de la chaleur crème de la maison), Ink (grotesque blanc et noir, froid pour un restaurant de quartier). Vellum garde le parchemin et l'encre brune de l'original et l'outremer sert de bleu grec (le néon de la façade est bleu). Pas de re-deal.
- **Chrome** · nav edge-aligned collante (marque à gauche, liens, bouton d'appel) sous un filet double ; pied en mast (nom en gothique, trois colonnes, crédits), puis KywFooter.
- **Hero** · Poster, kept : façade de soir en pleine page, plaque papier en bas à gauche (h1 de 6 mots, une phrase, un bouton d'appel et un lien). Le tirage donnait Index ; échangé, la carte n'ouvrait pas l'original.
- **Signature** · la carte en livre de comptes : filet double, numéros outremer, nom et prix sur filets fins.
- **Sections** · salle (photo pleine largeur sans titre) · la maison (énoncé en Grenze sur bande fibre) · carte en quatre portes (Index) · grillades (photo + texte) · emporter et événements (bande fibre) · horaires et adresse (Schedule) · réserver (photo + téléphone) · mast.
- **Material** · 7 photographies du client (2 sur 9 écartées : salade en assiette carrée, salade mixte, doublons de sujet) ; aucune photo de banque.
- **Comp** · 2 comps (`.hallmark/comps/c1.html`, `c2.html`), voir `comp.md`.
- **Sweep** · phase 3.

## Tokens (extrait de `src/styles/tokens.css`)
Parchemin `--color-paper` oklch(94% 0.024 82), encre `--color-ink` oklch(23% 0.025 55), pigment `--color-accent` oklch(43% 0.17 268) ; display Grenze Gotisch 600, outlier Grenze 400, corps Hanken Grotesk 400/500/600 ; rayon 2px, pas d'ombre ; double filet 4px.

## Thème
Vellum (parchment). Colourway par défaut.

## Composants
- **Carte** : Rows (numéro outremer col. 1, nom en Hanken 600 et description, prix `tabular-nums` à droite), sous un filet double ; marqueur « végétarien » en texte ; jamais de tuile ni de carte dans carte. Pages entrées, plats (avec juniors), grillades, desserts (avec thés et cafés) ; la page carte porte les quatre portes et les boissons. Note de service (accompagnements, suppléments) en tête de section.
- **Horaires** : Schedule en tableau (`<th scope>`, `<time>`), mardi fermé en `--color-muted`, sans icône, dit une fois sur l'accueil et le contact.
- **Pied** : mast, 300 px environ, adresse, téléphone, courriel, Facebook, crédits photo ; pas de « Tous droits réservés », pas de newsletter.
- **Photo** : `figure[data-slot][data-alt][data-credits]`, WebP 800 et 1600, `srcset`/`sizes`, `width`/`height`, hero `fetchpriority="high"`, légende = un fait.
- Nav mobile, formulaire (états), reveal : phase 2.

## Sur-utilisation
- [x] 1. Hallmark audit lancé · preuve : `.hallmark/before.txt`, `AUDIT.md`
- [x] 2. deal / draw / scaffold / stamp · preuve : `src/styles/page.css:1-3`, `.logs/deal.log`, `.logs/draw.log`
- [x] 3. comp avant build · preuve : `.hallmark/comps/c1.html`, `c2.html`, `comp.md`
- [x] 4. sloplint src + rendu sur 3 URL · preuve : `.logs/sloplint.log` (le FAIL 34 sur `src` est le faux positif connu : la règle est dans `base.css:2`)
- [ ] 5. waive 44c (pages intérieures sans hero) · raison : pages de carte et de contact ouvertes par un titre, sans visuel, la carte doit se lire d'emblée
- [ ] 6. motion, états, nav mobile, sweep final · phase 2 et 3
