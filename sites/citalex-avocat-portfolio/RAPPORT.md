# RAPPORT · citalex-avocat · portfolio (avocat-v1, 24/12/2026)

## QA (21 pages, 1440 et 390)
- Build OK (21 pages). Audit du 24/12 (avant corrections de phase 3) : 0 FAIL, 31 WARN (phrases d'horaires répétées,
  titre long, sitemap non détecté sous base).
- Après corrections : axe 0 violation sur les 21 pages aux deux largeurs ; 0 erreur console ; 0 débordement ; un h1
  par page ; clics d'en-tête réels (accueil, matières, avocats, honoraires, contact) : 0 échec.
- Corrigé : second repère « contentinfo » (pied du cabinet devenu une région nommée), onglets § de la marge sous 24 px,
  titre de 71 signes, « ; » en début de ligne sur Mentions.
- WARN laissés : horaires répétés (pied commun), sitemap et robots sous `base`.

## Contrôle déontologique (§ 9, sur dist)
- « garanti » (6) : « sans pouvoir garantir le résultat » (mots du cabinet) et intitulé « Garanties » ;
  « expert » (1) : intitulé « Expertise et évaluation de dommages » ; « 10 % » (2) : frais publié ;
  « 2029% », « 205000% » : encodage d'URL ou de style, pas du texte.
- noindex et mention maquette sur toutes les pages ; aucun contenu illustratif, aucun reste du gabarit.

## Placeholders
Aucun.

## Sections retirées, faits non trouvés
- Aucun e-mail publié (pas de mailto, la fiche ne transmet rien) ; TVA omise (numéro du site erroné) ; aide juridique
  non mentionnée par le cabinet ; « Coût » retiré des mandats judiciaires.

## Points ouverts
- Lien déontologie vers la racine `avocats.be` : adresse exacte du code non vérifiée.
- Matières par avocate reprises de l'annuaire ; à confirmer avec le cabinet avant mise en ligne réelle.
