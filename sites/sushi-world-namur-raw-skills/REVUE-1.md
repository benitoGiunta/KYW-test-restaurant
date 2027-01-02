# Revue raw-skills · Sushi World Namur · passe 1

Verdict : BLOQUANT

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : la table rose de l'enseigne, où photos et blocs sont des assiettes-galets posées avec une ombre franche.

Scores /10 :
- design 7 : identité rose/soja cohérente et hero fort (`home/d-01-hero.png`), mais les plateaux sont des disques blancs vides (`d-02`, `m-02`).
- usabilité 6 : carte filtrable et barre Réserver/Appeler, mais nav mobile coupée et une ancre morte depuis l'accueil.
- créativité 7 : les galets et leur ombre tiennent les 5 pages.
- contenu 4 : 286 prix exacts, mais résidus d'aspiration visibles, allergènes retirés, promesses non tenues.
- technique 8 : 0 erreur console, 0 requête en échec, 0 violation axe, CLS 0, LCP mobile 1,0 s (QA-revue1.md).

Vérifié : les 286 prix concordent avec `donnees.json` ; adresse, téléphone, horaires, réservation, Instagram conformes ; mention KYW, logo, noindex, JSON-LD, skip link présents ; liens internes 200.

Décompte : F0 = 3, F1 = 5, F2 = 9, F3 = 5.

## Findings

### F0 bloquant
- **F0-1 Résidus d'aspiration dans la carte** · `src/data/site.json:260,1014,1040,1160,1417`. « œuf. menu menu » (Wraps Poulet, Tataki Thon snaké), « poisson. grand sashimi world 24 » (Petit Sashimi World), « indiana rollallergénes … menu » (Menu Love), « produit laitier . menu » (Framboise). Preuve : capture ciblée du filtre « menu menu » (2 plats affichés). Correction : nettoyer les 5 descriptions.
- **F0-2 Allergènes perdus et information partielle** · `site.json:856` (Tiger Roll saumon grillé) et `:902` (Salmon Burger) : `donnees.json` donne « allergéne: produit laitier, oeuf, céréale, sésame, poisson », le site l'a supprimé. Seuls 5 plats sur 286 affichent des allergènes, sans avertissement : le visiteur peut croire que les autres n'en ont pas. Correction : rétablir les deux listes (orthographiées) et ajouter en tête de carte « Allergènes : la liste affichée est incomplète, renseignez-vous au restaurant avant de commander ».
- **F0-3 T-invente : nombre de convives** · `src/pages/index.astro:11,33,37`. « 2 / 3 / 4 / 5 pers. » et « Un plateau pour deux, une fête pour cinq » sont déduits des noms ; ni le dossier ni `donnees.json` ne donnent de nombre de personnes. Correction : afficher le nombre de pièces, qui est sourcé (Menu Love 26, 3 Party 44, 4 Party 80, 5 Party 96), et retitrer sans convives.

### F1 majeur
- **F1-1 Promesse fausse** · `index.astro:43` « Le détail de chaque plateau est sur la carte » : 27 plateaux sur 28 n'affichent qu'un nombre de pièces (seul Menu Love est détaillé ; Petit Sashimi a sa composition). Preuve : capture ciblée de la famille ouverte. Correction : « Tous les plateaux et leurs prix sont sur la carte ».
- **F1-2 Ancre morte « Push-Pop »** · `index.astro:13` pointe `#nouveautes` ; l'id est `nouveaute` et les Push-Pop sont dans « Sushi Rolls ». Mesure : au clic, on arrive en haut de la carte, rien ne s'ouvre. Correction : `sushi-rolls` (idéalement ancre sur le premier Push-Pop).
- **F1-3 Plateaux lus comme des images manquantes** · `index.astro:37`, `global.css:127`. Quatre galets blancs vides avec une petite pastille ; à 390 px ils occupent environ 2 écrans (`home/m-02-scroll.png`, `m-03`). Correction : une photo du dossier ou le nombre de pièces en grand dans chaque galet, et en mobile une grille 2 x 2 compacte.
- **F1-4 Navigation mobile tronquée sur toutes les pages** · `global.css:89-90`. À 390 px « Infos et ac… » est coupé (scrollWidth 464 pour 390, barre de défilement masquée) ; `home/m-01-hero.png`. Correction : les 3 liens doivent tenir (flex:1, corps et paddings réduits).
- **F1-5 « donner son avis » sans lien** · `src/pages/infos.astro:61`. Le titre « Réserver, suivre, donner son avis » n'offre que réservation, Instagram et la note. Correction : retirer « donner son avis » ou lier la fiche Google.

