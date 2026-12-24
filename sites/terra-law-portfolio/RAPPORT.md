# Rapport : Terra Law, variante portfolio (24/12/2026)

## Livré
Gabarit avocats-d07 adapté : 27 pages et 404 dans `dist/terra-law/portfolio/`. Choix, sections et adéquation : `DESIGN.md`.

## QA (phase 3)
- Les 28 pages capturées à 390 et 1440 : 0 erreur console, 0 image cassée, pas de débordement, pas de texte sous 17 px,
  pied KYW présent.
- Accueil à 320, 360, 390, 1000 et 1280 : nom, téléphone et adresse au premier écran.
- En-tête : clics réels à 1440 sur 5 pages, tous les liens aboutissent ; mention maquette visible en bas.
- Formulaire : `mailto:` composé lu dans le navigateur avec « Zoé & fils » (accents et « & » encodés).
- Audit (phase captures) : 0 FAIL, 36 WARN (sitemap/robots sous base, coordonnées répétées) ; axe 0 sérieux.
- Contrôle métier : aucune ALERTE ; code de déontologie (200) sur 28 pages ; 0 police tierce. Les lignes §9
  « expertise » sont le sujet « Construction : expertise » publié par le cabinet.
- Couples avocat et matière : listes du site relues contre `donnees.json`, aucun écart relevé.
- Correction : sur la page Mentions, les titres « Les avocats » et « Vie privée » collaient au bloc précédent.

## Placeholders
Aucun. Seule la mention du pied KYW est illustrative.

## Sections absentes faute de matière
Pas de tarifs (non publiés : page Honoraires réduite au cadre général), pas d'horaires, pas d'assureur RC,
ni téléphone ni e-mail pour Lucas Conroux.

## Points ouverts
- Loïc Anciaux de Faveaux : le bloc matières de sa fiche contredit sa biographie et l'annuaire (à vérifier).
- Forme juridique et rattachement de l'avocat groupé à confirmer.
- Numéro BCE de Loïc Anciaux et des collaborateurs non recherché : absents des Mentions.
