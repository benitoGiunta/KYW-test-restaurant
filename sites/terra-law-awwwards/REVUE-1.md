# Revue awwwards · Terra Law · passe 1

Verdict : BLOQUANT (F0 : 3 · F1 : 3 · F2 : 2 · F3 : 6)

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : un trait orange de géomètre, avec sa borne, sépare les repères (adresse, lignes directes, avocats) du contenu, et les blocs viennent s'aligner contre lui : le droit de l'urbanisme et de l'immobilier lu comme un plan.

Scores /10 :
- Design : 7. Archivo large, trait continu et fond clair forment un système tenu et propre au cabinet (planches home et matières) ; grandes marges vides en bas des bandes au bureau.
- Usabilité : 4. Les lignes directes sont au premier écran de 320 à 1440 px, mais le clavier n'atteint pas l'essentiel de chaque page (F0-1).
- Créativité : 6,5. Signature cohérente (trait, borne, rideau, 404 « Hors alignement ») ; les pages intérieures sont des listes sobres.
- Contenu : 7,5. Mots du cabinet, rien d'illustratif ; deux libellés d'avocat non prouvés (F0-2, F0-3).
- Technique : 5. axe 0 violation, 0 erreur console, 0 lien interne mort, 5 liens d'actualités en 200 ; état initial des révélations et ancres sous l'en-tête défaillants.

Preuves : `.shots-terra-law-awwwards-revue1/` (planches de QA, `rev-planche.png`, `rev-first-320.png`, `rev-first-1024.png`, `rev-ancre.png`), journaux `.logs/terra-law-awwwards-revue1-{mesure,clavier,ancres}.log`.

## Findings

### F0

**F0-1 · accessibilité · Le contenu non encore révélé est absent du clavier et des lecteurs d'écran.**
- Fichiers : `src/styles/site.css:158-160` (`visibility: hidden`) et `src/motion/alignement.ts:37-38,166-168` (`autoAlpha`, révélation par ScrollTrigger seul).
- Preuve : Tab depuis le haut, sans molette, à 1440 et 390 px. Accueil : 12 arrêts (évitement, logo, nav, 3 numéros, 2 boutons, « Réalisé par », fin) ; 33 éléments interactifs sur 44 sont masqués au chargement, donc index des matières, 8 portraits, actualités et pied (mentions, déontologie) sont inaccessibles. Matières : 42 sur 66 masqués, fin après les avocats de la première matière. Cabinet : 41 sur 74. Rendez-vous à 1440 : le formulaire entier est sauté.
- Correction attendue : masquer l'état initial par `opacity: 0` seulement (GSAP `opacity` à la place de `autoAlpha`, CSS sans `visibility: hidden`) et jouer la bande sur `focusin` ; contrôle : Tab depuis le chargement atteint tous les liens et champs de chaque page, focus visible.

**F0-2 · deontologie · « Droit administratif et communal » attribué à Sophie Baudoin sans preuve pour « communal ».**
- Fichier : `src/data/site.ts:49` (matières) ; effets : fiche cabinet, page Matières (section « Droit administratif et communal »), décompte « 5 avocats » de l'accueil.
- Preuve : sa fiche source dit « urbanisme, de droit administratif, de droit de la construction et des marchés publics » ; le bloc « Spécialités de » liste Marchés publics, Droit immobilier, Droit de la construction, Urbanisme ; l'annuaire dit « Droit administratif ». Déontologie § 3 (v2), libellé composé.
- Correction attendue : « Droit administratif » sur sa fiche (sans lien vers la matière composée), la retirer des avocats de « Droit administratif et communal » (décompte : 4).

**F0-3 · deontologie · « matières préférentielles » prêtées à Nelson Gattucci sans mention à l'annuaire.**
- Fichier : `src/data/site.ts:58`.
- Preuve : fiche AVOCATS.BE relue le 24/12/2026 : « Accepte l'aide juridique », aucun bloc « Matière préférentielle » (`matieres_preferentielles_annuaire: []`). Le site du cabinet emploie l'expression, mais § 3 (v2) exige l'annuaire. Lucas Conroux (l. 54) est prouvé : ne pas le changer.
- Correction attendue : par exemple de tournure : « Il pratique notamment le droit de l'urbanisme et le droit administratif. » ; signaler `a_verifier`.

### F1

