# installation-electrique-d01 « Différentiel relevé » : jury, passe finale

Estimation, sans lien avec Awwwards. **Self-score, pas un critique indépendant** : la session n'avait pas l'outil
Agent, donc aucun sous-agent neuf n'a pu noter. J'ai noté seul sous le critic brief de `quality-bar.md`, à partir des
captures et des mesures. Je n'ai lu ni `src/`, ni `DESIGN.md`, ni JURY-1. J'ai lu `FICHE.md` et `REVISION-collection.md`
pour vérifier les corrections de la revue : la note n'est donc pas tout à fait aveugle. 11 pages, le 23/12/2026.
Serveur : `serve.mjs dist --port 4501` (racine `dist/`, PID 16265/16266), arrêté en fin.

Preuves : `.shots-installation-electrique-d01-final/` (QA-final) et `.shots-installation-electrique-d01-final/jury-final/`
(mes captures Playwright : 11 pages × 1440 / 390 / 360 en mouvement réduit, signature en mouvement normal à 1440, 1024
et 390, survol, transition, mesures dans `mesures.json`).

**L'idée, telle que je la lis :** la page s'ouvre courant coupé sur un grand différentiel, le numéro reste lisible. Quand on
relève le levier, la cuisine se rallume et la consigne tombe : « si ça retombe, coupez et appelez ».
**Note stricte : 7,38** (0,4 × 7,3 + 0,3 × 7,6 + 0,2 × 7,4 + 0,1 × 7,0)
**Estimation jury : environ 8,5** (note stricte + 1,1)
**Bande, selon l'estimation :** Site of the Day (7,2 et plus)

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,3 | `p-sig-d.jpg` : l'état coupé fait une affiche (grotesque grasse, numéro en mono crème, objet à 60 % de la hauteur, cuisine devinée derrière) et l'état allumé est composé. La phrase révélée mot à mot (« Une panne, un tableau… ») est sobre et juste. En retrait : les 9 heros intérieurs sont tous coupés sur le même moule (`p-tops-d.jpg`) ; Services fait 8 400 px de lignes texte à grands blancs avec une 3e colonne presque vide (`cols-services.jpg`) ; à 1024, en état allumé, « appelez. » touche le levier (~5 px, `gap-1024.jpg`) ; le champ fichier natif « Choose File » sur Devis. |
| Usabilité (30 %) | 7,6 | Le numéro est à 1 clic sur chaque page : en-tête bureau (bas à 54 px) et barre fixe Appeler / Devis en mobile (`mesures.json`, `tel`). Le levier marche aussi sur les pages intérieures (`chk-dep-coupe`). Rideau sombre continu entre les pages (`tr-80`, `tr-400`). Survol : le plein se remplit de gauche à droite (`hov-rest/hover.png`). Axe : 0 violation serious sur l'accueil et les fiches. LCP mobile de 1,1 à 1,7 s, CLS 0, aucun débordement aux 3 largeurs. Moins : à 360 × 640, en état coupé, le numéro est à 783 px, sous le premier écran. |
| Créativité (20 %) | 7,4 | La commande unique qui change l'état de toute la page est propre au métier et revient sur chaque page (mini-levier « Couper le courant »). Les intérieurs sont une variante du même hero ; la 404 reprend l'idée (« le levier est en bas »). |
| Contenu (10 %) | 7,0 | Données réelles : prix de départ HTVA, TVA/BCE, horaires, communes, marques, avis sourcé. Les mentions « illustrative » / « démonstration » sont posées là où les données s'affichent. Moins : les légendes de Réalisations répètent le titre (« Rack informatique / Rack informatique. ») sans commune ni année ; le parcours de conformité tient en 3 étapes génériques ; « sud de Bruxelles . » (espace avant le point) dans le bloc d'appel de toutes les pages. |

