# Revue awwwards · Proesmans Avocats · passe 1

Verdict : **A_CORRIGER** (F0 : 0 · F1 : 3 · F2 : 4 · F3 : 5)

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : la phrase du cabinet, coupée par une marge bordeaux, oppose ce qui se passe « avant » (voir un avocat) et « après » (les ennuis).

## Scores /10

- Design 6 : accueil net et mémorable ; pages intérieures dont le premier écran est surtout du vide et un grand aplat bordeaux (planche bureau cabinet, honoraires, rendez-vous, mentions).
- Usabilité 6 : téléphone absent du premier écran des pages intérieures ; adresse tronquée dans le bloc de fin au téléphone.
- Créativité 7 : la coupure avant / après sort de la phrase du cabinet ; « Voir avant. » et la 404 forcent le jeu de mots jusqu'au non-sens.
- Contenu 5 : faits exacts et sourcés ; mandat répété cinq fois, titre de pied et 404 incompréhensibles.
- Technique 8 : 0 erreur console, 0 violation axe (7 pages à 390 et 1440), 178 liens internes et ancres sans lien mort, 0 débordement de 320 à 1440.

## Contrôles de déontologie et croisés (aucun F0)

- Grep § 9 sur `dist/` : seules occurrences `201%` et `205020%`, encodage de l'URL OpenStreetMap. Faux positifs.
- Contrôle métier (QA-revue1) : aucune ligne ALERTE, aucun montant ; liens `avocats.be/deontologie` et `aide-juridique` en 200 ; 0 police tierce.
- Couples avocat ↔ matière : les 8 matières affichées pour Jean Proesmans sont exactement `avocats[0].matieres` (5 préférentielles de l'annuaire, 3 de sa fiche). Les deux groupes du cabinet (entreprise, famille) ne sont rattachés à personne. Conforme.
- Tarifs : aucun montant ; la phrase du mandat est celle de la source.
- Mentions contre le § 7 : dénomination, avocat et barreau, BCE 0831.822.312, adresse, `tel:`, deux `mailto:`, Ordre, code, vie privée et APD présents. Assureur et TVA non publiés. Voir F3-1 pour la SRL. Aucun stockage navigateur dans `src/`.
- Formulaire : mise en garde au-dessus du bouton ; sans JS le bouton reste désactivé et le `<noscript>` donne téléphone et e-mail. Conforme.
- Aucun avis, chiffre argument, promesse, comparaison, « spécialiste », cas client ni note de travail. Mention KYW et `noindex` sur les 7 pages. Photos non recadrées (ratio affiché égal au ratio source), crédits présents.

## Findings

### F1-1 · Bloc adresse tronqué au repos au téléphone
- Fichiers : `src/styles/site.css:154` (`clip-path: inset(0 0 0 …)` sur `.talon__apres`), `site.css:24-26`, `src/motion/seuil.ts:58-59` et `:94`.
- Preuve (3 s d'arrêt à chaque position) : 404 à 390 px, 59 px de texte masqués (« s Cognassiers 1 / amur (Vedrin) ») ; 404 à 320 px, jusqu'à 122 px ; accueil à 390 px, 75 px à `scrollY` 3629 alors que le bloc est à l'écran (haut à 780 sur 844). Visible aussi sur `404-site/planche.png` (m-02 à m-04, « ue des Cognassiers 1 », « lentions légales »).
- Correction : sous le seuil mobile, ne plus rogner un bloc qui porte du texte. Faire entrer seulement le fond (pseudo-élément), ou supprimer l'effet sur `.talon__apres`. Vérifier aussi `.seuil__apres` et `.phrase__apres`, visés par la même règle.

### F1-2 · Téléphone (et nom du cabinet au téléphone) absents du premier écran des pages intérieures
- Fichiers : `src/layouts/Base.astro:56-63` (en-tête sans téléphone), `src/components/Entete.astro`.
- Preuve : mesure `elementFromPoint` à 320, 360, 390, 1024x700, 1280x720, 1366x768 et 1440x900 : aucun lien `tel:` visible sur matières, cabinet, honoraires et mentions, ni sur rendez-vous de 1024 à 1440 (à 1440x900, « 0497/38.34.85 » est coupé à mi-hauteur par le bas de l'écran). À 390 px, l'en-tête ne montre que le monogramme « JP ».
- Règle : déontologie § 8 (téléphone et adresse au premier écran mobile, parcours 1 « appeler »).
- Correction : placer le numéro (`tel:`, cible 44 px) dans l'en-tête ou dans la bande de chaque page intérieure, avec l'adresse ; la bande bordeaux vide s'y prête. Remonter le numéro de la page Rendez-vous au premier écran.

### F1-3 · Phrase de la 404 incompréhensible
- Fichier : `src/pages/404.astro:10-11`.
- Preuve : « Cette page n'existe pas. Revenez avant le mauvais lien, après » (`404-site/planche.png`, d-01 et m-01). Ce n'est pas du français.
- Correction : une phrase simple, par exemple « Cette page n'existe pas. » avec « Revenez à l'accueil. », sans forcer le couple avant / après.

### F2-1 · Titre « Voir avant. » sur les 7 pages
- Fichier : `src/layouts/Base.astro:79`.
- Preuve : h2 de fin de chaque page (`home/planche.png`, d-07 et m-06). Hors de l'accueil, l'expression ne veut rien dire et n'est pas une phrase du cabinet.
- Correction : un intitulé clair (« Prendre contact » ou « Nous joindre »).

### F2-2 · Bande bordeaux des pages intérieures : vide, redondante, adresse incomplète
- Fichiers : `src/pages/rendez-vous.astro:8`, `honoraires.astro:9`, `cabinet.astro:12`, `mentions.astro`, `src/styles/site.css:40-46`.
- Preuve : à 1440x900, un tiers de la largeur sur environ 540 px pour un ou deux mots ; « Honoraires » et « Vie privée » répètent le titre ; « Rue des Cognassiers / Vedrin » sans numéro ni code postal ; à 390 px, « Avocat associé / Jean Proesmans » précède immédiatement le h2 « Jean Proesmans ».
- Correction : y mettre une information utile (téléphone, adresse complète, voir F1-2) ou réduire la hauteur de l'en-tête de page.

### F2-3 · Le même contenu répété sur Honoraires
- Fichier : `src/pages/honoraires.astro:8-20` et `:39`.
- Preuve : chapo « La mission et le taux … dans un mandat », phrase source complète, « La mission », « Le taux », puis « La mission et les frais, écrits dans un mandat. » ; la phrase complète est aussi sur l'accueil.
- Correction : garder la phrase source et les deux aides au paiement ; supprimer la liste « La mission / Le taux » et la phrase de clôture.

### F2-4 · Sans JavaScript au téléphone, plus de navigation
- Fichiers : `src/styles/site.css:146-151`, `src/layouts/Base.astro:62`.
- Preuve : contexte JS coupé à 390 px, `header nav` masqué et bouton « Menu » visible mais inerte ; depuis une page intérieure, matières, cabinet et honoraires sont inaccessibles.
- Correction : ne masquer `.entete nav` et n'afficher `.entete__menu` que sous `.js`.

### F3-1 · SRL inscrite à la BCE absente des Mentions (à confirmer, ne rien inventer)
- `donnees.json` `mentions.bce` porte aussi 0835.333.316 (SRL « PROESMANS Jean - Avocat », assujettie TVA), absente du site actuel et de la base KYN. L'omission est défendable ; ajouter le point à `a_verifier` (qui est le prestataire : personne physique ou SRL ?).

### F3-2 · Décrochement entre les deux aplats bordeaux de la 404
- Preuve : 404 à 1440, bas de page : la bande du haut et celle du pied ne sont pas alignées (environ 46 px de décalage), une marche visible (`404-site/planche.png`, d-02 à d-07).
- Correction : même largeur au repos, ou séparer les deux blocs par un fond.

### F3-3 · Voix et texte « Médiation » des Matières
- « Confiez-nous vos impayés. Nous pratiquons … » (première personne) à côté de « Le cabinet assure … ». Le paragraphe Médiation, repris de la source, ne dit pas ce que fait le cabinet et critique la « machine judiciaire ». Harmoniser la voix ; raccourcir sans ajouter de fait (aucun agrément de médiateur).

### F3-4 · « Sans script » dans le `<noscript>`
- `src/pages/rendez-vous.astro:40` : jargon. Écrire « Vous pouvez aussi appeler le … ou écrire à … ».

### F3-5 · Cibles et survol
- Numéro du bloc de fin : 37 px de haut à 390 px (`.talon__tel`) ; « CC BY-ND 3.0 » : 22 px (lien en ligne) ; nom du cabinet en en-tête sans retour de survol. Porter `.talon__tel` à 44 px. Le texte à 12 px du pied KYW vient du paquet partagé : hors périmètre.

## Ce qui est bien (à ne pas casser)

1. Le premier écran de l'accueil : la phrase exacte du cabinet, « avant » immense, « après ! » dans la marge, avec adresse, téléphone et deux actions, de 320 à 1440.
2. L'honnêteté des données : un seul avocat, matières préférentielles séparées des autres, aide juridique formulée exactement, Mentions complètes, formulaire qui n'envoie rien.
3. La solidité : ancres après navigation à 80 px sous un en-tête de 76, focus jamais masqué en Maj+Tab, menu fermé par Échap, `og.png` à jour du hero.

## Hypothèses de la revue

Build non relancé (aucun fichier de `src/` plus récent que `dist/`). Contrôle métier repris de QA-revue1. Mesures par scripts du scratchpad (`proesmans-avocat-awwwards-rel*.mjs`), serveur sur 5486 arrêté.
