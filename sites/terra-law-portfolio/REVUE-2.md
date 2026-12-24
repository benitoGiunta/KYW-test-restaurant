# Revue portfolio · Terra Law · passe 2

Verdict : **A_CORRIGER** (F0 : 0, F1 : 1, F2 : 2, F3 : 6)

Lecture en une ligne de l'idée du site : une roue des sujets du cabinet ; on la tourne jusqu'à son problème et la carte donne les avocats de la matière avec leur numéro direct.

## Scores /10

- Design : 7,5. Aplats par famille et serif slab cohérents sur les captures 1440 et 390 ; la 4e famille passe seule à la ligne et les cartes voisines sont tranchées sur tablette.
- Usabilité : 7. La page défile au doigt de 844x390 à 1366x1024 ; au bureau, Précédent et Suivant sortent du premier écran et la consigne a disparu en mode liste.
- Créativité : 7,5. La roue reliée aux avocats et à `?sujet=` reste propre à ce cabinet.
- Contenu : 7,5. 43 couples avocat ↔ matière conformes à `donnees.json`, mais trois matières d'un avocat groupé sont présentées comme matières du cabinet (F1-1).
- Technique : 8,5. axe à 0 sur 31 pages x 1440, 390 et 320 px, 0 erreur console, 0 lien interne mort, 0 débordement, LCP mobile 1,0 à 1,1 s, CLS ≤ 0,003.

## Vérification des corrections de REVISION-1

| id passe 1 | résultat | mesure |
|---|---|---|
| F1-1 assurances hors construction | tient, avec régression (F2-1) | « Autres matières » sur la roue, `/matieres/` et la page |
| F1-2 roue sur tactile et paysage | tient, avec régression (F2-2) | liste à crans à 320 à 1366 tactile, 900x700, 1023x768, 1280x560 ; glissement vertical : page +317 à +338 px, compteur inchangé ; glissement horizontal : 1 → 2 (sauf 320x568, cran sous la ligne de flottaison) ; redimensionnement 1440 → 900 → 1440 correct |
| F1-3 chapô des actualités | tient | « Urbanisme, voiries, marchés publics : les articles du cabinet. » |
| F2-1 focus masqué | tient | Tab et Maj+Tab à 320, 390, 844x390, 900, 1440 sur 5 pages : aucun élément recouvert (seul signalement : la zone de texte de contact, plus haute que le bas de fenêtre à 900x700) |
| F2-2 trois matières ajoutées | fait comme annoncé, mais à défaire (F1-1) | roue à 51 entrées, `?matiere=droit-social` ne propose que Loïc Anciaux de Faveaux, `?sujet=` choisit le sujet |
| F3-3 texte des crans centré | tient | captures 834, 900, 390 |

## Contrôles de déontologie et de faits

- Grep du § 9 : seules occurrences « Construction : expertise » (intitulé publié) ; les « 205000% » et « 2056% » sont l'URL de la carte. Faux positifs.
- Contrôle métier (`QA-revue2.md`) : aucune ligne ALERTE ; les 7 extraits « §9 » sont ces « expertise », conformes ; liens avocats.be en 200 ; 0 police tierce.
- Couples (script sur `cabinet.json` contre `donnees.json`) : 43 contre 43, 0 écart.
- Tarifs : aucun montant.
- Mentions (script) : les 8 avocats, les BCE, 10 `tel:`, 10 `mailto:` présents.
- Formulaire : JS coupé, bouton désactivé, 0 requête, bloc `noscript` présent.
- Pied KYW, mention, `noindex`, un seul `h1`, `lang="fr"`, titres et descriptions uniques sur les 31 pages. `og.jpg` à jour.

## Findings

### F1-1 · Trois matières de l'avocat groupé présentées comme matières du cabinet
- Où : `src/data/cabinet.json:578`, `:593`, `:607` ; `src/pages/matieres/index.astro:6-7` ; `src/pages/index.astro:14`.
- Preuve : « Circulation routière », « Droit social » et « Droit des étrangers » figurent sous « Les matières du cabinet » (accueil, `m-03-scroll`), sur la roue et sur `/matieres/` (« Les matières pratiquées par Terra Law », « Aussi : assurances, circulation routière, droit social et droit des étrangers »). `donnees.json` porte pour chacune : « Matière de l'avocat groupé seulement : absente de la page Matières du cabinet. À présenter sur sa fiche, pas comme matière du cabinet. » Les textes `site-actuel/textes/fr_matieres.txt` et `fr.txt` ne les citent pas. La correction demandée en passe 1 (F2-2) était fausse sur ce point.
- Correction : retirer ces trois matières de la roue, de l'accueil, de `/matieres/`, de leurs pages, de la liste « Matière » du formulaire, de l'intro et de la méta ; les garder sur la fiche de Loïc Anciaux de Faveaux et sur `/avocats/`. « Droit des assurances » reste (présent à la page Matières du cabinet) ; le groupe peut alors s'appeler « Assurances ».

