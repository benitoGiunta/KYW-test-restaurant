# Jury 1 : entreprise-generale-d08-piece-par-piece (pièce par pièce)

Estimation, sans lien avec Awwwards. **Auto-notation (`self`)** : la session d'agent n'a pas d'outil Agent, donc pas de
critique neuf. La notation se fait sous le brief du critique (`references/quality-bar.md`), sur les captures et les
mesures seules : ni code source, ni DESIGN.md, ni jury précédent n'ont été lus. Six pages le 22/12/2026 : home,
services, réalisations, entreprise, devis, 404 réelle.

Preuves : `.shots-entreprise-generale-d08-piece-par-piece-jury1/` (home et services : agent captures ; réalisations,
entreprise, devis et `404-vraie` capturées par ce jury sur le port 4515, captures postérieures au build de 21:18),
`audit.txt` dans le même dossier.

**L'idée, telle que lue :** une entreprise générale montre cinq parties de maisons (deux pièces, trois extérieurs) dans
une enfilade horizontale sur aplat vert, et une colonne fixe allume, pour chacune, les services qu'elle a demandés ;
le visiteur coche ensuite ses propres parties pour préremplir son devis.

**Note pondérée du critique : 6,7** (0,4 × 6,5 + 0,3 × 7,0 + 0,2 × 6,5 + 0,1 × 6,5 = 6,65, échelle stricte)
**Estimation jury : environ 7,8** (critique + 1,1, décalage de `calibration.md`)
**Bande, sur l'estimation :** zone Site of the Day (7,2 et plus)

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 6,5 | `home/d-01-hero` à `d-04-scroll` : bicolore vert et crème franc, capitales condensées maîtrisées, colonne de services et bande image et titre nettes. Mais les photos sont des photos de téléphone floues avec un badge vert incrusté et le reflet du photographe (`home/d-01`, `m-01`, `realisations/d-05`). Le quart haut droit du hero est vide (`home/d-01`). Les pages intérieures sont des grilles crème génériques avec des lignes orphelines (`gabarits-item/d-01`, `d-02`, `realisations/d-02`, `d-03`, `d-07`). L'accent du Ù manque dans « D'OU » (`home/d-06`). |
| Usabilité (30 %) | 7,0 | « Devis » est fixe dans l'en-tête de chaque page, bureau et mobile (`*/d-01`, `*/m-01`), et le téléphone est dans la navigation. Le survol des CTA inverse le fond (`home/h-02-rest/hover`). Le focus est visible (`home/k-02`) et le mouvement réduit empile l'enfilade (`home/r-02-mid`). « Et chez vous, quelles parties ? » prérempli le devis (`home/d-05`). Défauts : pas de filtre aux réalisations, seulement un index de liens (`realisations/d-01`) ; images non peintes sur mobile (`realisations/m-03`, `m-05`) ; lien « Voir les chantiers » minuscule et isolé sous un seul service (`home/d-02`). |
| Créativité (20 %) | 6,5 | La mécanique « la colonne allume les services de la partie » se lit (`home/d-02` à `d-04`), elle est reprise en étiquettes sur mobile (`home/m-02`, `m-03`) et en case à cocher pour le devis (`home/d-05`). La 404 « Cette pièce n'existe pas » prolonge le concept (`404-vraie/d-01`). Mais l'idée vit sur un seul écran : services, réalisations, entreprise et devis abandonnent bande, aplat et enfilade (`gabarits-item/d-01`, `realisations/d-01`, `devis/d-01`). |
| Contenu (10 %) | 6,5 | Contenu réel et vérifié : six services détaillés (`gabarits-item/d-02` à `d-06`), BCE et accès à la profession avec leur source, zone, équipe de 4, horaires (`entreprise/d-06`, `d-07`). Les exemples sont marqués (« Titre et descriptif d'exemple », étiquettes « exemple »). Défauts : légendes descriptives sans fiche projet (commune, année, durée), répétitions relevées par l'audit (×5, ×9), tableau d'équipe redondant (« Deux ouvriers qualifiés : Ouvriers ») (`entreprise/d-02`). |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 7,0 | Un h1 par page, titres hiérarchisés ; audit : 0 FAIL ; les WARN robots et sitemap sont de faux positifs sous `base` (le build les produit). |
| Animations/Transitions | 6,5 | Enfilade horizontale épinglée (`home/d-02` à `d-04`), survols réels (`translate`, inversion de fond) ; `noHoverChange` sur le logo seulement ; pages intérieures quasi statiques (`gabarits-item` idleMotion false). |
| Accessibilité | 7,5 | 0 violation axe sur les six vraies pages (`*/report.json` a11y), 11 à 12 arrêts clavier avec focus visible, repli en mouvement réduit. La violation de contraste de `404/` vient de la sonde brute de serve.mjs, pas du site (la vraie 404 : 0). |
| WPO | 6,5 | LCP mobile de 0,9 à 1,0 s, mais 2,1 s sur les réalisations ; CLS 0 partout. Les réalisations pèsent 2,3 Mo d'images sans `srcset` (33 `<img>`, 0 srcset), d'où les cadres vides sous 4G lente (`realisations/m-03`, `m-05`). |
| Responsive | 7,0 | Aucun débordement (overflowX false partout), colonne remplacée par des étiquettes sous chaque photo sur mobile (`home/m-02`). Logo en cible de 148 × 19 px. |
| Markup/Méta | 7,0 | noindex et mention « Maquette KYW, certaines données sont illustratives » sur les six pages ; pied KYW à un logo ; apostrophes droites (`&#39;`) dans les titres. |

## Lecture étalon : `proche`

Planche à deux : `home/d-03-scroll.png` (frame la plus forte : façade à baie cintrée, colonne de services, titre crème
sur vert) contre `data/portfolio-entreprise-generale/captures/zzdp/desktop-frame-3.png` (zzdp, 7,7).

- **Composition** : la bande tient. L'aplat franc porte des colonnes nettes, avec l'image à gauche et le titre sous
  l'image ; la colonne fixe joue le rôle des valeurs de zzdp. C'est la même grammaire, au même niveau de netteté.
- **Typographie** : couleur sur couleur respectée (crème sur vert), capitales condensées au corps juste. zzdp garde une
  avance de finesse (grotesque large très serrée, deux niveaux seulement), alors que d08 empile quatre niveaux dans la
  colonne (titre, chapeau, services éteints et allumés, note d'exemple).
- **Soin du détail** : l'écart est là. zzdp a des photos d'architecture nettes et un cadrage dirigé ; d08 a des photos
  de téléphone floues et agrandies, un badge vert incrusté (coin bas droit de `home/d-02`, `m-01`) et le reflet du
  photographe dans la première image (`home/d-01`). Le glissement sans à-coup ne se juge pas sur des images fixes.
- Verdict `proche` : la bande égale l'étalon ; la matière photo et le fait que le dispositif reste sur la seule home
  l'empêchent d'être `egal`.

## Lecture métier

- **Parcours principal V2 (devis)** : trouvable en moins de 3 s et à un clic depuis chaque page. Le bouton « Devis »
  plein est dans l'en-tête, bureau et mobile, sur les six pages, y compris la 404. Sur la home s'y ajoutent le CTA du
  hero, les cases « Et chez vous, quelles parties ? » qui préremplissent le devis, et le formulaire en bas de page.
- **V5 (réalisations puis contact)** : 9 chantiers avec légendes par photo et un lien devis par chantier, mais aucun
  filtre par type ou par commune (la fiche les demande). Les données de commune, d'année et de durée ne sont pas
  prouvées : leur absence est correcte, celle des filtres ne l'est pas.
- **Contenus obligatoires** : présents. On trouve les services (6, détaillés), les réalisations, la méthode (5 étapes,
  sans durée, faute de donnée), la demande de devis (type, parties, commune, surface, budget, échéance, téléphone), la
  zone (Malonne, provinces de Namur et de Hainaut, Brabant wallon) et les garanties prouvées (BCE et accès à la
  profession, avec leur source). La décennale et le délai de réponse sont omis à juste titre (dossier : « ne rien
  affirmer », « pas de délai de réponse »).
- **Données d'exemple** : marquées là où elles s'affichent. « Exemple : services associés d'après les photos. » est
  dans la colonne et sous chaque service, « Titre et descriptif d'exemple » sur chaque chantier, une étiquette
  « exemple » sur 3 étapes de la méthode. Les chiffres et coordonnées affichés (équipe de 4, 25 ans, 2010, horaires,
  adresse, e-mail, TVA) sont vérifiés dans `client/donnees.json` et `site-actuel/`.

## Corrections, les plus rentables d'abord

1. **F1 · creativite** : les pages intérieures abandonnent la signature. Il faut la porter aux réalisations, où chaque
   chantier deviendrait une bande horizontale sur aplat vert avec la colonne des services allumés. Aux services, il
   faut alterner les aplats vert et crème et reprendre l'enfilade des parties concernées, au lieu des grilles crème à
   3 colonnes (`realisations/d-01` à `d-07`, `gabarits-item/d-01` à `d-06`).
2. **F1 · technique** : sur mobile, les images des réalisations restent non peintes en 4G lente (`realisations/m-03`,
   `m-05` : cadres vides sous les légendes). Il faut des `srcset` et `sizes` (480, 960 et 1280 px) et passer la page
   de 2,3 Mo d'images sous 900 Ko.
3. **F2 · design** : les photos doivent être nettoyées. Le badge vert incrusté au coin bas droit des photos de salle de
   bain doit être rogné (`home/d-02`, `home/m-01`, `realisations/d-05`, `gabarits-item/d-04`). La première frame de
   l'enfilade montre le reflet du photographe dans le miroir (`home/d-01`) : il faut la recadrer ou ouvrir sur la
   façade cintrée, plus nette.
4. **F2 · design** : dans le hero de la home, le quart haut droit est vide et l'enfilade ne commence qu'à 480 px
   (`home/d-01`). Il faut raccourcir le hero (le chapeau et les CTA sous le titre) pour que la première frame entre
   dans l'écran.
5. **F2 · usabilite** : réalisations sans filtre. Il faut ajouter un filtre par partie (salle de bain, pièce sous
   toiture, façade, terrasse, abords) et par type, avec le vocabulaire déjà employé par le site (`realisations/d-01`).
6. **F2 · usabilite** : le lien « Voir les chantiers » n'existe que sous « Extensions et annexes », en 13 px
   (`home/d-02`). Il faut en donner un à chaque service de la colonne, à taille de lecture, ou le supprimer.
7. **F2 · design** : des grilles restent à moitié vides. Sur les services, « Construction neuve » n'a qu'une photo
   dans une grille à 2 colonnes, moitié droite vide (`gabarits-item/d-01`, `d-02`) ; sur les réalisations, des lignes
   n'ont qu'une photo (`realisations/d-03`, `d-07`). Il faut adapter la grille au nombre d'images (pleine largeur pour
   1, 2 colonnes pour 2 ou 4).
8. **F2 · design** : l'accent du Ù est coupé dans « LES CHANTIERS D'OU VIENNENT CES PARTIES » (`home/d-06`), alors que
   le source porte « où ». C'est un masque de révélation ou un interlignage trop serré : il faut ajouter du padding
   haut au masque.
9. **F3 · contenu** : l'audit relève des répétitions. « Parties de maisons où il intervient » et « Exemple : services
   associés d'après les photos. » reviennent 5 fois sur les services : une seule note en tête de page suffit.
   « Demander un devis pour un chantier de ce type » revient 9 fois : il faut nommer le chantier (« Un devis pour une
   annexe »).
10. **F3 · contenu** : le tableau d'équipe est redondant (« Deux ouvriers qualifiés : Ouvriers », « Un apprenti :
    Apprenti ») (`entreprise/d-02`). Il faut le fondre en une ligne ou ne garder que la ligne d'Eric Depasse.
