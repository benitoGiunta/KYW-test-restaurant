# Revue raw-skills · Loco (Loco Lunch) · passe 1

Verdict : A_CORRIGER

Lecture en une ligne de l'idée du site (avant DESIGN.md) : le mur de carreaux L-O-C-O du comptoir sert de système (héros, formules, 404) et la carte se lit par trois niveaux de prix.

Sources : `QA-revue1.md` et ses planches (accueil, carte), plus des captures ciblées (loco, infos, vraie `404.html`, 320 à 1440 px, clics sur l'index et le choix du format) faites par script sur un serveur local, arrêté ensuite.

## Scores /10
- Design : 7. Identité de marque bien reprise (carreaux, palette, Archivo Black), mais aucun plat à l'image et une page Infos faible (faux plan).
- Usabilité : 6. Numéro invisible à l'ouverture sur bureau ; index de la carte tronqué et titres masqués sur mobile.
- Créativité : 7. Mur de carreaux, 404 « Ce carreau manque au mur », choix wrap, sandwich ou salade qui surligne les prix.
- Contenu : 8. 15 recettes, descriptions et prix conformes à `donnees.json` (script : 0 écart) ; une phrase non prouvée.
- Technique : 7. 0 erreur console, 0 lien interne mort, 0 violation axe sérieuse sur les 5 pages réelles, LCP mobile < 1 s, CLS 0 ; trois défauts de mise en page mesurés.

## Findings

### F0
Aucun.

### F1 (majeurs)
1. **Bureau : le numéro n'est pas visible pour réserver.** « Appeler pour réserver », « Réserver mon lunch », « Appeler » (en-tête) et « Réserver avant 11 h » (carte) sont des liens `tel:`, sans effet utile sur un ordinateur. Sur l'accueil, `main` ne contient pas « 081 » ; le numéro n'apparaît qu'au pied de page. Preuve : `num_visible_dans_main=false` à 1440×900 et 1280×720, `home/d-01-hero.png`. Fichiers : `src/pages/index.astro:24,61`, `src/layouts/Base.astro:88`. Correction : afficher « 081 24 10 21 » dans les CTA et l'en-tête dès 768 px.
2. **Titre du héros coupé sur téléphone en paysage (844×390).** Le `h1` commence à y=43 pour un cadre à y=64 et finit à x=589 pour un cadre à x=567 : « Le lunch » est rogné en haut, « Bruxelles » à droite. Preuve : mesure et capture ciblée (932×430 est correct). Fichier : `src/styles/site.css:68-72` (`--c` calculé sur `100svh`). Correction : ne passer à la grille à 4 colonnes carrées qu'avec une hauteur suffisante (`min-height`), ou laisser le héros grandir.
3. **Page Loco : photo coupée et inaccessible entre 1100 et 1340 px environ.** Dans la frise « Côté cuisine », la première photo commence à x=-97 à 1100 px, -47 à 1200, -7 à 1280, avec `scrollLeft=0` : impossible de la voir en entier. Fichier : `src/styles/site.css:209` (`justify-content: center` sur un conteneur qui déborde). Correction : `justify-content: safe center`, ou marges automatiques sur le premier et le dernier élément.
4. **Carte mobile : l'index des formules est tronqué.** À 390 px, les bords droits des trois puces sont à 236, 490 et 669 px : la deuxième est coupée (« 6,50 € · 7,50 »), la troisième invisible. Preuve : `loco-lunch-item/m-02-scroll.png`, `UL 701/390`. Fichier : `site.css:117-123`. Correction : trois puces compactes sur une ligne (prix d'entrée « dès 5,50 € », « 6,50 € », « 7 € ») ou en colonnes égales.
5. **Carte mobile : un clic sur l'index masque le titre de la formule.** La section se cale à y=128 alors que l'index collant descend à y=173 : 45 px cachés, « Troisième formule » coupé en deux. Preuve : mesure aux ancres 1 et 3, capture ciblée. Fichier : `site.css:16` (`scroll-padding-top: entête + 64px`, l'index mobile mesure 109 px). Correction : `scroll-margin-top` sur `.rubrique` égal à l'en-tête plus la hauteur de l'index mobile. Le bloc fixe (en-tête 64, index 109, bouton d'appel 48) prend aussi environ un quart de l'écran : compacter l'index au défilement.
6. **Phrase non prouvée par le dossier.** « Les suggestions […] changent sur l'ardoise du comptoir. Prix affichés sur place. » Le dossier dit : prix inconnus, ardoise de date inconnue ; ni l'affichage des prix ni l'emplacement au comptoir ne sont établis. Fichier : `src/pages/carte/index.astro:79`. Correction : « Les suggestions suivent les saisons : demandez-les au téléphone » ou seulement « Les suggestions suivent les saisons ».
7. **Aucun plat à l'image pour une sandwicherie.** Le héros montre une lampe chauffante en cuivre ; le reste montre couteaux, trancheuse, évier et produits bruts. La direction le justifie (aucune photo de plat au dossier), mais le dossier demande des photos libres illustratives. Preuve : `home/planche.png`, `carte/index.astro` (trancheuse sous « Le pain de viande maison »). Correction : quelques photos libres de sandwichs, wraps et salades signalées « illustratives » ; à défaut, ouvrir sur les produits (chou rouge, patates douces, poires) plutôt que sur la lampe.

