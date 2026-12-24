# Rapport · avocat-boudry · portfolio (avocat-v1, construction)

Gabarit : avocats-d06 (matrice et adéquation dans `DESIGN.md`). 12 pages, build OK.

## QA (phase 3, 23/12/2026)
- Audit : 0 FAIL, 7 WARN (horaires et onglets « § » répétés, voulus ; pas de robots.txt ni de sitemap détecté par l'audit sur le site servi).
- Toutes les pages à 1440 et 390 (mouvement réduit) : aucun débordement, aucune erreur console, aucun lien interne cassé, mention maquette présente.
- Captures et audit de l'accueil (`QA-build.md`) : CLS 0, LCP mobile 1,1 s, axe 0, mouvement réduit sans texte caché.
- Corrigé : « Sur rendez-vous, rendez-vous le samedi proposés. » devient « Sur rendez-vous, y compris le samedi. » ;
  lignes de registre sans détail (formation, matières sur la fiche) cassées sur une colonne étroite, maintenant pleine largeur.
- Non corrigé, hors site : la violation de contraste axe relevée sur « 404 » vient de la 404 racine de `dist/` (pied KYW sur
  fond #fbfaf8, 4,36:1), servie par le serveur local pour une URL inconnue ; `404.html` du site n'est pas concernée.

## Contrôle déontologique (grep § 9 sur dist/)
Occurrences lues, toutes justifiées : « expertise(s) » (débours, descentes sur les lieux), « garantie » (locative, décennale),
« succès » (honoraire complémentaire publié dans les conditions du cabinet).

## Placeholders
Aucun contenu illustratif : seule la mention du pied KYW l'est.

## Points ouverts
- Honoraire complémentaire et barème affichés tels que publiés par le cabinet : à confirmer par la revue déontologique.
- Aide juridique non mentionnée (rien dans le dossier qui la propose).
- Formulaire : prépare un e-mail, aucun envoi par le site.

## Révision 1 (23/12/2026) : à confirmer auprès du cabinet

- Barème de l'honoraire complémentaire : la page des conditions générales affiche un maximum cumulé de 4 050 € à 30 000 €, alors que 600 € + 15 % de 27 000 € donnent 4 650 €. Les totaux cumulés ne sont donc pas publiés sur le site ; seule la règle des tranches cumulées l'est.
