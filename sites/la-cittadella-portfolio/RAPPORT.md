# RAPPORT, la-cittadella / portfolio (phase 3, QA)

## Résultat QA (captures de l'agent « captures », planche accueil lue, 404 réelle recapturée)
- Build : exit 0. Audit : 0 FAIL, 12 WARN (phrases répétées : marquee d'état et horaires volontairement doublés ; robots.txt et sitemap absents, faux positifs sous base, site noindex).
- Accueil et carte : 0 erreur console, 0 requête en échec, 0 violation axe, pas de débordement mobile, pas de piège clavier, mouvement réduit sans texte caché. LCP mobile 1,1 s, CLS mobile 0,054 (accueil).
- La « 404 » du shoot (violation color-contrast, cible 128x20) est la réponse brute de serve.mjs : recapture ciblée de `/la-cittadella/portfolio/404.html` : 0 violation axe, 0 petite cible. Aucune correction nécessaire.
- Aucun défaut cassé relevé sur les planches desktop et mobile : aucune modification de source, dist inchangé.

## Placeholders
- Photos « mise en scène » (non issues du client) et horaires à confirmer auprès du restaurant.
- Formulaire de réservation : champs non transmis (message honnête affiché) ; réservation réelle via GloriaFood.
- Aucune photo libre ajoutée, aucun avis ni récompense inventé.

## Points ouverts
- `gabarits/UTILISATION.md` (guinguette : la-cittadella) non mis à jour (protégé en phase test).
- Loader : boîte déjà dessinée à 1,4 s, durée non mesurée finement.

## Leçons structurelles
- Voir data/usage/test-4/lecons-proposees/la-cittadella.md.
