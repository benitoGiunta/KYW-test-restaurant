# Revue portfolio · Julien Buy, avocat fiscaliste · passe 3

Verdict : PUBLIABLE (0 F0, 0 F1, 0 F2, 7 F3)

Lecture en une ligne de l'idée du site : un dossier juridique en « § », annoté au stylo, qui dit qui est l'avocat, ce qu'il traite, ce que cela coûte et comment ouvrir un dossier.

Scores /10 :
- design 8 : les traits au stylo sortent entiers à 1440 et 390 (7 annotations de l'accueil, ovale de la 404, trait du rideau) ; portrait et titre bien hiérarchisés.
- usabilité 8 : lien « tel: » au premier écran des 19 pages à 1440, 390, 360 et 320 ; sans JS, bouton désactivé et URL inchangée.
- créativité 6 : le dossier annoté reste cohérent ; les pages intérieures sont uniformes.
- contenu 8 : faits inchangés depuis la passe 2 (seule différence : espaces insécables) ; redites et libellés F3 restants.
- technique 9 : 19 pages x 4 largeurs sans erreur console, requête en échec ni débordement ; axe 0 violation (1440 et 390) ; 64 liens relevés, 0 lien interne ou ancre mort.

Preuves : `QA-revue3.md`, planche de l'accueil, scripts ciblés sur `dist/` (port 4477, serveur arrêté).

## Corrections annoncées par REVISION-2

| id | résultat | preuve |
|---|---|---|
| F1-1 traits coupés | vérifié | `stroke-dasharray: none` sur les 112 traits mesurés (19 pages x 4 largeurs), tous découverts après défilement (`clip-path: inset(-100% -5%)`) ; captures à 1440 et 390, mouvement actif et réduit : soulignements et ovale de la 404 entiers ; rideau : trait entier, sans tiret, navigation aboutie ; après navigation interne et retour : traits visibles, 0 erreur ; sans JS : `clip-path: none` |
| F2-1 guillemet seul | vérifié | aucun nœud texte des 19 pages avec « ou » suivi d'une espace ordinaire |

## Contrôles de non-régression
- Déontologie § 9 : le grep ne remonte que « 21 % » et des séquences d'URL encodées ; mise en garde de confidentialité au-dessus du bouton des deux fiches (accueil, ouvrir-un-dossier).
- `noindex`, mention KYW et logo : 19 pages sur 19.

## Notes sur `QA-revue3.md` (pas des défauts du site)
- Violation `color-contrast` sur la « 404 » : c'est la page générique `dist/404.html` servie par `serve.mjs`. Le `404.html` du site passe axe, et `vercel.json` route vers lui.
- Deux `ERR_CONNECTION_REFUSED` sur l'accueil mobile : non reproduits (0 requête en échec sur 76 chargements) ; le logo cassé de la planche vient de là.
- Tirets signalés sur `/publications/` : ils figurent dans des titres d'ouvrages (ex. « Le droit fiscal en Belgique – Edition 2025 »).

## Findings restants (F3, non traités par choix en passe 2)
- **F3-1** : pages intérieures à 390, le premier écran montre « Appeler » mais pas toujours le numéro ni l'adresse en clair.
- **F3-2** : citation coupée sans « […] » après « traiter personnellement votre dossier. » (accueil, `/avocat/`).
- **F3-3** : « D'autres problèmes peuvent aussi être traités par Me Buy. » sert de description à « Bail, roulage, actionnaires ».
- **F3-4** : « TVA de 21 % en sus… » deux fois sur l'accueil et sur `/honoraires/`.
- **F3-5** : titre « Les honoraires, écrits d'avance », ambigu pour une facturation horaire ; préférer « Honoraires et frais ».
- **F3-6** : liens en bloc dans les phrases sous 900 px (CSS inchangé, non remesuré à l'œil).
- **F3-7** : « Contentieux fiscal » présélectionné dans la fiche.

## Ce qui est bien (à ne pas casser)
1. Déontologie tenue : ni avis, ni promesse, ni « spécialiste » ; aucun envoi par le site ; mentions complètes.
2. Premier écran : nom, métier, ville, adresse et téléphone ; portrait à côté du titre sur bureau.
3. Traits au stylo entiers et lisibles en mouvement, en mouvement réduit et sans JS.
