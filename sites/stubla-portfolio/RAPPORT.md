# RAPPORT : stubla portfolio (gabarit avocats-d09)

## QA (phase 3, 25/12/2026)
- Build : 19 pages (18 et la 404), vert.
- Audit (phase de captures, avant les corrections CSS de cette passe) : 0 FAIL, 8 WARN. Accueil, Patrimoine et 404 : 0 erreur console, axe 0, CLS 0, pas de débordement.
- Captures de cette passe (1440 et 390, les 16 pages non prises par le crawl) : aucune erreur console ni requête en échec, pas de débordement horizontal, pas de texte sous 17 px ni resté caché, un h1 par page.
- Corrigé : au téléphone, le fond du formulaire recouvrait le titre « Écrire au cabinet » (pages Patrimoine et Entreprise) ; intertitres collés au texte sur la page Mentions.
- Contrôle métier relancé après build : liens avocats.be en 200, code de déontologie lié sur 19 pages, 0 police tierce, protection des données présente, pied KYW à 17 px.

## Contrôle déontologique
- ALERTE « préférentiel » non avérée : terme employé par l'annuaire pour Me Stubla (dossier.md), pas utilisé pour Me Urbain.
- Grep § 9 justifié : « experts-comptables » (titre d'une conférence), « expert agréé » et « expert-conseil » (mots du cabinet), « en cas de succès » (honoraire de résultat en complément de l'honoraire de base, même bloc).
- Aide juridique : Me Urbain seule. Aucun montant en euros.

## Placeholders
- Aucun. Seule mention illustrative : celle du pied KYW.

## Sections retirées ou non reprises
- Voir DESIGN.md. Non repris : « spécialisé », intérêt de 10 % l'an, TVA sur débours, page de recrutement.

## Points ouverts
- WARN audit : méta description longue sur 5 pages matière (texte du cabinet non tronqué), un titre de 88 caractères (« Régularisation fiscale… »), pas de robots.txt (maquette en noindex).
- À vérifier avec le cabinet : libellé « Barreau de Namur-Dinant » (repris de l'annuaire).
- `data/avocats/UTILISATION-gabarits.md` : ligne ajoutée, fichier partagé laissé non commité.
