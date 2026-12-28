# Revue raw-skills · El Greco · passe 1

Verdict : **A_CORRIGER** (F0 : 0, F1 : 4, F2 : 6, F3 : 5)

Lecture en une ligne de l'idée du site (avant DESIGN.md) : la carte d'une maison grecque peinte au lavis bleu, sans aucune photo, qui pousse à réserver par téléphone.

Base de la revue : `QA-revue1.md` et planches (accueil, carte), puis contrôles ciblés sur les 5 pages aux largeurs 320, 390, 768, 1024, 1440 et 1920 (`.logs/el-greco-r1-check.log`, `.logs/el-greco-r1-check2.log`).

Mesures : build OK ; 0 erreur console ; 0 lien interne mort ; 0 débordement de page ; 62 lignes de carte, noms et prix présents (0 écart avec `donnees.json`) ; un `h1`, pied KYW et `noindex` sur les 5 pages ; CLS 0 ; LCP mobile 844 à 888 ms (QA).

## Scores /10
- **Design : 5.** Palette et typographie tenues, mais le lavis du héros est visiblement pixellisé et les boutons laissent sortir leur texte.
- **Usabilité : 7.** Téléphone partout, filtre et ancres de la carte fonctionnels ; en-tête collant de 112 px au mobile, grillades repliées.
- **Créativité : 6.** Le pinceau donne une identité, mais répété sur presque chaque élément il devient un tampon.
- **Contenu : 7.** Carte complète et exacte ; accompagnements absents, plan dessiné faux, heure de fermeture omise.
- **Technique : 8.** 680 Ko de `dist`, CLS 0, une seule violation axe sérieuse sur les pages mesurées (décorative).

## Findings

### F0
Aucun.

### F1
1. **Le texte des boutons sort de l'aplat.** `src/styles/site.css:61-63` : le masque réserve 3 rem à droite pour les poils du pinceau, `padding-right` n'en fait que 2,4 rem. Le texte dépasse de 10 px sur « Réserver une table », « Appeler El Greco », « Appeler maintenant », « Comment venir » et « Accueil » (404). Le « t » de « maintenant » (marine sur marine) et le « r » de « venir » (blanc sur chaux) sont en partie illisibles ; axe ne le voit pas. Preuve : captures x2 des boutons, aplat mesuré à largeur - 48 px. Correction : `padding-right` d'au moins 3,2 rem, aussi au survol, puis contrôle à 390 et 1440.
2. **Lavis du héros pixellisé.** `public/lavis.webp` fait **485 × 159 px** (`src/layouts/Base.astro:85`) et couvre environ 1700 × 800 px CSS (`site.css:88`), davantage en DPR 2 ou 3. Blocs et bavures nets sur la capture x2 du héros et au mobile (`home/planche.png`, m-01). C'est la seule image du site et son élément signature. Le même fichier est étiré sur les titres. Correction : source d'au moins 2000 px de large (matière refaite ou vectorisée), avec une version mobile ; vérifier le LCP ensuite.
3. **Plan inventé et direction fausse.** `src/pages/infos.astro:18-24`, `site.css:206-214` : un plan dessiné montre une rue transversale blanche que rien au dossier n'atteste et « Namur centre → » pointe vers l'est. D'après le GPS du dossier (50,4750 N ; 4,8776 E), le centre de Namur est à l'ouest-sud-ouest de Bouge. Rien n'indique que le dessin est schématique. Preuve : captures `infos` 1440 et 390. Correction : retirer la flèche et la seconde rue, ou dessiner un plan fidèle (données OpenStreetMap, avec attribution), ou remplacer le bloc par l'adresse et le lien OSM.
4. **Accompagnements absents de la carte.** Le dossier (« Offre et carte ») dit : grillades, spécialités, poissons et menus enfant servis avec frites, pâtes grecques ou pomme au four, salade et trois sauces froides. La mention ne figure nulle part, alors que « Frites, pomme au four, pâtes grecques » apparaît en supplément à 1,50 € : le visiteur croit que l'entrecôte à 28,90 € arrive seule. Correction : une ligne sous chacune des quatre familles (`src/pages/carte.astro`, donnée dans `src/data.ts`), et l'ajouter à `donnees.json` côté données.

