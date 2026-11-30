# Revue portfolio · Côté Meuse · passe 2
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site : un restaurant sur un bateau traité comme une marée (jauge de niveau fixe liée au défilement, ondes entre sections, frise horaire « au fil de l'eau »), crème, brun et gris-bleu fluvial, sur la photo du quai. Idée inchangée depuis la passe 1, toujours tenue.

Base de preuves : build et dist du 30/11 18:47, postérieurs à `src/` (`find -newer` vide) ; QA-revue2 et ses captures (18:53) postérieures au dist, réutilisées (3 pages sur 8, sa « 404 » brute n'est pas lue). Serveur propre port 4887 (PID 12107, arrêté). Script maison (axe-core de node_modules complet après défilement, console, requêtes, débordement, balises, 8 pages x 1440 et 390 px) ; script de contraste sur pixels de l'en-tête (texte masqué, canvas 1x1) ; captures vues : home, bateau, terrasse en haut 1440 ; planche mobile home/bateau/terrasse ; galerie terrasse ; salle du bateau ; photo du ponton sur La maison ; réservation et 404 en haut ; QA d-01-hero. Non vues : carte, groupes et La maison en entier, captures mobiles hors haut de page, clavier et reduced-motion (non rejoués).

## Scores /10
- Design 7 : héros bateau et terrasse désormais lisibles (en-tête blanc sur dégradé, contraste mesuré 4,9 à 6,2), mais l'en-tête de la home est devenu illisible et la galerie terrasse garde un trou.
- Usabilité 6 : navigation de la home quasi invisible (contraste 1,2 à 2,0 sur les sous-étiquettes, 1,6 sur le mobile), le reste est net (barre Réserver/Appeler, 0 débordement).
- Créativité 7 : inchangée (jauge, frise, plan) ; gabarit eyebrow + titre et numéros toujours présents.
- Contenu 7 : les 4 inventions et le GPS retirés (grep du dist : 0 occurrence) ; restent répétitions entre pages et une photo à horaires incrustés sur La maison.
- Technique 8 : 0 erreur console, 0 requête en échec, 0 violation axe (complet) sur 8 pages x 2 largeurs, 0 débordement, un seul `<footer>`, 1 h1, noindex, mention et logo KYW partout.

## Vérification des corrections de REVISION-1
| id | annoncé | constat |
|---|---|---|
| F1-1 | corrige | CONFIRMÉ : hero /bateau/ = `quai-meuse-bateaux.webp`, h1 lisible, aucun texte incrusté (capture bateau haut 1440 et 390). Mais la même photo `ponton-nuit.webp` à texte incrusté reste sur /histoire/ (voir F2-2). |
| F1-2 | corrige | PARTIEL : bateau (5,69 / 9,54) et terrasse (4,91 / 5,28) OK à 1440/390 ; groupes et histoire OK (6,2 / 15,6) ; la HOME est cassée (voir F1-1 ci-dessous). |
| F1-3 | corrige | CONFIRMÉ : « comme en salle » et « vient jusqu'à vous » : 0 occurrence dans le dist ; « le Traiteur … prépare les repas de fêtes » présent ; terrasse : « menu en 3 services à 48 € » (fait du dossier). |
| F1-4 | corrige | CONFIRMÉ : 0 `GeoCoordinates` ni `"geo"` dans le dist. Le JSON-LD n'a plus d'`openingHoursSpecification` non plus (horaires illustratifs), voir F3-6. |
| F2-1 | corrige | CONFIRMÉ : `aria-prohibited-attr` absent (axe complet, 16 cas). |
| F2-2 | corrige | CONFIRMÉ : 1 `<footer>` par page, 0 `landmark-no-duplicate-contentinfo`, 0 `region` sur la barre mobile (390). |
| F2-3 | partiel | PARTIEL : contraste mesuré par pixels sur bateau, terrasse, groupes, histoire (OK) ; non tranché pour la home, qui échoue (F1-1). Le faux positif 404 est confirmé : 0 violation axe sur `404.html`. |
| F2-4 | corrige | CONFIRMÉ : « sur demande », « Appelez-nous », « Pour toute question » : 0 occurrence ; « Téléphone : » en terrasse. |
| F2-5, F2-6, F2-9 | refuse | Refus acceptés pour la passe, mais défauts restants (F2-3 à F2-5 ci-dessous). |
| F2-7 | corrige | CONFIRMÉ : `salle-restaurant.webp` en pont intermédiaire, sans affiche (capture bateau salle) ; « uniquement 45 » : 0 occurrence. |
| F2-8 | corrige (« 2 x 6 colonnes, :has ») | FAUX : `git show 4235579b` ne change `base.css` que d'une ligne (le dégradé) ; aucune règle `:has` dans `src/` ni dans le CSS du dist. La galerie terrasse reste en 7/5 puis 4/4 colonnes sur 12 : trou d'environ 550 x 170 px sous la 2e image et d'environ 500 x 330 px à droite de la rangée du bas (capture galerie terrasse). |

## Findings (triés par gravité)

### F0
Aucun.

### F1 (majeur)
- **F1-1 · Régression : en-tête de la home illisible.** Preuve : `QA-revue2/home/d-01-hero.png` et ma capture home haut 1440 : logo, 6 liens et surtout les sous-étiquettes mono (« MENU 48 € », « TROIS PONTS »…) sont en brun foncé sur le nouveau dégradé brun `rgb(43 27 16 / 0.78)` ; contraste mesuré (pixels du fond, texte masqué) : 1,17 sur les sous-étiquettes, 1,94 à 2,04 sur le logo et les liens à 1440 ; 1,59 à 1,61 à 390 (planche mobile, « La carte La maison Réserver » foncé sur ciel assombri). Cause : `.hero__media::before` (`base.css:62`) s'applique à tous les héros alors que la home a `theme="photo"` (`index.astro:14`) dont l'en-tête reste en texte foncé, contrairement aux pages à `data-theme='sombre'` (`base.css:46`). Correction : en-tête clair (`color: var(--c-bg)`) sur la home, ou dégradé retiré du seul héros de la home ; remesurer les 5 pages à héros photo.

### F2 (mineur)
- **F2-1 · Galerie de /terrasse/ avec trous** (annoncé corrigé, non corrigé ; preuve ci-dessus). Correction : colonnes `1/7 + 7/13` puis `1/7 + 7/13` pour une galerie de 4, ou 2 x 2 de même gabarit (`.galerie` dans `base.css:143-153`, règle sur le nombre d'enfants).
- **F2-2 · Photo à horaires incrustés encore sur /histoire/** : `histoire.astro:8`, `ponton-nuit.webp`, « LE PONTON OUVERT NON-STOP DE 11H30 À 23H00 » (capture histoire ponton), `photos/index.json` 07 « éviter ». Elle contredit la frise (jeudi-samedi soir, dimanche midi) ; la rangée de la galerie y est en outre à moitié vide (image 438 px, vide à droite). Correction : remplacer par une photo propre (`quai-meuse-bateaux` ou une de la terrasse).
- **F2-3 · Répétitions entre pages (F2-5 de la passe 1, refusé)** : citation Paris Match et trois ponts toujours recopiés sur plusieurs pages (non rejoué ligne à ligne cette passe).
- **F2-4 · Eyebrow au-dessus de chaque titre et numéros 01/02/03 décoratifs (F2-6, refusé)** : eyebrow encore visible sur bateau, terrasse, réservation, 404 (« HORS DU BORD » répète le ton du titre).
- **F2-5 · Grands blancs verticaux (F2-9, refusé)** : vide sous la 1re ligne de la galerie terrasse, grandes marges sous les titres de réservation et 404.

### F3 (finitions, inchangées depuis la passe 1, non traitées par la révision)
- F3-1 Typographie : apostrophes mixtes (home 11 droites / 4 courbes, terrasse 4 / 0, histoire 9 / 2) ; espace ordinaire avant `: ; ? !` (home 7, réservation 4) ; 0 U+00A0 avant la ponctuation ni dans « ». Tirets cadratins : 0.
- F3-2 Embellissements de La maison : « a fait ses classes » et « que tout le monde appelle Chef Alex » toujours présents (dossier : « Chef Alex » entre guillemets, « expériences dans de grandes maisons »).
- F3-3 Photo de privatisation recadrée avec le logo client coupé (« e » à gauche, capture bateau salle) ; photo de feux d'artifice hors sujet sous le traiteur non rouverte.
- F3-4 Gouttières inégales : nom du hero à 8 px du bord, en-tête à 36 px (home 1440).
- F3-5 « sous les parasols » en titre de terrasse pour un hero à toile tendue.
- F3-6 JSON-LD `Restaurant` sans horaires ni GPS (choix honnête vu les données illustratives, mais le prompt § C attend adresse et horaires structurés : à signaler, pas à inventer).

## Contrôles passés (0 constat)
Build OK ; 8 pages x 2 largeurs : 0 erreur console, 0 requête en échec ou 4xx, scrollWidth = fenêtre, 0 violation axe (complet), 1 `h1`, `lang="fr"`, `noindex, nofollow` (conforme au prompt § 3.3), mention « Maquette KYW, certaines données sont illustratives », 1 logo KYW, titres et descriptions uniques ; 404.html réelle OK (title, h1, lang) ; 0 tiret cadratin ; formulaire de réservation honnête (« Formulaire de démonstration sans envoi »). Liens internes non retestés (aucun changement de navigation depuis la passe 1).

## Non vérifié
Clavier, reduced-motion, formulaire en envoi, jauge sous horloge, LCP/CLS (QA : 0,002 / 0,011 ; LCP mobile 0,9 à 1,1 s, rien n'a bougé hors CSS du hero), captures mobiles au-delà du haut de page, pages carte, groupes et La maison en entier.

## Ce qui est bien (à ne pas casser à la révision)
1. Héros /bateau/ et /terrasse/ : photo plein cadre, h1 en Gambetta et en-tête blanc lisibles (4,9 à 9,5 de contraste) ; ne pas retirer le dégradé de ces pages en corrigeant la home.
2. Rigueur du contenu après révision : plus de GPS ni d'affirmation inventée, vouvoiement, aucune procédure déduite.
3. Technique propre : 0 axe, 0 console, 0 débordement, pied KYW unique et conforme, barre mobile Réserver/Appeler.
