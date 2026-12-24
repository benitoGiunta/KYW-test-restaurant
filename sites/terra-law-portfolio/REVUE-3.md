# Revue portfolio · Terra Law · passe 3

Verdict : **PUBLIABLE** (F0 : 0, F1 : 0, F2 : 0, F3 : 9)

Lecture en une ligne de l'idée du site : une roue des sujets du cabinet ; on la tourne jusqu'à son problème et la carte donne les avocats de la matière avec leur numéro direct.

## Scores /10
- Design : 7,5. Aplats par famille et serif slab cohérents sur les captures 1440 et 390 ; les quatre familles tiennent sur une rangée dès 801 px.
- Usabilité : 8. Précédent et Suivant revenus à 713-764 (1280x720), 729-780 (1366x768), 836-888 (1440x900) ; consigne rétablie en liste à crans.
- Créativité : 7,5. La roue reliée aux avocats et à `?sujet=` reste propre à ce cabinet.
- Contenu : 8. 12 matières du cabinet, 40 couples avocat ↔ matière dans les deux sens, 0 écart avec `donnees.json`.
- Technique : 9. axe à 0 violation sur 28 pages x 1440, 390 et 320 px, 0 erreur console, 0 requête en échec, 1431 liens internes sans mort, 0 débordement, LCP mobile 1,0 à 1,1 s, CLS ≤ 0,003 (QA-revue3).

## Vérification des corrections de REVISION-2

| id passe 2 | résultat | mesure |
|---|---|---|
| F1-1 matières de l'avocat groupé | tient | « circulation » et « droit social » seulement sur `/avocats/` et la fiche Anciaux de Faveaux ; « droit des étrangers » idem (casse « Droit des étrangers ») ; 0 « Autres matières » ; roue « 1 / 48 » ; liste du formulaire à 13 options (12 + « Non précisée ») ; `?matiere=droit-social` ne présélectionne rien, `?sujet=droit-social` retombe sur 1 / 48 ; groupe « Assurances » |
| F2-1 quatre familles sur une rangée | tient | une rangée à 801, 834, 850, 900, 1023, 1024, 1100, 1280, 1366, 1440, 1536, 1920, sans bouton rogné ni chevauchement de la consigne ; deux rangées sous 801 px comme avant |
| F2-2 consigne en liste à crans | tient | « Faites glisser jusqu'à votre sujet. » présent à 320, 360, 390, 768, 800 (masqué visuellement), 801, 834, 900, 1023, 1366x1024 tactile |

Les clics sur les familles (1440 et 390) mènent à 21, 40 et 48 / 48, sans erreur.

## Contrôles de déontologie et de faits
- Grep du § 9 : « expertise » (intitulé publié « Construction : expertise ») et « 205000% », « 2056% » (URL de la carte). Faux positifs.
- Contrôle métier (`QA-revue3.md`) : aucune ligne ALERTE ; les 7 lignes « §9 » sont ces « expertise », jugées conformes. Liens avocats.be en 200, 0 police tierce.
- Couples : 40 sur les pages matière et 40 sur les fiches, 0 écart. « Droit des assurances » figure bien à la page Matières du cabinet (`fr_matieres.txt:63`).
- Mentions : 8 avocats, BCE, `tel:` et `mailto:` présents. Barreau « Namur-Dinant » conforme à l'annuaire (`dossier.md`).
- Tarifs : aucun montant. Formulaire : mise en garde visible, bouton désactivé sans JS.
- Sur 28 pages : mention, logo KYW, `noindex`, `lang="fr"`, un seul `h1`, titres uniques.
- Pages non couvertes par QA-revue3 : capturées en 1440 et 390 px, planches lues pour contact, avocats, mentions, honoraires, actualités, fiches Anciaux de Faveaux et Beaujean, matières assurances et construction.

## Findings (tous F3, aucun ne bloque)

### Restes de la passe 2, non traités (hors périmètre de la révision)
- **F3-1** Cartes voisines tranchées en liste à crans : `src/styles/base.css` (bloc `.scene` sous 1023 px ou tactile) ; capture 1366x1024 tactile et 1280x560, haut de « Recours contre le p… » coupé. Ajouter un `padding-block` ou borner le cran.
- **F3-2** Roue de bureau : « Recours contre le permis d'un tiers devant le Con… » tronqué à 1440x900.
- **F3-3** Portraits alignés à gauche dans des cartes plus larges : `/avocats/` 1440 et 390, pages matière à 390.
- **F3-4** Mentions : « Société de Gautier Beaujean » sans dénomination (`src/data/site.ts`, sociétés).
- **F3-5** Ponctuation des publications : fiche Beaujean « « stop béton« , », fiche Baudoin « Justice ? » ».
- **F3-6** 320x568 : sujet choisi et boutons sous la ligne de flottaison (Précédent à y 761).

### Nouveaux (préexistants, non signalés jusqu'ici)
- **F3-7** `src/data/cabinet.json:573` : « Défense devant le tribunal de police, indemnisation du dommage consécutif à un accident. » sur `/matieres/droit-des-assurances/`. La parenthèse source (bio d'Anciaux de Faveaux) porte sur « le droit des assurances et de la circulation routière au sens large », et la circulation routière n'est pas une matière du cabinet. Correction prudente : retirer ce chapô ou ne le laisser que sur la fiche.
- **F3-8** Écran bas (`max-height: 560px` et `min-width: 600px`, `base.css:308`) : consigne en `display: none` (844x390, 1280x560), donc absente aussi des lecteurs d'écran. La masquer visuellement comme sous 801 px.
- **F3-9** La 404 du site reprend la meta description de l'accueil (`404.html`).

## Ce qui est bien (à ne pas casser)
1. Une seule rangée de familles avec la consigne au bureau, liste à crans sur tactile.
2. Fidélité des couples avocat ↔ matière, matières de l'avocat groupé cantonnées à sa fiche et à `/avocats/`.
3. Mentions complètes, formulaire muet sans JS, aucune note de travail ni montant.

## Méthode
Captures et planches de `QA-revue3.md` (accueil, `/matieres/`, 404 du site), dist postérieur à `src/`. Mesures sur le `dist/` servi sur le port 5820 : 21 fenêtres pour la scène, axe sur 28 pages x 3 largeurs, familles, liens profonds, formulaire, couples et Mentions par script (scripts préfixés `terra-law-portfolio-` dans le scratchpad, journaux `.logs/terra-law-portfolio-*`). Serveur arrêté.
