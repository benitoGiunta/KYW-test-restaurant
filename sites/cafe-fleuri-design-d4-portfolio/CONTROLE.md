# Contrôle · Café Fleuri D4

Script Playwright jetable hors dépôt (captures 1440 × 900, 390 × 844, reduced-motion, JS coupé + mesures DOM). Deux tours de correction.

## QA section-layout-systems (motifs rendus = plan)
| Page | Motifs rendus, dans l'ordre | Répétition ≥ 3 ? | Écart au plan |
|---|---|---|---|
| Accueil | affiche → ledger comparatif → liste typo grand corps → spread asymétrique → texte + illustration → bande d'appel → pied | non | aucun |
| Carte | titre + illustration → barre collante → grille unique 2 col. → bandeau → bande d'appel | non | aucun |
| La maison | titre + illustration → frise → ledger → citation de presse → bande d'appel | non | la presse passe d'une liste de 2 à « une citation + une ligne » (le 2e article n'a qu'un titre de rubrique) |
| Infos | titre + illustration → tableau 7 jours → ledger « venir » → bande d'appel | non | aucun |
Mobile : chaque motif se replie en une colonne composée ; la barre des rubriques tient en entier à 390 (dernier onglet à 342 px).

## QA design-imagery-photography
- Ratios rendus : 21:9 (héros accueil), 4:3 (3 héros intérieurs + soutien accueil). Conformes au DESIGN.md.
- Un héros par page, aucun héros répété ; `limonade.svg` sert 2 fois sur le site (héros « maison », soutien accueil), jamais deux fois sur une page.
- Point focal : 1440 → pancakes au centre, toast et limonade de part et d'autre ; 390 → recadrage CSS sur pancakes + limonade (largeur 190 %, décalage −80 %).
- Aucun texte posé sur une illustration (pas de voile nécessaire). Aucune image matricielle agrandie (vectoriel).
- Correction faite : illustration `sale.svg` agrandie dans son assiette (sujet trop petit), cuillère du granola replacée dans le bol.

