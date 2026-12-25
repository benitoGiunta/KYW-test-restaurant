# REVISION-2 · consultants-gestion-d06 (après JURY-2, verdict A_REVISER, note stricte 6,65)

Build OK (`scripts/build-site.mjs gabarits/consultants-gestion-d06`). `controle-gabarit` : **0 FAIL**, 3 WARN page-pauvre
(7 WARN avant) → `qa/controle-revision.json`. Mesures : script Playwright du scratchpad (`mesure.mjs`, `pages.mjs`), 0 erreur console.

## F1
- **1 + 8 · Signature (2 × 2 absent à 50 %, bandeau or à 75/100 %, 23 et 8 grisés à 25 %, rangée basse hors écran, course 110 vh)** : FAIT. `src/motion/signature.ts` réécrit dans le système (mêmes tokens, `power2.inOut`, scrub 0,6) : 
  A (0 %) mosaïque ; B (0,06 → 0,2, tenu jusqu'à 0,54) la case 28 passe au laiton et s'agrandit sur 2 × 2 en repoussant les portraits (grille de 7 colonnes : chaque case se resserre, rien n'est couvert ni grisé ; colonne choisie pour qu'aucune case laiton ne la touche par un côté) ; C (0,54 → 0,71, tenu jusqu'à 1) les cinq chiffres se rassemblent sur la dernière rangée **pleine largeur, chacun dans une case de taille normale** (2009 · 28 sur deux colonnes, laiton · 23 · 7 laiton · 8 : alternance sombre/laiton), les onze portraits et une case d'action resserrée (titre + lien) au-dessus. Course ramenée à 70 vh, plus d'aimantation (aucune image en vol), plus de changement d'opacité.
  Preuve 1440×900 et 1366×768 (positions de la case 28 à 0/25/50/75/100 %) : 196×261 → **336×522** (2 × 2) à 25 et 50 % → 392×261 sur la rangée finale à 75 et 100 % ; 0 chevauchement entre cases dans les 10 états ; haut de la mosaïque 76 px (en-tête 77), bas 859/900 et 727/768 ; scrollWidth = largeur. Couvre la signature « partielle » et la consigne 20.
- **9 · 768 : mosaïque à gauche, ~120 px vides, Théo seul, appel soudé au 28** : FAIT. `.mo` en 4 colonnes `1fr` de 640 à 1023 px, sur toute la largeur (accueil, cabinet, fiches) ; à l'accueil, chiffres en bandes pleine largeur (voir 14), plus aucune case orpheline (la bande 28 s'allume au laiton sans changer de largeur). Preuve 768 : mosaïque 721 px pour un conteneur de 721 px.
- **10 · tuile « 4 expertises en … »** : FAIT. Repli supprimé (`chiffreTete` = opérations ou dossiers propres à la page, sinon rien ; un portrait prend la place).
- **11 · puces « Support du Board / CEO / CFO… »** : FAIT. Table `ITEMS` (trois éléments complets, mots du dossier : « Appui au Board, au CEO et au CFO », « Gestion financière courante : … », « Opérations de “haut de bilan” : … »), passés par `fr()`.
- **12 · sept fiches pauvres, mêmes portraits** : FAIT en partie. Bloc « Pour qui, et avec qui » : zone du cabinet + les consultants dont le parcours publié parle du sujet, avec la phrase du parcours citée telle quelle (les plus spécialisés d'abord) ; ces consultants passent en tête du bandeau de portraits (portraits différents d'une fiche à l'autre). Bloc « À lire » : l'article du cabinet sur le sujet (titre, date, résumé de `ressources`) pour évaluation, montage, cession, acquisition, levée de fonds. **Durée et livrables non affichés** : `duree_type` et `livrables` sont `null`/vides au dossier (aucune invention), demandés au client (`a-demander-au-client.md` items 7 et 15). WARN page-pauvre : 7 → 3 (conseil financier 275 mots, transmission familiale 232, reporting 178 : aucune phrase de parcours ni article sur le reporting).
- **13 · études de cas : neuf blocs égaux** : FAIT. Chaque cas : type · secteur en libellé, client, **l'issue en une phrase en grand (Playfair)**, situation et rôle repliés (« La situation et notre rôle ») ; filtre par type d'opération (boutons `aria-pressed`, caché sans script ; preuve : « Levée de fonds » → 2 cas visibles) ; l'ancre `#cas` ouvre le dossier. Hauteur 390 : 5 000 px.

## F2
- **14 · 390/360 : onze portraits sur deux colonnes** : FAIT. Accueil sous 640 px : portraits en 3 colonnes, chiffres regroupés en bandes pleine largeur (valeur à gauche), la case « 8 expertises » clôt la dernière rangée. Hauteur de la mosaïque à 390 : 1 151 px (≈ 2 200 avant), 360 : 1 099 px. Légendes à 13 px (WARN texte-petit-13 évité).
- **15 · 28 opérations vs 23 transactions** : FAIT. Libellé du 28 : « opérations publiées au registre du cabinet (le 23 est un autre décompte : le classement FUSACQ 2025) » (source du 23 inchangée, « chiffre déclaré par le cabinet »).
- **16 + F3 4 · cabinet : aplat or presque vide** : FAIT. La case d'entretien devient la douzième case de la grille, au format d'un portrait (titre, « Premier entretien sans engagement. », lien) : 2 rangées de 6 à 1440, 3 de 4 à 768.
- **17 · tuiles « 15 » et « 4 » en barres or** : FAIT. Le compte du registre vit dans la carte de chaque expertise (chiffre laiton + « opérations de … au registre du cabinet », pour cession 15, acquisition 5, levée de fonds 4).
- **18 · Omega en or, cartes vides** : FAIT. Mise en avant retirée ; chaque carte porte l'amorce de l'issue (première phrase de l'intervention, coupée à ~70 car. pour ne pas copier /etudes-de-cas/, contrôle phrases-copiees-accueil) et « Lire le dossier → ».
- **19 · « Ce qu'il faut savoir » et questions en gris** : FAIT. `.chapeau` en couleur de texte ; questions de /expertises en Playfair, couleur de texte.
- **20 · marque « Closing »** : FAIT dans la consigne 13 (logo non utilisé) : nom en Playfair 600 (1,3 → 1,6 rem) précédé d'un petit carré de quatre cases dont une laiton (la mosaïque en miniature, CSS seul).

## F3
- **2, 3** : FAIT par 9 et 1 (768 plein ; bande pleine largeur à 100 %).
- **5 · Fidusud en petit dans une colonne** : NON FAIT (le récit n'est affiché que pour ≤ 3 cas ; cession en a 6, seule la première phrase du résultat reste) : coût d'une recomposition de fiche.
- **6 · « Ce qu'il faut savoir » extrapole** : FAIT (« vente, donation ou les deux » → « montage fiscal et financier, avec une médiation familiale si elle est utile », mots du déroulé publié ; « avec votre équipe » retiré).
- **7 · WARN page-pauvre** : voir 12.
- **21 · 404 case vide** : FAIT (annotée « La case de la page demandée », 4,5 rem de haut sous 768 px).
- **22 · proposition, onze champs** : FAIT (script de page : bouton `aria-expanded` « Ajouter des précisions facultatives (n champs : …) » avant le premier champ facultatif ; sans script tout reste visible ; Formulaire du socle intact).
- **23 · « linkedin »** : FAIT (libellés des réseaux normalisés dans `data/charger.ts` : LinkedIn).

`apercu.png` recopié (en-tête modifié).
