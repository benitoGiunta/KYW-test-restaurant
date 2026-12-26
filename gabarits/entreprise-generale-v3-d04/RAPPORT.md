# RAPPORT · entreprise-generale-v3-d04 « Le nom en façade »

Concept : l'enseigne d'une entreprise au-dessus de son atelier, les métiers peints dessous.

## Contrôle (phase 3, `qa/controle-build.json`)

**0 FAIL, 18 WARN** sur 20 pages.

WARN justifiés :
- `page-pauvre` (9 fiches à 196-246 mots, services extensions 227 et toiture-facade 246) : le seuil générique est de
  250 mots ; le cahier demande 220 à 350 pour les fiches. Seul le bâtiment en pierre (196, deux photos) passe sous
  220. Ajouter du texte reviendrait à inventer des faits ou à répéter un bloc commun.
- `cliche-metier` (6 pages service, « devis gratuit ») : fait présent dans les données (FAQ et méthode du client).
- `phrases-copiees-accueil` (/contact/) : notes du `Formulaire.astro` du socle, le formulaire étant aussi à l'accueil.

Corrigé en phase 3 : `cible-trop-petite` (9 fiches à 390) : le lien de service en tête de fiche mesurait 22 px de haut,
porté à 24 px.
Corrigé à la relecture des planches : mots coupés à 360 et 390 (« Transformations » dans la bande de titre du service
rénovation, « Transformation » dans le registre des réalisations). Vérifié par mesure des mots (aucune coupure, aucun
débordement horizontal) sur cinq pages à 360 et 390.

## QA visuelle

Captures : `qa/captures/` (20 pages, 800 captures, 1440 à 360, mouvement normal et réduit, 0 erreur), prises avant
les trois retouches de cette phase (24 px, deux corps mobiles). Planches relues : accueil, fiche garage et piscine,
services, service rénovation, réalisations, contact, 404, fiche bâtiment en pierre. Le cadre collant vide sur la
capture pleine page des fiches à étapes vient de la capture (séquence vérifiée en phase 2). `apercu.png` : accueil
1440x900.

## Leçons structurelles

- Un lien seul dans un grand titre à `line-height: 1.15` sous 21 px de corps mesure 22 px : `inline-block` et
  `line-height: 24px` sur le lien.
- Enseigne sur photo : borner le corps à la fois par la largeur (`cqi`) et la hauteur (`vh`), et fixer le cadrage sur le
  motif d'architecture avant de placer le mot.
