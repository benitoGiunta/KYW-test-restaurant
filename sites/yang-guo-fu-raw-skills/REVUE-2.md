# Revue raw-skills · Yang Guo Fu · passe 2

Verdict : BLOQUANT

Lecture en une ligne de l'idée du site : l'affiche orange de l'enseigne devient le site, qui explique le malatang au poids (quatre gestes, ticket de pesée, colonne 楊國福).

Les 13 corrections annoncées par REVISION-1 sont en place. Le blocage vient d'un titre tronqué sur la page Le malatang entre 821 et environ 1100 px, défaut que la passe 1 n'avait pas relevé (elle n'avait mesuré les titres que sur l'accueil).

Scores /10 (auto-notation, `self`) :
- design 7 : accueil net de 820 à 1920 px et accents dégagés, mais titres des pages Le malatang et La carte rognés par la photo en largeur moyenne.
- usabilité 7 : CTA du hero dans le premier écran aux tailles courantes, barre d'index opaque ; titre illisible à 821-1024 px sur Le malatang.
- créativité 7 : le ticket de pesée et la colonne d'enseigne restent propres à ce commerce.
- contenu 8 : inventions retirées, prix de commande en ligne signalés comme tels.
- technique 8 : 0 violation axe, 0 erreur console et 0 débordement de page sur 5 pages × 5 largeurs, 0 lien interne mort, CLS 0 et LCP mobile 1,3 s (QA-revue2, accueil et carte).

Comptes : F0 1 · F1 1 · F2 1 · F3 10.

## Vérification des corrections de REVISION-1

| id | état | preuve |
|---|---|---|
| F0-1 titre d'accueil | corrigé | texte à 67 px au moins à l'intérieur de l'oblique de 821 à 1920 px ; captures 821, 900, 1024, 1180, 1280, 1440 |
| F0-2 prix « au comptoir » | corrigé | `dist` carte : « le bol est pesé, 3,49 € les 100 g » |
| F1-1 décor du local | corrigé | `dist` malatang : « il se compose au comptoir. » |
| F1-2 meta description | corrigé | phrase écrite à la main, lue dans `dist` |
| F2-1 dimanche | corrigé | « Dimanche : horaire non communiqué. » |
| F2-2 détails du comptoir | corrigé | « ingrédients crus » et « bar à sauces » absents (voir F3-8) |
| F2-3 prix en ligne | corrigé | mention sur l'accueil, les menus, les suppléments, les boissons (voir F3-9) |
| F2-4 « La vedette » | corrigé | absent du texte |
| F2-5 accents collés | corrigé | 9 titres à accents capturés à 390 px, aucun contact |
| F2-6 barre d'index | corrigé | fond opaque, `mask-image: none` sur la barre, rubrique active ramenée à 390 px (voir F3-10) |
| F2-7 CTA du hero | corrigé aux tailles citées | 728/768, 694/720, 822/900, 750/795, 545/591 ; reste hors écran à quatre tailles (F3-11) |
| F2-8 photo molle | corrigé | fichier 1280 px servi pour 1242 utiles à 1440×900, 1920 pour 1512 à 1920×1080 |
| F2-9 faux plan | corrigé | captures Venir 1440 et 390 : disque et coordonnées retirés |

## Findings

### F0

**F0-1 · Titre « Un bol qu'on compose soi-même » tronqué par l'affiche (821 à ~1100 px)** · `src/pages/malatang.astro:73` et `:77`
Preuve : à 1024×768 on lit « COMPOS », à 900×700 « QU'O » et « COM », à 821×700 « CO » et « SO » ; l'affiche passe sur le texte (recouvrement mesuré de 92 px à 1024, 204 à 900, 275 à 821 ; boîte du `h1` de 226 px pour 371 de texte à 1024). Le surtitre se casse aussi en trois lignes (« 麻辣 / 燙 · / MALATANG ») à 821 et 900. Les captures 1440 et 390 ne le montrent pas.
Cause : colonnes `auto minmax(0,1fr) minmax(0,520px)` et `font-size: 6rem` imposé dès 821 px.
Correction : retirer la ligne 77, borner l'affiche (`minmax(0, min(520px, 40%))`) et caler le corps sur la colonne du titre (`container-type: inline-size` puis `min(6rem, 22cqi)`, comme sur l'accueil), ou passer en une colonne sous 1100 px. Vérifier à 821, 900, 1024, 1100, 1180.

