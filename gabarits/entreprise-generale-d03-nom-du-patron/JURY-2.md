# Jury 2 — entreprise-generale-d03-nom-du-patron (passe 2)

Estimation, sans lien avec Awwwards. **Auto-notation (self)** : l'outil Agent n'est pas disponible dans cette session,
le critique n'a donc pas pu être un sous-agent neuf. Notation faite sur les seules captures et mesures, sans lire le code
source ni les jurys précédents, sous le brief critique de `references/quality-bar.md`. 22/12/2026.

Preuves : `.shots-entreprise-generale-d03-nom-du-patron-jury2/` (build 22:04, captures 22:06 et suivantes, donc
postérieures au build). L'agent captures avait couvert 3 pages (accueil, une fiche chantier, la 404 brute de serve.mjs).
J'ai capturé les 5 autres types de page une à une, serveur sur le port 4505 : `p-services`, `p-realisations`,
`p-a-propos`, `p-devis` et `p-404` (vraie `404.html`). Audit : `.logs/entreprise-generale-d03-nom-du-patron-jury2-audit.log`.

## Score card

**L'idée, telle que je la lis :** le site est le cartouche d'un plan d'entrepreneur, avec le nom, le numéro de téléphone
en titre, la BCE et les accès à la profession rangés dans des cases à filets. Chaque page est une « feuille n/5 » qui se
déplie depuis ce cartouche, et le téléphone reste fixé en bas de l'écran.

**Note du critique : 7,6** (0,4 Design + 0,3 Usabilité + 0,2 Créativité + 0,1 Contenu, barème strict)
**Estimation jury : environ 8,7** (critique + 1,1, `calibration.md`)
**Bande, sur l'estimation :** zone Site of the Day (7,2 et plus)

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,5 | `home/d-01-hero` : le frame fonctionne seul comme une affiche. « Depasse » et « 0479 25 26 16 » sont en grotesque monumentale, la typographie sert d'image ; les cases ont des filets fins et réguliers ; la palette tient en 3 teintes (anthracite, os, terre cuite) et la seule case pleine est le devis. Le système est cohérent sur toutes les feuilles (`p-*/d-01`, avec le bloc « Feuille n/5 »). Ce qui retient la note sous 8 : les pages intérieures répètent le même gabarit de ligne en 3 colonnes, avec de grands vides sous les listes courtes (`p-services/d-03`, « Annexes · Garages ») ; la feuille du patron n'a pas d'image et reste un tableau de texte (`p-a-propos/d-01`, `d-03`) ; la photo de détail du bardage est agrandie à 1 400 px et se voit floue et pixelisée (`gabarits-item/d-06`, `d-07`) ; la même photo de l'annexe en bois revient 4 fois (`home/d-01`, `home/d-05`, `p-services/d-03`, `p-realisations/d-01`). |
| Usabilité (30 %) | 8 | L'orientation est immédiate : barre numérotée 1 à 5 avec la feuille active en clair, et téléphone fixe à droite sur chaque page bureau (`p-*/d-01`). Sur mobile, une barre basse « Feuilles · téléphone · Devis » (`*/m-01`). LCP mobile freiné entre 1 100 et 1 812 ms, CLS 0, aucun préchargeur, défilement à 59-61 i/s, aucun débordement. Le lien d'évitement est le premier arrêt clavier sur les 8 types de page et le focus est visible (`home/k-01`). `noHoverChange` est vide partout. Le formulaire de devis tient en 3 étapes (`p-devis/d-02`, `m-02`). Ce qui manque pour 9 : la plupart des survols restent discrets (léger fond et filet supérieur, `p-realisations/h-03`). |
| Créativité (20 %) | 7,5 | L'idée du cartouche de plan appartient au métier et ne passerait pas à une autre marque. Elle tient la mise en page, l'étiquette « Feuille n/5 », la 404 « feuille 0 » réduite au cartouche et au téléphone (`p-404/d-01`) et la transition qui déplie la feuille (`home/d-90-transition-b`, le titre de la fiche glisse depuis la case). Elle ne va pas jusqu'au bout : au repos, rien ne rappelle le pli (`idleMotion` false) et la grille reste une grille propre plutôt qu'un plan. |
| Contenu (10 %) | 7 | Les données sont réelles et précises : BCE, TVA, 9 accès à la profession, zone, horaires, équipe (« Deux ouvriers qualifiés · Un apprenti »), 2010 et 25 ans, avec une source KBO citée (`p-a-propos`). Les textes d'exemple sont marqués en pointillé (`home/d-05`, `p-services/d-06`). En revanche, les fiches chantier n'ont ni commune, ni année, ni surface, ni durée : ce sont des albums, pas des cas (`gabarits-item/d-02`). Les photos sont honnêtes mais prises au téléphone. |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 8 | Audit : 0 FAIL, un titre distinct par page (« Services \| Entreprise Depasse », etc.), une vraie 404 avec son titre. Les WARN sitemap et robots sont voulus (maquette en noindex). |
| Animations/Transitions | 7 | La transition de page déplie la feuille (`d-90-a`..`c`, puis `d-91`), le retour est continu (`d-92`), le défilement tient 60 i/s et chaque cible répond au survol. Les survols de la navigation et du contact s'en tiennent au fond et au filet (`colorOnly` : h-03 à h-05 sur `p-realisations`), et le site ne bouge pas au repos. |
| Accessibilité | 8 | Lien d'évitement en premier, 0 violation axe sérieuse sur les 7 vraies pages, focus visible, rien ne bouge en mouvement réduit. `reduced.hiddenText` vaut 3 sur l'accueil : la bande contact apparaît au défilement (`home/r-01`). La violation de contraste du QA (4,36:1) ne concerne que la 404 brute de serve.mjs. |
| WPO | 8,5 | LCP mobile entre 1,1 et 1,8 s, CLS 0, aucun préchargeur, JS de 6 Ko gz, 1 015 Ko pour la page la plus lourde, images en srcset. |
| Responsive | 8 | Les vues mobiles sont recomposées et non écrasées : le téléphone passe en tête du cartouche (`home/m-01`), les filtres passent en 2 colonnes (`p-realisations/m-01`), aucun débordement ni petite cible. |
| Balisage/Métadonnées | 8 | Audit : 0 FAIL dans ce domaine. noindex, mention « Maquette KYW » et pied de page `kyw-signature` présents sur les 13 pages. |

