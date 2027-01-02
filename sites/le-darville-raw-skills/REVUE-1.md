# Revue raw-skills · Le D'Arville · passe 1

Verdict : A_CORRIGER (F0 : 0 · F1 : 5 · F2 : 8 · F3 : 4)

Lecture en une ligne de l'idée du site : la vague bleue du mur de la salle devient le motif d'une ferme-table (bandeaux ondulés, lambris blond, Fraunces italique, orange du monogramme).

Preuves : planches de `QA-revue1.md` (accueil, carte), plus des captures ciblées de toutes les pages à 1440 et 390 px (la Maison et Venir n'étaient pas dans le QA), 320/768/1024/1920, reduced motion, axe. Chemins relatifs à `sites/le-darville-raw-skills/`.

## Scores /10
- Design 6,5 : univers tenu et reconnaissable (accueil, salle, terrasse), mais bande des menus désalignée, filets qui ne mènent à rien et marqueurs de liste en double.
- Usabilité 7 : réservation, téléphone et jours trouvables, 0 débordement de 320 à 1920, mais en-tête collant de 100 à 147 px sous 52rem et fermeture de janvier absente.
- Créativité 7 : la vague, le lambris et les fenêtres ondulées viennent bien du lieu ; le plan et le tracé du domaine restent décoratifs.
- Contenu 6 : prix et plats conformes à `donnees.json`, mais photo d'un plat de viande pour le homard, une phrase inventée et les congés omis.
- Technique 7 : 0 erreur console, 0 lien interne mort, 0 violation axe sur les 5 pages × 2 largeurs, noindex, JSON-LD, mention et logo présents ; LCP mobile 2,64 s.

## Findings

### F1
- **F1-1 · Le homard est illustré par un plat de viande.** `src/pages/carte.astro:40`. La photo `05-plat-dressage` (viande rosée, pois gourmands, croquette, saucée à la cuillère) est placée à côté de « Le homard en direct de notre vivier, 70 € » : le visiteur croit voir le homard. Preuve : fichier source et capture carte 1440. Correction : faire du bloc vedette un bloc typographique sans photo de plat, ou y mettre une photo qui ne montre pas une assiette prise pour du homard (salle, cuisine) ; replacer la 05 près des « Plats ».
- **F1-2 · Congés de janvier absents.** Le site du client affiche « Congés 2027 : 1er au 6 janvier, 26 avril au 5 mai, 16 août au 1er septembre, 20 au 31 décembre (service traiteur) » (`site-actuel/infos.json`, repris au `dossier.md`). Le 02/01/2027, le restaurant est fermé, alors que l'accueil dit « La ferme est ouverte du jeudi soir au dimanche midi » et que Venir ne donne que la semaine type. Correction : bloc « Congés 2027 » sur Venir, sous le tableau, et rappel sur l'accueil près des horaires et au pied.
- **F1-3 · Phrase inventée.** `src/pages/carte.astro:66` : « Prix des desserts affichés sur place. » Rien dans le dossier ni dans `site-actuel/` (les prix sont `null`). Correction : supprimer, ou écrire « Prix des desserts : nous contacter » sans affirmer un affichage.
- **F1-4 · Filets ondulés qui mènent à rien.** Sans prix, le filet traverse toute la colonne : Moelleux, Dame blanche, Trompe-l'œil, Île flottante (carte, 4 lignes pleine largeur à 1440), Bon Plan (carte et accueil). Cela ressemble à des prix non chargés (planche carte m-05, capture desserts 1440). Correction : ne rendre le filet que si `prix` existe (`carte.astro:72` et les menus).
- **F1-5 · Images mobiles trop lourdes, LCP 2,64 s (> 2,5 s).** Hero `01-facade` : `sizes="(max-width: 52rem) 200vw, 100vw"` fait charger la variante 2048w (583 Ko) à 390 px DPR 3 ; `09-terrasse-etang` pèse 616 Ko ; accueil 1,36 Mo. Correction : plafonner le hero mobile (recadrage mobile dédié, ou `sizes` proche de 130vw et qualité ≈ 60) et la terrasse à 1200w ; viser moins de 300 Ko par image et un LCP sous 2,5 s.

### F2
- **F2-1 · En-tête mobile et tablette.** `src/styles/global.css:58-61`. Deux rangées (100 px) à 390 et jusqu'à 768 px, où tout tient sur une ligne ; trois rangées (147 px, soit 26 % d'un écran 320×568) à 320 px ; sur la carte s'ajoute la navigation collante des rubriques. Correction : « Réserver » plus compact sur la ligne du logo à 320, en-tête sur une ligne dès que la place le permet, et rangée de navigation non collante ou repliée au défilement.
- **F2-2 · h1 du hero.** À 390 et 320, le nom se coupe en « Le / D'Arville » (planche accueil m-01). De 768 à 1440, le haut des lettres crème passe sur la route et la pelouse claires, au-dessus de la crête de la vague, et s'y perd (recadrage 1:1 à 1440). Correction : `Le&nbsp;D’Arville` avec un corps fluide qui tient sur une ligne à 320, et h1 entièrement sur le bleu (ou vague remontée).
- **F2-3 · Bande des menus de l'accueil.** Les quatre colonnes ont des lignes de base décalées (environ 300, 320, 306, 325 px à l'échelle 720), des filets réduits à un tilde (homard) et un texte petit à côté d'un titre énorme (capture accueil 1440, vue 2). Correction : aligner les titres sur une même ligne (`align-items: start`, sans décalage) ou passer en liste sur deux colonnes.
- **F2-4 · Liste du domaine (La maison).** `src/pages/maison.astro:47` : numéros « 1. 2. 3. 4. » et points orange en même temps, car `global.css:33` n'annule les puces que pour `ul[role='list']`, pas pour `ol`. Le tracé au-dessus ne correspond à aucune des quatre étapes. Correction : `list-style: none` sur `.domaine__etapes` ; caler les points sur le tracé ou retirer celui-ci.
- **F2-5 · Menus incohérents et flous.** L'accueil dit « Trois menus » (`index.astro:34`), la carte « Quatre menus » (`carte.astro:21`, menu enfant compris). « Le menu court de la semaine » (`data.js:68`) ne dit ni les jours (sur l'accueil) ni un fait clair : le site du client parle d'une « cuisine simple, rapide et d'actualité », servie jeudi soir, vendredi midi et samedi midi. Correction : accorder le titre et remplacer par les trois services.
- **F2-6 · Répétitions sur La maison.** La frise (étape 3) et la section suivante disent deux fois « à 200 mètres », « la suite du D'Arville », « chambres d'hôtes, piscine, séminaires ». Correction : la frise situe, la section détaille (suites à thèmes, piscine chauffée, cours de cuisine, au dossier).
- **F2-7 · Venir : plan inventé et parking oublié.** `src/pages/infos.astro:17` : la route sinueuse est dessinée de toutes pièces et n'aide pas à s'orienter, sans mention « schéma ». Le parking privé, affirmé par le site du client, n'apparaît nulle part. Correction : ajouter « Parking privé » près de l'adresse ; légender « schéma, sans échelle » ou remplacer le plan par la photo de façade et l'itinéraire.
- **F2-8 · Étiquettes « signature » non sourcées.** `carte.astro:9-10` : le client ne qualifie ainsi ni le carpaccio de biche, ni le lièvre, ni le chariot, ni le trompe-l'œil ; le homard, lui, n'a pas l'étiquette. Correction : retirer les étiquettes.

