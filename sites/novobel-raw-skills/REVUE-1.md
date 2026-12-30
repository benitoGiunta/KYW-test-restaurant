# Revue raw-skills · Novobel · passe 1

Verdict : A_CORRIGER (F0 : 0, F1 : 5, F2 : 6, F3 : 7)

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : un entrepreneur de Namur dont le logo (volumes pliés, escalier jaune) devient le système graphique : plaques anthracite extrudées, pans coupés, marches, coupe d'immeuble.

Hors périmètre du site, à trancher par la session mère : Novobel n'est pas un restaurant (`dossier.md`, BCE 0726559494). Le site est bien une maquette d'entreprise de rénovation ; sa place dans un lot de restaurants reste à décider.

## Scores

- Design 7/10 : système cohérent et propre à la marque (planches accueil, projets, métier), mais la photo d'ouverture est en grande partie masquée.
- Usabilité 6/10 : liens, téléphone et clavier fonctionnent, mais débordement à 360/375 px et focus quasi invisible dans l'en-tête.
- Créativité 6,5/10 : la coupe d'immeuble et la marche sont des idées justes ; cube et plan factice sont décoratifs.
- Contenu 5,5/10 : faits et coordonnées exacts, mais affirmations ajoutées, titres abstraits et phrases génériques.
- Technique 8/10 : build OK, 0 erreur console, 0 violation axe (6 pages, 390 à 1440), 21 URL internes en 200, LCP mobile 0,9 s, CLS 0.

## Findings

### F1 (majeur)

1. **R-01 · Débordement horizontal de l'accueil sous 384 px.** `scrollWidth` 385 pour 360 ; 384 pour 320 et 375. La plaque et la photo sont coupées à droite, « Construction » (44 px) touche le bord. `src/styles/site.css:86-90`, `--t-affiche`. Preuve : `.logs/novobel-rs-p3.log`, captures ciblées 360 et 375. Correction : réduire le corps minimal du titre d'accueil (ou `min-width: 0` sur les enfants de la grille avec un corps fluide) ; vérifier à 320, 360, 375.
2. **R-02 · La plaque cache le sujet de la photo d'accueil.** À 1440, la table et les deux fauteuils (décrits par l'alt) sont entièrement derrière la plaque ; il reste un mur et un miroir. Surface couverte : 48 % à 390, 60 % à 1024. Preuve : `d-01-hero.png`, à comparer à `og.png` (même photo, table visible). `src/styles/site.css:87-88, 185-187`, `index.astro`. Correction : plaque à droite ou plus basse/étroite, ou `position` et cadrage qui laissent la table visible ; sur mobile, réduire le recouvrement.
3. **R-03 · Focus clavier presque invisible dans l'en-tête.** Contour `#e6da09` sur fond `#f2f0eb`, contraste environ 1,25:1 (3:1 attendu). Preuve : `k-02` à `k-04-focus.png` ; mesure sur « Le métier ». `src/styles/site.css:31`. Correction : retirer `.entete` de la règle jaune (contour anthracite).
4. **T-04 · Lien de famille non prouvé (T-invente).** « La famille Mata » et « Une entreprise de famille à Namur » reposent sur trois administrateurs BCE de même nom ; le site client ne parle que d'une « approche familiale ». `maison.astro:8, 11, 30, 32-33`, meta `index.astro:13`. Correction : « Les administrateurs » (ou retirer les noms, issus de la BCE et non du site client) ; h1 et descriptions sur « approche familiale ».
5. **T-05 · Organisation inventée (T-invente).** « une seule équipe », « un seul interlocuteur », « sur un même chantier » : le dossier dit seulement « gestion de projet de l'étude à la remise des clés ». `index.astro:19`, `metier.astro:14, 28`, `site.ts:27`. Correction : reprendre la formule du dossier.

### F2 (mineur)

6. **T-06 · Photos probablement de stock présentées comme Novobel.** `01-site` à côté de « Quatre bâtiments, une nouvelle vie », `05-site` à côté de l'entreprise de famille (`photos/index.json` : « probable stock ») ; l'alt de `09-site` dit « appartement rénové », ce que son champ `sujet` ne dit pas. Correction : légende « photo d'illustration » sur les vues de stock ; alt de 09 limité au visible.
7. **R-07 · H1 d'accueil cassé à 1024 px** : « Construction / et / rénovation / à Namur » (88 px, 4 lignes). Preuve : capture ciblée 1024×768. `site.css:218-219`. Correction : corps fluide sous 1100 px ou `et&nbsp;rénovation`.
8. **R-08 · Plan de contact : la marche jaune barre « RUE EMILE CUVELIER »** à 390 px (et 360, 320 d'après les boîtes mesurées). Preuve : `contact-390.png`. `site.css:169-171`. Correction : descendre ou masquer `.plan__marche` sur mobile. Le plan lui-même est une géographie dessinée au hasard : l'assumer comme schéma ou le supprimer au profit du lien d'itinéraire.
9. **R-09 · En-tête mobile lourd** : 116 px collants sur deux rangs (14 à 17 % de l'écran), et le `mask-image` estompe le « t » de « Contact » même sans défilement à faire (nav 390/390). Preuve : toutes les captures mobiles. `site.css:233-234`. Correction : un seul rang collant (ou en-tête non collant), masque seulement en cas de débordement.
10. **T-10 · Titres de maquettiste et phrases passe-partout** : « Une coupe, quatre étages », « Trois faces, un même volume », « Ce qui tient l'ensemble », case « Ouvrage », « Quatre savoir-faire », « La structure du bâtiment, avant tout le reste », « Ce qui fait vivre le bâtiment ». `projets.astro:19`, `maison.astro:19-20`, `contact.astro:35`, `metier.astro:14`, `site.ts:23-28`. Correction : dire ce que le visiteur lit (« Nos quatre projets », « Nos engagements ») et supprimer la case « Ouvrage ».
11. **T-11 · Répétition** : « De l'étude aux clés » (h1), puis « De l'étude à la remise des clés » (h2) sur la même page métier, et encore sur l'accueil. `metier.astro:13, 27`. Correction : un h2 différent.

### F3 (finition)

12. Contact, 1440 : la grille du cartouche laisse une demi-case vide à droite de « Réseaux » (`contact.astro:28-34`).
13. Maison : petit cube (libellés 16 px) isolé dans un grand vide ; la liste des valeurs n'est visible que par lui.
14. Tics de gabarit : surtitre au-dessus de presque chaque titre, numéros 01 à 04 décoratifs.
15. Projets, 390 : « une » seul sur sa ligne dans le h1 (`projets-390.png`).
16. `twitter:card` absent des 5 pages (audit).
17. `08-site` (736×552) recadrée en 4/5 : environ 440 px de large utiles pour 360 px affichés, floue en densité 2.
18. Paysage 844×390 : « Appeler Novobel » du hero sous le pli (bas à 543 px).

Non retenus : 404 « color-contrast » du QA (c'est la 404 brute de la racine ; `404.html` du site : 0 violation) ; `robots.txt` et sitemap (faux positifs sous `base`).

## Ce qui est bien

1. La coupe d'immeuble de la page Projets (quatre étages, avant et après) : lisible à 390 comme à 1440, fidèle au dossier.
2. La charte tirée du logo (anthracite, jaune, pans coupés, marche) tenue sur les six pages, avec des survols nets.
3. Contact : téléphone en très grand, `tel:`, `mailto:`, itinéraire ; noindex, mention, logo KYW et JSON-LD présents partout, sans horaire ni avis inventé.