## Lecture étalon (unionconstruction.ca)

Planches : `/tmp/claude-0/s/467410499116/scratchpad/d03-jury2-etalon-desktop.png` (hero du gabarit au-dessus du haut de
page Union, en bureau) et `d03-jury2-etalon-mobile.png` (`m-01` et `m-02` du gabarit, puis trois tranches de la page
mobile d'Union).

- **Composition** : le cartouche tient la comparaison. Coordonnées, BCE, accès à la profession et zone sont rangés en
  petites colonnes nettes, et le numéro occupe toute la largeur sans perdre sa lisibilité (`home/d-01-hero`). C'est
  exactement ce que la direction demandait d'égaler. Union laisse davantage de vide autour d'un seul bloc géant (le logo)
  ; le gabarit remplit chaque case, et le cadre paraît plus serré.
- **Typographie** : l'échelle va de l'étiquette à la grotesque monumentale avec autant d'autorité que chez Union. Union
  garde une seule graisse légère pour tout son texte courant, plus raffinée ; le gabarit mélange regular et bold display
  dans les intertitres (`p-a-propos/d-03`).
- **Soin du détail** : les filets du gabarit sont aussi nets que ceux d'Union. Le gabarit perd sur la photographie (une
  photo de détail floue en pleine largeur, `gabarits-item/d-06`) et sur les grands vides des lignes de services.

**Verdict étalon : `proche`.**

## Lecture métier

- **Parcours principal V3 (appeler)** : le numéro est le deuxième bloc de l'accueil en bureau et le premier sur mobile.
  Sur toutes les pages, il reste fixe en bas à droite en bureau et dans la barre basse en mobile : 0 clic, trouvé en
  moins de 3 s. Le devis (V2, essentiel) est à 1 clic depuis chaque page (« 5 Devis » en bureau, « Devis » en mobile).
  Les chantiers (V5, essentiel) sont à 1 clic en bureau et à 2 en mobile (« Feuilles », puis « Chantiers »).
