# Revue portfolio · La Chine (Namur) · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : une ardoise sombre de restaurant chinois où la carte entière (104 plats numérotés, prix en or) s'écrit ligne à ligne, avec un index de rubriques qui suit la lecture et une barre basse Réserver / Appeler / À emporter.

Méthode : `QA-revue1.md` absent ; `.shots-la-chine-namur-portfolio-revue1` ne couvre que l'accueil (carte et 404 en `shootFailed`), postérieur au `dist/` (01:47) : accueil réutilisé. Script maison (axe-core de node_modules, console, requêtes, débordement, balises, texte, captures de fenêtre) sur 7 pages (dont `404.html` réel) x 1440 et 390 px, serveur propre port 4791 (arrêté). Prix et noms confrontés à `donnees.json` par script. Limites : captures de fenêtre de histoire, réservation et 404 non ouvertes (budget de réponses), reduced-motion, Tab et liens par curl non refaits (déjà mesurés par la construction : 0 écart ; rien ne les contredit ici) : à couvrir en passe 2.

Scores /10 (preuves)
- Design 7 : palette brun-noir, or, brique cohérente avec le site actuel, hiérarchie très lisible (`d-04-scroll`, `m-04-scroll`) ; hero « LA / CHINE » décalé net ; salle et menus plus pauvres.
- Usabilité 7 : barre basse et téléphone toujours à portée ; mais en-tête mobile à 3 liens seulement (Menus et Salle et jardin absents), accueil = copie intégrale de la carte.
- Créativité 6 : signature « ardoise qui se réécrit » + trait doré d'index = idée propre ; le reste (menus, salle, réservation) reste générique.
- Contenu 6 : 104/104 prix et numéros exacts, aucun avis ni presse inventés ; mais bandeau d'horaires faux, un libellé de menu inventé, procédures déduites.
- Technique 8 : 0 erreur console, 0 requête en échec, 0 débordement de page, LCP mobile 1,1 s, CLS 0, 60 fps (report.json accueil) ; noindex, mention KYW, logo KYW unique, JSON-LD Restaurant avec adresse et `openingHoursSpecification`, og.jpg photo, `lang="fr"`, un seul h1 par page, 0 image sans alt. Axe : 0 critique ou grave ; 2 modérés.

