# Revue raw-skills · Pizzeria Treviglio · passe 2

Verdict : A_CORRIGER (0 F0, 1 F1, 3 F2, 6 F3)

Lecture en une ligne de l'idée du site : le four à bois comme fil conducteur (voûtes, briques, sole, pelle sur les boutons).

Scores /10
- Design : 7. Le titre est sorti de la photo et le système tient sur les cinq pages ; le premier écran tablette est aux deux tiers vide.
- Usabilité : 7. Les 6 ancres ouvrent leur famille et le numéro est visible dès 860 px ; sur mobile le titre de la famille visée passe sous l'index collant.
- Créativité : 7. Plan SVG, quatre gestes, arcs et rangs de briques : propre à ce lieu.
- Contenu : 8. Plus d'affirmation sur les desserts ni de procédure de commande, descriptions entières, avis attribués.
- Technique : 8. 5 pages x 7 largeurs (360 à 1920) : axe 0, console 0, débordement 0 ; 23 liens, aucun lien interne mort ; CLS 0, LCP mobile 1 024 ms (QA-revue2).

Mesures : planches QA-revue2 (accueil, carte) et scripts ciblés sur les cinq pages (four et infos absentes du QA). Les liens externes n'ont pas été retestés.

## Vérification des corrections de REVISION-1

| id | état | preuve |
|---|---|---|
| R1 | tenu | Aucune mention de desserts, boissons ou « prix sur place » dans le texte des 5 pages. |
| R2 | tenu, avec réserve | 6 accès directs, 5 clics d'index et 2 vignettes : `open`, à 390 et 1440. Titre masqué à 390 : voir R17. |
| R3 | tenu | h1 sans recouvrement de la voûte à 360, 390, 768, 860, 1024, 1280, 1440 et 1920. Effet de bord : R16. |
| R4 | partiel | Conforme à 1440 et 1920 ; 4e geste agrandi 1,88x à 860 : voir R18. |
| R5 | tenu | Numéro visible à 860, 1024, 1440, 1920 ; en-tête sans chevauchement. |
| R6 | tenu | Descriptions entières sur l'accueil, aucun « … » de coupe. |
| R7 | corrigé, mais défaut créé | Plus de fausse photo d'ossobuco ; il reste une arche vide : R19. |
| R8 | tenu | Grille 2x2 à 390 (planche carte, m-02). |
| R9 | tenu | axe 0 violation à 390 sur les 5 pages. |
| R10 | tenu sur mobile | Voûte, devise, h1, intro ; bas du bouton à 679 px sur 844. Bureau et tablette : R16. |
| R11 | tenu | « commander » absent ; titre « Réserver, écrire ». |
| R12 | tenu | « Avis relevé sur le site du restaurant » sous les deux avis. |

## Findings

### F0
Aucun.

### F1

**R16 · F1 · Premier écran tablette et grand écran : devise isolée, grand vide, bouton cassé**
`src/styles/global.css:78` (`justify-content: space-between`), `:89` (empilement seulement sous 760 px). Écart entre la devise et l'intro : 321 px à 768x1024, 208 px à 860x900, 249 px à 1920x1080, 134 px à 1440x900 (390 et 1024x768 corrects). À 768x1024 (iPad portrait), environ 60 % du premier écran est de la brique nue, la photo est reléguée en bas à droite et « Réserver une / table » passe sur deux lignes dans un arc déformé (`h768.png` ; même vide sur les captures 860 et 1440).
Correction : regrouper devise, intro et h1 (`justify-content: flex-end`, devise juste au-dessus du bloc) ; appliquer la composition empilée jusqu'à environ 960 px (adapter le `sizes` de la voûte, `index.astro`) ; `white-space: nowrap` sur `.bouton`.

### F2

**R17 · F2 · Mobile : le titre de la famille visée est caché sous l'index collant**
`src/styles/global.css:11` (`scroll-padding-top` = en-tête + 16 px) et `:178`. À 390, après un lien vers une famille : h2 à y = 118, bas de l'index collant à y = 129. « Secondi » est coupé à mi-hauteur (`anc-390.png`).
Correction : sous 860 px, `.famille { scroll-margin-top: 64px; }` (hauteur de l'index) ; vérifier les 6 ancres.

**R18 · F2 · « Quatre gestes » : la 4e photo est floue entre 768 et 860 px (R4 incomplet)**
`src/pages/four.astro:37`. À 860, les cartes font 541x722 ; `19-four-pizzaiolo.webp` ne mesure que 500x400, soit un agrandissement de 1,88x à DPR 1 (environ 1,7x calculé à 768). Les trois autres sont à 1,00. Le contrôle de la révision n'a pas vu cette image, chargée seulement après défilement horizontal. À 860, une seule carte et une amorce tiennent aussi à l'écran (`gestes-860.png`).
Correction : plafonner la largeur des cartes (`grid-auto-columns: min(72%, 300px)`) : 300x400 ramène la 4e photo à 1,0.

**R19 · F2 · La spécialité « Ossobuco et scaloppine » ressemble à une image cassée**
`src/pages/carte.astro:15`, `src/styles/global.css:151`. Arche de briques vide entre trois photos de plats (`spec-1440.png`, planche carte m-02) : le visiteur y lit un chargement raté.
Correction : remplacer l'arche par un contenu typographique dans la même forme (« Secondi, 20 à 26 € », déjà au dossier), ou passer à trois vignettes photo et une ligne de texte « Ossobuco et scaloppine » avec son lien.

### F3

**R20 · F3 · Heures coupées au pied de page mobile** : « 17 h 30 – / 22 h » à 390 (carte, four, 404). L'insécable après « – » n'empêche pas le retour à la ligne (`src/site.ts:34`). Entourer chaque plage d'un `white-space: nowrap` ou ajouter U+2060 après le tiret.

**R21 · F3 · 404 : photo agrandie** 1,25x à 360 et 1,21x à 1024 (`404.astro:16`, `sizes` sans le recadrage `cover`).

**R22 · F3 · Libellé « liste à faire défiler » sur bureau** : `.sorties-liste` porte `tabindex="0"` et ce libellé même quand elle ne défile pas (`index.astro`). Libellé neutre « Cinq pizzas ».

**R13 à R15 · F3 · Restes de la passe 1, non traités (hors périmètre annoncé)** : apostrophes droites dans la devise et les avis (R13) ; logo d'en-tête illisible à 96 px (R14) ; « Réservez par téléphone, ou passez voir la carte avant. » et « Une table près du four ? » (R15).

## Faux positifs à ne pas corriger
- Contraste et cible de la « 404 » du QA : réponse brute du serveur de test ; `404.html` passe axe.
- `sitemap-index.xml` existe ; les tirets signalés sont ceux des plages horaires.
- Barre de pages au milieu des captures pleine page : barre fixe, artefact de capture.

## Ce qui est bien
1. Titre d'accueil net sur fond uni, composition mobile complète avec bouton au premier écran.
2. Carte : familles qui s'ouvrent au lien, index collant, 68 plats lisibles à 390.
3. Base technique propre : axe, console et débordement à 0 sur 35 cas, mention, logo KYW et noindex partout.
