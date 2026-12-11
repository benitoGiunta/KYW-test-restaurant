# RAPPORT : atelier-terroirs / portfolio (phase 3, QA)

## Placeholders
Aucun (`placeholder: true` absent). Données non prouvées passées à `null` ou marquées illustratives.

## QA (QA-build.md, planche accueil relue)
- Build : 8 pages, exit 0. Console 0 erreur, 0 requête en échec, axe 0 violation sur / et /carte/, CLS ~0, pas de débordement horizontal, reduced motion OK.
- Corrigé : meta description de l'accueil 174 -> 156 caractères (vérifié par grep sur le HTML construit).
- Non corrigé, justifié :
  - Phrases répétées sur /salles/ : les salles Sel et Poivre ont des données identiques (20 à 25 personnes, 180/300 €), la répétition est fidèle au dossier.
  - robots.txt / sitemap : faux positif sous `base` (sitemap-index.xml produit au build) ; noindex voulu.
  - Violation axe sur la « 404 » : page brute de serve.mjs (contraste du pied de page KYW sur fond clair, composant partagé non modifié).
  - Survol sans changement sur le logo : sans incidence.
- Shoot : seules 3 pages capturées (/, /carte/, 404) ; /emporter/, /maison/, /origines/, /reservation/, /salles/ audités (crawl) mais sans planche ; elles avaient été contrôlées en phase 2 (0 erreur console, pas de débordement).

## Points ouverts
- Adresse Floreffe (BCE) contre « Namur (Suarlée) » du site actuel.
- `pnpm index` et `gabarits/UTILISATION.md` non faits (hors périmètre de cette passe).

## Leçons structurelles
Voir `data/usage/test-4/lecons-proposees/atelier-terroirs.md`.
