# RAPPORT — le-darville · portfolio (phase 3, QA)

## Résultat QA (planches de QA-build.md + capture ciblée de l'accueil après correction)
- Build : 7 pages OK. Audit : 0 FAIL. Console 0 erreur, aucun débordement horizontal, CLS ~0, aucune requête en échec.
- Axe accueil après correction : 0 violation (avant : `label-content-name-mismatch` sur `.header__brand`).

## Corrections
- `Header.astro` : `aria-label` du logo retiré (le nom accessible vient du contenu visible « Le D'Arville »). Vérifié par axe sur l'accueil (0 violation) et capture du hero.
- `site.ts` : meta description ramenée de 177 à 148 caractères.

## Non corrigé (faux positifs ou sans objet)
- 404 : contraste `.kyw-footer__note` et sans h1 : réponse brute de `serve.mjs` (leçon commun.md), pas `404.html` ; le CSS du pied KYW donne #55646a.
- Pas de robots.txt / sitemap : faux positif sous `base` (sitemap d'Astro généré par ailleurs).
- Phrase répétée « 12:00 à 14:00, 19:00 à 21:00 » : deux jours aux horaires identiques, calculé depuis les données.

## Placeholders
- Horaires des services : illustratifs (note affichée sur la page Réservation).
- Données du dossier sans preuve : marquées illustratives ou `null` (voir DESIGN.md) ; mention « Maquette KYW » et noindex présents.

## Points ouverts
- Non revérifiés en capture : recadrage des portraits de La maison, filigrane « 20 » en mobile, contraste du dégradé des onglets Barabas (offres 2 et 3).
- Défauts du gabarit velours (onglets z-index, `#services` mort, monogramme sur initiales) à reporter dans `gabarits/velours/` (non touché).

## Leçons structurelles
- `aria-label` sur un lien dont le contenu visible comporte un monogramme `aria-hidden` : axe `label-content-name-mismatch` ; supprimer l'aria-label (proposé dans lecons-proposees).
