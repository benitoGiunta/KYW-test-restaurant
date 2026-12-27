# Contrôle D5 · Wok de Jin (27/12/2026)

Les mesures viennent de scripts Playwright jetables, hors dépôt, sur le build servi en local, et de `verifier-livraison.mjs` (R19). Deux tours de correction ont été faits.

## Socle R1–R20
| R | État | Preuve |
|---|---|---|
| R1 | tenu | Bac, comptoir, rail, étiquette et couvercle sont présents sur les 5 pages (comptoir : héros, plan et grille des prix, espaces, plateau, horaires). L'objet entier se voit sur 22-reveillon-sushis (buffet). |
| R2 | tenu | Plan de sections : une forme exclusive par page, scène pleine page sur l'accueil, au plus 1 section photo/texte par page. |
| R3 | tenu | Accueil 1440 : le h1 recouvre les bacs du comptoir, aucune zone vide de plus de 200 px dans le premier écran. |
| R4 | tenu | h1 « Wok de Jin », 279 px, le plus gros texte du premier écran. |
| R5 | tenu | 20 images sur 20 : largeur affichée ≤ native / 1,5, fichier servi ≥ 1,5 × la largeur affichée en DPR 2. Photos écartées justifiées dans DESIGN.md. |
| R6 | tenu | Le héros est le bac de sashimi de saumon (06). |
| R7 | tenu | 3 pictos (téléphone, flèche externe, épingle), aucun en héros. |
| R8 | tenu | Anton / Source Serif 4, 0 texte de contenu sous 15 px. Un seul effet de plus de 100 px par page (h1 de l'accueil, numéro de la page infos). Prix et noms de formule au même corps. |
| R9 | tenu | 3 fonds (plafond, jaune, inox) et 1 accent rouge, fonds alternés, matière inox brossé, rail entre les sections. |
| R10 | tenu (partiel au jury) | Entrée des bacs, couvercle au défilement, bac soulevé au survol (héros), `@view-transition` avec `titre-page` et `logo`, survols à 2 propriétés sauf sur le lien de la page courante (1) et sur le pied KYW (intouchable). Les images du jury montrent une coupe franche à la navigation : la transition n'apparaît pas dans sa capture. |
| R11 | tenu | Moins de 15 lignes : une seule composition, sans sous-navigation. |
| R12 | tenu | 7 prix sur 7 retrouvés. |
| R13 | tenu | 3 formules chiffrées sur l'accueil. |
| R14 | tenu | Aucun statut ouvert/fermé. Réveillon en deux états selon la date de build. Aucune mention de source. |
| R15 | **échec partiel** | Chaque fait à un seul endroit : tenu (adresse une fois par page, horaires complets sur infos seulement). Relecture orthographique automatique non faite, faute d'outil installé : seule une relecture manuelle a eu lieu. |
| R16 | tenu | Une action pleine par écran, numéro géant une seule fois (infos), fin de page propre à chaque page, logo réel en en-tête, liens externes signalés, plan stylisé. |
| R17 | tenu | 390×844 : marque, bac photo et bouton dans le premier écran, aucun débordement, indice sur le carrousel. |
| R18 | tenu | h1 intérieurs entre 126 et 465 px. |
| R19 | tenu | `verifier-livraison.mjs` : og 1200×630, favicon, apple-touch-icon, canonical, JSON-LD Restaurant + Event, 404 de marque, polices de 46 Ko préchargées, AVIF/WebP. |
| R20 | tenu | Relecture ci-dessous. |

Bilan : 19 règles tenues sur 20 (échec : R15, relecture orthographique automatique).

## Relecture R20 (captures pleine page à 1440 et 390)
- Accueil : en mobile, le h1 était coupé ; il est passé à 20,6 vw. L'accroche répétait « à volonté » : réécrite. Le bac de makis n'apparaissait pas en pleine page : il est maintenant chargé d'emblée et sans couvercle. Dans le récit du wok, la colonne vide a été réduite (photo en portrait).
- Buffet : la grille des prix avait perdu ses cellules (sélecteur sur `display: contents`) : corrigé. Les légendes des bacs manquaient de contraste sur l'inox : passées en texte sombre.
- Maison : le h1 débordait en mobile (pas de marge à droite) : corrigé. Le h1 passait sous 500 px : raccourci. L'indice du carrousel est masqué quand tout tient à l'écran.
- Réveillon : les bacs faisaient moins de 200 px en mobile : le plateau passe sur une colonne.
- Infos : les heures étaient coupées en mobile : passées en `nowrap`. La colonne du jour courant débordait du comptoir : corrigé. L'adresse apparaissait en double avec le pied : corrigé, et l'adresse est maintenant au-dessus de la ligne de flottaison.
- Toutes les pages : la bande d'appel sombre touchait le pied sombre : elle passe sur jaune ou inox. Le traitement photo commun (contraste +6 %, saturation +4 %) est appliqué.

## Règles D1 (mesure seulement) : 19 tenues sur 25
Échecs :
- 3 (accueil) : le bac principal du héros mesure 672 px, soit 47 % de 1 440 ; les photos ne couvrent 75 % de la largeur qu'avec le bac de makis.
- 6 (buffet, réveillon, maison) : 4 à 7 étiquettes en capitales par page, toutes des libellés du composant étiquette.
- 10 (accueil) : rangée de 3 étiquettes de prix au même gabarit, et date « 31.12 » en corps d'affichage.
- 11 (accueil) : la colonne du récit collant est vide sous la photo en capture pleine page ; l'intention est notée dans PLAN-SECTIONS.md, pas dans DESIGN.md.
- 12 (buffet) : pas de sommaire collant ni de deux colonnes nom-prix, en application de R11 (moins de 15 lignes).
- 19 (toutes les pages) : la révélation au défilement dépend de `animation-timeline: view()`, exigée par R10.

Règle 21 tenue : le ratio est au moins de 1,05 à 1440 en DPR 1, et les héros dépassent 1 à 390 en DPR 3 (seules des images secondaires descendent à 0,64). Règles 7 et 17 tenues après le second tour.
