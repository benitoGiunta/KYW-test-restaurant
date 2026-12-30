# Revue raw-skills · Ko Lanta · passe 1
Verdict : A_CORRIGER

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : l'arche dorée de l'enseigne découpe toutes les photos, les numéros et les jours d'ouverture, sur fond bordeaux et crème.

Périmètre et mesures : planches QA (accueil, carte) ; script complémentaire sur les 5 pages (dont maison, infos et 404.html, absentes du QA) à 1440, 768, 390 et 320 px. Build OK (QA), 0 erreur console, 0 lien interne mort, 0 débordement de page, mention, logo et noindex partout, JSON-LD présent. 56 plats et 2 menus présents, aucun avis ni chiffre inventé repéré. LCP mobile ralenti (CPU x4, 1,6 Mbit/s) 1,1 à 1,2 s, CLS 0, 134 à 157 Ko (accueil, maison, carte ; 2 passes).

Scores /10
- design 7 : système d'arche cohérent et lisible sur les 5 pages ; mais base de l'arche cassée sur l'accueil mobile (F1-4).
- usabilité 6 : numéro invisible dans le premier écran de l'accueil et de la carte sur bureau, rubrique « Menus » coupée (F1-1, F1-2).
- créativité 7 : numéros et jours en arches, tableau préparation x viande ; accueil ensuite très sage (liste, deux cartouches, une phrase).
- contenu 6 : faits fidèles ; commentaire sur le site dans le texte client, fautes recopiées, maison et accueil maigres.
- technique 8 : poids et vitaux excellents ; une violation axe sérieuse sur maison mobile, non vue par le QA.

## Findings

### F1 majeurs
1. **F1-1 · Numéro non affiché là où l'on clique pour réserver** (`src/components/Reserver.astro`, `src/components/Entete.astro:14`). La réservation est par téléphone seulement, mais « Réserver » et « Réserver par téléphone » sont des liens `tel:` sans numéro : sur ordinateur le clic ne donne souvent rien. Preuve : `home/d-01-hero.png`, carte 1440 (le numéro n'apparaît que dans le pied et sur Venir). Attendu : « 081 13 88 53 » visible près du CTA de l'accueil, de la fin de carte et, sur bureau, dans l'en-tête.
2. **F1-2 · Index de la carte coupé sur tous les bureaux** (`src/styles/global.css:129`). `scrollWidth` 1414 contre `clientWidth` 1320 à 1440 et 1920 px (1398/1280 à 1280) : « Menus » est effacé par le masque (« Me… »), et une souris ne fait pas défiler horizontalement. Attendu : toutes les rubriques visibles dès 1024 px (libellé « Bœuf, scampi et canard, autrement » raccourci, écarts réduits ou retour à la ligne).
3. **F1-3 · Le texte parle de la maquette, pas du restaurant** (`src/pages/maison.astro:43` et `:28`). « c'est elle qui dessine chaque page de ce site » et le titre « Trois arches sur la salle » sont des notes de direction artistique. Attendu : supprimer la fin de phrase, titrer « La salle ».
4. **F1-4 · Accueil mobile : le surtitre recouvre le bas de l'arche** (`src/styles/global.css:81-84`). Mesure à 390 px : figure de 129 à 494 px, surtitre à fond bordeaux de 442 à 494 px. La photo est tronquée de 52 px et la base du liseré réapparaît sous « ASIAN FUSION » comme un trait isolé (`home/m-01-hero.png`). Attendu : surtitre sous l'arche entière (ou arche réduite), liseré fermé sur la photo.
5. **F1-5 · Maison mobile : défilement horizontal inaccessible au clavier** (`src/pages/maison.astro:29`, `global.css:186`). axe `scrollable-region-focusable` (serious) sur `.arcade__rang` à 390 et 320 px ; deux photos sur trois sont hors écran. Attendu : empiler les trois photos, ou `tabindex="0"` avec un nom accessible.

### F2 mineurs
6. **F2-1 · Fautes du site client recopiées** (`donnees.json` via `src/data/site.ts`, `src/pages/carte.astro:16`). « Nouilles thaïs » (thaïes), « Sauté aux gingembres » (au gingembre), « Coquilles St-Jacques sauté » (Saint-Jacques sautées), « aigre douce » (aigre-douce), « 550/600 gr » (g), « Raviolis aux coriandres » (à la coriandre), « Boeuf » dans les deux menus alors que le reste écrit « Bœuf » (`oe()` non appliquée aux menus). Attendu : corriger à l'affichage, prix et noms thaïs inchangés.
7. **F2-2 · Accueil maigre** (`src/pages/index.astro`). Ni salle, ni Meuse ou repère, ni horaires avant le pied, ni lien de contenu vers La maison : hero, quatre plats, deux prix, une phrase sur le homard. Attendu : un bloc court « la salle et comment venir » avec une photo de salle, « fermé le mardi » et le lien Venir.
8. **F2-3 · Page La maison sans cuisine, et fréquence inventée** (`src/pages/maison.astro:48`). « La cuisine, au jour le jour » au-dessus de trois liens sociaux : aucune fréquence de publication n'est connue. Le dossier donne une matière non utilisée (ingrédients frais, techniques classiques et touche contemporaine, nouveau restaurant). Attendu : titre neutre (« Suivre Ko Lanta ») et deux phrases tirées du site client.
9. **F2-4 · Carte mobile : 170 px d'en-têtes collants** (en-tête 109 px sur deux lignes + index 61 px, soit 20 % d'un écran de 844 px, `v. m-02-scroll.png`). Attendu : en-tête mobile sur une ligne ou navigation masquée au défilement.
10. **F2-5 · « 56 numéros, du Tom Yum au homard »** (`src/pages/carte.astro:15`). La carte numérote de 1 à 53a (56 plats) et le homard est le n° 48, pas le dernier. Attendu : « 56 plats, du Tom Yum au homard ».

### F3 finitions
11. **F3-1** Venir : le schéma (positions dessinées) n'est pas légendé « schéma indicatif, non à l'échelle » (`src/pages/infos.astro`).
12. **F3-2** Venir : la photo des panneaux montre « Parking strictement réservé aux membres du R.Y.C.S.M. » (dossier : ne pas annoncer de parking) ; recadrer sur les deux enseignes.
13. **F3-3** Index de la carte bureau : `top: 3.6rem` (58 px) pour un en-tête de 68 px, l'index passe 10 px dessous (`global.css:128`).
14. **F3-4** Apostrophes droites dans les textes visibles (« n'existe », « l'arche », « l'ail ») : passer en « ’ ».
15. **F3-5** Menu B, deuxième service : « Mixte » seul ne dit rien ; préciser auprès du client (ne pas inventer la composition).
16. **F3-6** Carte : le n° 12 « Assortiment » est sorti des Entrées chaudes et placé avant Potages sans dire que c'est une entrée ; la suite saute de 11 à 13. Ajouter « Entrée · la spécialité de la maison » ou un renvoi à sa place.

## Ce qui est bien
1. Le tableau « Currys et sautés » (préparation x viande, numéros et piments) rend 56 plats lisibles, au bureau comme au téléphone.
2. L'arche tirée de l'enseigne (photos, numéros, semaine avec mardi fermé) donne une identité propre au lieu.
3. Sobriété technique et honnêteté : 134 à 157 Ko en mobile, CLS 0, aucune donnée inventée (ni avis, ni e-mail, ni équipe).
