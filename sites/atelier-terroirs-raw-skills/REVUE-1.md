# Revue raw-skills · L'Atelier Terroirs · passe 1

Verdict : **BLOQUANT** (F0 : 1 · F1 : 4 · F2 : 6 · F3 : 5)

Lecture en une ligne (avant DESIGN.md) : un restaurant-bar de terroir dont le moulin à poivre (mascotte) découpe les photos, cercle les titres et sépare les sections.

Preuves : planches de `QA-revue1.md` + captures ciblées dans `.shots-atelier-terroirs-raw-skills-revue1/preuves/` (pages entières bureau 1440, `m-all.png` = 5 pages à 390, `vp.png` = accueil à 768/900/1024/1280/1920/360).

## Scores /10
- Design 6 : palette, Young Serif et carte très tenues (`d-carte.png`), mais le moulin-signature paraît cassé (F1-1, F1-2).
- Usabilité 7,5 : réservation partout, 17 liens internes en 200, sommaire de carte qui suit ; en-tête collant lourd sur mobile.
- Créativité 7 : la silhouette de moulin et les bandes de grains sont propres à ce lieu.
- Contenu 6 : carte et horaires fidèles, mais une invention en h1, un plan fictif et les salles vidées.
- Technique 8,5 : build OK, 0 erreur console, 0 requête en échec, 0 débordement, CLS 0, LCP mobile 0,8 à 1,3 s.

## Findings

### F0-1 · T-invente · « Un moulin à poivre sur chaque table »
- `src/pages/atelier.astro`, h1 et chapeau : « Un moulin à poivre sur chaque table » / « Le vrai, en bois, est posé sur les tables. »
- Rien dans `dossier.md` ni `donnees.json`. La photo 03 affichée juste à côté montre un moulin **noir** (`d-atelier.png`, `crop1.png`) ; un seul moulin en bois est visible, en terrasse (photo 02).
- Correction : h1 et chapeau limités à la mascotte (« La mascotte de la maison est un moulin à poivre »), sans « chaque table » ni « en bois ». Vérifier `<title>`, description et alt.

### F1-1 · Le fût (signature) se dessine mal : barre en travers des images, tête décrochée
- `src/styles/global.css:59-61` : `padding-top: 14%` se calcule sur la largeur, mais `.fut__bague { top: calc(14% - 1.2%) }` sur la hauteur.
- Mesures à 1440 : la bague mord l'image de 25 px (carte), 17 px (plan infos), 15 px (accueil) ; sur l'Atelier la tête flotte 24 px au-dessus de l'image.
- Sur carte et infos, la barre sombre est peinte sur la photo et sur le plan (`d-carte.png`, `d-infos.png`) ; sur accueil elle passe derrière (l'animation `pose` crée un contexte d'empilement) et ne dépasse qu'en moignon à droite (`crop1.png`).
- Correction : positionner tête et bague par rapport à la même référence que l'image (conteneur commun ou unités `cqw`), ordre d'empilement explicite ; contrôler les 4 pages à 390 et 1440.

### F1-2 · Accueil : les aplats crème derrière le titre entaillent la photo
- `src/styles/global.css:91-95` (`margin-right: -30%` et `span::before` fond crème).
- Deux rectangles arrondis décalés mordent le fût à 900, 1024, 1280, 1440 et 1920 (`vp.png`, `crop1.png`) : on lit un bug de superposition, l'arrondi gauche de la silhouette disparaît.
- Correction : supprimer les aplats et ne plus chevaucher (titre plus petit ou photo décalée), ou un chevauchement franc sans plaque, contraste mesuré.

### F1-3 · T-invente · Plan d'accès dessiné avec des rues fictives
- `src/pages/infos.astro`, `svg.plan` : trois routes inventées, repère au carrefour, libellé « Rue des Hayettes ». « Plan stylisé » n'existe que dans le `<title>` invisible.
- Un visiteur le lit comme un vrai plan (`d-infos.png`, section « Pour venir »).
- Correction : remplacer par un tracé réel (données OSM autour de 50,4226 / 4,7538, attribution) ou retirer le plan et garder adresse + lien Maps avec un visuel non cartographique.

### F1-4 · Salles de réunion : offre du client réduite à une ligne sans issue
- `src/pages/atelier.astro`, tableau `pots` : « Des salles de réunion à louer. » Ni capacité, ni tarif, ni contact, ni lien (`d-atelier.png`).
- Le dossier donne trois salles (Sel&Poivre, Sel, Poivre), 20 à 45 personnes, dès 180 € HTVA, sans accès PMR. Le site actuel y consacre une page : la maquette fait moins bien.
- Correction : bloc « Salles » avec les trois salles, capacités et prix « dès » HTVA (tarifs de Sel et Poivre à recouper avec `site-actuel/pages/salles/`, le dossier et la page divergent), mention PMR, e-mail et téléphone.

