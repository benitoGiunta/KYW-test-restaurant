# Revue raw-skills · Pizza Mania (Florennes) · passe 2

Verdict : A_CORRIGER (0 F0, 0 F1, 3 F2, 7 F3 ; aucun fait faux ni invention trouvés, mais deux corrections annoncées n'ont pas tout leur effet et la grille de l'index a créé un défaut)

Lecture en une ligne de l'idée du site : la toque au trait du logo sert de décor à tout le site, avec la carte complète et la commande Takeaway en action principale.

Scores /10 :
- Design 6,5 : premier écran lisible de 901 à 1440 px (toque claire), mais la toque noire traverse encore « Baurain » vers 1700-1850 px.
- Usabilité 7,5 : les 10 ancres ouvrent la bonne rubrique et le filtre trouve « oeuf » ; l'index passe sur 3 rangées de 901 à 947 px.
- Créativité 7 : système toque et pinceau inchangé, cohérent sur les 5 pages.
- Contenu 7,5 : prix conformes à `donnees.json`, commande par téléphone retirée, « La maison » recentrée sur des faits.
- Technique 8,5 : axe complet 0 violation (5 pages à 1440, 1024, 390, 320), 0 erreur console, 19 liens internes OK, 0 débordement horizontal.

Preuves : `QA-revue2.md` et ses 3 planches (postérieurs au `dist/`), puis scripts Playwright ciblés (ancres à 320, 390, 900, 901, 1024, 1440 ; premier écran de 768 à 2560 ; filtre ; 404 réelle).

## Corrections annoncées dans REVISION-1

| id | constat | preuve |
|---|---|---|
| F0-1 | effective | `dist/` : 0 « par téléphone », 0 « en direct » ; h1, meta, carte « Téléphone » et OG infos relus |
| F1-1 | effective, sauf 901-947 px | chargement, clic et reclic OK à 320, 390, 900, 1024, 1440 (et mouvement réduit) ; à 901, titre sous l'index (F2-B) |
| F1-2 | partielle | 901-1699 : titre lisible ; dès 1700, toque noire sur le titre (F2-A) |
| F1-3 | partielle | 10 familles visibles à 901-1920 ; index sur 3 rangées à 901-947 (F2-B) |
| F1-4 | effective | plan retiré (`class="plan"` absent), adresse et « Ouvrir le plan » présents |
| F1-5 | refus fondé | `agents/variante-raw-skills/commun.md:18` « celles du dossier, et seulement celles-là » ; R7 |
| F2-1 | effective, OG oubliée | texte vérifié contre `donnees.json` (F3-A) |
| F2-2 | effective | « Marie, avis Takeaway » |
| F2-3 | partielle | mise en page sur toute la largeur OK ; toque suiveuse non agrandie (F2-C) |
| F2-4 | effective | « oeuf », « œuf », « Œuf » : 5 plats ; message clair à 0 résultat |
| F2-5 | effective | h1 infos et 404 sans collision à 1440 et 390 |
| F2-6 | effective | signature visible à 320, 360, 390 ; en-tête 55 px, sans chevauchement |
| F2-7 | refus fondé | R14 : jours contradictoires entre le site et Facebook, non affirmés ; invitation à appeler |
| F2-8 | effective | meta de /carte/ commence par « 40 pizzas » |

## Findings

### F0, F1
Aucun.

### F2

**F2-A · La toque traverse encore le titre au-dessus de 1700 px** (`src/styles/global.css:236-240`)
- Preuve : recouvrement horizontal mesuré entre le h1 et `.scene__toque` : 72 px à 1700x900, 117 px à 1728x1117 (portable 16 pouces), 60 px à 1800x1000, 11 px à 1850x1000, dégagé à 1920. Capture à 1728 : « in » de « Baurain » sous le trait noir.
- Correction : porter la borne de la règle claire à `max-width: 1899px` (ou la lier au rapport largeur/hauteur), ou décaler la toque ; revérifier 1700, 1728x1117 et 1920x1080.

**F2-B · Index de la carte sur 3 rangées de 901 à 947 px, titre visé à moitié caché** (`global.css:229`, `.index ul { flex-wrap: wrap }`)
- Preuve : index haut de 151 px à 901-944 (103 px dès 948). Après `carte/#pasta` à 901x700, bas de l'index à 211 px, titre à 183 px : « Pasta » et « Pizzas classiques » coupés. À 932x430 (téléphone en paysage), en-tête et index occupent 211 px sur 430.
- Correction : n'activer les deux rangées qu'à partir de 960 px (rail en dessous), ou resserrer l'écart pour tenir sur 2 rangées dès 901 ; exclure aussi les écrans bas (`min-height: 600px`).

**F2-C · Toque suiveuse annoncée à 6,5 rem, restée à 3,6 rem** (`global.css:234`, `src/styles/mouvement.css:43`)
- Preuve : largeur calculée de `.affiche__suiveur` à 1440 : 57,6 px ; au survol, elle a la taille des petits pictos (même mesure 63x49 qu'en passe 1). `mouvement.css`, importé après `global.css`, écrase `width` à spécificité égale.
- Correction : déplacer `width: 6.5rem` dans `mouvement.css`, dans `@media (min-width: 901px)`, et vérifier qu'elle ne couvre pas les noms.

### F3

- F3-A : `public/og/maison.jpg` porte encore « Un coup de pinceau, une toque », ancien titre de la page.
- F3-B : liste des cinq pizzas, noms non alignés (x = 200, 200, 200, 199, 187 px à 1440 : « Miami » décalé de 13 px).
- F3-C : téléphone et Facebook du pied à 20 px de haut (F3-1 de la passe 1).
- F3-D : apostrophes droites et typographiques mêlées (8 contre 2 dans `dist/`).
- F3-E : avis de Marie retouché entre guillemets (« notifié » devenu « notifiés », majuscules).
- F3-F : images OG, toque coupée par le bandeau rouge.
- F3-G : « 4 fromages » a toujours pour garniture « 4 fromages ».

Non retenus : la « 404 » du QA est la 404 racine servie par `serve.mjs` (le vrai `404.html` : axe 0, mention et `noindex` présents) ; WARN robots et sitemap connus sous `base`.

## Ce qui est bien (à ne pas casser)

1. Ancres et filtre de la carte : ouverture de la rubrique au chargement, au clic et au reclic ; « oeuf » et « jalapeño » trouvés.
2. Premier écran de 901 à 1440 px : titre lisible, deux actions claires, toque présente.
3. Socle propre : axe sans violation, aucun débordement de 320 à 1440, mention, logo KYW et `noindex` sur les 5 pages.

Hypothèses : le seuil de verdict A_CORRIGER tient aux corrections incomplètes, pas aux conditions minimales de publication, qui sont remplies (build du QA OK, 0 erreur console, 0 lien interne mort, 0 fait faux repéré).
