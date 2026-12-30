# Revue raw-skills · Monepi Boulangerie · passe 2

Verdict : **PUBLIABLE** (0 F0, 0 F1, 3 F2, 6 F3)

Lecture en une ligne de l'idée du site : le four à bois sert de cadre à tout (bouches en arc, rangs de briques, prix sur pelle), sur une palette suie, farine et brique.

Base : QA-revue2 (build OK) et ses planches accueil et carte ; mesures maison sur les 5 pages (dont le vrai `404.html`) à 11 largeurs de 320 à 1920 px, axe à 390, 768 et 1440. Résultat : 0 erreur console, 0 requête en échec, 14 liens internes et 0 mort, aucun débordement horizontal, un `h1` par page, `noindex`, mention et logo KYW partout, aucun texte caché en mouvement réduit ni sans JavaScript. La violation de contraste du pied relevée par le QA sur la « 404 » vient de la page brute du serveur, pas du site.

## Vérification de REVISION-1

| id | état | preuve |
|---|---|---|
| F1-1 navigation mobile | vérifié | 3 liens sur 3 visibles sur les 5 pages de 320 à 1920 px ; clic réel à 390 vers `/four-et-moulin/` ; index de la carte collé à l'en-tête (101,6 contre 101,7 px à 320 et 390) |
| F1-2 farines | vérifié | « pour toute la carte » et « Les mêmes farines » : 0 occurrence |
| F1-3 cramique | vérifié (reste F2-2) | ni nom ni prix sous la photo, « Cramique » absent de l'accueil |
| F1-4 titre sur la photo | vérifié | bord droit du titre avant la photo à 961, 1024, 1280, 1440, 1680 et 1920 px (437/512, 605/720, 976/1036) |
| F1-5 sacs de farine | vérifié | liste compacte en deux colonnes (planche accueil, `m-04`) |
| F1-6 gaufres | vérifié | aucune image `12-gaufres` dans la carte |
| F2-1 « Trois pains » | vérifié | trois produits, phrase coupée |
| F2-2 chapeau de la carte | vérifié | « Compositions, et poids quand ils sont connus » |
| F2-3 points de vente | vérifié | quatre adresses « à confirmer », Facebook réduit à un lien |
| F2-4 four | vérifié | voûte 75 cm, ovale, « four à arômes », chauffe de 3 h à 4 h, sans date de construction |

Aucune régression bloquante. 29 produits au dossier, tous présents sur la carte (deux noms ne diffèrent que par l'accent « É »).

## Scores /10

- Design : 7. Système cohérent, titre et photo ne se chevauchent plus ; héros mal cadré entre 641 et 960 px.
- Usabilité : 7. Navigation présente partout, appel à un geste ; en-tête translucide sur deux lignes au téléphone.
- Créativité : 7. Bouches de four, pelles à prix et voûte de la 404 sont propres à ce lieu.
- Contenu : 8. Faits conformes au dossier, incertitudes dites ; une photo de petits pains mal placée.
- Technique : 8. CLS 0, LCP mobile environ 1,0 s (QA-revue2) ; un contraste à 4,48:1.

## Findings

### F2

**F2-1 · Entre 641 et 960 px, le premier écran peut n'être qu'une photo.** `src/styles/site.css:276-283` (`.scene__bouche { width: 86%; max-height: none }`).
Preuve : captures à 960×640, 959×800 et 844×390 (téléphone en paysage) : photo de 760×798 px (668×701 à 844), `h1` à y=877 (781), bouton à y=1100. À 768×1024 le titre reste visible.
Correction : sous 60rem, borner la photo (`max-height: 55svh` avec `width: min(86%, 30rem)`, ou `aspect-ratio` plus large), puis vérifier à 844×390 et 960×640.

**F2-2 · La photo de trois petits pains aux raisins illustre « Trois pains sur la pelle ».** `src/pages/index.astro` (import `raisins`, ligne 9).
Preuve : `home-1440` et `home-390` : trois pièces aux raisins juste sous ce titre, à côté du blé complet, du pur épeautre et du petit épeautre. Le visiteur peut les prendre pour les trois pains listés.
Correction : mettre une photo de pains (`16-pains-ronds` ou `17-pains-rustiques`) ou retirer l'image.

**F2-3 · L'en-tête translucide laisse lire le contenu derrière la navigation.** `src/styles/site.css:46-47` (ex F3-1, plus visible depuis la seconde ligne mobile).
Preuve : planche accueil `m-04`, texte de la légende du four visible derrière le logo et « Appeler ». Après défilement, axe signale `color-contrast` (serious) sur le lien de la page courante : #ab3f29 sur #e6ddcd, 4,48:1 pour 4,5 (carte à 390, 768, 1440 ; four et infos à 390).
Correction : fond plein `var(--farine)` sur `.entete`.

### F3

- **F3-1** `<title>` de l'accueil à 71 caractères.
- **F3-2** Frise des dates à 1440 : « 1980 » et « 1996 » touchent leur filet, « 1990 » et « 1992 » sont décalés plus bas (`four-et-moulin`).
- **F3-3** Carte : « 35% » sans espace dans un nom de pain ; compositions restées brutes (« levain ou levure ; variantes… »).
- **F3-4** Deux apostrophes droites sur `/four-et-moulin/` (« L'Avenir », « l'ancienne »).
- **F3-5** Carte au téléphone : en-tête (102 px) et index collant (60 px) occupent 162 px, soit 20 % d'un écran de 800 px.
- **F3-6** `/infos/` : adresse répétée trois fois, plan quadrillé surtout décoratif.

## Ce qui est bien (à ne pas casser)

1. Le vocabulaire du four tient sur les 5 pages.
2. La carte est complète, lisible, avec un index collant utilisable au téléphone.
3. Les données incertaines sont dites « à confirmer » ; seul le vendredi est affirmé.

## Hypothèses

- Survols et transitions jugés sur les planches du QA, non rejoués.
- F2-1 n'avait pas été relevé en passe 1 ; la règle CSS en cause ne figure pas parmi les changements de REVISION-1.
