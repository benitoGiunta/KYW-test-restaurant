# Revue raw-skills · L'Huile sur le Feu · passe 1
Verdict : BLOQUANT

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : une boutique d'huiles devenue table, où chaque assiette pend à son huile (étiquettes, flacons, niveaux dorés entre sections) et où l'arche de la façade encadre les photos.

## Scores /10
- Design 5 : palette, arches et vagues d'huile sont cohérentes (planche accueil), mais le premier écran se chevauche à 1024 et 1280 (F0) et les titres collent à leur chapeau (écart mesuré : 0 px).
- Usabilité 6 : navigation, réservation et carte claires, 0 lien interne mort, mais deux bandes défilantes inaccessibles au clavier et 164 px d'en-têtes collants sur la carte mobile.
- Créativité 7 : la chaîne d'étiquettes et la rangée de flacons sont propres à ce lieu ; les flacons sont sept formes CSS identiques.
- Contenu 7 : prix, horaires, adresse, téléphone et menus conformes à donnees.json ; un prix de menu attribué à un plat et une promesse « chaque plat a son huile » que la carte contredit.
- Technique 8 : 0 erreur console, 0 débordement (390/768/1024/1440), CLS 0, LCP mobile ~1 s (QA), JSON-LD avec adresse et horaires ; une violation axe « serious » absente du QA.

Contrôles complémentaires (script ciblé, 5 pages x 390/768/1024/1440) : 0 erreur, 0 débordement, 1 h1 par page, mention + logo KYW + noindex partout, 404 du site designée. Le contraste 4,36:1 signalé par le QA sur la « 404 » ne se reproduit pas sur `/404.html` (ce n'est pas la page du site).

## Findings

### F0 (bloquant)
- **R1 · Premier écran : texte masqué et chevauchements à 1024 et 1280.** `src/styles/global.css:108-112` et `:281` : `.scene__texte` occupe les colonnes 1 à 7, `.scene__arche` les colonnes 6 à 12, même rangée, et le titre monte à 10rem. Preuve : capture ciblée 1024x768, le chapeau « Ici, l'huile d'olive est le point de départ » passe sous la photo (« d'olive » illisible) ; le titre recouvre « Rue de Marchovelette » du médaillon. À 1280x720, « est » entre dans la photo et le médaillon reste recouvert. À 1440 (`home/d-01-hero.png`), « r le » est posé sur la photo et les flammes.
  Correction attendue : borner le chapeau et les actions à gauche de l'arche (colonnes 1 à 5), réduire le corps du titre pour qu'aucune lettre ne coupe le bord de la photo par le milieu (ou chevauchement voulu sur un aplat uni seulement), descendre ou déplacer le médaillon hors de la zone du titre. Vérifier à 900, 1024, 1280x720, 1440 et 1920.

### F1 (majeur)
- **R2 · « Menu Gourmet, le plat · 49,90 € » (fait faux).** `src/data.js:72`, page La maison (`.rangee__flacons`) ; 49,90 € est le prix du menu trois services (donnees.json), pas d'un plat. La même rangée aligne six prix à la carte : le visiteur lit un filet de sébaste à 49,90 €. Correction : « Dans le Menu Gourmet » avec « menu 3 services 49,90 € », ou aucun prix.
- **R3 · Bandes défilantes inaccessibles au clavier (axe `scrollable-region-focusable`, serious).** `.chaine` (`index.astro:40`, 1080 px dans 390, aucun élément focalisable) à 390/768/1024 ; `.rangee__flacons` (`maison.astro:42`) à 390/768/1024. Au téléphone, seuls 2 plats sur 6 ou 7 sont visibles, sans indice net (`m-02-scroll.png`). Correction : `tabindex="0"` et `aria-label` sur une région (sans casser `role="list"`), troisième étiquette franchement entamée ou mention de glissement, ou passage en grille sous 900 px.

### F2 (mineur)
- **R4 · « Chaque plat a son huile » / « chaque assiette reçoit l'huile choisie pour elle ».** `index.astro:37`, `carte.astro:28`. Sur la carte affichée, environ 12 plats sur 40 citent une huile (aucune pour la Pinsa, les casarecce, la lasagne aux blettes, le risotto, les penne). La formule vient de la « matière à site » du dossier, pas d'une donnée par plat. Correction : « Des huiles choisies plat par plat » / « Truffe, piment, ail, mandarine, menthe : l'huile entre dans la recette ». De plus, « Huile de Toscane » est une origine : ne pas la compter comme « huile aromatisée » (`maison.astro`, « L'huile d'abord »).
- **R5 · « sur place » inventé.** `carte.astro:77` : « Huile à la truffe blanche » (prix `null`) affiche « sur place », sans sens et absent du dossier. Correction : ne rien afficher, ou retirer la ligne.
- **R6 · Titres collés au texte.** `global.css:21` (`margin: 0`) sans marge après `.affiche` : écart h1 vers élément suivant de 0 px sur les 5 pages à 390 et 1440 (`m-01-hero.png`, « Ce flacon est vide », « Des Pouilles à Namur »). Correction : marge basse de .35 à .5em sur `.affiche`, revérifier la tenue du premier écran.
- **R7 · En-têtes collants trop hauts au téléphone.** En-tête de 105 px sur toutes les pages à 390, plus la barre de rubriques sur la carte (bas à 164 px sur 844, soit 19 %). Correction : navigation sur une seule ligne compacte, ou en-tête qui se réduit au défilement.
- **R8 · Médaillon « Réserver » factice.** Page Infos : grand disque au seul mot « Réserver », non cliquable (`infos-1440.png`, `infos-390.png`, occupe ~180 px avant le numéro). Correction : le supprimer ou en faire le lien Barestho.
- **R9 · « À goûter en premier ».** `carte.astro:56` : recommandation de la maison qu'aucune source ne donne (le choix suit les photos disponibles). Correction : « En images ».

### F3 (finition)
- **R10** · Deux repères `contentinfo` (axe `landmark-no-duplicate-contentinfo`) : `.pied` + pied KYW. Remplacer le `<footer>` du site par un `<div>` dans `Pied.astro`.
- **R11** · Alt du hero « en cuisine ouverte » (`index.astro:27`) : le dossier le marque « à confirmer » ; retirer.
- **R12** · Plan stylisé (Infos) : tracé de rue et position du n° 19 imaginaires, « n° 19 » barré par le pointillé, allure d'image de remplacement. L'alléger ou le remplacer par une carte fidèle.
- **R13** · Accueil : la phrase d'horaires complète apparaît deux fois à la suite (bandeau « Midi ou soir » puis pied). Raccourcir le bandeau.
- **R14** · Flacons (La maison) : sept formes identiques, étiquettes qui masquent le bas ; le libellé Linguine tombe à 15 px sur 5 lignes. Nom d'huile visible à côté du plat souhaitable sur le flacon lui-même.

Hypothèses : « depuis 2005 » (site officiel ; annuaires 2002/2007) et l'authenticité des photos restent à confirmer par le client, couvertes par la mention de maquette ; les tirets demi-cadratins des plages horaires signalés par l'audit sont corrects en français.

## Ce qui est bien
1. Données pratiques exactes et centralisées (`src/data.js`) : prix, horaires, adresse, liens réels (Barestho, réseaux, itinéraire), JSON-LD complet.
2. Carte longue très lisible : rubriques ancrées, noms et prix alignés, séparateurs « étagère », bon rendu à 390 px.
3. Identité propre au lieu : arches tirées de la façade, vagues d'huile entre sections, étiquettes par huile, 404 « Ce flacon est vide ».
