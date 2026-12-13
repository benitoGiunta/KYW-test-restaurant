# RAPPORT, bos-taurus / portfolio (phase 3, QA, 13/12/2026)

Gabarit : braise. Build final : OK (5 pages, `dist/bos-taurus/portfolio/`).

## QA
- Captures lues : planches accueil, carte, 404 (agent captures) + maison et reservation (shoot ciblé de cette passe). 0 erreur console, 0 requête en échec sur les 5 pages ; aucun débordement horizontal ; audit de l'agent captures : 0 FAIL, 4 WARN (2 phrases répétées dues aux origines des viandes dans carte et manifeste ; robots/sitemap sous base = faux positifs connus).
- 404, axe `color-contrast` : faux positif. Sur `404.html` réel, `.kyw-footer__note` = rgb(85,100,106) (#55646a), opacité cumulée 1 (la capture venait de la 404 brute de serve.mjs ou d'un fondu en cours). Rien corrigé (paquet kyw-footer intouché).
- Correction : `maison.astro`, suppression de la note visible « Histoire, fondateurs et chef ne sont pas documentés… » (remarque d'agence, pas du texte client ; deux-points orphelin en tête de ligne). Vérifié après rebuild : texte absent de la page.
- Non corrigé (mineur) : cibles tactiles de 18 à 20 px de haut (lien « Bos Taurus » du header mobile, lien de la 404) ; léger halo autour du bol de frites dans la scène cuisson.

## Placeholders
- Scène cuisson : étapes et températures illustratives (`placeholder: true`), photo réelle 27.
- Note Google 4,7/160 (Rankeat, 22/08/2025) : sourcée, à confirmer (autre fiche 4,65/213).
- URL bons cadeaux (`/bons-d-achats/` du site actuel) : page vide à la capture, à confirmer.
- Formulaire de réservation : démonstration sans envoi, renvoie vers Zenchef (outil et URL du dossier).
- Manifeste de la maison, baseline et chapeaux : rédigés à partir de la carte ; pas d'histoire, de fondateurs ni de privatisation (données absentes).
- Vignettes photo : 2 plats seulement (croquettes, filet de Salers).

## Points ouverts
- Ajouter `braise | bos-taurus` à `gabarits/UTILISATION.md` ; `pnpm index` (session mère).