### F3
- **F3-1** Un surtitre en capitales sur presque chaque titre (La salle, Cuisine moderne de saison, Du vivier de la maison, Wierde, La suite du D'Arville, Venir à la ferme) ; « Du vivier de la maison » répète le titre. En garder un ou deux.
- **F3-2** La pastille « Rue d'Arville 94, Wierde » flotte sur le ciel du hero et répète le sous-titre et le pied.
- **F3-3** « 19e » sans exposant dans la frise (`maison.astro:10`), avec exposant dans le chapeau.
- **F3-4** « Tendance de saison 73 € » : le dossier note « menu d'actualité jusqu'au 20/12/2026 » sur cette entrée ; à faire confirmer au client avant envoi.

## Hors périmètre du site
- La violation axe (contraste 4,36:1) du QA porte sur la 404 racine `dist/404.html`, pas sur la 404 du site, qui passe.
- `robots.txt` et sitemap signalés par l'audit : niveau racine, pages en noindex.

## Ce qui est bien
1. La vague, le lambris et les fenêtres ondulées sortent des photos du lieu et tiennent sur toutes les pages, mobile compris.
2. La carte en texte réel, prix alignés et descriptions fidèles, avec une navigation de rubriques : gros progrès sur les affiches GIF et PDF actuelles.
3. Socle propre : lien d'évitement au premier Tab, 0 texte caché en reduced motion, 0 débordement de 320 à 1920 px, tableau des services lisible, téléphone en grand.
