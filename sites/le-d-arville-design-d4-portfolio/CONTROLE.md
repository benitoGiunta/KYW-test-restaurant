# Le D'Arville · D4 · contrôle

Captures Playwright (Chromium préinstallé) 1440 × 900, 390 × 844 et reduced-motion ; mesures DOM par script jetable hors dépôt. Deux tours de correction.

## Contrôle D4 (d4.md, section C)

| n° | Verdict | Preuve |
|---|---|---|
| S1 | tenu | h1 « Le D'Arville » 278 px, 94 % de la largeur à 1440 ; 96 px, 91 % de la largeur, 2 lignes à 390. Chapeau sur 2 lignes (1440, 1280, 390). Triangle de voile (≈ 150 px) moins haut que le h1 (239 px). |
| S2 | tenu | Vermillon de la voile (`08-terrasse-table.jpg`) et bleu de la banquette (`10-salle-bleue.jpg`) cités dans DESIGN.md ; bande d'appel vermillon et bande bleue pleine sur chaque page. |
| S3 | tenu | Fonds de l'accueil : toile → bleu → ciel → toile → vermillon → bleu (5 changements) ; 2 sections claires (L ≥ 90 %) ; vermillon en grande surface sur chaque page (bande d'appel). |
| S4 | tenu | Assiette noire garnie (`02`) en couleur dans le premier écran à 1440 et 390, cadre franc, sans filtre. |
| S5 | tenu | « Réserver une table » plein rgb(212, 36, 10) ; le triangle décoratif prend la même couleur (tour 2) ; icône téléphone sur les liens d'appel. |
| S6 | tenu | En-tête sticky, nom en texte HTML en capitales 15 px (14 px à 390) ; hauteur 56 px à 390 ; « Réserver » hors du menu replié. |
| S7 | tenu | À 390 × 844 : h1 en haut (y = 74), bouton (bas à y = 365), photo bord à bord jusqu'à y ≈ 690. |
| S8 | tenu | 14/14 prix de `donnees.json` retrouvés (plus accords 40 € et 50 €, chariot 17 €) ; desserts : « Prix affichés sur place ». |
| S9 | tenu | Une grille de plats en 2 colonnes à ≥ 1024 px, même format pour les 4 rubriques, chaque plat avec sa description, noms en Archivo proportionnelle. |
| S10 | tenu | Barre des rubriques sticky (top 64 à 1440, 56 à 390) visible à mi-page ; un seul lien actif (Entrées à 1440, Plats à 390), IntersectionObserver + `aria-current`. |
| S11 | tenu | Accueil : homard 70 €, sole meunière 55 €, lièvre 40 €, chariot de fromages 22 €, plus les menus 73 € et 90 €. |
| S12 | tenu | Grille 7 jours × midi/soir sur la page infos, liste 7 jours dans le pied ; jour courant marqué en JS (classe `est-aujourdhui`), fermés visibles ; lisible sans JS. |
| S13 | tenu | Chaque page finit par la bande vermillon (phrase propre à la page), `tel:` et lien de réservation. |
| S14 | tenu | Pied sur fond banquette : adresse + itinéraire, 7 jours, téléphone, e-mail, bouton Réserver, 2 pages Facebook, liens des pages ; pied KYW inchangé dessous. |
| S15 | tenu | h1 des pages intérieures à y = 136 px à 1440 × 900. |
| S16 | tenu | Survol nav, CTA et lien de texte sur les 4 pages : aucun « NO CHANGE » (180 ms ; `::after` 220 ms) ; `@view-transition { navigation: auto; }` ; tout neutralisé en reduced-motion. |
| S17 | tenu | h2 : « Le homard sort de notre vivier », « Deux menus pour parcourir la carte », « Sous la voile rouge, entre jardin et plan d'eau », « Du vivier au gibier », « Le domaine a grandi autour de la ferme », « Dormir à 200 mètres, à la villa Barabas »… |

Tour 1 : S16 (lien courant de la carte sans changement au survol), S1 (h1 à 77 % de la largeur, chapeau sur 3 lignes). Tour 2 : S5 (triangle plus saturé que le bouton).

Outils retenus vérifiés à l'écran : O1 (h1 bord à bord), O5 (15/20 Gault&Millau et 4,5/5 Tripadvisor dans le premier écran), O6 (tableau des menus, prix 64 px vermillon), O7 (liste d'affiche sur la bande bleue), O8 (grille jours × services), O11 (trois espaces sur la page maison). Aucun outil écarté apparu : pas de bandeau de chiffres, pas de photo 100 vw à mi-accueil, pas d'index de carte latéral.

## QA section-layout-systems
Motifs rendus = plan de `DIRECTION.md` sur les 4 pages ; aucun motif trois fois de suite ; aucune rangée de cartes (les 3 menus de la carte sont passés à 2 colonnes + une ligne pour le menu enfant au tour 1).

## QA design-imagery-photography
Ratios rendus : 3:2, 4:5 (0,8), 21:9 (2,33). Un héros par page, aucune photo répétée sur une page ni sur deux héros. `naturalWidth / (clientWidth × DPR)` ≥ 0,85 partout. Aucun texte posé sur photo (pas de voile nécessaire). Points focaux tenus à 390 et 1440 (`object-position`).

## Règles D1 (regles-d1.md) : 23/25
Échecs :
- 7 : horaires détaillés sur la page infos **et** dans le pied (exigé par S12 et S14) ; téléphone 3 fois sur l'accueil (héros, bande d'appel, pied) et 4 sur l'infos.
- 11 : vides latéraux > 300 px non notés : colonne gauche du héros sous les notes (≈ 430 × 250 px) et à droite du registre « Réservez » sur l'infos (≈ 460 px).

## Mesures finales
- Impeccable 4.13.20 (`--no-config`) : 4 pages, 0 constat (slop 0, quality 0). Avant le tour 2 : 1 `low-contrast` (vermillon sur ciel, maison), corrigé.
- jury (critique frais, aveugle au code, 4 pages) : global 6,75 ; Design 6,5 ; Usability 7 ; Creativity 6,5 ; Content 7,5. Accueil : LCP mobile 764 ms, CLS 0, axe 0. Après la passe jury : contraste du jour courant de la grille des horaires corrigé (seule erreur axe, page infos).
