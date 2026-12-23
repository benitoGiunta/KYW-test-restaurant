# avocats-d03 « Barème en disques » : jury, passe 2

23/12/2026. Estimation, sans lien avec Awwwards. **Auto-notation (self)** : pas d'outil Agent dans cette session, donc pas de
critique indépendant. La notation suit la grille stricte de `references/quality-bar.md`, faite sur preuves seulement
(captures et mesures, sans lire le code source, `DESIGN.md` ni `JURY-1.md`).

Preuves :
- captures de l'agent captures `.shots-avocats-d03-jury2/` (home, honoraires, 404 ; mtime 03:52, même heure que `dist/`) ;
- 11 pages en pleine page bureau 1440 et mobile 390, faites par mon script Playwright (serveur à moi sur le port 4555 : le
  4505 était déjà occupé par un autre agent ; PID 9928 tué en fin). Planches dans `.shots-avocats-d03-jury2/jury/`
  (`d-*.png`, `m-*.png`, `hover.png`, `trans.png`, `m4.png`) ; planche de l'étalon : `.shots-avocats-d03-jury2/etalon-jury2.png`.
- `scrollWidth` égal à `innerWidth` sur les 22 vues (journal `.logs/jury2-d03-cap.log`).
- Artefacts écartés : sur les pleines pages, l'en-tête collant et le lien d'évitement sont dessinés au milieu du cadre, et le
  champ du hero mobile paraît vide. C'est un effet de `fullPage` : `m-01-hero` de shoot.mjs montre bien « 18 000 € ».

## Score card

**L'idée, lue sur les captures :** le barème des honoraires proportionnels, d'habitude caché, est l'ouverture du site :
cinq disques plats, un par tranche. Un montant cerne la tranche où il tombe, et ce vocabulaire de disques sert ensuite à
toute la navigation (matières, avocats, contact, honoraires).

**Note pondérée stricte (self) : 7,30** (0,4 × 7,0 + 0,3 × 7,5 + 0,2 × 7,5 + 0,1 × 7,5)
**Estimation jury : environ 8,4** (note stricte + 1,1)
**Bande, d'après l'estimation :** zone Site of the Day (7,2 et plus)

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,0 | `home/d-01-hero` : 5 aplats nets, sans ombre ; le taux agrandi « 12 % » et le cerne sont visibles au repos ; serif display et grotesque tenues sur tout le site ; palette minium, saumon, vert, encre, blanc sur béton. 404 dessinée (`d-404` : disque en pointillé, « Ce montant ne pèse rien »). Retenu pour 8 : le h1 du hero (~26 px) est relégué en haut à droite et concurrence le champ. Toutes les pages intérieures s'ouvrent sur le même schéma, h1 puis rangée de disques tangents calée à gauche, avec un quart droit vide à 1440 (`d-matieres`, `d-contact`, `d-honoraires`, `d-avocats`, `d-matieres_famille`, `d-avocats_bayet`). Le formulaire `d-dossier` est fait de champs natifs blancs, hors du langage du site. |
| Usabilité (30 %) | 7,5 | Mobile : LCP 1,1 s, CLS 0,015, 60 fps. Navigation à 4 entrées et « Rendez-vous » sur chaque page, bureau et mobile (`m-01-hero`). Pile verticale de disques composée pour la main (`m-home`). Focus visible (`k-02`, `k-04`), mouvement réduit complet (`r-01`, `r-02`). Retenu : la virgule « , avec un montant » ouvre une ligne sur mobile (`m-home`, `m-contact`) ; les libellés des mini-disques débordent à 390 (`m4` dossier). |
| Créativité (20 %) | 7,5 | L'idée tient au sujet (des honoraires affichés, sans total calculé) et pilote le hero, la pesée de la page honoraires, les matières et les portraits ronds. Elle se prolonge dans la phrase-formulaire « Votre dossier porte sur… » en bas de chaque page, qui reprend la matière de la page (`d-matieres_famille` : « Droit de la famille » présélectionné). Hors du hero, les disques ne sont plus que des boutons ronds : le concept n'apporte plus d'information. |
| Contenu (10 %) | 7,5 | Copy du client précise : taux horaire 125 € HTVA, barème 15 % à 6 %, frais (ouverture 50 €, correspondance 10 €/page, 0,50 €/km), publications datées, situations en « je » (`d-matieres_famille`). Les données d'exemple portent un badge `exemple` là où elles s'affichent. Quelques blocs génériques : « Excellence, Exigence, Expertise, Performance » (`d-avocats`). |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 8 | Un h1 par page, titres uniques (journal cap), JSON-LD LegalService, vraie 404 (`404.html`, h1 et title). Audit : 0 FAIL ; WARN robots et sitemap = faux positif sous `base`. |
| Animations/Transitions | 7,5 | Rideau minium continu entre les pages (`trans.png`, d-90 a/b/c puis d-91). Survol des disques : cerne et agrandissement à 1,04 ; les CTA prennent un fond vert (`hover.png`). Retenu : logo sans retour au survol (`noHoverChange` h-07), liens texte où seul le soulignement change de couleur (`colorOnly` h-05). |
| Accessibilité | 8 | axe : 0 violation grave sur l'accueil et les honoraires. « Aller au contenu » est le premier arrêt de `keyboard.stops` (le `skipLinkFirst: false` est un faux positif). Focus visible partout, `reduced.moving` false, `hiddenText` 0. La 404 brute du crawl (note KYW à 4,36:1) relève du paquet commun, pas du gabarit. |
| WPO | 9 | Mobile ralenti : LCP 1100 ms, CLS 0,015, pas de préchargeur, 60 fps. Page la plus lourde 239 Ko (JS 6 Ko gz). |
| Responsive | 8 | 0 débordement sur 11 pages × 2 largeurs. Mobile recomposé : disques en 2 colonnes, pile du barème. Cibles tactiles petites : 0 sur les pages du gabarit. Retenu : libellés des mini-disques serrés à 390. |
| Markup/Méta | 8 | og:image `og.jpg` présente, viewport, noindex, mention « Maquette KYW, certaines données sont illustratives », audit 0 FAIL. |

