# Revue portfolio · Brasserie 126 · passe 2
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site : une brasserie de quartier racontée comme une table dressée (tirages photo inclinés sur fond turquoise, pictos dessinés, bandeau d'état « ouvert / fermé » calculé), inchangée depuis la passe 1 ; la révision a nettoyé le contenu, pas la composition.

Scores /10
- Design 7 : signature intacte (tirages, rails, bandeau) ; la zone « Exemples d'avis » est maintenant en 2 × 2 (`b126r2-avis-1440.png`) mais sa légende est rognée par la première carte, et la page La maison garde une bande claire à demi vide (`b126r2-pl-histoire-0.png`).
- Usabilité 8 : 0 débordement (6 pages × 1440 / 390), 0 lien mort (205 liens locaux contrôlés sur `dist/`), bandeau d'état désormais cohérent avec le texte, horaires lisibles en mobile.
- Créativité 7 : inchangé ; pictos du hero toujours génériques (parasol, verre, bouteille).
- Contenu 6 : les notes de production et l'enseigne inventée ont disparu ; restent des répétitions (la terrasse « d'un calme rare » 4 fois sur 3 pages) et une affirmation sans source (« pas de module de réservation en ligne »).
- Technique 9 : build OK, 0 erreur console, 0 requête en échec, 0 image cassée, axe complet (aucun filtre d'impact, 2 positions de défilement, 6 pages × 2 largeurs) : 0 violation ; LCP mobile accueil 1,88 s, CLS 0,002 (QA-revue2).

Preuves : `QA-revue2.md` (dist 08:47, captures 08:54, `src/` et `public/` plus anciens que le dist : captures réutilisées), mesure maison (`b126r2-mesure.json` : axe-core de node_modules, console, requêtes, débordement, h1, `footer`, logo, noindex, mention, plages horaires) ; 11 horloges `page.clock` × 2 largeurs ; planches de La maison, Terrasse, Réservation et accueil (desktop + mobile) ; mesure de recouvrement de la légende des avis à 5 largeurs ; texte du `dist/` décodé (apostrophes), liens vérifiés sur fichiers. Le vrai `404.html` : h1 « Cette table n'existe pas », lang fr, noindex, mention et logo présents, 0 violation axe (le `color-contrast` du « 404 » du QA est la réponse brute de `serve.mjs`).

Conformité : mention présente sur 6 pages sur 6, un seul `.kyw-footer__logo` et un seul `<footer>` par page, `noindex, nofollow` partout (prompt § 3.3), `lang="fr"`, un seul `h1`, JSON-LD `Restaurant` (adresse + `openingHoursSpecification` mar.-sam. deux plages, dim. midi) sur les 5 pages. Faits : 0 écart avec `donnees.json` constaté sur nom, adresse, téléphone, e-mail, horaires, Facebook, spécialités.

## Vérification des corrections annoncées (REVISION-1.md)
| id | annoncé | constaté |
|---|---|---|
| F1-1 terrasse | texte d'exemple, 4 puces, note supprimés | **confirmé** : grep du `dist/` sur « Chiens », « Couverts en », « à remplacer », « Exemple de texte » = 0 ; capture terrasse 1440 / 390 : titre, citation, chalet, 3 tirages, rien d'autre |
| F1-2 bandeau | libellés tirés des plages | **confirmé** sur 11 horloges × 2 largeurs : lun. 13:00 « Fermé aujourd'hui, rouvre mardi à 12:00 » ; mar. 11:00 « Fermé, rouvre à 12:00 » ; mar. 13:00, dim. 13:00 « Ouvert jusqu'à 14:30 » ; mar. 14:30 et 15:00 « Service à table interrompu, cuisine non-stop sauf grillades et fritures, rouvre à 18:00 » ; mar. 19:00 « Ouvert jusqu'à 20:30 » ; mar. 20:30 et 21:00 « Fermé ce soir, rouvre mercredi à 12:00 » ; sam. 21:00 « … rouvre dimanche à 12:00 ». Plus de contradiction avec le texte de la page (voir F3-7 pour deux nuances) |
| F2-1 h1 | « Brasserie 126 » | **confirmé** : h1 « Brasserie 126 » ; 0 « Chez Del et Geo » dans le `dist/` |
| F2-2 avis | titre « Exemples d'avis », étoiles retirées, 2 × 2 | **partiel** : étoiles retirées, 2 × 2 en place à 1440 ; mais la légende est rognée (F2-1 ci-dessous) |
| F2-3 hôtes | tuiles vides remplacées par une ligne | **confirmé mais mal rendu** : les tuiles ont disparu, la ligne tient dans une bande claire quasi vide et répète le paragraphe du dessus (F2-2) |
| F2-4 légendes | neutres | **confirmé** : 0 « Parasols rouges » ; légendes « Table en bois sous la verdure », « Ruelle pavée éclairée… » suivies de « PHOTO LIBRE » |
| F2-6 horaires | espaces insécables | **confirmé** : 390 px, chaque plage tient sur une ligne (retour à la ligne seulement après la virgule), 0 coupure intérieure ; `reservation`, pied de page, accueil |
| F2-7 axe | `section aria-label`, `role=region` | **confirmé** : axe complet 0 violation sur 12 cas ; un seul `<footer>` par page |
| F2-8 | refusé | accepté (décision orchestrateur) |
| F3-4 meta carte | corrigé | **confirmé** : « Les repères de la maison et une carte d'exemple… » |
Non traités et annoncés comme tels : F3-1, F3-2, F3-3, F3-5, F3-6 (voir plus bas, toujours présents).

## Findings

### F0 bloquant
Aucun.

### F1 majeur
Aucun (les deux F1 de la passe 1 sont levés).

### F2 mineur
- **F2-1 · Légende des avis rognée par la première carte.** `src/pages/index.astro` (section Avis) : la ligne « Exemples d'avis (illustratifs) » (`p.meta`) est recouverte à environ 25 % par la première carte inclinée, à 1920, 1440, 1024, 768 et 390 px (aire de recouvrement 4 000 à 6 100 px², mesurée par `getBoundingClientRect` après 3 s de repos ; captures `b126r2-avis-1440.png`, `b126r2-avis-390.png` : « EXEMPLES D'AVIS » coupé en bas, « ILLUSTRATIFS » coupé à 390). C'est la mention qui qualifie les avis. Correction : marge basse de 2 rem sous la légende (ou `z-index` de la légende au-dessus des cartes).
- **F2-2 · La maison : bande claire à moitié vide qui répète le paragraphe.** `src/pages/histoire.astro` : après l'encadré, une bande de 200 px de haut porte seule « Del et Geo, rénovation par leurs soins de l'ancienne maison de maître. » à gauche, alors que le premier paragraphe dit déjà « une ancienne maison de maître, rénovée par leurs soins » (`b126r2-pl-histoire-0.png`, desktop et mobile). Correction : supprimer la bande (la photo de la charcuterie garde sa place) ou en faire la citation d'ouverture sans la redite.
- **F2-3 · Affirmation sans source : « la maison n'a pas de module de réservation en ligne ».** `src/pages/reservation.astro:11`. Le dossier dit seulement « Réservation : téléphone » ; l'absence d'outil en ligne n'est pas prouvée (le dossier signale lui-même une société en faillite et un statut à confirmer). Correction : « La réservation se fait par téléphone. »
- **F2-4 · Répétition de la terrasse « privative, d'un calme rare ».** Quatre fois : accueil (« À l'arrière, une grande terrasse privative, d'un calme rare »), La maison (même phrase), Terrasse (sous-titre du hero, puis « Une terrasse privative, à l'arrière de la maison, d'un calme rare. » dans le bandeau corail, 3 écrans plus bas). Le paragraphe « Une maison de maître, deux hôtes » est toujours identique sur l'accueil et La maison (F3-2 de la passe 1, non traité). Correction : un seul énoncé par page, la page Terrasse garde le sous-titre du hero et le bandeau corail passe à une autre idée du dossier (le chalet) ou à une phrase sans reprise.

