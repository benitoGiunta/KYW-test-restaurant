# Revue portfolio · Cabinet d'avocats Humblet · passe 1

Verdict : **BLOQUANT** (2 F0, 1 F1, 6 F2, 5 F3)

Lecture en une ligne (avant DESIGN.md) : un dossier juridique annoté, à paragraphes « § », qui ouvre sur les honoraires et non sur le cabinet.

## Scores /10
- design : 6. Typographie, encre et bronze cohérents ; hero sans photo, puis longue colonne étroite à droite vide à moitié (`d-01-hero`, pleine page 1440 : 8 311 px).
- usabilité : 6. Appel et rendez-vous visibles d'emblée, mais les matières n'arrivent qu'à y = 3 659 px et chaque page passe par environ 2 s de transition.
- créativité : 6. Annotation au stylo et feuille qui tourne sont identifiables ; les notes en marge répètent surtout le corps.
- contenu : 5. Honoraires, équipe et accès bien repris ; H1 déformant la source, matière « Droit fiscal » non offerte, nombreuses redites.
- technique : 8. 0 erreur console, 43 liens internes sans 404, axe sans violation serious, CLS <= 0,024, LCP mobile 880 ms ; 9 px de débordement à 320.

## Findings

### F0 (bloquant)

**F0-1 · deontologie / T-faux · H1 et accroche tarifaire du hero** (`src/pages/index.astro:25-27`, `d-01-hero`)
- H1 : « Vos honoraires, établis avec vous au premier entretien ». La source (`honoraires.txt:37`, dossier « Matière à site » 9) dit que **la méthode de calcul** est établie au premier entretien, pas les honoraires. C'est un engagement que le cabinet n'a pas publié.
- En dessous, « 120 à 150 € » est entouré au stylo, en plus gros, sans « fixé pour chaque dossier selon sa complexité et sa spécificité ». C'est un tarif mis en accroche, que le § 2.7 de la déontologie écarte (tarif isolé), et que le dossier demande de reprendre « en entier ou pas du tout ».
- « Tarif horaire, forfait ou success fee en complément » se lit comme si le forfait était un complément.
- Correction : H1 qui présente le cabinet (avocats à Saint-Servais / Namur, matières) ; retirer le montant et le cercle du hero ; renvoyer par un lien vers « Honoraires et frais », où le bloc complet reste. Reprendre aussi title et description s'ils citent le tarif.

**F0-2 · deontologie / T-faux · « Droit fiscal » présenté comme matière de Me Humblet** (`src/data/site.ts:95` ; pages `avocats/` et `avocats/benedicte-humblet/`)
- Source (`equipe_benedicte-humblet.txt:30`) : « Formée dans un cabinet pluraliste […] et également dans un cabinet fiscaliste, elle **a abordé** de nombreuses matières […] en droit public, le droit fiscal ou encore le droit pénal ».
- C'est un parcours de formation. Le droit fiscal n'est ni sur la page expertises ni dans les matières de l'accueil. `donnees.json` le reprend à tort.
- Correction : retirer « Droit fiscal » de la liste (et de toute donnée structurée). Le droit pénal peut rester, c'est une matière du cabinet.

### F1 (majeur)

**F1-1 · Ordre de l'accueil incohérent, cabinet et matières relégués** (`src/pages/index.astro:15-64`)
- Ordre réel : § 3 (y = 69), § 3 honoraires complets (810), § 1 (2 539), § 2 matières (3 659), § 4, § 5, § 6, § 7. Le sommaire annonce 1 à 7 ; l'en-tête s'ouvre sur « § 3 ».
- Le visiteur lit environ 1 700 px de barème avant de savoir qui est au cabinet.
- Correction : ordre § 1, § 2, § 3, § 4…, avec un hero qui dit qui, où et quoi (se règle avec F0-1).

### F2 (mineur)

**F2-1 · Redites** (accueil, honoraires, rendez-vous)
- « En cas de litige, nous assurons votre défense… » figure en § 1 et en § 4.
- « La médiation est un mode amiable de résolution des conflits. » est dans le texte et dans la note de marge du § 4.
- La phrase sur la méthode de calcul revient dans la marge du hero et au § 3 ; sur `honoraires/`, dans le corps et en marge.
- « En présentiel par principe. » est une marge qui double le texte (`rendez-vous.astro:12`).
- Correction : une occurrence par page, supprimer les notes qui recopient.