Non noté : ce que des images fixes ne montrent pas (le ressenti du mouvement).

## Lecture étalon

Planche : `.shots-avocats-d03-jury2/etalon-jury2.png` (gauche : `home/d-01-hero` ; droite : kuemmerlein `desktop-frame-1`).

- Ce qui tient la comparaison : les bords sont aussi francs, sans ombre ni dégradé, sur le même fond gris chaud. Les
  aplats sont déjà pleins au chargement et un seul chiffre est agrandi à la fois, comme le demande le cahier. Le dernier
  disque sort du cadre à droite, comme les disques coupés de kuemmerlein. Le titrage serif est de même famille.
- Ce qui manque : le calme. Kuemmerlein met un titre de 2 lignes, un disque et du vide. Le hero d03 empile champ, phrase
  d'annonce, h1 en petit corps à droite, taux agrandi, cinq disques, note de bas de page et CTA. Le frame tient comme
  affiche, mais sa hiérarchie est moins nette.
- **Réponse : `proche`.**

## Lecture métier

- **Parcours principal (V1 rendez-vous)** : trouvable en moins de 3 s et à 1 clic depuis chaque page. Le bouton minium
  « Rendez-vous » est en haut à droite sur bureau et mobile et mène à `/contact/` (vérifié sur les 11 pages capturées).
  Sur la page contact, « Appeler », « Écrire » et « Venir » sont au premier écran.
- **V2 (exposer sa situation)** : la phrase-formulaire et le bouton « Continuer ma demande » sont en bas de chaque page,
  avec un lien dans le pied de page. Le formulaire `/dossier/` contient type de client, matière, montant, urgence, date
  d'audience, partie adverse (conflits d'intérêts), protection juridique, et un avertissement de confidentialité.
- **Contenus obligatoires** : présents.
  - Matières : 9, avec situations, questions fréquentes et avocats référents.
  - Fiches avocat : statut, année d'inscription, matières, parcours, publications ; portraits réels, ou initiales à
    défaut de photo.
  - Honoraires : temps passé, proportionnel, abonnement, forfait, frais, TVA 21 %, indemnité de procédure, aide et
    protection juridiques, provision.
  - Premier rendez-vous : lieu, durée, coût, 3 étapes, documents à apporter.
  - Contact : téléphone, courriel, adresse, carte, horaires, tribunaux.
  - Mentions : barreau, TVA/BCE, AVOCATS.BE, RC et litiges d'honoraires.
  - Parking, PMR et langues sont `null` dans `client/donnees.json` et ne sont donc pas affichés, ce qui est correct.
