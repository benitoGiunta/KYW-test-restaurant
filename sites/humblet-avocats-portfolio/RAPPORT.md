# RAPPORT · humblet-avocats portfolio (24/12/2026)

Gabarit avocats-d06 (choix, sections retirées et hypothèses : DESIGN.md). 18 pages, build OK.

## QA (phase 3)
- Captures de l'accueil, des matières et de la 404 (QA-build.md) : 0 erreur console, 0 débordement, 0 texte caché, CLS <= 0,024.
- Corrigé : cibles « § 1 à § 7 » (24 px) et lien « X » du pied (44 px) ; contraste de la mention KYW (4,36:1 signalé par axe) ;
  saut de titre h1 -> h3 sur la page contact.
- Contrôle ciblé après correction : accueil, contact, matières, 404 (1440) ; clics réels de 5 liens de l'en-tête OK ; pied et logo KYW visibles.
  axe n'a pas été relancé.
- Audit : 0 FAIL, 13 WARN (horaires et une phrase répétés entre corps et pied, assumés ; robots.txt et sitemap non vus sous base).

## Déontologie (grep § 9 sur dist)
Occurrences justifiées : « prime de réussite » (success fee, mots du cabinet), « frais d'expert » (débours), « 21 % » (TVA,
tarifs publiés) ; le reste des « % » vient d'encodages d'URL. Aucune trace du cabinet d'exemple du gabarit (HEGER).

## Placeholders
Aucun. Seule mention illustrative : celle du pied KYW.

## Points ouverts
- gabarits/avocats-d06 (protégé) garde les défauts des traits troués et de l'espace « § 3.x » : à reporter.
- public/og.jpg : composition simple (logo et photo), jugée acceptable.
