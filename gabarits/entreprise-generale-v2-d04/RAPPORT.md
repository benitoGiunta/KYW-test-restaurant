# RAPPORT · entreprise-generale-v2-d04 « Le nom en façade »

**Concept** : une petite entreprise porte son nom comme une enseigne, au-dessus de ce qu'elle construit.

## Contrôle (phase 3, `qa/controle-build.json`)

21 pages, **0 FAIL**, 19 WARN.

- `page-pauvre` (15) : matière du client épuisée (textes de 26 à 90 caractères) ; pas de remplissage.
- `cliche-metier` (3) : « devis gratuit » et « 25 ans d'expérience » sont des faits présents dans les données du client,
  repris tels quels.
- `image-surdimensionnee` (1, fiche combles) : deux sources de petite taille, 460 px servis pour 202 px affichés, 2 à 3 Ko.

## QA visuelle

- Captures : 21 pages, 1440 à 360, mouvement normal et réduit (`qa/captures/`). Deux retouches postérieures non
  recapturées : colonnes des faits de `/entreprise/` (vérifiées par capture ciblée) et hauteur du lien sous les
  vignettes de l'orbite (26 px).
- Corrigé : le nom disparaissait des captures pleine page en mouvement normal sous forte charge (absent ensuite avec le
  garde ajouté dans `Enseigne.astro` : pas d'ajustement quand le cadre n'a pas de largeur).
- Corrigé : n° BCE et TVA coupés en deux lignes sur `/entreprise/` à 768 et 1024 (colonnes de 18 rem).
- Comparaison côte à côte avec l'étalon : non faite.

## Leçons structurelles

Un nom ajusté par script doit ignorer un cadre de largeur nulle, sinon le corps tombe à 0.