| Développeur | Note | Preuve |
|---|---|---|
| Semantics/SEO | 7,5 | Un h1 par page, 11 titres uniques, audit FAIL 0. Les WARN robots/sitemap viennent du préfixe : `robots.txt` et `sitemap-index.xml` sont bien dans le dist du gabarit. |
| Animations/Transitions | 7,5 | Rideau entre les pages, levier animé, phrase révélée au défilement, survol en remplissage. |
| Accessibilité | 8 | 0 serious ; premier arrêt clavier « Aller au contenu » (le `skipLinkFirst: false` est un faux négatif) ; mouvement réduit servi allumé et complet. |
| WPO | 8 | LCP mobile ≤ 1,7 s, CLS 0 ; page la plus lourde Réalisations, 2,1 Mo (images en lazy, toutes chargées au défilement). |
| Responsive | 7,5 | Aucun débordement ni titre rogné, à 1440, 390 et 360 ; le collage titre / levier à 1024 est le seul défaut. |
| Markup/Meta-data | 7,5 | OG et robots `noindex` présents ; `og.jpg` montre encore l'ancienne photo d'ouverture. |

## Lecture étalon (basepowercompany, `desktop-frame-4`) : `proche`

`p-etalon.jpg` : d01 coupé / d01 allumé / basepower. Le principe à égaler est tenu : une seule commande change l'état
de toute la page sans rechargement, et la phrase se révèle mot à mot sans image. La retenue tient aussi : un fond, un
titre, un objet. Composition et typographie font jeu égal, et le levier dessiné est net. L'écart est dans le fini de
l'image. Basepower a une illustration aboutie dans un cadre arrondi. Chez d01, la photo de cuisine garde le film
plastique de chantier sur le plan de travail (bas droite, 1440 et 1024), et le levier à cheval sur la limite photo / crème
colle au titre à 1024. Verdict : proche, pas égal.

## Lecture métier

- **Parcours principal V3 (appeler)** : trouvable en moins de 3 s sur chaque page, à 1 clic (numéro en en-tête bureau,
  barre fixe mobile, bloc « Parlez-lui. » avant le pied). V2 (devis) est à 1 clic partout (bouton de hero et barre
  mobile). V5 : Réalisations est dans la navigation. Tenu.
- **Contenus obligatoires** : services par situation (« Une panne électrique ? », « Vous rénovez… », prix « à partir
  de »), parcours RGIE (page Conformité, 18 mois, documents), réalisations, urgence (consignes « Ce que vous voyez, ce que
  vous faites », déplacement), zone (communes), certifications et garanties (« ce qui reste à confirmer »), devis avec
  pièces jointes (PV, photos du tableau), FAQ : tous présents. Ils sont minces par endroits : le parcours RGIE ne va pas
  du PV négatif à la visite de l'organisme agréé (le mot « organisme » n'apparaît pas sur Conformité) ; les fiches
  Réalisations n'ont ni commune ni année ; aucun délai de réponse sur Devis.
- **Marquage des données d'exemple** : « Consigne illustrative rédigée pour la maquette, à valider par Dyvelec » sous
  la consigne, « Formulaire de démonstration : rien n'est envoyé » sur Devis, mention KYW et `noindex` sur les 11 pages.
  Tenu.

## Corrections demandées par la revue de collection, vérifiées une par une

