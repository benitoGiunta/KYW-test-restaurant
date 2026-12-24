# Rapport · gilson-avocat · portfolio (gabarit avocats-d13), 24/12/2026

## QA
- Build vert : 15 pages, `dist/gilson-avocat/portfolio/`.
- Captures (agent « captures ») : accueil, Avocats, 404 ; 0 erreur console, 0 requête en échec, axe 0 violation,
  CLS <= 0,03, pas de débordement. Audit : 0 FAIL, 13 WARN.
- Les 12 autres pages capturées à 1440 et 390 : aucun débordement, aucune erreur console.
- Contrôle métier après correction : aucune ALERTE, lien du code et aide juridique en 200, 0 police tierce.
  Les deux lignes « § 9 » sont un diplôme (« études spécialisées ») et « revenu garanti » (prestation sociale).

## Corrigé en phase 3
- Pied : la TVA BE 0848.532.640 (celle de Me Lambinet) se lisait comme celle du cabinet ; retirée du pied,
  conservée et attribuée dans les Mentions.
- Liens de matières des fiches avocats portés à 44 px de haut.
- « Me » ne se sépare plus du nom en fin de ligne.
- Méta-descriptions (accueil, matières) raccourcies ; titre de la page contrats raccourci.

## WARN laissés
- Phrases répétées (noms, titres et mention d'aide juridique répétés d'une fiche à l'autre).
- Sitemap et robots signalés par l'audit : les fichiers sont présents dans `dist/`.

## Sections retirées faute de matière
Barème, formulaire, horaires, assureur, page famille, FAQ.

## Placeholders
Aucun contenu illustratif hors la mention du pied KYW.

## Points ouverts
- « Spécialisation » de Me Lambinet dans l'annuaire : non affichée, à vérifier.
- Numéro de TVA : appartient à Me Lambinet, à confirmer avec le cabinet.
- Droit des biens sans avocat nommé, droit pénal sans texte, aucune photo de lieu.
- Justine Nienhaus et Raphaëlle Coomans non présentées (voir dossier).
