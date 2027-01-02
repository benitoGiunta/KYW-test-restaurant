# Revue raw-skills · Gecko Thai Kitchen · passe 1

Verdict : A_CORRIGER (F0 : 0 · F1 : 6 · F2 : 9 · F3 : 6)

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : le comptoir à emporter, où l'on commande un plat par son numéro, dans des carrés orange à blason tirés des deux logos, sur fond de natte.

## Scores /10
- Design : 7. Identité tenue sur les cinq pages (carré orange, ombre d'encre, tickets numérotés) ; le blason recouvre du texte au téléphone et le hero bureau est mal calé.
- Usabilité : 5,5. La recherche par numéro marche (37 et 99 testés) ; la carte de Namur est enfouie, la commande proposée est partout celle de Grez, 3 familles sur 6 sont invisibles dans l'index mobile.
- Créativité : 7. Le numéro comme geste central est propre à ce restaurant ; les blocs « valeurs » et « faits » retombent dans le générique.
- Contenu : 6. 107 plats confrontés à `donnees.json` (57 Grez, 50 Namur), 0 écart de nom ou de prix ; fermetures des jours fériés et traiteur absents.
- Technique : 9. Build OK, 5 pages x 1440 et 390 px : 0 erreur console, 0 violation axe, 0 débordement de page, 0 lien interne mort ; CLS 0, LCP mobile 924 ms au plus (QA).

Mesures de cette passe : QA-revue1 ne couvrait que l'accueil, la carte et la 404 brute. `infos`, `maison` et le vrai `404.html` ont été capturés et passés à axe par script ciblé (hors dépôt). Mention, logo KYW et `noindex` présents sur les 5 pages.

## Findings

### F1 (majeur)
1. **Le blason recouvre du texte à 390 px.** Accueil : le blason Grez mord sur le tréma de « thaïe » dans le `h1`. Infos : il passe sur « 1390 Grez-Doiceau » (« Grez- » illisible à moitié). Preuve : captures 390 px des deux pages ; `styles/global.css:30` (`.carre .blason` en absolu, sans réserve de place). Attendu : réserver la zone du blason (padding ou flottant) sur tout `.carre`, vérifier à 360, 390 et 412 px.
2. **La commande en ligne de Grez est poussée partout, y compris aux clients de Namur.** La barre collante mobile « Commander en ligne · Grez-Doiceau » (`layouts/Base.astro:89`) reste affichée pendant la lecture de la carte de Namur ouverte et sur la page Adresses ; Namur n'a pas de commande en ligne. « Commander » dans l'en-tête (`components/Entete.astro:20`) ouvre Grez sans le dire. Attendu : barre à deux actions (en ligne Grez / appeler Namur), libellé d'en-tête explicite, action Namur quand la carte de Namur est à l'écran.
3. **La carte de Namur est cachée.** C'est un `<details>` fermé après les boissons (`pages/carte.astro:85`), sans lien en tête de page ni dans l'index des familles. Le client de Namur lit des prix de Grez plus élevés (Tom Yam végétarien 10,00 € à Grez, 9,50 € à Namur). Attendu : choix Grez / Namur visible dès l'ouverture de la carte.
4. **Index des familles coupé à 390 px.** La liste fait 852 px dans 390 px. On voit « Soupes, Salades, Entrées » pile au bord, sans indice de défilement : « Plats principaux », « Desserts » et « Boissons » semblent ne pas exister (captures `m-02` à `m-05` de la carte ; `styles/global.css:141-142`). Attendu : retour à la ligne sur deux rangs, ou débord visible avec fondu, et famille active recentrée.
5. **Jours fériés absents.** Le dossier dit : Namur fermé les jours fériés, Grez ouvert (jours fériés inclus). Le mot « férié » n'apparaît sur aucune page ; « Ouvert du mardi au samedi » fait se déplacer un client un jour férié. Attendu : la ligne sur les fériés dans les deux tableaux, les cartes d'adresse et le pied (`data.js:63` et `:66`, `pages/infos.astro`).
6. **Le service traiteur a disparu.** Aucune occurrence de « traiteur » sur le site, alors que le dossier et `donnees.json.traiteur` le donnent (repas festifs sur mesure, Namur et Brabant wallon) et que l'ancien site lui consacre une page. Attendu : une section avec contact (photo `13-traiteur-stand` disponible), sans prix ni formule inventés.

### F2 (mineur)
7. **Logo de Grez pour les deux adresses.** L'en-tête de chaque page et `public/og/accueil.jpg` affichent « gecko GREZ-DOICEAU » ; à 52 px il est illisible. Sur l'image OG, la photo recouvre en plus le cavalier et le « o ». Attendu : signature « gecko » sans ville (texte ou recadrage) et OG recomposée.
8. **Hero bureau mal composé (1440 px).** « à » reste seul en fin de première ligne, le blason flotte entre le titre et la photo, le titre touche presque la photo. Attendu : coupure « Cuisine thaïe / à emporter », blason ancré au coin du bloc.
9. **Faute de français** : « carte et prix propres à Rue de la Halle » (`pages/carte.astro:88`). Attendu : « propres à la rue de la Halle ».
10. **Texte de remplissage et jargon de maquette.** Le bloc de l'accueil recopie les quatre chaînes de `valeurs`, dont « Fait maison (« Home made by Geckos ») » sous le titre « Home made by Geckos, du wok au carton ». « Pas de précuit, pas de réchauffé » revient au hero, dans ce bloc et en `h1` de L'esprit. « Deux carrés orange, deux villes » et « Ce que le carré orange promet » ne veulent rien dire pour un visiteur (`pages/index.astro:23,60,66`, `pages/maison.astro:53`). Attendu : phrases rédigées, « Deux adresses », un seul emploi de chaque formule.
11. **Affirmations plus larges que le dossier.** « chaque plat se commande par son numéro » (`index.astro:31`) : procédure déduite. « Des soupes aux desserts, tout est cuisiné à la commande » (`maison.astro:56`) : le dossier dit seulement « pas de précuit, pas de réchauffé ». « 42 numéros » ne vaut que pour Grez (Namur : 38). Attendu : reformuler et préciser « à Grez-Doiceau ».
12. **Carte de Namur : la même grille de prix répétée 17 fois** (« cornet / boîte ou assiette : … », avec une double espace avant le second prix), un mur de texte au téléphone. Attendu : un tableau unique en tête de famille, comme pour Grez.
13. **Tableaux d'horaires peu lisibles.** Lundi (et dimanche à Namur) : « fermé » sous « Midi », case « Soir » vide, ce qui se lit « fermé le midi ». À 390 px chaque créneau passe sur deux lignes (« 17 h – / 21 h 30 »). Attendu : « fermé » sur les deux colonnes (`colspan`), créneaux insécables.
14. **Faux plan.** « De la chaussée de Wavre à la rue de la Halle » montre deux étiquettes et un pointillé sur un grand aplat vide : aucune information de lieu (`pages/infos.astro:41`). Attendu : vrai repère (distance non inventée, plan statique) ou bloc compact d'itinéraires.
15. **Chrome fixe trop haut sur la carte mobile** : en-tête, index et barre de commande occupent environ 220 px sur 844. Attendu : en-tête qui se replie au défilement ou barre plus basse.

### F3 (finition)
16. L'esprit : trois cartes égales « faits » ; la troisième n'a pas de titre et répète mot pour mot la description du Gecko's Mix de l'accueil.
17. Un surtitre en capitales au-dessus de chaque `h1` (accueil, adresses, L'esprit, 404) et d'un `h2` de l'accueil.
18. Pied mobile : « Home made by Geckos » est collé sous « Adresses et horaires », comme un cinquième lien.
19. Plat trouvé par son numéro : le prix touche la bordure du cadre de mise en évidence (`styles/global.css:243`, ajouter un padding).
20. Avis en anglais en très grand sur un site français, sans traduction (`lang="en"` bien posé) : ajouter une traduction en petit.
21. Ni allergènes (« demander sur place ») ni délai de préparation d'environ 30 minutes, tous deux au dossier.

## Ce qui est bien (à ne pas casser)
1. La recherche par numéro : saisie, défilement, plat tamponné, message clair pour un numéro absent ; le formulaire reste caché sans JavaScript.
2. La fidélité de la carte : 107 plats, noms et prix identiques au dossier, numéros d'origine, mention « piquant » écrite.
3. Le socle technique et l'identité : axe à 0 sur les cinq pages, JSON-LD avec les horaires des deux adresses, 404 à la voix du lieu, blasons et natte repris de l'existant.
