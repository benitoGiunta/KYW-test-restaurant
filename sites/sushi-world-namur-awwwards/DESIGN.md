# DESIGN.md : Sushi World Namur, variante awwwards

## Brief
- Sujet : Sushi World, enseigne belge de sushis créatifs (fondée en 2007), restaurant de Namur, Rue de la Monnaie 12. Rolls, amazing rolls, burgers de sushi, poké, plateaux, yakitori. Sur place, à emporter, livraison dans 15 km.
- Publics : midi (menus « Lunch » dès 13,90 €), soir et groupes (menus Party), étudiants et familles, livraison. Métier du site : réserver (Zenchef, téléphone), venir, choisir sur la carte.
- Ressources : 20 photos du client (fonds roses, ardoises noires, feuillage), logo SVG blanc, carte de 286 articles (extrait de 62 lignes réelles). Écartées : photos 03 et 07 (licence « pexels » à confirmer).
- Contraintes : statique, `base` /sushi-world-namur/awwwards/, noindex, pied KYW, aucun faux avis, aucune équipe inventée.
- Hypothèses : voir `src/data/site.ts` (horaires, prix « à confirmer pour Namur », e-mail général de l'enseigne, Zenchef à confirmer). Aucun `placeholder: true` nécessaire.

## Trois concepts
| | Idée | Anchre | Orig. | Adéq. | Faisab. | Portab. |
|---|---|---|---|---|---|---|
| A. **Huit pièces** (matière du métier) | Un roll se coupe en huit : tout le site est tranché net, les images en tranches qui s'écartent. | Les rolls se vendent « 8 pièces », dès 7,90 € | 4 | 5 | 5 | 2 |
| B. **Rayon de 15 km** (lieu) | La carte comme cercles autour de la Rue de la Monnaie, par distance de livraison. | La livraison couvre 15 km | 4 | 3 | 4 | 3 |
| C. **Du soja à 0,80 € au Menu 5 Party** (système formel) | Tout classé sur l'échelle des prix. | Soja 0,80 € ; Menu 5 Party 124,90 € (96 pièces) | 3 | 3 | 4 | 3 |

Test de l'échange : A tombe si on remplace Sushi World par une pizzeria (la pizza se coupe en huit aussi, mais la page « 8 pièces par roll, dès 7,90 € » et les tranches de la photo rose n'appartiennent qu'à un restaurant de rolls). Choix : **A**, la plus propre au métier et la plus faisable. B donne la 404 (« Hors rayon ») ; C donne le colophon du pied (« Du soja à 0,80 € au Menu 5 Party à 124,90 € »).

## Concept Card
- **Idée** : un roll se coupe en huit ; le site aussi.
- **Métaphore** : le coup de couteau net sur le roll, les huit pièces posées côte à côte avec un trait de coupe entre elles.
- **Signature (et recette)** : la photo du hero est coupée en huit tranches verticales (`.tranches`, composant `Tranches.astro`) ; en phase 2 les tranches se rejoignent puis s'écartent au défilement (clip-path et translate échelonnés, recette motion.md « scrub reveal »).
- **Émotion (3 premières secondes)** : un coup de fuchsia plein cadre, de l'appétit, une adresse nette.
- **Verbe** : trancher (arrivées en clip-path `inset`, ease sortante vive, aucune rebondissante, coupe de 0,4 rem entre pièces).
- **Capture** : le hero, « SUSHI WORLD » en noir sur fuchsia, la photo en huit pièces à droite.
- **Ancre** : « 8 pièces » par roll (rolls dès 7,90 € les 8 pièces) ; livraison 15 km.
- **Théâtre** : loader non (restaurant, le premier frame est déjà le meilleur : le mot et la photo) ; WebGL non (les tranches se font en CSS, la photo reste un fond DOM).

## Système
- **Palette** (références : fonds de photos du client, ardoises noires, assiettes en grès) : `ground` riz #fff3f6, `ink` nori #14090f, `muted` #5b4450 (8:1), `line` nori à 20 %, `accent`/`curtain` fuchsia #e6007e (aplats, traits, focus ; texte seulement en grand), repère wasabi #8fb52e (réservé). Trois tons de section : riz, fuchsia (`data-tone="rose"`, texte nori 4,7:1), nuit (`data-tone="nuit"`).
- **Typo** : Clash Display 600 et 700 (display, capitales, interlettrage -0,035em, interligne 0,9, `text-wrap: balance`), Satoshi 400 et 500 (corps 16 à 17,6 px, interligne 1,5). Source : Fontshare via `font.mjs`. 4 fichiers, 2 préchargés. Échelle fluide `--t-mega` à `--t-xs` dans tokens.css. Prix `tabular-nums`, insécables « 24 € », « 11 h 30 ».
- **Grille** : 12 colonnes (4 sur mobile), gutter fluide, lignes fortes à gauche (marge) et au tiers droit (colonne 7), humeurs d'espacement `--serre`/`--normal`/`--aere`. Règle de forme : angles vifs (`--radius: 0`), seul le rond du riz (`.bande__pieces`, `.hors__cercles`) est rond. La coupe : `--coupe` 0,4 rem entre pièces.
- **Mouvement (planifié)** : famille `ease` de l'engine ; durées 0,35 s (petits), 0,6 à 0,9 s (grands) ; verbe trancher. Hovers : CTA = aplat qui entre en tranche (clip-path, fait), nav = trait qui se tranche sous le mot (fait), lignes de carte = décalage de 0,8 à 1,5 rem, images = légère coupe (phase 2). État de repos : les huit tranches du hero « respirent » (écart 0,4 à 0,7 rem, sur l'horloge GSAP, phase 2) ; coupé en mouvement réduit.
- **Composition (accueil)** : 1 poster (h1 en deux lignes, photo en 8 tranches, CTA) ; 2 données (bandeau nuit « 8 pièces par roll, dès 7,90 € » + 8 ronds) ; 3 index (9 catégories, nombre d'articles, « dès ») ; 4 paire asymétrique (nigiri / livreur) ; 5 mur (6 photos décalées, filmstrip à défilement horizontal au téléphone) ; 6 données (4 menus en grands chiffres) ; 7 pied final (appel, adresse, horaires, mot géant). Carte : index à prix alignés, titre collant à gauche, une catégorie par bloc. Mobile 390 px : hero empilé (titre, photo carrée, CTA), index sur deux lignes, mur en rail `scroll-snap`.
- **Test de généricité** : un modèle générique ferait rose + dégradé + cartes à coins ronds. Changé : aplats francs sans dégradé, angles vifs, coupe visible comme motif, prix en tableau typographique, aucune carte arrondie.

## Sur-utilisation de la skill (phase 1)
1. Trois concepts, trois territoires, notés, ancre, test de l'échange : tableau ci-dessus.
2. Aucun exemple travaillé de concepts.md (pas de braise, pavage, gril, cadre, solde courant, phrase unique) : le concept A repose sur la coupe, ce n'est pas un pavage de carte.
3. Concept Card au format exact : ci-dessus, verbe « trancher ».
4. Concept au pied (mot géant, appel, colophon), à la carte (coupe entre lignes, 8 pièces affichées), à la réservation (CTA en tranches) et à la 404 (« Hors rayon » + huit ronds) : `src/components/Footer.astro`, `src/pages/carte.astro`, `src/pages/404.astro`.
5. Moment signature et recette : `Tranches.astro` + `.tranche` (site.css), animation en phase 2.
6. Palette de 6 rôles, références réelles : § Système.
7. Défauts : crème+terracotta non utilisé (riz rosé + fuchsia, justifié par l'identité du client), pas d'acide sur noir, pas de dégradé violet, pas de verre dépoli, pas d'eyebrow, pas de 01/02/03 décoratif, ni Inter, Fraunces, Instrument Serif, Playfair.
8. Test de généricité : § Système.
9. Détails 7 à 8 : sélection fuchsia (`::selection`), focus fuchsia (engine.css `--c-accent`), favicon `public/favicon.svg` (roll tranché), OG composée `public/og.png`, pied final composé (mot géant), 404 dans le concept. Focus dans l'accent : sur les tons `rose` l'accent est blanc.
10. Polices : Clash Display 600/700, Satoshi 400/500, `public/fonts/`, préchargées : clash-display-700 et satoshi-400.
11. Échelle fluide unique : tokens.css `--t-mega` (hero 15,5 rem max) à `--t-xs`, grands sauts (mega/body ≈ 14).
12. Display réglé : `.display` interlettrage -0,035em, interligne 0,9, mots espacés de 0,1em.
13. Corps 16 à 17,6 px, UI 13 à 14 px.
14. Typographie française : insécables, « », apostrophes ’ dans les gabarits.
15. Grille 12 colonnes, lignes fortes (marge, colonne 7). Cadre quatre coins non retenu : le pied et l'en-tête barrés fuchsia remplissent ce rôle.
16. Une famille de section au plus une fois par page : accueil sans doublon.
17. Hero en 3 s : mesuré à 1440×900, 1280×720, 1024×768 : h1, photo et CTA dans la fenêtre (CTA bas à 872, 782, 638 px).
18. Mobile 390 : titre re-réglé, photo carrée sous le titre, mur en `overflow-x` + `scroll-snap`, index sur deux lignes ; aucun débordement horizontal mesuré sur les 4 pages (`scrollWidth` = 390).
