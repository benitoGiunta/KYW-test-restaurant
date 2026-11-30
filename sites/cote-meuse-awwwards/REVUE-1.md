# Revue awwwards · Côté Meuse · passe 1
Verdict : A_CORRIGER (0 F0, 2 F1, 6 F2, 4 F3)

Lecture de l'idée sans DESIGN.md : un restaurant sur un bateau dont le site se lit comme les ponts du navire (terrasse en haut, restaurant au milieu, salle privée en bas), avec une jauge verticale « Pont supérieur / intermédiaire / inférieur » qui suit le défilement et un fond qui passe du bleu pâle au brun puis au noir. Idée claire, propre à ce lieu.

Méthode : `QA-revue1.md` et les planches de l'agent « captures » sont absents du dossier (seul `.shots/cm/` d'avant le build final, 17:48, plus ancien que `src` 17:59 et `dist` 18:23). Preuves refaites ici sur le `dist` à jour : serveur dist port 4400 (PID 28374, arrêté en fin de tâche), un script maison (7 pages x 2 largeurs : console, requêtes, débordement, tap targets, balises, axe-core 4.14), défilement par frames à 1440 et 390 px, reduced-motion, 404 réelle. Captures dans `.shots/cm-rev1/` (non commitées). LCP/CLS/FPS non remesurés : valeurs de RAPPORT.md reprises sans vérification (LCP mobile 2 240 ms sur histoire, 856 à 1 304 ailleurs).

Scores /10
- Design 7 : hiérarchie typographique forte, 3 palettes de ponts cohérentes (`f-dh-*`), mais vides verticaux de 150 à 250 px (h1 puis texte sur histoire et réservation, `d-histoire-top.png`) et photos du client avec logos incrustés.
- Usabilité 8 : nav à 3 liens sans burger, CTA « Réserver » partout, 0 débordement horizontal (scrollWidth = clientWidth sur 5 pages x 2 largeurs), liens footer de 20 px de haut en mobile.
- Créativité 7 : jauge des ponts et changement de fond par pont sont spécifiques ; le bloc « 24 / 44+ / 670 » et la sortie du hero (image modeste, grand vide à gauche) retombent dans le gabarit.
- Contenu 7 : faits conformes au dossier, pas d'invention de chiffres ; mais redites (parking, « au pied de l'Enjambée ») et une image qui contredit le texte (F1-1).
- Technique 7 : build OK, 0 erreur console, 0 requête échouée, 0 lien interne mort (liens `/cote-meuse/awwwards/…` tous préfixés, 404.html réelle OK), reduced-motion 0 élément à opacité < 0,5 ; mais axe serious sur chaque page (F1-2).

## Findings

**F1-1 · Contenu/image · une image dit « uniquement 45 couverts », le texte dit « 44+ »**
`carte/index.html` (section Réveillon, image de la table ronde au champagne) porte dans l'image le texte « RÉVEILLON DU 31 DÉCEMBRE, L'ambiance différente ! uniquement 45 couverts » et un logo « Côté Meuse RESTAURANT » (capture `f-dc-3.png`). Or la page d'accueil annonce « Plus de 44 couverts » et le chiffre 44+ ; `donnees.json` note « 45 couverts annoncé sur une image » dans `manques` (donnée à confirmer). Deux nombres différents visibles sur le site, un texte promotionnel figé dans une photo. Correction : recadrer la photo pour retirer bandeau et logo (le sujet, table et seau, reste), ou la remplacer par une photo sans texte ; garder un seul chiffre (« plus de 44 » tant que le client n'a pas confirmé).

**F1-2 · Accessibilité · axe `aria-prohibited-attr` (serious) sur les 4 pages de contenu**
Cible `.pied__titre` (`src/components/Footer.astro:9`, `<p data-split="lines">`) : le découpage en lignes ajoute un `aria-label` sur un `<p>`, interdit sans rôle. Mesuré à 1440 et 390 px sur accueil, carte, histoire, réservation. RAPPORT.md annonce « axe sérieux 0 » : faux au rendu final. Correction : sur ce titre, ne pas poser d'`aria-label` (laisser le texte découpé lisible via `aria-hidden` sur les fragments et un `<span class="sr-only">` complet) ou en faire un vrai titre (`<h2>`) ; puis remesurer axe sur les 4 pages.

