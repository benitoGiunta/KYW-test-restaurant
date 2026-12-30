# Revue raw-skills · Côté Meuse · passe 1 (30/12/2026)

Verdict : A_CORRIGER

Lecture en une ligne de l'idée du site (formée sur les captures, sans DESIGN.md) : on regarde le restaurant à travers les hublots du bateau BelRive, avec la ligne de flottaison pour séparer les sections.

Base : `QA-revue1.md` et ses planches (accueil, carte), plus une mesure ciblée sur le `dist/` (5 pages dont le vrai `404.html`, à 1440, 768, 390 et 360 px). Résultat de la mesure ciblée : 0 erreur console ou réseau, 0 violation axe, 0 débordement, un `h1` par page, `noindex` + mention + logo KYW sur les 5 pages, 0 texte caché en mouvement réduit (accueil). La planche « 404 » du QA est la réponse brute du serveur : ce n'est pas un défaut du site. Les WARN robots/sitemap de l'audit sont des faux positifs connus sous `base`.

## Scores /10

- Design : 6,5. Identité hublots et flottaison tenue, typographie nette, mais grands cercles presque vides et ponts en vignettes de 104 à 158 px (planche accueil).
- Usabilité : 7. Réservation, téléphone et adresse visibles partout, mais en-tête mobile collant de 106 px.
- Créativité : 7. La coupe du bateau et les hublots ne vont que sur ce restaurant ; les trois cercles égaux et le surtitre sur chaque titre sont des réflexes.
- Contenu : 6,5. Plats, prix, adresse, téléphone, e-mail et liens conformes au dossier ; réveillon daté présenté à venir et carte d'été non datée.
- Technique : 8,5. Axe propre, CLS 0, LCP mobile 1076 ms (QA), mais des hublots agrandis jusqu'à 2 fois.

## Findings

### F1

1. **Réveillon présenté comme une offre à venir.** `src/pages/carte.astro:11-18,47-56`, `src/data.js:27-28`. Preuve : « 31 décembre 2026 / Le réveillon à bord, en quatre services / 68 € par personne » et un JSON-LD `Event` `startDate 2026-12-31` dans `dist/cote-meuse/raw-skills/carte/index.html`. `donnees.json` > `alerte_dates` : « ne pas le présenter comme une offre à venir sur les maquettes (au plus comme exemple de menu de fête, sans date) ». La bascule se fait à la date de build et `dist/` est servi sans rebuild : dès le 01/01/2027, l'offre passée reste en ligne. Correction : forcer l'état « exemple de menu de fête » (`reveillonAVenir = false`), sans date ni JSON-LD `Event`, puis rebuild.
2. **Carte d'été montrée en décembre sans la dire estivale.** Accueil (`src/pages/index.astro:44-60`) : « Cuisine de saison · Entrée, plat, dessert : le menu du bord · 48 € » avec « Nage de melons » et « Vacherin glacé » aux fruits rouges. Carte (`carte.astro:19`) : « dernier menu publié », sans saison ni date. Le dossier liste justement « carte estivale toujours en ligne » parmi les faiblesses du site actuel. Correction : écrire « Carte de l'été 2026 (dernier menu publié) » sur l'accueil et la carte.

### F2