### F3 finition
- **F3-1 · Apostrophes droites** (non traité, annoncé) : texte visible, 7 sur l'accueil (« Toute l'histoire », « Ce qu'on pose », « Carte longue d'exemple »), 2 carte, 2 terrasse, 1 réservation, 3 sur 404 ; le reste utilise « ’ ».
- **F3-2 · Répétition accueil / La maison** : voir F2-4.
- **F3-3 · `og.jpg` identique à celui de la passe 1** (64 053 octets, `public/og.jpg` 07:58) : police de repli, non regénéré.
- **F3-5 · Loader 2,3 s** non touché (QA : `heroSettledMs` carte 3,8 s, 404 2,1 s).
- **F3-6 · Mot « À table ! » du pied de page** coupé à mi-hauteur par la bande KYW sur les 6 pages, desktop et mobile (`b126r2-pl-*.png`, bas de chaque planche) ; non touché. Lisible comme un effet « posé derrière », mais le mot est illisible à 390 px.
- **F3-7 · Bandeau : deux nuances.** (a) Dimanche 16:00 : « Fermé ce soir, rouvre mardi à 12:00 », alors que la règle « cuisine non-stop 14 h 30 à 18 h » est appliquée au mardi (hypothèse de la révision : tous les jours de service) ; le dimanche est traité autrement sans raison, à aligner ou à justifier. (b) « Fermé ce soir » à 16 h : « ce soir » est faux avant 18 h, préférer « Fermé, rouvre mardi à 12:00 ». L'expression « Service à table interrompu » est une paraphrase (le dossier dit seulement « cuisine non-stop 14h30-18h00, hors grillades et fritures »).
- **F3-8 · Mention de recadrage de la photo client** : « Charcuterie et verre de vin (photo du site actuel) » 851 × 315 étirée dans une vignette carrée à 390 px (légèrement floue sur `b126r2-pl-histoire-0.png`) ; sans gravité, mais à surveiller avant remise.
- **Rappel F2-8 (passe 1)** : statut d'activité du restaurant non confirmé (faillite de la SRL exploitante, 06/03/2026) : à rappeler avant toute remise au client.

## Ce qui est bien (à ne pas casser)
1. Le jeu des tirages (terrasse, La maison) : tirages inclinés, légendes manuscrites suivies de « PHOTO LIBRE », rails mobiles ; lisible en 390 px.
2. Le bandeau d'état, désormais fidèle aux plages du dossier sur 11 horloges, et les horaires en deux lignes propres en mobile.
3. La propreté technique : axe à 0 violation sur 12 cas, un seul pied de page, 0 débordement, JSON-LD complet, barre basse mobile qui ne recouvre rien.
