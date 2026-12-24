# RAPPORT : arcis-avocats, variante portfolio (avocat-v2, 24/12/2026)

## Site
Gabarit d15 adapté (choix argumenté dans DESIGN.md), 8 pages, dans `dist/arcis-avocats/portfolio/`.

## QA
- Captures : accueil, matières et 404 par l'agent « captures » ; avocates, contact, mentions, publications et
  rendez-vous capturées à 390 et 1440 en phase 3 (aucune erreur console, aucun débordement).
- axe (accueil, matières, 404) : 0 violation ; audit : 0 FAIL, 5 WARN.
- WARN laissés : phrases répétées légitimes (aide juridique de chaque avocate, adresse dans les Mentions) ; tirets des
  publications (intervalles de pages et titres d'ouvrages recopiés) ; robots.txt et sitemap non reconnus sous `base`.
- Corrigé en phase 3 : liens avocate de la page Matières sans affordance (soulignés, trait épaissi au survol) ;
  deux-points rejetés en début de ligne possible (insécables dans Mentions et la légende de la photo).

## Contrôle métier
Aucune ALERTE. Liens code de déontologie et aide juridique en 200, polices tierces 0. Lignes §9 jugées permises :
titre de spécialiste (site du cabinet et annuaire, noté au dossier), diplôme « finalité spécialisée », titre
d'ouvrage « Expertise ».

## Placeholders
Aucun contenu inventé ni illustratif. Seule la mention du pied KYW.

## Sections retirées ou réduites faute de matière
Pas de page honoraires (paragraphe général sur la page rendez-vous), pas de TVA ni d'assureur (non publiés),
fonction publique et pénal social listés sans avocate.

## Points ouverts (à vérifier avec le cabinet)
- Barreau : le site dit « Namur », l'annuaire « Namur-Dinant ».
- Matières préférentielles non affichées (donnees.json et dossier.md divergent).