3. **« Quatre services » suivi de cinq lignes numérotées.** `carte.astro:50-52` ; planche carte, `m-04-scroll` : 1. Mises en bouche à 5. Dôme exotique. Correction : sortir les mises en bouche de l'`<ol>` (ligne d'accueil non numérotée).
4. **Titre qui déforme l'offre.** `carte.astro:60` « Le menu se partage à table, réservez la vôtre ». Le dossier dit « menu pour toute la table dès 6 couverts », pas des plats à partager ; « la vôtre » tombe mal. Correction : « Réservez votre table à bord » (la règle des 6 couverts est déjà dans l'encadré).
5. **Hublots agrandis, photos molles.** `src/components/Hublot.astro:10` et les `sizes` des appels : un cadre carré sur une photo paysage, rempli en `cover`, demande plus de largeur que le `sizes` n'annonce. Mesures à 1440 (boîte / image servie) : salle de réunion 432x432 / 432x208 (x2,1, visiblement floue en capture d'élément), 404 374x374 / 432x208 (x1,8), ponts de l'accueil 158x158 / 158x76 (x2,1), accueil 346x346 / 345x244 (x1,4), carte 432x432 / 432x273 (x1,6). Les sources montent à 1920x928. Correction : multiplier `sizes` par le ratio largeur/hauteur de la photo (ou recadrer au carré à la génération).
6. **Nom propre passé en minuscules.** `src/components/Pied.astro:13` et `src/pages/infos.astro:18` : `acces.repere.toLowerCase()` donne « au pied de l’enjambée » (6 occurrences dans `dist/`), alors que le titre dit « l'Enjambée ». Correction : ne baisser que la première lettre.
7. **Français fautif.** `src/data.js:51` « Jusqu’à 100 à 150 personnes en événement ». Correction : « De 100 à 150 personnes en événement, sur tout le bateau ».
8. **Trois cercles égaux presque vides.** `index.astro:53`, `src/styles/site.css:110`. Planche accueil `d-03`, `m-02`, `m-03` : environ 300 px de diamètre pour un titre et deux noms en petit corps ; à 390 px, trois écrans de cercles empilés. Correction : réduire les cercles (ou les remplacer par une liste de menu avec les descriptions), surtout sur mobile.
9. **En-tête mobile trop haut.** `site.css:41,49` : 106 px collés en permanence sur deux rangées (12,6 % de 844 px, 14 % de 740 px), fond à 94 % qui laisse transparaître le texte (planche carte `m-02`). Correction : une seule rangée, ou nav non collante sous 760 px, fond opaque.
10. **Ouverture de « Le bateau » déséquilibrée.** `le-bateau.astro:14-22`. Capture ciblée 1440 : le chapeau est une carte posée à cheval sur la photo, la moitié droite au-dessus de la photo est vide ; à 390, la carte cache le haut de la photo. Correction : chapeau sous le `h1`, photo après, ou titre et texte en deux colonnes.

### F3

11. `index.astro:84` « Votre table vous attend sur la Meuse » : phrase de gabarit. `carte.astro:19` « Voici le dernier menu publié, pour donner le ton » : parle de la maquette plus que de la table.
12. Apostrophes mélangées : droites dans les titres (« l'eau », « d'artifice »), courbes dans les données (« l’ensemble »). Passer à U+2019 partout.
13. `twitter:card` absent des 4 pages (audit, `src/layouts/Base.astro`).
14. Liens de 21 px de haut (pied, téléphone, e-mail, « Lire la carte », « Ouvrir le plan ») : espacés, mais sous 24 px ; ajouter un `padding-block`.
15. Surtitre en capitales espacées au-dessus de presque chaque titre (planches accueil et carte) ; en garder deux ou trois.
16. `le-bateau.astro`, bloc presse : le titre de l'article est mis en exergue comme une citation d'éloge. Le dossier donne une vraie phrase de Paris Match (« Que vous vous installiez sur la terrasse ou dans le restaurant intérieur, vous y ressentirez une ambiance unique. »).
17. JSON-LD : `"telephone":"+32 81/61 57 95"` (`Base.astro:34`) ; écrire `+3281615795`.

## Ce qui est bien (à garder)

1. Le héros : `h1`, « Réserver une table », adresse et le vrai BelRive dans le premier écran, à 1440 comme à 390.
2. La carte : entrées, plats, desserts et descriptions conformes à `donnees.json`, sans prix à l'unité inventé ; encadré 48 € clair.
3. La base technique : 0 violation axe aux 4 largeurs, aucun débordement de 360 à 1440, mouvement qui ne cache rien en mouvement réduit.

## Hypothèses

- « Pas de service le midi » (jeudi à samedi) suit le site actuel du client ; la divergence avec Paris Match reste à confirmer par le restaurant, non comptée comme finding.
- Le plan schématique n'a pas été vérifié sur une carte réelle (il se déclare sans échelle).