### F2-1 · « Une table ce jeudi soir ? » figé
- `src/pages/index.astro`, section `.appel`. Aucun script ne le met à jour : faux six jours sur sept (le 01/01/2027 est un vendredi). Correction : « Une table pour ce soir ? » ou « Réserver une table ».

### F2-2 · Menu et plats à emporter périmés présentés en « Exemple »
- Carte : « Exemple : le menu servi du 7 au 20 décembre 2026 » et « les plats de la semaine du 11 décembre 2026 » (`d-carte.png`), avec entrées « Menus » et « À emporter » au sommaire.
- Une offre périmée au premier coup d'oeil. Correction : formules et prix sans liste datée de plats, ou libellé « Dernier relevé, à titre illustratif ».

### F2-3 · Texte : trois formules qui sonnent faux
- Carte : « Produits locaux nommés, plats faits maison, frites maison. » (« produits nommés » est du vocabulaire de cahier des charges ; « maison » deux fois).
- Accueil : « Au comptoir, un café signé et une blanche de Namur » (signé par qui ?) → « Cafés Maison Delahaut et Blanche de Namur au comptoir ».
- Atelier : « Passez goûter la moutarde Bister » (appel à réserver pour un condiment de marque).

### F2-4 · Faits du dossier non exploités
- « quatre vignerons partenaires » sans aucun nom (La Bastide Saint-Dominique, Meyer Jean-Luc & Bruno, Château La Prise, Domaine Passot) ; carte-cadeau en ligne absente. Correction : nommer les domaines, ajouter un lien carte-cadeau si l'URL réelle existe.

### F2-5 · 768 px : composition bureau écrasée
- `v768.png` : environ 250 px vides sous l'en-tête, photo de 322 px reléguée en bas à droite. Le point de rupture est à 47,99 rem (`global.css:99`). Correction : passer en une colonne jusqu'à environ 56 rem.

### F2-6 · Mobile : en-tête collant trop haut sur la carte
- 390 px : en-tête sur deux lignes (111 px) + sommaire collant (55 px) = 166 px, soit 20 % de l'écran (`m-all.png`). Correction : compacter l'en-tête au défilement ou ne garder collant que le sommaire.

### F3
- F3-1 : surtitre en petites capitales au-dessus de chaque h1 (4 pages), tic de gabarit.
- F3-2 : horaires, colonnes « Midi / Soir » en pastilles pleines ou creuses sans légende, redondantes avec les heures.
- F3-3 : h1 d'Infos « Rue des Hayettes, Floreffe » : on attend « Horaires et accès » ; l'adresse est répétée juste dessous.
- F3-4 : Atelier, « Les vins » : photo paysage recadrée en portrait, bouteilles coupées et floues.
- F3-5 : Atelier bureau, grand vide avant « Sur l'étagère » avec la mascotte isolée en haut à droite.

## Écartés après contrôle (ne pas « corriger »)
- 404 du QA (contraste, cible 128×20) : c'est la réponse brute de `serve.mjs` ; `404.html` a son h1 et son titre. Axe non relancé dessus.
- Tirets de l'audit : demi-cadratins de plages horaires. Sitemap : présent dans `dist/`.
- `/atelier/` et `/infos/` (non capturées par le QA) : shootées ici, 0 erreur, 0 débordement, 0 violation axe sérieuse.
- Mention, logo KYW, `noindex`, liens externes (réservation, Instagram, Facebook), horaires, adresse, téléphone, prix relus : conformes.

## Hypothèses et questions pour le client
- Adresse Floreffe retenue (BCE) alors que le site actuel dit « Namur (Suarlée) » : à confirmer.
- Prix contrôlés : `src/donnees.json` identique à `data/` ; carte recoupée avec `menus.txt` et les pages capturées (menus, emporter), chou-fleur compris : aucun écart relevé.

## Ce qui est bien
1. La carte : hiérarchie suggestions / rubriques / prix très lisible, sommaire collant qui suit la rubrique, sans un plat inventé.
2. Typographie et palette tirées du lieu (Young Serif, vert, terracotta, bois), bandes de grains et bagues de titre cohérentes.
3. Robustesse : lien d'évitement en premier, dégradé en mouvement réduit, LCP et CLS excellents, photos réelles avec alt descriptifs.