**F2-2 · Phrases de maquettiste ou maladroites**
- « Les intitulés sont ceux du cabinet. » (`matieres/index.astro:14`) parle de la fabrication du site : supprimer.
- « Noémie Mura est juriste, elle n'est pas avocate. » (`avocats/index.astro:19`) répète « (non avocate) » juste à côté, sur un ton désobligeant : supprimer.
- « Alors, parlons-en. » (`honoraires.astro:10`) : supprimer.
- « Comment se compte un dossier » (`index.astro:38`) n'est pas du français courant : « Honoraires et frais ».
- « Un mot qui ne vous parle pas ? Le secrétariat vous oriente. » (`index.astro:64`) promet un service non publié tel quel : supprimer.

**F2-3 · Texte sous 17 px** (mesure à 390, 18 pages)
- 14,4 px : adresse du hero, libellés du formulaire, mention « Ce formulaire n'envoie rien », détails des matières, heures et adresses du pied, notes de marge.
- 12,5 px : légendes des photos.
- Correction : 17 px pour le texte utile (déontologie § 8, public âgé ou stressé).

**F2-4 · Transition entre pages trop longue** (`src/motion/feuille.ts:29-34`, `src/engine/transition.ts:15-17`)
- Au clic sur « Honoraires », la feuille couvre encore l'écran à 2,07 s et a disparu à 2,22 s. `d-90-transition-b` et `-c` montrent une page blanche avec un titre.
- Correction : viser 0,8 s au total (0,35 s par mouvement).

**F2-5 · Débordement de 9 px à 320 px sur `avocats/`**
- Après défilement, `scrollWidth` = 329 ; « Rendez-vous » finit à 318 px, sans marge droite. Le folio d'en-tête passe à « § 1.1 » (déduit : au chargement la largeur est de 320).
- Correction : folio en `min-width: 0` ou masqué sous 360 px.

**F2-6 · Photo d'équipe sous-exploitée**
- La meilleure image du cabinet n'apparaît qu'au § 1 (environ 470 px de large sur 1440, y > 2 500). Le premier écran est purement textuel et tarifaire.
- Correction : la placer dans le hero ou juste après (image 2000 × 778 disponible).

### F3 (finition)
- **F3-1** : sur l'accueil, `points.slice(0, 3)` (`index.astro:60`) coupe les listes sans le signaler (« Successions » disparaît du droit de la famille).
- **F3-2** : axe `landmark-no-duplicate-contentinfo` (moderate) sur les 18 pages (pied du site + pied KYW).
- **F3-3** : « code de déontologie publié par AVOCATS.BE » pointe vers l'accueil `https://avocats.be/`, pas vers le code.
- **F3-4** : « avocats » en or fin dans le logo d'en-tête est illisible à cette taille ; au téléphone le logo disparaît au profit de « Humblet » seul.
- **F3-5** : mini-sommaire « § 1 à § 7 » sans intitulés, répété à chaque section (audit : phrase répétée 7 fois).

## Contrôles passés
- Build OK (18 pages), 0 erreur console, 0 requête en échec, 0 lien interne mort.
- 0 débordement à 1440 et 390 ; reduced motion et sans JS : hero entièrement visible.
- `noindex`, mention KYW et logo présents ; page Mentions avec BCE et barreau.
- Formulaire avec mise en garde, sans envoi ; menu « Sommaire » ouvert au clic ; erreurs « à compléter » affichées.
- Grep § 9 : « réussite » (success fee), « expert » (débours) et « 21 % » (TVA) légitimes.
- Barème des frais, horaires, adresses, stationnement, dates de serment : conformes au dossier.

## Ce qui est bien
1. Le bloc § 3 : méthodes, barème complet, TVA, rappel du pacte interdit, lisible en tableau.
2. Rendez-vous concret : téléphone, e-mail, deux agendas MeetLaw annoncés comme externes, stationnement précis.
3. Formulaire honnête (mise en garde en gras, « n'envoie rien ») et photos originales du cabinet sans cliché.