- **Données d'exemple marquées** : oui, badge `exemple` là où elles s'affichent (durée et coût du premier rendez-vous,
  provision, aide juridique, « Comment cela se passe », RC). Les chiffres vérifiés (125 €, 0,50 €, 1989, Eurojuris,
  90 années, 15 pôles, fax) sont dans `client/donnees.json` ou `dossier.md`.

## Corrections, les plus rentables d'abord

1. **F2 · design** : `home/d-01-hero`. Le h1 (« Avocats à Namur. Les tranches de nos honoraires proportionnels,
   affichées. ») est en ~26 px dans le coin haut droit, plus petit que le champ, et la note de bas de page plus le CTA
   chargent le bas. À changer : donner au h1 le rang de titre (corps du champ ou plus, à gauche au-dessus du champ, ou
   champ intégré à la phrase), passer la note sous le pli, et rapprocher le frame du calme de l'étalon.
2. **F2 · design** : ouverture identique de toutes les pages intérieures (`d-matieres`, `d-contact`, `d-honoraires`,
   `d-avocats`, `d-matieres_famille`, `d-avocats_bayet`). Chacune pose un h1 puis une rangée de disques tangents calée à
   gauche, avec 25 à 40 % de largeur vide à droite à 1440. À changer : reprendre la grammaire du hero (chevauchement,
   tailles variées, débord au bord droit). Par exemple, les 9 matières en une rangée qui chevauche sur toute la largeur,
   ou des diamètres qui suivent un vrai ordre (nombre d'avocats déclarant la matière).
3. **F2 · design** : `d-dossier` et `m4` (dossier). Champs natifs blancs aux coins arrondis, selects système, qui sortent
   du langage du site. Avec un montant vide, la rangée de mini-disques n'indique rien. À changer : reprendre le filet bas
   de la pesée ou le fond menthe de la phrase-formulaire, cerner la tranche dès la saisie d'un montant, et sinon masquer
   la rangée.
4. **F3 · design** : mini-disques de la phrase-formulaire et du formulaire à 390 px (`m-home`, `m4`). Les libellés
   « 15 % » et « 12 % » sont plus larges que leurs disques et se touchent. Sur `m-01-hero`, le taux « 15 % » est en plus
   petit corps que sa fourchette « 0 à 6 500 € ». À changer : un diamètre minimal qui contient le libellé, et le taux
   toujours au-dessus de la fourchette en corps.
5. **F3 · usabilité** : phrase-formulaire sur mobile (`m-home`, `m-contact`, `m-honoraires`) : la virgule
   « , avec un montant en jeu » commence une ligne. À changer : lier la virgule au select (insécable ou `white-space: nowrap`).
6. **F3 · design** : `d-matieres_famille`. Le bloc « Questions posées au cabinet » est décalé d'environ 128 px par rapport
   à la colonne de la page, et précédé d'environ 180 px de vide. À changer : l'aligner sur la gouttière et réduire l'espace.
7. **F3 · animations** : logo sans retour au survol (`hover.noHoverChange` h-07). Les liens texte (« Voir le barème »,
   « Le parcours de… ») ne changent que la couleur du soulignement (`colorOnly` h-05). À changer : le trait qui
   s'épaissit ou glisse, dans le même geste que le cerne des disques.
8. **F3 · contenu** : `/matieres/circulation/` : « Comment gérer les responsabilités après un accident de la
   circulation ? » apparaît deux fois (WARN de l'audit) : en garder une. Mme Pierard est « collaboratrice » sur la page
   famille et « avocate collaboratrice » ailleurs, et son disque d'initiales change de couleur (blanc ou minium) : harmoniser.
9. **F3 · contenu** : l'avertissement du formulaire peut nommer le secret professionnel (preuve V1 de la fiche métier),
   sans rien inventer d'autre.

Aucun F0, aucun F1.

## Verdict

Estimation jury 8,4 ≥ seuil 8, étalon `proche`, 0 F0, 0 F1 : **ACCEPTE**. Les F2 et F3 ci-dessus restent des gains
possibles, mais ils ne bloquent pas.
