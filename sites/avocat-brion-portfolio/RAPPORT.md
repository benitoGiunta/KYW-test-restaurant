# Rapport : portfolio Yvon Brion (gabarit avocats-d13), QA du 24/12/2026

## QA
- Build : 17 pages, exit 0, `dist/avocat-brion/portfolio/`.
- Captures et audit (voir `QA-build.md`) : 0 FAIL ; WARN robots.txt et sitemap à la racine servie (faux positifs sous `base`, les fichiers du site existent dans son dossier). 0 erreur console, 0 requête en échec, 0 débordement, CLS <= 0,021.
- La « 404 » capturée (contraste axe 4,36:1, texte « restaurants ») est la 404 racine servie par `serve.mjs`, pas celle du cabinet ; `404.html` du site vérifié à part.
- Contrôle ciblé 1440 et 390 (mouvement réduit) : 404, contact, honoraires, mentions, rendez-vous, pénal, divorce, recouvrement : 0 débordement, 0 erreur console, pied KYW présent. Photo de Namur et logo KYW visibles après défilement (vides en capture pleine page : chargement différé).
- En-tête : 20 clics réels réussis en 1440 (accueil, avocat, contact, rendez-vous).
- Corrigé : page avocat, l'introduction « Déontologie » touchait le titre « Indépendance » (`.lecture + .duo`).

## Déontologie
Grep § 9 : seules occurrences = encodage d'URL (`%20`...) du lien cartographique de contact. Aucun contenu illustratif hors mention du pied KYW. Formulaire sans envoi (prépare un e-mail), mise en garde présente.

## Placeholders
Aucun.

## Sections retirées faute de matière
Détail et justification dans `DESIGN.md` (pas d'horaires, pas de montants d'honoraires, pas de JSON-LD d'horaires ni de géolocalisation).

## Points ouverts
- Adresse BCE (Chaussée de Charleroi 63/002) à confirmer par le cabinet.
- Phrases générales des matières sans texte du cabinet et les deux voies du divorce : à relire en revue.
- Photo de Namur reprise du site du cabinet : auteur et licence inconnus, à vérifier avant mise en ligne réelle.