| # | Correction (REVUE-COLLECTION § 7, d01) | État | Preuve |
|---|---|---|---|
| 1 | F2 design : scène ≥ 60 % du hero bureau, ≥ 45 % mobile, pièce éteinte devinée | **faite** | `p-sig-d.jpg` : le levier occupe ~60 % de la hauteur à 1440 ; `p-sig-m.jpg` : ~43 à 45 % à 390 ; la cuisine se devine dans le noir. La vignette 320 montre un objet et un lieu (`p-320.png`, centre). |
| 2 | F2 design : #E5483A réservé au voyant, numéro en encre claire | **faite** | `p-320.png` : numéro crème, rouge sur le seul voyant. Part de pixels rouge-orangé à 320 px : 0,05 % (d07 : 5,97 %). d01 et d07 ne partagent plus le couple noir et rouge-orangé. |
| 3 | F2 créativité : état allumé sur une photo qu'aucun gabarit n'ouvre, recadrée nette ; `photo_ouverture` à jour | **faite, avec un reste** | La niche inox éclairée remplace `strip-led-cuisine` ; `directions.json` d01 → `eclairage-cuisine.jpg`. Reste : le film plastique de chantier est encore visible en bas à droite (`gap-1024.jpg`, `p-sig-d.jpg`), alors que la révision le disait hors cadre (F3 ci-dessous). |
| C | Contrainte : numéro cliquable dans le premier écran | **tenue** | bas du lien à 579 px (1440 × 900), 826 < 844 (390 × 844). À 360 × 640, 783 px : déjà le cas avant la révision, limite écrite dans FICHE. |
| D4 | Aperçu périmé (défaut commun 4) | **non faite** | `apercu.png` (08:25) est antérieur à 55 fichiers de `src/` et `public/` ; il montre encore l'ancien hero (petit levier, numéro rouge ; `p-320.png`, à gauche). La vignette de galerie contredit donc les corrections 1 et 2 tant que la clôture ne l'a pas régénérée. |

## Corrections, les plus rentables d'abord

1. **F2 · technique** : régénérer `apercu.png`, sinon la galerie garde l'ancien hero, que la revue a fait corriger
   (petit levier, numéro rouge). La règle de la revue confie ce travail à la clôture.
2. **F2 · design** : à 1024 en état allumé, le titre « coupez et appelez. » touche le levier (~5 px, `gap-1024.jpg`).
   Réduire le corps du titre de cet état entre 900 et 1200 px, ou décaler le levier d'une colonne.
3. **F2 · contenu** : Conformité. Dérouler le parcours en étapes, du PV négatif à la visite favorable : lecture du PV,
   devis, travaux, schémas, revisite de l'organisme agréé, délai de 18 mois.
4. **F3 · contenu** : Réalisations. Les légendes répètent le titre ; mettre le lieu ou le type quand la donnée existe,
   sinon supprimer la ligne redondante.
5. **F3 · design** : recadrer `cuisine-niche` au-dessus du plan de travail pour sortir le film plastique de chantier.
6. **F3 · contenu** : « sud de Bruxelles . », retirer l'espace avant le point (bloc d'appel de toutes les pages).
7. **F3 · design** : Services. Même photo `spots-bureau` en hero et sur la ligne « Bureaux » (idem
   `cour-chateau-annevoie` sur Réalisations, hero et première carte) ; resserrer les blancs de la colonne de droite.
8. **F3 · design** : champ fichier natif « Choose File / No file chosen » sur Devis ; le styler en français.
9. **F3 · technique** : `og.jpg` montre l'ancienne photo d'ouverture.

## Mesures

LCP mobile : 1 088 ms sur l'accueil, 1 728 ms sur Dépannage. CLS 0. Pas de loader. Axe serious : 0 sur les pages du
gabarit (la violation 4,36:1 de QA-final vient de la 404 racine du dépôt, pas de `404.html` du gabarit). Débordement :
aucun à 1440, 390 et 360 (`scrollWidth`, plus les éléments de `main` hors écran). Titres rognés : 0. Séquences
`\u00A0` en texte : 0. Puces de liste : uniquement de vraies listes de tâches (Services, Dépannage, Conformité).
Audit : FAIL 0, WARN 3 (phrase « à partir de 55 € HTVA » répétée, deux artefacts du préfixe).
Non noté : ce que des images fixes ne montrent pas (sensation du glisser sur le levier).

## Verdict : `ACCEPTE`

Estimation jury 8,5 ≥ 8, étalon `proche`, 0 F0, 0 F1. Les trois corrections de la revue sont faites. Il reste à
régénérer l'aperçu (F2 technique, à faire par la clôture).
