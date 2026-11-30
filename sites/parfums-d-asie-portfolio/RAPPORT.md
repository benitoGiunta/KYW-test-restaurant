# RAPPORT — parfums-d-asie · portfolio (QA, passe construction-3)

## Corrections
- Axe `label-content-name-mismatch` (accueil, 4 liens de spécialités) : `aria-label` et `aria-hidden` retirés de `a.spec` ; le nom accessible est le texte visible (numéro, nom, prix). Vérifié par DOM (0 aria-label), build OK, capture accueil 1440 après chargement (`is-loaded`) correcte.

## Faux positifs / non corrigés
- 404 des captures = réponse brute de `serve.mjs` (contraste du pied, lien « la page d'accueil » 128 x 20) : la vraie `404.html` a title, lang fr, un h1, noindex, mention KYW.
- `skipLinkFirst: false` (lien présent dans les arrêts) ; pas de robots.txt/sitemap sous `base` (WARN attendu).
- Contraste « à revoir » (4 accueil, 1 fiche) : non tranché, pied KYW partagé (paquet protégé).
- Répétitions de phrase (horaires, plats en spécialités puis dans la carte) : voulues, WARN seulement.

## Placeholders
Aucun (`placeholder` partout `false`). Rien d'inventé : pas de photo de plat, d'avis, d'équipe ni d'histoire de fondation. Prix tels que sur le site actuel, « à confirmer ».

## Points ouverts
- Hero : moitié droite vide (pas de photo de plat libre, serait un placeholder).
- Axe complet non relancé après correction (capture ciblée seulement) ; pages carte, formules, histoire, salle, réservation sans planche de l'agent captures.
- `pnpm index` et `gabarits/UTILISATION.md` non faits (partagés/protégés).
