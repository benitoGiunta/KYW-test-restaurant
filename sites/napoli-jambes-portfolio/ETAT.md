# ETAT : napoli-jambes, portfolio, revue passe 3 terminée

## Fait
- REVUE-3.md écrit : verdict A_CORRIGER ; F0 0, F1 1 (F1-9 titre « Ils commandent » rogné à 360 px sur /la-maison/), F2 0, F3 5.
- REVISION-2 vérifiée point par point (F1-4, F1-5, F1-6, F2-7 bis, F2-8 bis : tous corrigés), tableau dans REVUE-3.md.
- Mesures : script maison (axe-core, 5 pages x 9 largeurs), cible (étapes, horaires, bento), `Range` du h2 de La maison ; captures `.shots/nj-rev3-portfolio/`. Serveur 4823 arrêté (kill du PID noté).

## Reste (réviseur)
- F1-9 : borner la taille du h2 de `la-maison.astro:36` (360, 390, 412 px) ; F3 : apostrophes U+2019, `<title>` accueil < 70, normalisation du texte client, compteur 4,50 €.

## Pièges
- `overflow-x: clip` cache les titres rognés : mesurer `Range.right` de chaque h2 à 360 px.
- La « 404 » du QA est la réponse brute de serve.mjs.
