# Revue raw-skills · L'Atelier Terroirs · passe 2

Verdict : **A_CORRIGER** (F0 : 0 · F1 : 2 · F2 : 1 · F3 : 5)

Lecture en une ligne : un restaurant-bar de terroir dont le moulin à poivre découpe les photos ; la silhouette tient désormais sur toutes les pages.

Preuves : planches de `QA-revue2.md` (accueil, carte) et mesures Playwright du 01/01/2027 sur les 5 pages à 360, 390, 768, 900, 1024, 1440 et 1920 ; captures dans `.shots-atelier-terroirs-raw-skills-revue2/preuves/` (`d-all.png`, `m-all.png`, `t-all.png`, `flou.png`, `og.png`). Build non relancé : celui du QA (exit 0) est postérieur aux sources.

## Corrections annoncées dans REVISION-1

| finding passe 1 | état | preuve |
|---|---|---|
| F0-1 « sur chaque table » | tenu | h1 « La mascotte est un moulin à poivre » ; 0 « sur chaque table » dans `dist/` |
| F1-1 silhouette du fût | tenu | bague contre image (-0,7 à -1,7 px), tête accrochée à la bague, 4 pages × 7 largeurs ; idem accueil animé après 3 s |
| F1-2 aplats sur la photo | tenu | écart texte / photo 33 à 74 px de 900 à 1440 |
| F1-3 plan fictif | tenu, avec une régression | plan retiré ; la photo de remplacement est floue (F1-2 ci-dessous) |
| F1-4 salles | tenu | 3 salles, capacités, tarifs HTVA (Poivre 300 € la journée compris), PMR : conformes à `site-actuel/pages/salles` |
| F2-1 « ce jeudi soir » | tenu | « Envie de passer à table ? » |
| F2-2 menu périmé | tenu | aucune liste datée ; formulation : voir F3-1 |
| F2-3 trois formules | tenu | carte, accueil et atelier réécrits |
| F2-4 domaines, carte-cadeau | tenu | 4 domaines nommés ; lien présent dans `site-actuel/infos.json` (URL non appelée) |
| F2-5 768 px | tenu | accueil en une colonne (`t-all.png`) |
| F2-6 en-tête mobile carte | tenu | à 390, après clic « Desserts » : sommaire à y = 0, titre à y = 70, rubrique courante marquée |

## Scores /10
- Design 7 : signature réparée et palette tenue ; deux images floues la desservent (`flou.png`).
- Usabilité 8,5 : 17 liens internes et leurs ancres valides, sommaire mobile qui suit, lien d'évitement au premier Tab.
- Créativité 7 : la silhouette de moulin et les bandes de grains restent propres au lieu.
- Contenu 8 : aucun fait faux relevé sur les textes modifiés, salles et vignerons enfin présents.
- Technique 7,5 : 0 erreur console, 0 requête en échec, 0 débordement, 0 violation axe (390 et 1440, 5 pages), mais cartes de partage tronquées.

## Findings

### F1-1 · Cartes de partage (OG) : titre coupé par la photo sur 3 pages sur 4
- `public/og/accueil.jpg`, `atelier.jpg`, `infos.jpg` (`og.png`) : le titre déborde du panneau vert (600 px) et passe sous l'image. On lit « L'Atelier Terroi…s », « L'esprit de l'At…lier », « Horaires et acc…s ».
- Défaut antérieur à la révision, non vu en passe 1. Police de remplacement (pas Young Serif) et apostrophes droites en plus.
- Correction : régénérer les 4 images avec le titre contenu dans le panneau (deux lignes ou corps réduit), polices du site, apostrophe « ’ » ; vérifier les 4 à l'oeil, puis rebuild.

### F1-2 · Infos : la photo du bar est agrandie 2,4 fois (floue), introduite par la correction du plan
- `src/pages/infos.astro`, `<Fut src={bar} … widths={[360,600,900]} sizes="(max-width: 767px) 70vw, 300px">` : la source est en 1200 × 630 et le cadre en portrait 2:3.
- Mesuré : bureau, fichier 360 × 189 rendu dans 300 × 450 (× 2,38) ; mobile DPR 2, 600 × 315 dans 245 × 368 (× 2,33). Visible dans `flou.png` à gauche.
- Correction : recadrer à la source en portrait (`width` / `height` avec `fit="cover"`) ou prendre une photo verticale ; à défaut `sizes` calé sur la largeur réelle après recadrage (900 px au bureau, 200vw sur mobile). La même photo sert déjà au comptoir de l'accueil.

### F2-1 · Atelier, « Sur l'étagère » : images trop petites, les vins surtout
- `src/pages/atelier.astro`, `pots` et `sizes="… 240px"` alors que la case mesure 309 px à 1440.
- Mesuré à 1440 : vins × 2,45 (fichier 320 × 168 dans 309 × 412), comptoir × 1,61, café × 1,29, cocktail × 1,21 ; vins × 1,75 à 390 DPR 2. Reprend F3-4 de la passe 1 (bouteilles coupées).
- Correction : `sizes="(max-width: 767px) 45vw, 310px"`, `widths` jusqu'à la taille d'origine ; pour les vins, cadre en paysage ou `widths` jusqu'à 1358 (le cadre portrait impose environ 800 px de large).

### F3
- F3-1 : « Prix du dernier relevé », « au dernier relevé » (`carte.astro`, section `.datees`) : vocabulaire de fabrication lu par le client du restaurant. Écrire « Prix indicatifs, à confirmer sur place ».
- F3-2 : pied de page, ligne des horaires cassée au milieu des plages à 768 et 1440 (« 10 h– / 16 h », « dim. / fermé ») ; une ligne par plage.
- F3-3 : mobile, carte, infos et 404 : la mascotte occupe seule une rangée, le titre commence vers 300 px (`m-all.png`) ; la placer à côté du titre.
- F3-4 : meta description de `/atelier/` à 176 caractères (cible 160).
- F3-5 : restes non traités de la passe 1 : surtitre au-dessus de chaque h1, h1 d'Infos = adresse, pastilles « Midi / Soir » sans légende, grand vide avant « Sur l'étagère ».

## Écartés après contrôle
- 404 du QA (contraste, cible 128 × 20) : réponse brute de `serve.mjs` ; `404.html` passe axe sans violation.
- `noindex`, mention KYW, `lang="fr-BE"`, un seul h1 : présents sur les 5 pages.

## Hypothèses
- Liens externes (réservation, réseaux, carte-cadeau, Maps) non appelés : comparés au dossier et au code seulement.
- LCP, CLS et fluidité repris de `QA-revue2.md` (CLS 0, LCP mobile 0,2 à 1,4 s), non remesurés.

## Ce qui est bien
1. La silhouette du moulin, maintenant géométriquement exacte à toutes les largeurs.
2. Le bloc « Trois salles de réunion » : complet, sourcé, avec contact et mention PMR.
3. La carte sur mobile : sommaire collant seul, rubrique courante lisible, prix alignés.
