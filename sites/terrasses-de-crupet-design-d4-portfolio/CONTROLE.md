# Contrôle D4 · Les Terrasses de Crupet

Script Playwright jetable (hors dépôt), build local servi sur le port 4400. Deux tours : tour 1 (premier build), tour 2 (corrections).

## Corrections
- Tour 1 : menu mobile ouvert par défaut (popover écrasé par `display:flex`) ; débordement horizontal à 390 (numéro d'appel, tableau des horaires) ; nom en affiche à 73 % de la largeur seulement ; héros avec un grand vide (photo trop haute).
- Tour 2 : photo du héros en 16:9 sur 8 colonnes (64 % de la largeur), bouton d'en-tête en contour (un seul bouton plein par écran), libellés d'index ≥ 15 px, espaces insécables dans les prix des menus, `cuivre-clair` éclairci (#F5B994) pour le contraste AA sur vert comptoir.

## Socle S1–S17
| n° | Résultat | Preuve |
|---|---|---|
| S1 | tenu | h1 « Les Terrasses de Crupet » 128,9 px, 1 ligne, texte à 86,6 % de 1440 ; 390 : 66,7 px, 2 lignes, 90,4 % ; aucun texte plus grand au-dessus de la ligne de flottaison ; promesse en 2 lignes |
| S2 | tenu | DESIGN.md cite `10-bar-carrelage-vert.jpg` (#285052) et `09-tables-fauteuils-orange.jpg` (#B2421C) ; héros, intro carte, « Venir » et pied en vert plein |
| S3 | tenu | accueil : vert → céladon → joint → céladon → cuivre → vert (5 changements, 2 sections L ≈ 95 %) ; bande cuivre sur chaque page |
| S4 | tenu | tartare en couleur dans le premier écran à 1440 et 390, sans voile ni flou ajouté |
| S5 | tenu | « Réserver une table » plein #B2421C ; lien d'appel avec icône téléphone |
| S6 | tenu | sticky ; nom en capitales HTML 15 px (13 px à 390) ; en-tête 60 px à 390, Réserver hors du menu |
| S7 | tenu | 390 × 844 : h1, bouton (y = 280–328) et photo bord à bord (y ≈ 352) sans défiler |
| S8 | tenu | 46/46 prix de donnees.json (43 plats + 3 menus) sur la ligne de leur plat |
| S9 | tenu | une seule grille `.plats`, 2 colonnes ≥ 1024 px, descriptions sous le nom, Public Sans |
| S10 | tenu | à mi-page : index visible (top 96 px à 1440, 60 px à 390), un seul lien actif (« Cocktails ») |
| S11 | tenu | 5 plats nommés avec prix sur l'accueil |
| S12 | tenu | tableau 7 jours sur infos et dans le pied ; jour courant marqué en JS (vendredi le 25/12) |
| S13 | tenu | bande cuivre avant le pied sur les 4 pages, `tel:` + lien Zenchef |
| S14 | tenu | pied vert : adresse + itinéraire, horaires, téléphone, e-mail, Réserver, Facebook, Instagram, pages ; pied KYW inchangé |
| S15 | tenu | h1 des pages intérieures à y = 136 px |
| S16 | tenu | survol nav (`::after` 200 ms), CTA (fond + translate 200 ms), lien de texte, lien fort, pied : aucun « NO CHANGE » ; `@view-transition` ; neutralisé en reduced-motion |
| S17 | tenu | h2 en phrases (« Commencez par l'os à moelle, finissez sur la carbonnade », « Au comptoir vert, le shaker part dès l'apéritif »…) ; rubriques de carte en h3 |

Outils rendus : O1 (nom bord à bord), O7 (5 plats en 48 px), O11 (salle, bar, terrasse, chalet), O12 (index regroupé, repère hexagonal), O13 (phrase d'appel propre à chaque page, numéro 64–132 px). Aucun outil écarté n'est apparu.

## QA section-layout-systems et design-imagery-photography
- Motifs rendus = plan (DIRECTION.md §3), aucun motif 3 fois de suite.
- Ratios rendus : 16:9, 4:3, 3:4. Une photo une fois par page. Aucun texte sur photo. Aucune image affichée au-delà de sa largeur native à DPR 1.
