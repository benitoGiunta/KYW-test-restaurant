# Rapport : BDS – Avocats, variante portfolio (gabarit avocats-d09)

## QA (phase 3, 24/12/2026)
- Build : 16 pages, sans erreur. Audit : 0 FAIL, 23 WARN (détail dans QA-build.md).
- WARN non corrigés : tirets (la dénomination « BDS – Avocats » du cabinet), phrases répétées (faits identiques entre
  fiches), robots/sitemap (absents sous `base` seulement ; présents dans dist/).
- axe 404 : contraste 4,36:1 du pied KYW non reproduit (couleur calculée #55646a, conforme) ; mesure probablement prise
  pendant une transition.
- Captures ciblées 1440 et 390 (accueil, avocats, contact, honoraires, mentions, formulaire, famille, entreprises,
  404) : aucun débordement, aucune image cassée, aucune erreur console.
- Corrigé : équipe de l'accueil (8e portrait seul sur sa ligne, grille à 8 colonnes) ; corps à 17 px minimum pour la
  mise en garde, le retour du formulaire, le bandeau téléphone et adresse et les textes de la couture.

## Contrôle déontologique (§ 9)
- Grep sur dist/ : seules occurrences « N % » = valeurs CSS et encodage d'URL, et « 21 % » (TVA, tarifs publiés par le
  cabinet). Aucun « spécialiste », « expert », avis ou promesse. Formulaire sans envoi, avec mise en garde.

## Placeholders
- Aucun contenu illustratif. Seule la mention du pied KYW.

## Faits absents et sections réduites
- Pas de texte propre aux matières chez le cabinet ; J.-L. David et V. Thirion sans barreau publié.
- « Consultation gratuite » et « expertise » non repris.

## Points ouverts
- Page Honoraires : le texte du cabinet évoque un pourcentage sur l'enjeu et une commission en cas de gain ; repris de
  son site, à faire confirmer par le cabinet au regard de l'art. 446ter du Code judiciaire.
- Retour arrière du navigateur : remonte en haut de page (moteur du gabarit).