**F1-1 · Ancre d'une fiche avocat cachée sous l'en-tête collant (bureau).**
- Fichiers : `src/styles/site.css:29` (en-tête collant), aucun `scroll-margin-top` ; `src/motion/alignement.ts:68`.
- Preuve : `/cabinet/#sophie-baudoin` à 1440x900 : nom à y = 0 à 36, bas de l'en-tête à 69. Même position (cible à top 0) par clic depuis l'accueil et vers une section de matière. C'est le parcours « matière → avocat ».
- Correction attendue : `scroll-margin-top` (hauteur d'en-tête + marge) sur `.fiche` et `section[id]`, repris par le défilement Lenis (`offset`) ; contrôle par clic inter-pages et URL directe.

**F1-2 · Si le script ne se charge pas, le site reste blanc.**
- Fichiers : `src/layouts/Base.astro:45` (classe `motion` posée en ligne) et `src/styles/site.css:158-160`.
- Preuve : bundles `_astro/*.js` bloqués, 390 px : 0 lien visible sur 31 dans `main` après 6 s (JS coupé : 31 sur 31).
- Correction attendue : retirer `motion` si le moteur n'a pas démarré après quelques secondes (minuterie dans le script en ligne, annulée par le module).

**F1-3 · Mentions : dénomination « Société de Gautier Beaujean » qui n'existe pas.**
- Fichier : `src/data/site.ts:21`.
- Preuve : la fiche AVOCATS.BE donne « SRL Gautier BEAUJEAN » (même adresse) ; § 7 demande dénomination et forme.
- Correction attendue : « Gautier Beaujean, SRL » (BCE 0766.942.574 inchangé).

### F2

**F2-1 · Espaces insécables absentes avant « : », « ; » et « ? ».**
- Preuve : à 390 px, ligne commençant par « : français. » sur la fiche Conroux (`rev-planche.png`) ; espaces ordinaires dans le `dist` (accueil 3, matières 3, cabinet 8, rendez-vous 2, mentions 1).
- Correction attendue : U+00A0 (dans des expressions, cf. `compressHTML`), titres d'actualités compris.

**F2-2 · Droit social, circulation routière et droit des étrangers introuvables depuis « Trouver ma matière ».**
- Fichiers : `src/pages/index.astro:34`, `src/pages/matieres.astro:12,27-33`.
- Preuve : ni dans l'index de l'accueil ni dans le sommaire des matières ; seule la section « Autres matières de Me Loïc Anciaux de Faveaux », tout en bas, les porte.
- Correction attendue : une entrée « Autres matières » (les trois noms) dans le sommaire et sous l'index de l'accueil, avec ancre.

### F3

- F3-1 : 404 à 390 px, la borne recouvre le « H » et le titre décalé mord le trait (planche `404-site`, `src/pages/404.astro:9`) : réduire le décalage au téléphone.
- F3-2 : « Langue : français. » répété sur les 8 fiches (`cabinet.astro:30`) : une seule fois en tête de page.
- F3-3 : Mentions, « Terra Law, SRL » et son numéro figurent deux fois (paragraphe TVA puis liste).
- F3-4 : à 1024 px, l'adresse du hero colle à « Me Julien Bouillard » sans intervalle (`rev-first-1024.png`).
- F3-5 : rendez-vous, « elle est gratuite ou partiellement gratuite » a un antécédent flou : « cette aide est gratuite… ».
- F3-6 : clic sur le sommaire des matières, titre à 4 px sous l'en-tête (`rev-ancre.png`) : réglé par F1-1.

## Contrôles métier (jugements)

- Contrôle métier : aucune ligne ALERTE. La ligne « §9 … Expertise » est une situation listée par le cabinet (droit de la construction) : conforme. Grep § 9 sur `dist/` : seule cette occurrence.
- Couples avocat ↔ matière comparés aux blocs des 8 fiches et aux bios : un écart (F0-2). Droit locatif de J. Bouillard prouvé par « contentieux locatif » ; matières de L. Anciaux tirées de sa bio (bloc contradictoire écarté).
- Tarifs : aucun montant, pas de page Honoraires ; paragraphe général conforme au § 5.
- Mentions contre § 7 : 4 numéros BCE, 8 avocats et barreau, adresse, TVA, lignes `tel:` et `mailto:`, ordres, lien `https://avocats.be/deontologie`, vie privée : présents ; aucun stockage navigateur dans le bundle. Écart : F1-3. BCE de L. Anciaux et des collaborateurs non recherché (`a_verifier`, pas à inventer).
- Formulaire : mise en garde présente ; JS coupé, rien ne part ; « Zoé & fils » passe intact dans le `mailto:` ; bouton actif après navigation cliente.
- Photos : toutes conformes à `usage_conseille` (05 écartée). Aide juridique : six avocats, conforme à l'annuaire. Mention KYW, logo et `noindex` présents.

## Faux positifs écartés

- Débordements de 4 à 44 px relevés juste après chargement : décalage initial des blocs avant révélation (0 en mouvement réduit).
- « Aller au contenu » au milieu des captures pleine page : artefact de capture.

## Ce qui est bien (à ne pas casser)

1. Lignes directes des trois associés et adresse au premier écran à 320, 360, 390, 1024 et 1440 px, `tel:` partout.
2. Le trait et la borne : une signature simple, liée au métier, sans cliché juridique, reprise sur toutes les pages, la transition et la 404.
3. Contenu strictement tiré du cabinet : matières et situations mot pour mot, vrais portraits, « spécialisés » non repris, formulaire honnête.
