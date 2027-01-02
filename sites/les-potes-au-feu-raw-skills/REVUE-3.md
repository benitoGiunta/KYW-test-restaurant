# Revue raw-skills · Les Potes au Feu · passe 3

Verdict : **PUBLIABLE** (0 F0, 0 F1, 1 F2, 9 F3). Le F2 tient en une règle CSS : à corriger avant publication si une retouche reste possible.

Lecture en une ligne de l'idée du site : le menu unique des deux chefs raconté en assiettes à marli coloré, avec le bœuf confit en assiette rouge et son trait doré comme signature.

## Scores /10
- Design : 7. Tablette portrait réparée ; le trait doré barre encore un nom de chef entre 667 et 834 px.
- Usabilité : 8. Bouton de réservation dans le premier écran aux 21 tailles mesurées.
- Créativité : 7. Le motif de l'assiette tient sur les cinq pages.
- Contenu : 8. « retrouvailles » corrigé, mentions allergies et végétarien présentes au dossier ; répétition « se la raconte ».
- Technique : 9. Axe 0 violation, 0 erreur console, 0 débordement, 0 lien interne mort (5 pages à 390, 768, 1440) ; CLS 0, LCP mobile bridé 1,9 s (QA-revue3).

## Vérification des 4 corrections annoncées (REVISION-2)
| id | état | preuve |
|---|---|---|
| F1-1 tablette portrait | tenu | bas des actions / hauteur : 939/960, 981/1024, 1121/1180, 1052/1112, 602/700 (720, 768, 820, 834, 900) ; haut de l'assiette >= bas de l'en-tête (95) ; aussi 800x1280 (1222) et 912x1368 (1304). 360x740, 844x390, 1280x720 inchangés (734, 370, 595) |
| F2-2 anneau derrière la citation | tenu | `.citation .marli` non affiché à 360, 768, 1024, 1279 ; à 1280x720 il réapparaît sans toucher le texte (recadrage 1:1) |
| F2-3 « retrouvaille » | tenu | 1 occurrence de « retrouvailles » dans dist, 0 au singulier |
| F2-4 cadres effondrés | tenu | images bloquées, page carte : cadres 190, 190, 246 px (360) et 304 px (844x390) |

## Findings

### F2 (mineur)
1. **Le trait doré barre « François Schepens » sur Les Potes, de 667 à 834 px** (`src/styles/site.css:296`, `.duo__trait`, avec `padding-bottom: 4.5rem` ligne 295). Mesuré à 667x375, 844x390, 720x600, 720x960, 768x1024, 800x1280, 820x1180 et 834x1112 ; visible à 768x1024 après un défilement de 200 px (le trait traverse « Schepens »). Antérieur à la révision 2, non relevé en passe 2 (seul le héros d'accueil était mesuré). Correction : sous 900 px, raccourcir le trait (`width: 22vw`) ou augmenter la marge basse de `.duo` pour qu'il passe sous les légendes ; vérifier à 768x1024 et 844x390.

### F3 (finition)
2. Carte à 960x600 : l'extrémité du trait doré touche le dernier mot du chapeau (« composent un ») (`site.css:299` et `:306`). Correction : `left: 50%` pour `.ouverture__trait` à partir de 900 px.
3. Haut de l'assiette du héros glissé sous l'en-tête : 8 px à 360 et 390, 11 px à 540, 16 px à 1280x720 et 1366x768 (le bord du marli est coupé).
4. h1 en colonne étroite (`max-width: 12ch`) : « mains, » isolé sur l'accueil à 390 et 768 px ; « Deux / potes, / quatre / mains » à 1440.
5. Anneau derrière le texte : h1 et chapeau de la carte à 360-600 px, titre de la 404 (lisible, opacité faible).
6. 28 apostrophes droites et aucune typographique dans le texte visible des cinq pages (non traité depuis la passe 1).
7. « se la raconte » deux fois sur Les Potes (`site.ts:60`, `les-potes.astro:59`).
8. Le bœuf confit apparaît deux fois sur l'accueil (héros et menu), puis en ouverture de la carte.
9. Compactage de l'en-tête mobile : décalage de 8 px au seuil (non traité d'après REVISION-2, non re-mesuré).
10. Infos : les midis sans service sont marqués par un tiret cadratin (`src/pages/infos.astro:36`). Correction : texte « Pas de service » ou cellule avec libellé masqué.

## Ce qui est bien (à ne pas casser)
1. Le héros, du mobile au 1920 px : h1 hors de l'assiette, trait hors du texte, action principale visible.
2. La carte : services à filets colorés, prix, suppléments, jours du midi, bon cadeau.
3. La page Infos : tableau midi et soir, téléphone en grand, liens de plan.

## Périmètre et hypothèses
Build et captures de QA-revue3 réutilisés (dist postérieur à `site.css`). Le QA n'a capturé ni Les Potes ni Infos : mesures et captures ciblées faites sur mon serveur (port 4633, arrêté). Les 2 violations de contraste « 404 » du QA viennent de la 404 racine `dist/404.html`, servie pour une adresse inconnue : `404.html` du site a 0 violation. Le « pas de sitemap » de l'audit est un faux positif (`sitemap-index.xml` présent). Liens externes non re-testés (inchangés depuis la passe 2). Mention, `noindex`, `lang`, un seul h1, JSON-LD : présents sur les 5 pages ; pied KYW visible sur les captures.