- **Contenus obligatoires** : les 6 familles de services, chacune avec son « Comprend », sont présentes. Les réalisations
  (7 fiches, filtre par type, comptes) aussi, mais sans filtre par commune ni champs lieu, année, surface et durée : les
  données ne les donnent pas, donc rien n'est inventé, mais aucun champ « à confirmer » n'est prévu. La méthode (5
  étapes) est présente. Le devis compte 3 étapes, avec pièces jointes, téléphone et mention « gratuit », sans délai de
  réponse, ce qui est correct puisqu'aucun délai n'est prouvé. La zone et la conformité (BCE, TVA, accès à la profession,
  source KBO) sont présentes. L'assurance décennale est absente, ce qui est correct faute de preuve.
- **Marquage** : les descriptions de chantier portent « description d'exemple » et les fiches « titre et description
  d'exemple, à confirmer ». Les étapes 1, 3 et 5 de la méthode et « TVA à 6 % » portent « exemple ». Ce qui n'est pas
  marqué est vérifié dans `client/` : adresse rue du Broctia 48, info@, 08:00-19:00, 2010, 25 ans, deux ouvriers et un
  apprenti, engagements, présence quotidienne sur chantier. Aucune invention non marquée trouvée.

## Corrections, les plus rentables d'abord

1. **F2 · design** — `gabarits-item/d-06`, `d-07` : la photo de détail du bardage s'affiche sur toute la largeur
   (1 400 px) depuis une source basse définition, elle est floue et pixelisée. Pour les vues « Autres vues » dont la
   source fait moins de 1 400 px, limiter la case à une demi-largeur, ou les mettre en grille de 2 ou 3.
2. **F2 · design** — `p-a-propos/d-01`, `d-03` : la feuille du patron n'a aucune image et l'équipe tient en 3 lignes de
   tableau presque vides. Lui donner un frame fort sans portrait inventé : une photo de chantier documentaire réelle
   dans la case vide, à côté de 2010 / 25 ans, ou le numéro « Parler au patron » à l'échelle du hero.
3. **F2 · design** — `p-services/d-03` : les services à 2 items (« Annexes · Garages ») laissent une case de 300 px vide
   entre la liste et la photo. Faire varier la hauteur des lignes selon le contenu (photo en 4:3 plus basse, ou liste et
   accroche dans la même colonne) pour casser la répétition des 6 lignes identiques.
4. **F2 · contenu** — `gabarits-item/d-02` : la fiche chantier n'a pas de case de données. Ajouter un mini-cartouche
   « Type · Commune · Année · Surface · Durée » qui affiche « à confirmer » (marqué) quand la donnée manque : la fiche
   devient un cas et la signature du cartouche se prolonge jusqu'aux chantiers.
5. **F3 · contenu** — la photo de l'annexe en bois sert 4 fois (hero, première carte, services « Extensions »,
   première fiche). Sur l'accueil et dans les services, utiliser une autre photo du même lot (`annexe-05`, brique
   foncée, pierre).
6. **F3 · creativite** — `home/d-90-transition-b` : le dépliage n'existe qu'entre deux pages. Ajouter au survol de
   chaque case du cartouche un pli ou un filet qui se trace, ce qui ferait aussi sortir la navigation et le contact de
   `colorOnly`.
7. **F3 · usabilite** — mobile : les chantiers sont à 2 taps derrière « Feuilles ». Faire tourner la case du milieu de la
   barre basse : « Chantiers » sur les feuilles où le téléphone est déjà en tête (accueil, devis), ou accepter et garder
   tel quel.

## Mesures

LCP mobile freiné : 1 320 (accueil), 1 108 (fiche), 1 812 (services), 1 120 (chantiers), 1 100 (patron), 1 188 (devis),
1 320 ms (404) ; CLS 0 partout ; préchargeur aucun ; 59 à 61 i/s ; 0 violation axe sérieuse sur les vraies pages ;
débordement aucun ; `noHoverChange` vide ; `colorOnly` limité à la navigation et au contact (fond et filet en réalité) ;
mouvement au repos aucun ; audit 0 FAIL, 4 WARN (sitemap et robots voulus, 2 répétitions de phrases).
Non noté : la sensation du mouvement (une transition vue sur 3 images fixes).

## Verdict

Note pondérée 7,6 < seuil 8 ; étalon `proche` ; 0 F0 ; 0 F1 ; 4 F2 ; 3 F3.

**`A_REVISER`**, uniquement sur la note. Les corrections 1 à 4 portent le Design et le Contenu, qui sont les leviers du
seuil.
