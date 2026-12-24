# Revue awwwards · Jean Boudry Avocats · passe 1

Verdict : **A_CORRIGER** (0 F0, 3 F1, 6 F2, 4 F3)

Lecture de l'idée (avant DESIGN.md) : un cabinet présenté comme un plan de bornage, avec quatre parcelles (les matières), des bornes orange et des limites qui se tracent ; « Bouge, au 56 » en pied.

## Scores /10
- **Design : 7.** Système typographique et plan à parcelles inégales cohérents (accueil et 404 à 1440). Les pages cabinet, honoraires et mentions se réduisent à titre à gauche et tableaux à droite.
- **Usabilité : 7.** Téléphone dès le premier écran, 24 liens testés, 0 mort. L'adresse manque au premier écran mobile et la page Honoraires est très longue sans sommaire.
- **Créativité : 7.** Le plan vient de la matière principale (urbanisme, bornage) et sert de navigation. Il disparaît des pages cabinet, honoraires et rendez-vous (limites seulement).
- **Contenu : 6.** Texte propre au cabinet et sourcé, mais barème tronqué, article 13 coupé et tableau des juridictions répété.
- **Technique : 8.** Axe 0 violation et 0 débordement (7 pages × 1440, 1024, 768, 390, 320, `404.html` compris), 0 erreur console, LCP mobile 888 ms, CLS ≤ 0,001, lisible sans JS et en mouvement réduit.

## Déontologie
Grep du § 9 sur `dist/` : « garantie » (locative, décennale), « expertise » (acte d'expertise), « succès » (honoraire complémentaire, en plus de la base), « gagner du temps et de l'argent » (phrase du cabinet, accueil.txt) et pourcentages du barème publié. Aucun avis, chiffre d'activité, superlatif, « spécialiste », cas client ni cliché. Formulaire `mailto:` avec mise en garde au-dessus du bouton. Mentions complètes (BCE, TVA, barreau, assurance, règles, RGPD). Mention KYW, logo et noindex présents. **Aucun F0.**

## Findings

### F1
1. **F1-bareme (T-faux)** · `src/data/site.ts:88`, `src/pages/honoraires.astro:36`. Le barème du cabinet est cumulatif par tranches (CGV art. 2 : colonnes « Total cumulé à 3.000 € : 300 / 600 € », « à 30.000 € : 1.650 / 4.050 € », « à 300.000 € : 11.775 / 36.450 € »). Le site supprime ces cumuls et ne dit pas que chaque taux porte sur sa tranche : un lecteur calcule 15 % de 30.000 € = 4.500 € au lieu de 4.050 €. **Correction** : reprendre les lignes « Total cumulé » et écrire que chaque pourcentage s'applique à la tranche.
2. **F1-aide-juridique** · `src/pages/honoraires.astro:54`. Seule la renonciation de l'article 13 est publiée. Le même article commence par : la loi offre à certaines personnes une aide juridique totalement ou partiellement gratuite, à demander au Bureau d'Aide Juridique (`fiche-legale.txt` / CGV art. 13). Tel quel, le visiteur lit un refus sans savoir ce qu'il abandonne ni où s'adresser. **Correction** : reprendre ces deux phrases avant la clause, sans montant ni seuil.
3. **F1-adresse-mobile** · `src/pages/index.astro` (hero). Capture 390 × 844 : on lit « Avocats à Bouge, Namur » et le téléphone, mais pas « Rue Georges Attout 56 », visible seulement en pied. La déontologie § 8 exige téléphone et adresse dès le premier écran mobile. **Correction** : ajouter l'adresse sous le sous-titre du hero.

### F2
4. **F2-barreau-accueil** · `src/pages/index.astro`. L'accueil, son `<title>` et sa description ne disent jamais « avocat au barreau de Namur » (présent sur cabinet et mentions seulement). **Correction** : « Jean Boudry, avocat au barreau de Namur » dans le hero, avec F1-3.
5. **F2-insecables** · toutes les pages : 0 U+00A0 ou U+202F dans le `dist/` (42 espaces sécables avant « : », « € », « % » sur honoraires). Visible sur la 404 à 390 et 1440 : la deuxième ligne commence par « : choisissez » (`src/pages/404.astro:10`). **Correction** : insécables avant `: ; ? ! % €` dans les pages et `site.ts`.
6. **F2-doublon** · `src/pages/index.astro:37` et `src/pages/cabinet.astro:31` : le tableau des 5 juridictions est identique, mot pour mot, sur les deux pages et occupe un tiers de l'accueil. **Correction** : une phrase sur l'accueil (ressort de la Cour d'appel de Liège, Brabant wallon, Hainaut) avec lien vers Le cabinet.
7. **F2-tarif-rdv** · page Rendez-vous, bloc « Coût » : 150 € TVAC avec ce qu'il couvre, mais sans rien sur la facturation de la suite ni lien vers Honoraires (les autres pages ont le lien). **Correction** : « Les autres prestations sont facturées selon les conditions générales » (fiche légale § 9) avec lien.
8. **F2-petits-textes** · `src/styles/site.css:75,124,49,137` : descriptions des parcelles et en-têtes de tableau à 14 px (175 caractères sur l'accueil à 1440), navigation et libellés du formulaire à 15 px à 390. La déontologie § 8 demande un corps ≥ 17 px. **Correction** : parcelles et libellés à 17 px, navigation à 17 px si les 4 liens tiennent à 320 (sinon sur deux rangs).
9. **F2-cibles** · Mentions à 390 : téléphone, deux e-mails et « Code de déontologie » font 21 px de haut ; liens du pied 42 px. **Correction** : `min-height: 44px` (`inline-flex`) sur ces liens.

### F3
10. `src/data/site.ts:54` : « Familles recomposées / Les questions propres aux familles recomposées » est tautologique. Garder le titre sans texte, ou le rattacher à Successions ou Enfants.
11. `src/pages/index.astro:22` : « Votre dossier reste le vôtre. » est un slogan absent des sources. Préférer « Vous suivez votre dossier. »
12. `src/pages/mentions.astro:25` : « Cette maquette n'envoie ni n'enregistre rien » ajoute une étiquette maquette hors pied (§ 1). Écrire « Le formulaire n'enregistre rien : il ouvre votre logiciel de messagerie. »
13. Honoraires : environ 5 800 px de haut à 1440, sans sommaire. Quatre ancres en tête (base, ordres de grandeur, complémentaire, frais) aideraient.

## Ce qui est bien (à ne pas casser)
1. Le plan de bornage : lisible, cliquable (parcelle vers `#famille`, titre bien placé), propre à ce cabinet, réutilisé sur la 404 et les Matières.
2. Matières et Honoraires détaillés avec les mots du cabinet, sans filler ni invention.
3. Socle propre : contrastes, clavier, sans JS, mouvement réduit, formulaire `mailto:` avec champs requis et mise en garde.

## Preuves et limites
- Planches de `QA-revue1.md` (accueil, matières). Sa « 404 » est celle de la racine du dépôt, pas du site.
- Cabinet, honoraires, rendez-vous, mentions et `404.html` : non couverts par le QA, mesurés et capturés par script maison (`.logs/rv1-boudry-mesure.log`, `.logs/rv1-boudry-mesure2.log`).
- Faux positifs écartés : « no sitemap » (`sitemap-index.xml` présent) et « Aller au contenu » au milieu des captures pleine page (lien fixe hors écran).