11. **F3 · design** : des apostrophes droites restent dans les titres (L'ÉQUIPE, D'OU, N'EXISTE). Il faut les passer
    en ’.
12. **F3 · usabilite** : le logo fait une cible de 148 × 19 px sur mobile (smallTargets) et ne réagit pas au survol
    (noHoverChange sur 4 pages). Il faut agrandir sa zone cliquable à 44 px de haut et lui donner un soulignement au
    survol.

## Mesures

- LCP mobile : home 996 ms, services 920 ms, réalisations 2 136 ms, entreprise 944 ms, devis 952 ms, 404 904 ms.
  CLS 0 partout.
- FPS au défilement : 54 à 60 (bureau headless en GPU logiciel), 60 sur mobile. Aucun débordement horizontal.
- axe : 0 violation sur les six vraies pages, avec 5 à 11 contrastes à revoir à la main. La violation sérieuse de
  `404/` vient de la sonde brute de serve.mjs.
- Survol : CTA à fond inversé, liens à soulignement animé ; `noHoverChange` sur le logo seulement (services,
  réalisations, entreprise, devis).
- Audit : 0 FAIL et 6 WARN (4 répétitions, robots et sitemap faux positifs sous `base`). La page la plus lourde est
  réalisations, avec 2 372 Ko dont 2 303 Ko d'images.
- Non noté : la sensation du glissement horizontal et des révélations, qu'on ne voit pas sur des images fixes.

## Verdict : A_REVISER

La note pondérée du critique (6,7) est sous le seuil de 8, avec 2 F1 (signature absente des pages intérieures, images
mobiles des réalisations non peintes). L'étalon est `proche` et il n'y a aucun F0.