### F2
5. **Heure de fermeture omise.** `src/data.ts:20` : « Service du soir à partir de 18 h » (pied de page et Venir). Le site du client affiche 18:00-23:00. Correction : « 18 h à 23 h, jours d'ouverture au 081 20 07 47 ».
6. **Origine des avis affirmée sans preuve.** `src/pages/index.astro:44` : « avis Google relayé par Trustindex ». Le dossier dit que la source Google de Trustindex n'est pas confirmée (`donnees.json` dit l'inverse : contradiction à lever). Correction : « avis relayé par Trustindex ». La note « 4,2/5 · 700 avis » (`index.astro:48`) mérite la même prudence.
7. **Mêmes avis recyclés.** `src/pages/maison.astro:6-8` : l'avis de « Ced » fournit la grande citation de l'accueil et deux des trois cartes de La maison ; « lf gh » apparaît sur les deux pages. Correction : d'autres extraits du dossier (Go61678557101, Ferdinando Longo) ou fusionner les deux cartes « Ced ».
8. **Aucune image de cuisine, et les marques au-dessus des plats lisent comme des images manquantes.** Accueil, section des cinq plats : une tache bleue floue de la taille d'une vignette coiffe chaque nom, dans une grille décalée avec de grands vides (`home-1440`, `home/planche.png` m-02). Le parti « sans photo » est assumé (DESIGN.md, R7), mais un restaurant ne montre ici ni plat ni lieu, alors que le dossier permet des photos libres marquées illustratives. Correction : au minimum retirer les taches au-dessus des plats et resserrer la grille ; idéalement une ou deux images marquées illustratives.
9. **En-tête mobile trop haut.** 112 px collants à 320, 390 et 768 px (13 % d'un écran de 844), environ 170 px sur la carte avec le rail des familles (`el-greco-item/planche.png`, m-03). Correction : une seule rangée, ou navigation non collante sous la barre logo et Réserver.
10. **Grillades repliées à l'ouverture.** `src/pages/carte.astro:4` (R11) n'ouvre que 3 familles : les 8 grillades (Angus, agneau), annoncées dans l'introduction et la méta description, se réduisent à « 8 choix · ouvrir ». Correction : ouvrir aussi Grillades et Poissons.

### F3
11. « verre 6.00 » (Retsina, carte) : écrire « 6,00 € au verre » et chercher les autres points décimaux dans les descriptions.
12. « 62 lignes, toutes avec leur prix » : jargon de maquettiste, préférer « 62 plats et boissons ». « La maison, sur son site » : attribution maladroite. « trouilhet edith » et « lf gh » : pseudos à mettre en forme ou à remplacer par « avis client ».
13. La maison : « 1986 » en filigrane (`site.css:140`) déclenche l'unique violation axe `color-contrast` (`.annee`, 390 et 1440 ; texte `aria-hidden`) et le bandeau du `h1` lui coupe le bas des chiffres.
14. JSON-LD `Restaurant` sans `openingHours` : acceptable tant que les jours sont inconnus, à ajouter dès confirmation.
15. Venir : adresse écrite trois fois et phrase d'horaires deux fois sur la même page (WARN `audit.mjs`).

## Vérifiés sans défaut (faux positifs du QA)
- « Focus invisible » sur l'`INPUT` de la carte : le radio est masqué et son libellé porte un contour de 3 px.
- Contraste du pied KYW signalé sur la « 404 » du QA : non reproduit sur `404.html`.
- Bouton « Réserver » absent en haut de l'accueil : masqué volontairement (`visibility: hidden`), hors tabulation.
- Éléments « hors cadre » de la carte sous 1024 px : rail de familles à défilement horizontal, sans débordement de page.

## Ce qui est bien
1. La carte : 62 lignes exactes, filtre cuisine ou boissons, ancres qui ouvrent la famille visée.
2. L'appel à l'action téléphonique est clair et constant, avec un grand numéro sur Venir.
3. Cohérence de la palette tirée du logo, contenu lisible sans JavaScript et en mouvement réduit sur les vues contrôlées, poids très faible.

Hypothèses : serveur de contrôle sur le port 4871 (arrêté) ; `dist/` existant réutilisé (aucune source plus récente que le build), pas de rebuild ni de shoot complet.
