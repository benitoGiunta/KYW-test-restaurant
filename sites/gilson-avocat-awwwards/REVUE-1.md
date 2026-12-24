# Revue awwwards · Van de Laer, Gilson & Associés · passe 1

Verdict : BLOQUANT

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : un standard téléphonique, où le numéro des nouveaux clients ouvre la page et où chaque matière est reliée par un cordon à la ligne directe de l'avocat.

## Scores /10

- Design : 7. Numéro en très grand corps, palette vert profond et vermillon sans cliché du métier ; le premier rang du tableau se désaligne (F2-7).
- Usabilité : 7. Appeler est immédiat et les ancres tombent juste (top 0 à 1280 et 390) ; l'adresse est absente du premier écran (F1-1).
- Créativité : 7. Les cordons du tableau des matières portent une idée propre à ce cabinet (lignes directes), lisible aussi en mouvement réduit.
- Contenu : 6. Faits fidèles au site du cabinet, aucun montant ni avis ; un rattachement avocat et matière non prouvé (F0-1) et une phrase générale contredite par les fiches (F1-2).
- Technique : 9. Build déjà vert (QA), 0 erreur console, 0 violation axe sur 6 pages à 390 et 1440, 0 débordement de page de 320 à 1440, CLS 0.

## Findings

### F0 (bloquant)

**F0-1 · deontologie (§ 3 et § 9.2) · accueil, tableau des matières** (`src/pages/index.astro:41-60`, `src/data/site.ts:105-112`)
- Fait : Guillaume Van de Laer figure sous « Droit des contrats et droit commercial », sous-titre « contrats, bail, sociétés », sans précision.
- Source : sa fiche dit « droit pénal, droit des contrats, et droit du bail ». Ni le droit commercial ni les sociétés ne sont prouvés pour lui.
- La précision « droit des contrats, droit du bail » existe dans `site.ts` mais ne s'affiche que sur `/matieres/`.
- Preuve : capture `registre-1440.png` et texte du `dist/index.html`.
- Correction : afficher `precision` sous chaque nom dans le tableau de l'accueil (bureau et téléphone), ou scinder le rang. Vérifier aussi que « Chaque matière et les avocats qui la pratiquent » reste vrai.

### F1 (majeur)

**F1-1 · accessibilité (§ 8) · adresse absente du premier écran**
- Mesure : la première occurrence visible de « Hastedon » est à y = 5467 (320x640), 5046 (390x844), 4345 (1024x700), 4628 (1280x720) et 4754 (1366x768). Le téléphone y est à y ≤ 96.
- Correction : écrire « Place d'Hastedon 4/1, 5000 Namur » près du titre ou du numéro, puis remesurer à 320, 360, 390, 1024, 1280 et 1366.

**F1-2 · contenu (T-faux) · `/matieres/`, chapô**
- Phrase : « Chacun des membres de notre cabinet a développé des compétences particulières dans le cadre d'études complémentaires, d'activités de recherches scientifiques et/ou de charges d'enseignement. »
- La phrase vient du site du cabinet, mais les fiches publiées ne la soutiennent pas pour tous : Rita D'Ortona n'a qu'un master et aucune matière ; Clara Degueldre est diplômée de 2025, sans charge d'enseignement ni recherche publiée.
- Correction : retirer la phrase, ou la remplacer par la seule énumération des matières. Signaler `a_verifier`.

### F2 (mineur)

**F2-1 · tous les en-têtes** (`src/layouts/Base.astro:68`)
- « 0471/22.42.65 » apparaît sans libellé sur les 6 pages, alors que le site dit que ce numéro ne permet pas d'atteindre un dossier ouvert.
- Correction : libellé « Nouveaux clients », visible ou au moins dans le nom accessible, avec un repli à 320 px.

**F2-2 · hero de l'accueil**
- « un avocat vous répond » est sans condition. La source ajoute « Pendant les heures de bureau… en dehors, vous pouvez laisser un message ».
- Correction : « un avocat vous oriente », ou garder la condition.

**F2-3 · pied de page, « Dossier en cours : les lignes directes »**
- Le lien mène au haut de `/cabinet/` (11 625 px au téléphone), alors que le bloc `rendez-vous/#lignes` existe et que l'accueil y renvoie.
- Correction : pointer vers `rendez-vous/#lignes` (`Base.astro`).