### F2 (mineurs)
8. **Infos : le « plan » n'informe pas.** Une barre noire « Rue de Bruxelles », un carreau et « 80 » occupent environ 370 px de haut au bureau et ressemblent à un élément cassé (`infos/index.astro:21-25`). Correction : vrai plan statique (OpenStreetMap, image locale attribuée) ou bloc adresse compact avec le lien.
9. **Infos : réseaux et e-mail répétés deux fois de suite.** « Loco, aussi sur les réseaux » précède le pied de page qui donne les mêmes trois liens (`infos/index.astro:48`). Correction : supprimer la section.
10. **Page Loco : la mosaïque des valeurs se répète.** Le carreau L sert deux fois (Local, Folie), deux tuiles n'ont pas de texte, « loco = fou en espagnol » redit le titre juste au-dessus, et la cinquième reste seule sur mobile. Correction : quatre valeurs, la folie portée par le titre.
11. **Carte : la photo glissée avant « Patati Patata » casse la liste** (grand vide, nom aligné en bas, prix décalé) et montre des poires absentes de la recette (`carte/index.astro:61-62`). Correction : la sortir de la liste ou la retirer.
12. **Héros bureau : bande crème vide de 114 px sous le mur** à 1440×900 (bas du héros à 786 px), sans amorce de la section suivante. Correction : remplir la hauteur ou remonter « Trois prix, 15 recettes ».
13. **320 px : « Appeler » est coupé dans l'en-tête** (« Appele », `nav` 243 px pour 230). Fichier : `site.css:46-47`. Correction : réduire l'écart ou le corps sous 360 px.

### F3 (finitions)
14. L'index de la carte garde une formule « en cours » après le retour en haut de page (`aria-current` reste sur `#formule-2` ou `#formule-3`) : le retirer au-dessus de la première rubrique (`src/scripts/mouvement.js`, § 3).
15. Coupures de titres : « Rue de Bruxelles / 80 » (Infos) ; poser une espace insécable entre « Bruxelles » et « 80 ».
16. « Première / Deuxième / Troisième formule » n'apprend rien, et les puces de prix de l'index ne disent pas quel prix est wrap, sandwich ou salade.
17. « Le pain de viande maison » : « 3 recettes : Pain de viande maison, … » est tautologique, et la photo montre la trancheuse, pas le pain de viande.
18. Bouton d'appel collant hors de tout repère (axe `region`, modéré, toutes les pages en mobile).

## Écartés (faux positifs du QA)
- Contraste 4,36:1 sur la 404 : capture de la 404 racine `dist/404.html`, pas de `loco-lunch/raw-skills/404.html` (0 violation).
- `<h3>` dupliqué « T'chin T'chin » : c'est le nom du plat.
- `robots.txt` et `sitemap` absents : présents dans `dist/loco-lunch/raw-skills/`.

## Ce qui est bien (à ne pas casser)
- Le système de carreaux de l'identité, du héros à la 404, et le mobile qui écrit « LOCO » sur une ligne.
- La carte complète et exacte, avec le choix « Je le prends en » qui surligne le bon prix sur chaque ligne sans cacher les autres.
- Socle propre : un seul `h1` par page, JSON-LD avec adresse et horaires, `noindex`, mention et pied KYW partout, 0 débordement de page de 320 à 1440 px, contenu visible en mouvement réduit.