### F2 mineur
- **F2-1 Français de la carte** · `site.json` : « pces » (2), « pieces » (1), « allergénes/allergéne », « légérement », « tériyaki », « sesame » ; « roll frits au saumon » (`:856` et suivantes), faute introduite (la source dit « Roll frit »). Correction : relecture des descriptions.
- **F2-2 Ombre du titre en mobile** · `global.css:105`. L'ombre 6px 7px de « rue de la Monnaie » se superpose aux lettres et fait un effet de double impression (`home/m-01-hero.png`). Correction : environ 3px 3px sous 860 px.
- **F2-3 Saisonnier** : les « Tulipe » de fêtes ouvrent la famille « Nouveautés » en janvier (`donnees.json` les marque d'un sapin, retiré sur le site ; le dossier les dit saisonnières). Correction : les retirer ou les étiqueter « fêtes ».
- **F2-4 Livraison et commande absentes** : le dossier donne la livraison dans un rayon de 15 km et la commande en ligne ; le site ne dit que « sur place ou à emporter ». Correction : ligne dans Infos avec le lien de commande de l'enseigne.
- **F2-5 Plan inventé** · `infos.astro:38` : rues tracées sans base géographique, non signalées. Correction : tracé réel (OSM) ou mention « schéma, pas à l'échelle ».
- **F2-6 Presse** · `maison.astro` « On en parle » : deux articles sur l'ouverture au Luxembourg, dont un titre anglais sans `lang="en"`. Correction : contextualiser (« L'enseigne dans la presse luxembourgeoise ») et ajouter `lang`.
- **F2-7 Répétitions** : « préparés à la commande, jamais à l'avance » mot pour mot (accueil et La maison) ; « famille/familiale » 4 fois sur La maison, dont les trois jetons « Frais / Minute / Famille » qui redisent le texte. Correction : resserrer.
- **F2-8 Cibles tactiles** : 6 liens de 18-19 px de haut en mobile (pied, « Une enseigne familiale ») ; QA-revue1.md. Correction : hauteur minimale 24 px.
- **F2-9 Fluidité mobile** : 28-29 i/s, pire frame 67 ms (accueil, carte ; CPU x4). Cause probable, non mesurée : `box-shadow` animé au défilement (`mouvement.css`). Correction : animer `transform` seul et remesurer.

### F3 finition
- **F3-1** `carte.astro` : « 286 plats » compte 31 boissons ; le chapeau « Chaque famille s'ouvre d'un geste… par pièce ou par portion » est du remplissage et inexact (prix au plat ou au plateau). Préciser aussi « prix communs à l'enseigne ».
- **F3-2** Infos : « Venir jusqu'à la table » collé à l'adresse (`shot infos d-05`, mobile `m-04`) : ajouter une marge.
- **F3-3** Apostrophes droites (« L'enseigne », « s'ouvre ») mêlées aux typographiques (« Guaca’roll ») : unifier en ’.
- **F3-4** Note Google 4,1/5 (70 avis) : lue via un agrégateur (dossier, « à confirmer ») : à valider avec le client.
- **F3-5** La 404 du site n'est servie qu'à `/404.html` ; une URL inconnue rend la 404 racine partagée `dist/404.html` (contraste en échec). Hors périmètre du site : à signaler au pipeline, ne rien toucher ici.

## Ce qui est bien
1. Hero accueil : titre ancré dans la rue, photo sur rose, Réserver et Appeler visibles (bureau et mobile).
2. Carte : 286 prix exacts, familles repliables, filtre sans accents, barre mobile fixe.
3. Système galet + ombre tenu partout, photo de façade et horaires clairs dans Infos ; socle technique propre.