**F2-4 · `/rendez-vous/`, Lignes directes**
- « Par e-mail, n'envoyez pas d'informations confidentielles » ne vient pas du cabinet et s'adresse, sous « Votre dossier est déjà ouvert », à des clients qui écrivent à leur propre avocat. Aucun formulaire ne l'impose.
- Correction : retirer, ou limiter explicitement à une première prise de contact.

**F2-5 · `/mentions/`**
- « chaque avocat exerce à titre personnel » est suivi de « Olivier Van de Laer exerce au sein de la SRL « Avocat Olivier VAN de LAER » ».
- Correction : « chaque avocat exerce pour son propre compte ou par sa société ». Signaler `a_verifier` le numéro BCE de la SRL, qui n'est pas dans les données.

**F2-6 · accueil, tableau : « Droit pénal » / « droit pénal »** (`site.ts:121`)
- Le sous-titre répète le titre.
- Correction : ne rien afficher sous ce titre. Ne pas inventer de sous-matières.

**F2-7 · accueil, tableau, rang « Droit social »** (`src/styles/site.css:77-83`)
- « travail et sécurité sociale » se trouve environ 90 px sous son titre, contre environ 10 px sur les autres rangs, à 1024 et 1440. La liste de 4 noms étire la première ligne de la grille.
- Preuve : `registre-1440.png`.
- Correction : grouper titre et sous-titre dans une même cellule.

**F2-8 · alt des portraits** (`src/components/Portrait.astro:11`)
- « Portrait de Olivier Van de Laer » doit être « Portrait d'Olivier Van de Laer » (élision).

**F2-9 · cibles à 390 px**
- Les liens de titre de matière du tableau font 37 px de haut (8 rangs), sous les 44 px demandés (`site.css:79`).

### F3 (finition)

- **F3-1** : apostrophe droite dans « Place d'Hastedon 4/1 » (pied, `/rendez-vous/`, `/mentions/`), typographique ailleurs (`site.ts:7`). Accorder aussi `plan` si la chaîne change.
- **F3-2** : `og.png` coupe « rendez-/vous » en fin de ligne.
- **F3-3** : à 900 px, la bande de portraits passe à 38 % par vignette (2274 px pour 830 px visibles) : 4 avocats sur 7 sont hors champ et les portraits sont très grands.

## Contrôle métier et contrôles croisés (§ 9)

- **Lignes « §9 » du contrôle métier** : toutes légitimes. « meilleurs délais » (phrase du cabinet), « revenu garanti aux personnes âgées » (nom d'une prestation), « études spécialisées » (diplôme). « 30 ans » du grep est le titre d'un ouvrage. Aucune ALERTE de montant, de formulaire, de police ou de lien.
- **Couples avocat et matière** : droit social (4), fiscal, pénal (2), roulage, fonction publique et règlement amiable concordent avec les fiches. Seul écart : F0-1.
- **Tarifs** : aucun montant publié. La base horaire et le mandat concordent avec l'accueil du cabinet ; « qui vous évite toute surprise financière » a bien été retiré.
- **Mentions (§ 7)** : les 7 avocats avec barreau, les 4 BCE disponibles, les 7 `tel:` et 7 `mailto:`, les 4 adresses, l'Ordre, le code (`avocats.be/deontologie`, 200) et le RGPD sont présents.
- **Barreau « Namur-Dinant »** : confirmé par l'annuaire AVOCATS.BE (vérifié en revue).
- **Aide juridique** : les cartes de l'annuaire portent la mention pour les quatre avocats cités (Lecrit, D'Ortona, G. Van de Laer, Degueldre) ; formulation conforme au § 6.

## À vérifier (hors site, rien à afficher)

- BCE de Rita D'Ortona, Guillaume Van de Laer et Clara Degueldre ; BCE de la SRL d'Olivier Van de Laer.
- Assureur RC (ETHIAS) : publié dans des fiches PDF de 2014 et 2017, omis du site. À confirmer par le cabinet (CDE art. III.74).
- Coordonnées divergentes de Guillaume Van de Laer (page contact et annuaire).

## Ce qui est bien (à ne pas casser)

1. Le premier écran : numéro géant, « Appeler le cabinet » et « Prendre rendez-vous » visibles à toutes les largeurs mesurées.
2. Le tableau des matières avec cordons et lignes directes, lisible au téléphone en tronc vertical et complet en mouvement réduit.
3. La sobriété déontologique : aucun montant, avis ni « spécialiste » ; « concordat judiciaire », « pratiques du commerce » et « les meilleurs spécialistes » ont été écartés.