**F2-1 · Images · logos et URL du client incrustés dans les photos**
« www.cotemeuse.com » en grand sur la photo de la page histoire (`d-histoire-top.png`, bas de l'image ; `f-dh-2.png`), logo « Côté Meuse BRASSERIE » sur la photo du pont (`f-dh-1.png`), logo « Meuse » sur la salle privée (`f-dh-4.png`), vignette « RESTAURANT » en haut du hero (rognée en « ISE » en mobile, `f-mh-0.png`). Une URL de l'ancien site en filigrane contredit « le site refait ». Correction : recadrer (`object-position` ou crop à la source) pour sortir ces incrustations, au moins sur le hero et la page histoire.

**F2-2 · Alt · « devant la Citadelle » non vérifiable**
Alt de la photo histoire : « Le bateau BelRive à quai, devant la Citadelle. » L'image montre un bâtiment de brique rouge au bord de l'eau, pas la Citadelle ; rien dans le dossier. Correction : « Le bateau BelRive à quai sur la Meuse. »

**F2-3 · Texte · note de carte confuse**
`carte` : « Prix TTC. Option bio affichée par le restaurant. Pas de prix à l'unité : le menu se compose entrée, plat, dessert. » Phrase sur l'option bio incompréhensible pour un client ; « voici la dernière publiée » sans date laisse croire à une carte courante alors que le dossier la date de l'été 2026. Correction : « Prix TTC. Pas de prix à l'unité : le menu à 48 € se compose d'une entrée, d'un plat et d'un dessert. » ; retirer la phrase bio ou la dire utilement (« Option bio sur demande » seulement si le client le confirme) ; indiquer « carte d'été 2026 ».

**F2-4 · Redites**
Le parking Interparking (670 places) apparaît 3 fois sur l'accueil (bandeau de chiffres, paragraphe sous les chiffres, section Accès de la réservation). « Le bateau est amarré au pied de l'Enjambée » + hero « au pied de l'Enjambée » + titre de pied « À quai, au pied de l'Enjambée » + histoire : 4 à 5 occurrences. Le grand bloc « À quai, au pied de l'Enjambée » identique sur les 5 pages. Correction : une mention par page ; titre de pied différent ou plus court hors accueil.

**F2-5 · Slop · trio de chiffres**
Accueil : « 24 / 44+ / 670 » en trois colonnes égales, `f-dh-5.png`. 670 places de parking en chiffre vedette n'est pas un argument du restaurant. Correction : retirer ce bandeau, ou garder une seule donnée utile (« 24 personnes » dans la section privatisation) ; le parking reste dans le pied de page.

**F2-6 · Tap targets < 24 px**
Liens du pied de page (« Réserver en ligne », téléphone, e-mail, Instagram, Facebook, « Voir sur le plan », « Ouvrir le plan ») : 20 px de haut à 390 px, 23 px à 1440 (script maison, 4 pages). Correction : `padding-block` ou `min-height: 24px` (idéalement 44 px en mobile) sur ces liens.

**F3-1 · Respiration** : écarts verticaux de 150 à 250 px entre le h1 et le texte sur histoire et réservation (`d-histoire-top.png`, `d-reservation-top.png`), en mobile un vide d'environ 120 px (`m-histoire-top.png`). Réduire ou y placer le contenu.
**F3-2 · JSON-LD** : `openingHoursSpecification` (jeudi à samedi 18:00 à 22:00, dimanche 12:00 à 15:00) reprend des heures illustratives sans marque machine ; acceptable en maquette noindex, à retirer si le client ne confirme pas.
**F3-3 · Poids** : `og.png` 945 Ko ; `_astro/terrasse-pont.*.jpg` 363 Ko présent dans `dist` mais référencé par aucune page (grep), à ne pas livrer ou à compresser.
**F3-4 · Hero** : sur 1440 px l'image du hero occupe la moitié droite basse et laisse un grand vide à gauche entre le titre et le texte (`f-dh-0.png`) ; élargir l'image ou la remonter sous le titre.

Conformes (vérifiés) : faits (nom, adresse, tél. 081/61 57 95, e-mail, 48 €, 68 € réveillon, menus, plats, 24 personnes, 100 à 150, parking) égaux à `donnees.json` ; horaires illustratifs marqués « * Heures illustratives, à confirmer » ; chef cité « d'après le site de Côté Meuse » ; avis, notes TripAdvisor/Tablebooker, histoire 2016 non repris ; `noindex, nofollow`, `lang="fr"`, un seul h1, `main`, lien d'évitement, mention « Maquette KYW, certaines données sont illustratives. » et logo KYW sur chaque page, 404 réelle avec mention et h1 ; titres et descriptions uniques par page ; réservation = vraie URL `https://www.cotemeuse.com/reservations`, réseaux = vraies URL ; vouvoiement, pas de tiret cadratin repéré, ponctuation française correcte.

## Ce qui est bien
1. La jauge des ponts et le changement de fond bleu pâle, brun, noir donnent une structure propre à ce bateau, et le menu 48 € reste lisible sur chaque fond (`f-dh-3.png`).
2. Le texte est resté sobre et sourcé : aucune donnée inventée, horaires marqués, avis absents, citation du chef attribuée.
3. Mobile pensé (hero recomposé, boutons empilés, pied de page en une colonne, 0 débordement) et reduced-motion sans contenu caché (0 élément à opacité < 0,5).

Verdict à confirmer après correction de F1-1 et F1-2 : PUBLIABLE exige 0 violation axe critique (aucune ici, les serious relèvent de F1-2 mais sont à corriger) et 0 fait contradictoire.
