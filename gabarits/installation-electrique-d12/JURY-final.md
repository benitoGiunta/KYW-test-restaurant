# Jury final · installation-electrique-d12 « Dix-huit mois »

Estimation, sans lien avec Awwwards. **Auto-notation (self-score)** : pas d'outil Agent dans cette session, donc pas de
sous-agent neuf ; notation faite sous le critic brief de `references/quality-bar.md`, sur captures et mesures seulement,
sans lire le code source ni les jurys précédents. 23/12/2026, serveur `dist` sur le port 4523 (arrêté en fin de passe).

Preuves :
- `QA-final.md` et `.shots-installation-electrique-d12-final/` (accueil, conformité ; la sonde 404 de la QA a frappé
  le 404 **racine** du portfolio, « Page introuvable · KYW », pas celui du gabarit : sa violation de contraste
  `.kyw-footer__note` 4,36:1 n'est pas imputable à d12).
- Captures ciblées ajoutées : `.shots-installation-electrique-d12-jury-final/404/` (404 du gabarit) et `devis/`
  (parcours principal V2) ; pleines pages 1440 et 390 de réalisations, tarifs, avant-vente, dépannage ; contrôles
  Playwright (titres, compte à rebours, survol, transition) dans le scratchpad `j12f/` (`pl1.png`, `pl-devis.png`,
  `pl-pages.png`, `etalon.png`), journal `.logs/d12-jury-check.log`.

## Score card

**L'idée, lue sur l'écran :** un compte à rebours de 18 cases pour l'acheteur au PV négatif ; la case devient l'unité
de tout le site (compteur d'en-tête de chaque page, formulaire « 1/10 cases remplies », 404 « a dépassé son échéance »).

**Note stricte du critique : 7,48** (0,4 × 7,4 + 0,3 × 7,6 + 0,2 × 7,6 + 0,1 × 7,2)
**Estimation jury : environ 8,6** (stricte + 1,1)
**Bande :** Site of the Day (7,2 et plus)

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,4 | `home/d-01-hero` : rangée de 18 cases pleine largeur, « 18 mois » en grotesque large ~18 vw, titre à gauche, champ à droite : affiche autonome, reconnaissable sur recadrage. Système tenu sur chaque page (`pl-pages.png` : 12 réalisations, 4 forfaits, 4 documents, 14 services en cases), état « 0 mois » rouge avec cases barrées (`pl1.png`). En retrait : au-delà du hero, sections de listes assez neutres en bureau (tarifs à demi vide à 1440, dépannage en liste longue à petites vignettes), corps de texte petit à 1440, champs fichier natifs non stylés (`devis/d-03`). |
| Usabilité (30 %) | 7,6 | LCP mobile bridé 0,82 à 1,0 s, CLS 0, 60 i/s mobile, aucun loader ; « Devis » noir en haut à droite sur toutes les pages, « Appeler » visible sans défiler sur mobile ; lien d'évitement en premier arrêt clavier, 0 focus invisible ; 7/7 cibles principales répondent par un geste (`hover.noHoverChange` et `colorOnly` vides à l'accueil et au 404). En retrait : sur mobile, le formulaire de devis commence après ~1,7 écran (`devis/m-01` à `m-03`) ; deux cibles < 24 px et un lien sans survol sur `devis`. |
| Créativité (20 %) | 7,6 | Le concept commande la mise en page, l'interaction (date saisie : mois écoulés barrés, case « en cours », échéance au jour près), la 404, la progression du formulaire, le survol (bouton qui se remplit comme une case) et la transition (`@view-transition`, cases de l'en-tête recomposées 18 → 3, `d-90-transition-*`). Idée propre au sujet, menée jusqu'au bout ; reste une famille formelle connue (grotesque large noir et blanc). |
| Contenu (10 %) | 7,2 | Copie spécifique et utile (délai de 18 mois, 25 ans en habitation, documents à réunir, forfaits 55 / 55 / 75 / 150 € HTVA du client, marques posées), calcul marqué « indicatif, rien n'est envoyé ». En retrait : « Délai de réponse : à préciser par l'entreprise » et « Visite technique : gratuite ou facturée : à préciser » affichés tels quels sur `devis` ; réalisations localisées mais non datées. |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 8 | Audit : 0 FAIL, un h1 par page, `<main>`, titres uniques ; robots.txt et sitemap présents dans `dist/gabarits/…` (le WARN de l'audit vient de la racine) ; 404 du gabarit avec h1 propre. |
| Animations/Transitions | 7,5 | Transition entre documents (`@view-transition { navigation: auto; }`, en-tête nommé, cases nommées), survol par remplissage mesuré `100% 0px` → `93,9 %` à 110 ms → `100% 100%`, aucun mouvement au repos (`idleMotion` false). |
| Accessibilité | 8,5 | 0 violation axe sur accueil, conformité, devis, 404 du gabarit ; « Aller au contenu » premier ; `hiddenText` 0, rien ne bouge en mouvement réduit (transition coupée volontairement). |
| WPO | 8,5 | LCP mobile ≤ 1,0 s, CLS 0, page la plus lourde `/realisations/` ~2,2 Mo (< 3 Mo). |
| Responsive | 7,5 | Aucun débordement ni élément de `main` hors écran à 390 et 1440 (mesuré) ; mobile composé (grille 6 × 3 des cases) ; `smallTargets` sur devis : `info@dyvelec.be` 120×20, `WhatsApp` 77×20. |
| Markup/Méta | 8 | OG image absolue (`og.jpg`), favicon, viewport, `noindex`, mention « Maquette KYW, certaines données sont illustratives » et `kyw-signature` sur les 12 pages. |

## Lecture étalon (heatgeek, `captures/heatgeek/desktop-haut.png`)

Planche à deux (`j12f/etalon.png`, hero d12 au-dessus, heatgeek dessous). À égaler : « un premier écran où un seul
champ et une accroche nette suffisent ». d12 tient la franchise : un seul champ (date de l'acte), une accroche nette
(« PV négatif après un achat ? »), sans écusson, et la rangée de cases donne une image typographique plus forte que la
mascotte de heatgeek. En dessous de l'étalon sur la finition : champ et texte d'aide petits face au champ central
généreux de heatgeek, bas du premier écran blanc avant « Trois étapes ». **Verdict : `proche`.**

## Lecture métier (parcours V2, devis qualifiant)

- Trouvable en 3 s, à 1 clic : bouton « Devis » noir plein en haut à droite sur les 12 pages (bureau et mobile),
  plus « Envoyer mon PV pour un devis » dans le compte à rebours et en fin de pages. Oui.
- Contenus obligatoires : formulaire qualifiant (type de travaux, type et année du bâtiment, commune, photo du PV,
  photo du tableau, date de l'acte, message), numéro cliquable visible sans défiler sur mobile, plages horaires et
  adresse en pied, forfaits « à partir de », trois étapes RGIE. Manquent : délai de réponse et statut de la visite
  technique (affichés « à préciser »), dates des réalisations (V5).
- Données d'exemple marquées là où elles s'affichent : « Certifications : à confirmer (illustratif) », « Formulaire
  de démonstration : rien n'est envoyé », « Calcul indicatif, fait dans votre navigateur ». Oui.

## Vérification des corrections de `REVUE-COLLECTION.md` (§ 7, d12)

| # | Correction demandée | État | Preuve |
|---|---|---|---|
| 1 | **F2 design** : titres display qui avalent les espaces (`letter-spacing -0,03 em`) ; `word-spacing` 0,12 em, vérifier 390 et 1440, titre et compteur « 18 mois » | **fait, vérifié** | Calculé à 1440 : h1 69,76 px, interlettrage -1,40 px (-0,02 em), espacement de mots +8,37 px (0,12 em) ; h2 43,84 px, -0,88 / +5,26 px ; à 390 : h1 36 px, -0,72 / +4,32 px. « PV négatif après un achat ? », « Trois étapes jusqu'à la visite favorable », « Mise en conformité RGIE : que faire de votre PV » lisibles mot à mot (`pl1.png`, `etalon.png`). Compteur tenu à « 18 mois », « 5 mois », « 0 mois » à 1440 et 390 ; 0 élément de `main` hors écran sur accueil et conformité aux deux largeurs. |
| 2 | **F3 créativité** : survol des boutons principaux en couleur seule (JURY-2 n° 2) | **fait, vérifié** | « Devis » de l'en-tête : `background-size` `100% 0px` → `100% 93,9%` à 110 ms → `100% 100%`, texte blanc → encre (`hv-110.png`, `hv-end.png`) ; shoot : 7/7 cibles `react: moves`, `colorOnly` vide. |
| 3 | **F3 créativité** : transition par recomposition des cases de l'en-tête (JURY-2 n° 5) | **fait, vérifié** | Règle `@view-transition { navigation: auto; }` et `view-transition-name` de l'en-tête lues dans les feuilles chargées (sous `prefers-reduced-motion: no-preference`) ; frames `home/d-90-transition-a/b/c` et `d-91-after-nav` : rangée de 3 cases à l'arrivée sur conformité, en-tête fixe. Ma capture à 150 ms (`vt-150.png`) tombe avant la navigation : le vol 18 → 3 n'est pas reprouvé ici, seulement la règle et l'état d'arrivée. |

## Corrections, les plus rentables d'abord

1. **F2 · contenu** — `devis` : « Délai de réponse : à préciser par l'entreprise » et « Visite technique : gratuite ou
   facturée : à préciser par l'entreprise » se lisent comme un gabarit non rempli. Mettre une valeur marquée
   (ex. « sous 48 h ouvrables » avec la pastille `illustratif`) ou retirer les deux lignes.
2. **F2 · usabilité** — `devis` mobile (`m-01` à `m-03`) : le premier champ arrive après ~1,7 écran (hero, liste,
   bouton d'appel, bloc « 1/10 cases remplies », intro). Remonter le formulaire (bloc « 1/10 » collé au-dessus du
   premier champ, liste délai / visite après le formulaire).
3. **F3 · technique** — `devis` : `info@dyvelec.be` (120×20) et `WhatsApp` (77×20) sous 24 px de haut, et
   `info@dyvelec.be` sans réponse au survol (`hover.noHoverChange`) : padding vertical et même soulignement animé que
   les autres liens.
4. **F3 · contenu** — `realisations` : chantiers localisés (Annevoie…) mais non datés ; ajouter l'année (marquée
   illustrative si inconnue) pour tenir V5.
5. **F3 · design** — `devis` : champs « Photo du PV » et « Photo du tableau » en `input file` natif (« Choose File /
   No file chosen ») : bouton maison en français dans le style des cases.

## Verdict : `ACCEPTE`

Estimation jury 8,6 ≥ 8 (seuil), étalon `proche`, 0 F0, 0 F1 ; les trois corrections de la revue de collection sont
faites et vérifiées. Les points ci-dessus (F2, F3) sont des améliorations facultatives.
