# ETAT · toque-chez-vous · legacy · construction-1 (2026-12-01)

## Fait
- Audit (`AUDIT.md`, `.hallmark/before.*`), approche conservée, deal/draw/scaffold (Spore, cellar), stamp, comps c1/c2 (`comp.md`), `DESIGN.md`.
- Contenu : `src/data/site.ts` (faits du client), `photos.json` (6 photos WebP + logos copiés dans `public/photos/`).
- Pages : `/` (one-page, 10 sections) et `404`. Composants Nav (bandeau fêtes + slab), Hero (Poster), Prestations, Formules, ToqueBox, Parcours, EnCuisine, Salle, Chef, Devis, Pied, Photo.
- Build OK : `pnpm build:site sites/toque-chez-vous-legacy` → `dist/toque-chez-vous/legacy/` ; noindex et KywFooter présents sur `/` et `404`.
- sloplint rendu sur URL servie sous la base : restent WARN 58 (mots, 658 sur la page), WARN 59 (sections), REFLEX 59 (écart 60 px, probablement bloc Devis/pied).

## Reste (phases 2 et 3)
- Lire en entier anatomy, imagery, craft, gates § 1 à 4, patterns, flow (lus partiellement en phase 1).
- Nav : états, burger testé ; bouton « × » du bandeau fêtes (CSS seul) ; focus, hover, `:active` à vérifier en navigateur ; un reveal au plus.
- Grain Spore (texture.md § 1) sur wells et bandes ; `srcset` (une seule taille WebP aujourd'hui) ; légendes et alt de la galerie.
- Ramener à 9 sections ou waive 59 ; réduire les mots (658) ; vérifier l'écart de 60 px.
- QA 375/768/1440/1920, contraste, captures, RAPPORT.md, entrée de log avec `fingerprint`.
- Comp c2 jugée sur le code seulement (une capture).

## Décisions et hypothèses
- Hero Poster gardé (draw : Index refusé). Accent Spore remplace le rose d'origine (hex non trouvé dans le CSS) : à vérifier contre le logo.
- Adresse : celle du site (Spontin) ; adresse BCE (Namur) non reprise.
- Aucun horaire, aucun avis, aucun prix inventé (formules « tarif sur devis »). Menu des fêtes et PDF restent des liens.
- Reworded/dropped listés dans les commentaires `Hallmark ·` : phrase du hero (12 mots), deux phrases du chef, eyebrows des formules, « × » du bandeau, liens Mentions légales et Confidentialité (sans destination dans l'original).
- Titre de la page : « Toque & Chez Vous · Chef privé à domicile et traiteur premium à Spontin » (le title d'origine était « WordPress »).
