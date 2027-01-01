# Revue raw-skills · Phở Bo (Namur) · passe 2

Verdict : **PUBLIABLE**, avec réserves (F0 : 0 · F1 : 0 · F2 : 3 · F3 : 6)

Les critères de publication sont tenus : build OK, 0 erreur console, 17 liens internes sans mort, 40 prix sur 40 conformes à `donnees.json`, aucun débordement, aucune violation axe critique, mention, logo et `noindex` sur les 5 pages. Les trois F2 sont courts à corriger ; deux viennent de la note « Votre boîte » sur mobile.

Lecture en une ligne de l'idée du site : un comptoir à emporter où les numéros de la carte servent d'aide-mémoire pour composer sa boîte, sur kraft et rouge cerise, plats posés dans des couvercles.

## Scores /10

- Design : 7. Identité tenue sur les 5 pages ; trous dans la grille de la carte à 1440 et couvercle du héros sous le titre.
- Usabilité : 6,5. Pied et action principale dégagés ; la note mobile reste haute (242 à 249 px) et non repliable.
- Créativité : 7. Les numéros de carte deviennent l'interaction du site.
- Contenu : 7. Procédure inventée et fautes retirées ; une formule sur le végétarien va trop loin.
- Technique : 8. CLS 0, LCP mobile 1,6 s au plus (QA), 0 erreur ; une violation axe sérieuse apparaît note ouverte.

## Corrections annoncées par REVISION-1

| Id | Constat | Mesure |
|---|---|---|
| F1-1 pied recouvert | tenu | 38 codes cochés, bas de page à 1440, 1024, 768, 390x844, 390x667, 320x568 : aucun élément du pied sous la note (les recouvrements restants sont ceux de l'en-tête collant) |
| F1-2 aide-mémoire | tenu | mention visible, « Ouvrir la boutique » ; carte, La boîte, carte : 38 codes gardés ; « Vider » remet à 0 |
| F1-3 procédure inventée | tenu | 0 « sur la boîte », « bon de commande », « on note » |
| F2-1 action principale | tenu | bouton à 667/768, 641/720, 749/900, 708/844 ; barre visible à 320x568 |
| F2-2 français | tenu | 0 forme fautive |
| F2-3 doublons de noms | tenu | « Phobo spécial » et « Loc-lac de bœuf, riz et crudités » partout |
| F2-4 lettre E | tenu | index de la carte : E |
| F2-5 répétitions | tenu | titre « Deux cuisines : vietnamienne et thaïe » ; livraison au plus 1 fois hors pied |
| F2-6 carte étirée | tenu en partie | plus d'étirement (286 px), mais le vide reste sous la rubrique (F3-3) |
| F2-7 vignettes | tenu | image 140 px dans un couvercle de 163 px, plats lisibles |
| F2-8 plan | tenu | « Plan schématique » visible à 1440 et 390 |

## Findings

### F2

**F2-1 · Note mobile haute, non repliable, qui masque le focus.** `src/pages/carte.astro:130-148`.
Preuve : dès le premier code, la note fait 242 px (390 et 320 de large). À 320x568, avec l'en-tête (61 px) et le rail (54 px), il reste environ 210 px de carte. En tabulant dans les 37 boutons suivants, 18 (390x844) et 21 (320x568) reçoivent le focus sous la note (`elementFromPoint` rend `#boite-note`). Captures de mesure : note à mi-page à 390 et 320.
Attendu : sous 640 px, une barre d'une ligne (« Votre boîte · n codes · total ») dépliable au toucher ; `scroll-padding-bottom: var(--note-h)` sur `html`.

**F2-2 · Liste des codes mobile : les derniers ajoutés sont invisibles (introduit par la révision).** `src/pages/carte.astro:134,146`.
Preuve : `max-height: 2.1rem` avec `flex-wrap: wrap` donne une fenêtre de 34 px qui défile verticalement, et non la « rangée défilante » annoncée. Avec 14 codes : 7 visibles à 390, 6 à 320, `scrollTop` reste à 0, le code qu'on vient de toucher n'apparaît pas. axe : `scrollable-region-focusable` (sérieux) sur `.boite-note__codes` à 390 et 320.
Attendu : `flex-wrap: nowrap; overflow-x: auto`, `tabindex="0"` avec un nom accessible, et défilement jusqu'au dernier code ajouté.

**F2-3 · « Une version végétarienne dans presque chaque rubrique ».** `src/pages/index.astro` (section rouge).
Preuve : des plats végétariens existent dans 5 rubriques (rolls, bobun, pâtes de riz, thaï, extras) ; aucun en Soupe phở ni en Spécialités maison, alors que la phrase suit « Phở, bobun et rice paper rolls ». Un visiteur peut attendre un phở végétarien.
Attendu : « Des versions végétariennes en rolls, bobun, pâtes de riz, plats thaïs et extras. »

### F3

- **F3-1** Héros bureau : le bord du couvercle passe sous le titre (environ 50 px de recouvrement à 1366 et 1440, capture du titre à 1366). Reprise de l'ancien F3-3.
- **F3-2** Carte, Boissons : les prix collent au nom au lieu d'être alignés à droite comme ailleurs (pleine page 1440).
- **F3-3** Carte à 1440 : environ 550 px de vide sous « Spécialités maison », trous sous « Pâtes de riz » et « Spécialités thaïes ». La boîte : les deux couvercles restent seuls sous le geste 1.
- **F3-4** Typographie : apostrophe droite sur la 404 (« n'existe ») ; espaces sécables avant « : » et « ; » (accueil 1, La boîte 3) ; Infos, h1 coupé « Président / 9 » et paragraphe collé sous « Passer prendre ».
- **F3-5** Accessibilité : « Vider » renvoie le focus sur `body` ; axe modéré `landmark-no-duplicate-contentinfo` (5 pages) et `region` sur `.cta-mobile`.
- **F3-6** Badge « S1 » seul devant « petite ou grande » sur l'accueil ; « Pas de salle à réserver » va plus loin que le dossier (sur place à confirmer).

## Ce qui est bien (à ne pas casser)

1. 5 pages x 6 largeurs (1440 à 320) sans débordement ni erreur console.
2. Sélection gardée d'une page à l'autre, mention claire que rien n'est envoyé, place réservée sous le pied.
3. Héros : bouton « Commander en ligne » visible au premier écran aux formats mesurés jusqu'à 390x844, barre basse en relais à 320x568.

## Périmètre et hypothèses

- QA-revue2.md et planches réutilisés (`dist/` postérieur à `src/`). La « 404 » du QA est la 404 racine de `serve.mjs` : `404.html` du site mesurée à part, rien à corriger d'après cette planche.
- Infos, La boîte et `404.html`, absentes du QA, mesurées ici. Les WARN robots et sitemap de l'audit ne bloquent pas (maquette `noindex`, `sitemap-0.xml` présent dans `dist/`).
- Boutique externe non visitée.