### F2-1 · La 4e famille passe à la ligne et pousse les boutons de la roue hors du premier écran (régression)
- Où : `.scene__familles` (`src/styles/base.css:197-198`), 4e entrée `autres` de `src/data/site.ts:39`.
- Preuve (mesure avec et sans le 4e bouton) : deux rangées à 1280, 1366, 1440, 1536 et 1920 px. Précédent et Suivant à y 765-816 pour 720, 781-832 pour 768, 889-940 pour 900, 1072-1124 pour 1080 ; sur une rangée ils seraient à 713-764, 729-780, 836-888, 1020-1071. À 1366x600 le sujet choisi est à 528-607 (475-554 sur une rangée).
- Correction : tenir les quatre boutons et la consigne sur une rangée (noms courts, ou consigne au-dessus sans marge ajoutée), puis revérifier à 1280x720, 1366x768 et 1440x900.

### F2-2 · La consigne a disparu en mode liste (régression)
- Où : `src/styles/base.css:131` annulé par `:199` (`.scene__consigne-etroit { display: none; }`, même spécificité, écrit après).
- Preuve : `.scene__consigne.innerText` vide à 390x844, 834x1112, 1023x768 et 1366x1024 : ni « Tournez la roue… » ni « Faites glisser jusqu'à votre sujet. », y compris pour les lecteurs d'écran ; dès 801 px le paragraphe vide décale la première rangée de boutons (capture 834x1112).
- Correction : placer le bloc de la liste à crans après la règle de la ligne 199, ou renforcer le sélecteur (`.scene .scene__consigne-etroit`).

### F3-1 · Cartes voisines tranchées sur tablette (régression)
- `src/styles/base.css:134` (`overflow-y: hidden`) : les voisines inclinées dépassent la liste de 16 à 33 px en haut et 10 à 26 px en bas (834, 1023, 1366 tactiles) et se réduisent à des traits coupés. Ajouter un `padding-block` suffisant, ou borner la largeur du cran (`flex-basis: min(82%, 32rem)`).

### F3-2 · Roue de bureau : voisins tronqués et moitié haute vide (reste de la passe 1)
- « devant le Con… » : texte de 975 à 1059 px pour 853 de boîte à 1440.

### F3-3 · Portraits alignés à gauche dans des cartes bien plus larges (reste)
- `src/styles/base.css`, cartes avocat, `/avocats/` et pages matière à 1440.

### F3-4 · Mentions : « Société de Gautier Beaujean » sans dénomination (reste)
- `src/data/site.ts:32`.

### F3-5 · Ponctuation des publications (reste)
- Fiche Beaujean : « « stop béton« , » ; fiche Baudoin : « Justice ? » , ».

### F3-6 · 320x568 : sujet choisi sous la ligne de flottaison (préexistant)
- Cran à y 639-687 pour 568 ; adresse et trois numéros restent visibles (bas à 469).

## Ce qui est bien (à ne pas casser)

1. La liste à crans sur tactile et paysage : la page défile au doigt, `?sujet=`, familles, boutons et redimensionnement à chaud fonctionnent.
2. Focus clavier jamais recouvert, sans JS et mouvement réduit lisibles, formulaire filtré par matière et muet sans JS.
3. Fidélité des couples avocat ↔ matière, Mentions complètes, aucune note de travail ni montant.

## Méthode

Captures et planches de `QA-revue2.md` (accueil, matières, 404 du site) ; mesures sur le `dist/` servi sur le port 5820 (31 pages x 3 largeurs, roue sur 17 fenêtres dont 7 tactiles, gestes, focus, formulaire), scripts dans le scratchpad préfixés `terra-law-portfolio-`. Hors périmètre : pied KYW partagé à 12 px.
