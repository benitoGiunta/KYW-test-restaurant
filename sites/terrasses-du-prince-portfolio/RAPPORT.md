# RAPPORT : terrasses-du-prince-portfolio (QA, 30/11/2026)

## QA (phase 3)
- Planches lues : accueil (desktop + mobile). Aucun défaut visuel cassé ; console 0 erreur, CLS 0, axe 0 sur accueil et carte, pas de débordement.
- Corrigé : meta description de l'accueil (184 -> 158 caractères).
- Non corrigés, faux positifs connus : 404 de l'audit (réponse brute de serve.mjs, contraste du pied KYW du paquet partagé), WARN robots.txt / sitemap sous base, phrase « Midi et soir, sauf le samedi midi » répétée (mention d'horaire volontaire).
- Contrastes de l'accent ambre sur `.clair` : 4 « à vérifier » axe sur l'accueil, 0 violation.
- Build final : OK (7 pages). Vérification ciblée : longueur de la meta dans `dist` (<= 160).

## Placeholders
- Adresse Gembloux et chefs « à confirmer ».
- Aperçus Rigatoni et Cocktail Maison, plats d'exemple `placeholder: true` (carte illustrative).
- `email.placeholder`.
- Mention « Maquette KYW, certaines données sont illustratives » sur chaque page.

## Points ouverts
- Pages formules / histoire / réservation / salle : vues par script, pas de planche.
- `gabarits/UTILISATION.md` (ardoise -> terrasses-du-prince) à mettre à jour par la session mère.