## Findings
**F1-1 · T-faux · Bandeau d'horaires de chaque page (repli statique)**
Preuve : texte du bandeau `.etat` sur les 7 pages : « LE SOIR DU LUNDI AU DIMANCHE, LE MIDI LUNDI ET MARDI ET JEUDI ET VENDREDI ET SAMEDI ET DIMANCHE ». Le mercredi est fermé midi et soir (`donnees.json`), donc « du lundi au dimanche » est faux ; la liste « lundi et mardi et jeudi et… » est illisible. Source : `servicesTexte()` dans `src/data/site.ts` (fin de fichier, ligne ~333). Correction : générer une phrase vraie, par exemple « Midi et soir, fermé le mercredi », ou grouper les jours (« du jeudi au dimanche » n'est pas non plus valable : écrire « tous les jours sauf le mercredi »). Le message d'état « Fermé, ouvre aujourd'hui à 12h00 » est correct pour mardi 01:xx.

**F1-2 · Mots géants rognés à 390 px · /salle/ (et bloc équivalent de l'accueil)**
Preuve : `salle-390-v0.png` et `T-salle-390-haut.png` : « TERRASSE » coupé à droite (« TERRASS » / « TERRASSI ») ; mesure : `li` du bloc `.mots` à `right` = 434 px pour une fenêtre de 390 (accueil 390 et salle 390). Cause : parallaxe horizontale (`motsGeants` dans `setup.ts`) + `padding-left: .5em` sur le 3e mot + `overflow-x: clip` (`base.css:151-156`, 176) qui masque le débordement au lieu de l'empêcher. Correction : à 390 px, diminuer la taille (`14vw` effectif ≈ `clamp` 4,4 rem = 70 px, donc plus large que 14vw) ou retirer le décalage du 3e mot, et borner l'amplitude du déplacement pour que le texte reste dans la fenêtre à 360, 390 et 412 px.

**F1-3 · Accueil et /carte/ identiques**
Preuve : `home-1440.txt` (478 lignes) contient les 12 rubriques et les 104 plats, comme `carte-1440.txt`. Deux URL, même contenu long ; l'accueil perd sa fonction de présentation (histoire, horaires, accès sont en bas, après 100 plats). Correction : l'accueil montre la signature (ardoise) sur 2 ou 3 rubriques (menus, potages, canard) avec renvoi « Toute la carte », la carte complète reste sur /carte/.

**F2-1 · Libellé de menu inventé et contradictoire**
Preuve : `menus-1440.txt` : « Le menu pour deux … Par personne, minimum 2 couverts » ; /carte/ : « Menu pour deux, par personne ». Le dossier dit « Menu (minimum 2 couverts, prix par personne) » : « pour deux » est faux pour une table de trois. `src/data/site.ts` (tableau `menus` et rubrique « Les menus »). Correction : « Le menu, dès 2 couverts » ou « Menu 31,00 € par personne ».

**F2-2 · Axe modéré : deux contentinfo et région `.etat`**
Preuve : axe sur 14 cas : `landmark-no-duplicate-contentinfo` (le pied du site `.footer` + `kyw-footer`) et `region` (bandeau `.etat` hors landmark). Correction : passer le pied du site en `<div>` (sans reperdre le `region`, l'envelopper dans `role="group"` ou le placer dans `<header>`), garder `kyw-footer` comme seul `contentinfo`.

**F2-3 · aria-label sur éléments génériques (axe « à vérifier », 112 nœuds)**
Preuve : dist `carte/index.html` : 104 `<span class="ligne__num" aria-label>` et 6 `<div class="ligne__in" tabindex="0" aria-label>` sans rôle (aperçu photo canard / hors-d'œuvre). `aria-prohibited-attr` ; un `div` focusable sans rôle est annoncé sans sens. Correction : retirer `aria-label` des numéros (le texte « 104 » suffit, ou `<span aria-hidden>` + texte masqué « n° 104 ») ; donner aux 6 lignes avec aperçu un vrai contrôle (`role="group"` ou lien) ou retirer `tabindex`.

**F2-4 · En-tête mobile : deux entrées de navigation disparaissent**
Preuve : `T-carte-390-haut.png`, `m-01-hero.png` : seuls La carte, La maison, Réserver ; Menus et Salle et jardin ne sont atteignables que par le pied de page. Pas de burger. Correction : burger ou nav à 5 entrées sur deux lignes ; au minimum « Menus » (offre à emporter -10 %) dans l'en-tête.

**F2-5 · /salle/ : composition pauvre**
Preuve : `salle-1440-v2.png` : trois photos de 410 px à gauche, moitié droite vide, page de 3 mots + 4 photos sans texte ; `salle-390-v2.png` : troisième photo seule dans une grille 2 colonnes, case vide à droite. Correction : photos en 3 colonnes pleine largeur (ou une grande + deux petites), alt et légende utiles ; sur mobile, une colonne ou 1 grande + 2.

**F2-6 · Contenu : procédure déduite et répétitions**
Preuve : `reservation-1440.txt` : « appelez-nous, aux heures d'ouverture » (procédure non fournie) ; « -10 % à emporter sur tous les plats à emporter » (répétition) ; page Histoire : « la famille Chen vous accueille comme toujours Chaussée de Louvain » (virgule manquante) et « La famille Chen » trois fois de suite (h2, nom, rôle). Correction : retirer « aux heures d'ouverture », reformuler « -10 % sur tous les plats à emporter, hors menus », ajouter la virgule, supprimer le doublon.

**F3-1** Ancre `#b-uf` pour « Bœuf » (slug sans œ) dans l'index et le HTML : `slug()` de `site.ts` doit transcrire œ en « oe » (`#boeuf`).
**F3-2** Horaires affichés « 12:00 à 14:30 » : écriture française « 12 h 00 à 14 h 30 » attendue (bandeau d'état en « 12H00 » incohérent avec les tableaux).
**F3-3** Badge « Piquant » posé sur les plats dont le nom contient « piquant » ou « Sichuan » ; le pictogramme du PDF (légende « Piquant ») n'est pas lisible dans `carte.txt` : à confirmer sur `carte-2026.pdf`, sinon marquer « illustratif » ou ne garder que les noms qui disent « piquant ».
**F3-4** La section Histoire de l'accueil n'a pas la mention « issue du site officiel » (présente sur /histoire/) alors que « plusieurs générations », 2000 et « années 80 » sont auto-déclarés dans le dossier.
**F3-5** Intertitres « Qui vous accueille », « Sur place », « À emporter » en petites capitales au-dessus de chaque titre : motif d'eyebrow répété (léger).
**F3-6** « Par personne » sous le menu à 26,50 € n'est pas dans le dossier (seul le menu 31 € le précise).
**F3-7** CSS mort hérité signalé par la construction (`.onglets*`, `.jour__*`, `.panneau`), `<img alt="">` sans `src` d'aperçu (rempli par JS) : sans effet visible.

Comptes : F0 0 · F1 3 · F2 6 · F3 7.
Publiable après correction de F1-1, F1-2, F1-3 (et passe 2 pour histoire, réservation, 404, reduced-motion, clavier).

## Ce qui est bien (à ne pas casser)
1. La carte : 104 plats, noms, numéros et prix tous conformes au dossier (script : 0 écart de prix), index de rubriques à trait doré qui suit la lecture, lignes lisibles à 390 px (`m-04-scroll`).
2. Socle technique propre : LCP 1,1 s, CLS 0, 0 erreur, noindex + mention « Maquette KYW… » + logo KYW unique + JSON-LD d'horaires complet sur toutes les pages, og.jpg avec la vraie salle.
3. Honnêteté du contenu : aucun avis, récompense ni citation inventés ; réservation « par téléphone » conforme ; barre basse Réserver / Appeler / À emporter efficace.