## Contrôle D4 (socle S1–S17)
| n° | Verdict | Preuve |
|---|---|---|
| S1 | tenu | h1 « Café Fleuri » 301 px à 1440, texte sur 1249 px (87 %) ; plus gros texte du 1er écran ; 156 px à 390, 2 lignes à 100 % ; chapeau 2 lignes. L'illustration sous le h1 est l'image de nourriture de S4 (alt), pas un décor. |
| S2 | tenu | DESIGN.md « Colors » : framboise + citron de la limonade maison, fichier `src/assets/illus/limonade.svg` (aucune photo au dossier) ; bandeau plein framboise (signatures) et citron vif (mardi, pied). |
| S3 | tenu | Fonds accueil : citron pâle → rose pâle → framboise → citron vif → blanc → framboise → citron vif (6 changements, 3 clairs L ≥ 90 %) ; bande d'appel framboise sur chaque page. |
| S4 | tenu | 1er écran 1440 et 390 : pile de pancakes au sirop + limonade framboise pleine, en couleur ; pas de flou ni de désaturation. |
| S5 | tenu | « Appeler le café » `rgb(181,18,61)` plein + icône téléphone ; l'appel de l'en-tête est en contour. |
| S6 | tenu | sticky, « CAFÉ FLEURI » texte HTML 15 px capitales ; 64 px à 390 (tour 1 : 66 px, corrigé) ; « Appeler » hors du menu replié. |
| S7 | tenu | 390 × 844 : h1 bas 331 px, bouton bas 449 px, illustration bord à bord ensuite ; rien avant le h1. |
| S8 | tenu | 21,95 et 11,95 présents sur la ligne de leur formule (accueil et carte) ; « Prix affichés sur place » sur les 3 rubriques sans prix. |
| S9 | tenu | une grille 2 colonnes à 1440 pour les 4 rubriques, même format ; description pour chaque plat qui en a une ; Figtree. |
| S10 | tenu | défilement à 42 % : barre visible (top 62 px) à 1440 et 390, un seul lien `aria-current="true"`. |
| S11 | tenu | accueil : 2 formules avec prix + brunch salé, sucré, mixte, pancakes au gravlax. |
| S12 | tenu | tableau 7 jours sur Infos et dans le pied ; jour courant allumé en JS (`tr.aujourdhui`), lisible sans JS ; aucun jour fermé connu. Heures inconnues : « Heures du jour par téléphone ». |
| S13 | tenu | dernier bloc de `main` = `bande-appel` framboise avec `tel:` sur les 4 pages. |
| S14 | tenu | pied citron vif : adresse + itinéraire, semaine, téléphone, bouton Appeler, pages ; pas de réseaux connus ; pied KYW inchangé dessous. |
| S15 | tenu | h1 top : carte 239 px, maison 194 px, infos 150 px à 1440. |
| S16 | tenu | survol nav (fond, 200 ms), CTA (fond + transform, 200/160 ms), lien de texte (`background-size` + `::after` transform, 200 ms), numéro d'appel (200 ms) : aucun NO CHANGE (tour 1 : appui à 140 ms, porté à 160 ms) ; `@view-transition` présent ; tout à 0 ms en reduced-motion. |
| S17 | tenu | h2 en phrases (« Salé, sucré ou les deux sur la même assiette », « Le Vif l'a mis en resto de la semaine »…) ; tour 1 : 3 titres de rubrique de la carte étaient des étiquettes, réécrits ; triade de la frise retirée. |

**17/17 tenus** après 2 tours.

## Outils D4
Rendus : O1 (nom à 87 % de la largeur à 1440, 100 % à 390), O5 (note Google 4,2 · 223 avis, 15 px graisse 600, étiquette « Google », 1er écran), O6 (2 prix à 88 px framboise), O7 (4 plats à 52 px avec composition), O13 (4 phrases d'appel différentes, numéro à 136 px). Aucun outil écarté apparu (pas de bandeau de chiffres, pas de statut ouvert/fermé, pas de photo).

## Règles D1 (procédure regles-d1.md)
| # | Verdict | Preuve / page |
|---|---|---|
| 1 | tenue | voir QA des motifs ; accueil : fond perdu (signatures), asymétrique (mardi 7/5), typographique (signatures). |
| 2 | tenue | pas de crème + serif + italique ; 0 italique coloré. |
| 3 | **échec** | accueil : aucune vraie photo du lieu ou d'un plat (dossier vide) ; illustration dessinée à la place. |
| 4 | tenue | grep « à confirmer|source|relevé|vérifi|inventé » : 0 résultat dans les pages. |
| 5 | tenue | ornements = filets de liste fonctionnels et pastille « Google » (étiquette de source) ; pas de numérotation. |
| 6 | tenue | 1 bloc en capitales dans `main` (« Le mardi », accueil). |
| 7 | **échec** | infos : tableau de la semaine sur la page et dans le pied (S12 l'impose) ; téléphone > 2 fois sur Infos. |
| 8 | tenue | ≤ 1 bouton plein par écran de 900 px sur toutes les pages ; dernier bloc = bande d'appel. |
| 9 | tenue | `scrollWidth = clientWidth` sur les 8 vues ; onglets de carte entiers à 390. |
| 10 | **échec** | numéro de téléphone en chiffres d'affiche (136 px) dans chaque bande d'appel (outil O13) ; pas de rangée de cartes ni de note géante. |
| 11 | tenue | sections 72–144 px ; pas de colonne vide > 25 % hors intention notée. |
| 12 | tenue | carte : ordre formules → brunchs → plats → boissons, 2 colonnes, barre collante, 2 905 px, prix à droite. |
| 13 | tenue | une illustration au plus une fois par page, jamais sur deux héros. |
| 14 | tenue | aucune image étrangère ; substitut graphique de nourriture sur chaque page. |
| 15 | tenue | traitement commun noté (6 couleurs, aplats), ratios 21:9 / 4:3. |
| 16 | tenue | corps 18 / h2 64 (3,6) à 1440 ; 17 / 36–38 (≥ 2,1) à 390 ; un seul niveau très gros par écran. |
| 17 | tenue | un seul fond sombre (barre des rubriques) ; bande d'appel framboise suivie du pied citron vif (tour 2). |
| 18 | tenue | pas de logo au dossier : nom composé dans la typo du site, sans pictogramme. |
| 19 | tenue | JS coupé + reduced-motion : 0 élément masqué sur les 4 pages. |
| 20 | tenue | pas de galerie. |
| 21 | tenue | illustrations vectorielles ; logo KYW ratio ≥ 0,83. |
| 22 | tenue | corps ≥ 15 px partout (tour 1 : libellé à 14 px, corrigé) ; axe (jury) : 0 erreur sérieuse sur l'accueil et la carte. |
| 23 | tenue | accueil : 2 lignes nom-prix + 4 plats sans prix. |
| 24 | tenue | `tabular-nums` sur le corps ; prix, numéros en `nowrap`. |
| 25 | tenue | seule date : 2020 (`histoire`) ; « Aujourd'hui » de la frise remplacé par « Depuis ». |

**Règles D1 : 22/25 tenues** (échecs 3, 7, 10, tous liés à l'absence de photo ou à une exigence D4 : S12, O13).

## Mesures finales
- Impeccable 4.13.20 : 4 pages, 6 constats (5 slop dont 4 « shape-assembled-illustration » consultatifs, 1 « kicker-above-heading » ; 1 quality « tight-leading »).
- jury (critique aveugle, sous-agent frais) : global 6,8 (Design 7, Usability 7, Creativity 6, Content 7) ; accueil LCP mobile 600 ms, CLS 0, axe 0.
- Défaut relevé par le jury, non corrigé après mesure : en bas de carte, la barre des rubriques laisse « À la carte » active quand « Boissons » remplit l'écran (rootMargin de l'IntersectionObserver).