### F1

**F1-1 · « COMPTOIR » rogné par la photo (821 à ~1000 px)** · `src/pages/carte.astro:174` et `:177`
Preuve : captures 821×700 et 900×700, le R final passe sous la photo (7 à 14 px) ; à 1024 il la touche (4 px de marge, 60 px hors de sa boîte).
Correction : même calage du corps sur la largeur de colonne (`cqi`), ou colonne du titre élargie dans cet intervalle.

### F2

**F2-1 · Troisième niveau d'épices coupé à 360 px et moins** · `src/pages/malatang.astro:93-96`
Preuve : le rond « 3 » sort de 10 px à 360 px (capture), de 26 px à 344 ; à 320 px il sort de 50 px et « Extra épicé » est tronqué. `scrollWidth` ne le voit pas.
Correction : sous 400 px, ronds plus petits (`--3` à 88 px) ou colonnes `flex: 1 1 0; min-width: 0`.

### F3

Reportés de la passe 1 (non traités par la révision, comme annoncé) :
- F3-1 : « SAINT- / JACQUES » coupé au trait d'union (accueil à partir de 821 px, Venir à 390 px).
- F3-2 : frise des horaires à 390 px et moins, « 15 h », « 18 h » et « 24 h » masqués (`infos.astro:58-60`).
- F3-3 : pied « 12h-15h · 18h-22h » contre « 12 h à 15 h » ailleurs.
- F3-4 : à 1440 px l'ancre « Suppléments » allume « Boissons » (non remesuré).
- F3-5 : « Une question, une commande » suggère la commande par téléphone, non prouvée.
- F3-6 : Wifi et moyens de paiement absents de la page Venir.

Nouveaux :
- F3-8 : « Le bol et la pince sont le point de départ. » répète le titre « Prendre un bol et une pince » (`malatang.astro`).
- F3-9 : « Prix relevés sur la commande en ligne. » trois fois sur la carte (WARN de l'audit) ; une mention en tête des trois listes suffirait.
- F3-10 : à 390 px le fondu de la barre d'index estompe la fin de la rubrique active « Boissons » (`carte.astro`).
- F3-11 : bas du bouton du hero sous le premier écran à 1280×650 (660/650), 1024×600 (630/600), 844×390 (609/390) et 320×568 (577/519) ; « Commander » reste visible dans l'en-tête.

## Vérifié sans défaut

- Build exit 0, 5 pages (QA-revue2) ; `noindex`, mention « Maquette KYW » et signature KYW sur les 5 pages.
- axe complet, console, requêtes : rien sur 5 pages × 1440, 1024, 768, 390, 320 ; un seul `h1` par page.
- 19 liens relevés, aucun lien interne ni ancre morte.
- Focus clavier visible (contour de 3 px), y compris sur « Commander en ligne » : le « focus invisible » de QA-revue2 est un faux positif.
- La violation de contraste « 404 » de QA-revue2 vient de la 404 générique du serveur local ; le `404.html` du site n'en a aucune.
- Le WARN « pas de sitemap » est faux : `sitemap-index.xml` est dans `dist`.

## Ce qui est bien

- Le hero recomposé : titre entier, prix au poids et CTA visibles de 360 à 1920 px.
- Le ticket de pesée avec curseur, qui fait comprendre le prix au poids d'un geste.
- La composition mobile : navigation basse, « Commander » toujours visible, listes de prix lisibles.

## Hypothèses et limites

- Le malatang, Venir et `404.html` n'étaient pas dans les captures préparées : captures et mesures ciblées faites par cette revue (serveur sur le port 4873, arrêté par son PID).
- Borne haute du F0 (~1100 px) estimée : mesuré tronqué à 1024, dégagé à 1180, capture à 1100 au contact de l'affiche.
- Liens externes non appelés. Aucun artefact de suivi publié par cette revue.
