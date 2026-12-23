# avocats-d04 « Prenons le temps » : jury, passe finale

Estimation, sans lien avec Awwwards. **Auto-évaluation** : cette session n'a pas d'outil Agent, donc pas de critique
neuf. Le juge n'a pas construit ni révisé le site et n'en a pas lu le code. Il a noté sur preuves seulement :
captures `QA-final.md` (`.shots-avocats-d04-final/` : accueil, entreprises, 404, report.json), plus des captures
ciblées et des mesures faites ici (serveur `serve.mjs dist --port 4507`, arrêté, journal `.logs/jury-d04-mesure.log`)
sur 9 pages intérieures à 1440 et sur 6 pages à 360 et 390. Date : 23/12/2026.

**L'idée telle qu'on la lit :** la vraie accroche du cabinet, « Prenons le temps d'en parler… », en capitales serif
géantes sur un aplat garance commande le premier écran ; les phrases du cabinet se posent dans les marges et les vides
de la pile, puis viennent les questions des entreprises et des particuliers. Cela correspond au pitch de la direction.

**Note pondérée stricte : 7,35** (0,4 Design + 0,3 Usabilité + 0,2 Créativité + 0,1 Contenu)
**Estimation jury : environ 8,4** (note stricte + 1,1)
**Bande, d'après l'estimation :** Site of the Day (7,2 et plus)

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,5 | `home/d-01-hero` : trois mots en serif capitales sur toute la hauteur, garance plein, aparté posé sur la ligne de base de TEMPS, « Un conseil ? » rattaché au bouton : l'écran est tenu sur toute sa largeur. Palette garance, garance clair, rose et blanc tenue partout (`d-02` à `d-07`, `gabarits-item/d-*`). Retenue : les heroes intérieurs changent de fond (`d-particuliers_`, `d-matieres_famille_`, `d-honoraires_` blanc, rose, garance clair) mais gardent la même composition ; textes de marge à ~13 px au bureau sur les heroes intérieurs. |
| Usabilité (30 %) | 7,5 | « Exposer votre dossier » plein dans l'en-tête de chaque page, « Exposer » + téléphone + Menu sur mobile (`m-01` à `m-06`). Clavier : 12 arrêts, premier « Aller au contenu », 0 focus invisible. Axe : 0 violation sur accueil et entreprises. Aucun débordement à 360 et 390 (`scrollWidth` = 0 et 0 élément de `main` hors écran sur 6 pages). Retenue : liste de mémos longue et uniforme (`m-03`, `m-04`), icônes « + » et « ↗ » mêlées. |
| Créativité (20 %) | 7,0 | Interligne qui s'ouvre au défilement (`d-01` → `d-02` : PRENONS sort, LE et TEMPS s'écartent) ; rideau en trois bandes entre les pages (`d-90-transition-a` à `c`, `d-91-after-nav`). Idée typographique nette mais d'un seul geste ; le reste du site est un éditorial sage. |
| Contenu (10 %) | 7,0 | Vrais textes du client, barème proportionnel (`d-06`), mémos par matière, équipe à portraits réels, mentions avec BCE et barreau (`d-mentions_`). Retenue : descriptions de matières terminées par « : » (`gabarits-item/m-02` « … est compétent pour juger : ») ; phrases répétées (audit : famille 5, pénal 3, circulation 3, dommage 3) ; même situation en marge des heroes Particuliers et Famille. |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 7,5 | un h1 par page, sitemap et robots.txt du gabarit présents (`dist/gabarits/avocats-d04/`) ; l'audit ne voit pas `sitemap-index.xml` (WARN de site, pas du gabarit). |
| Animations/Transitions | 7,5 | rideau de page, entrée des mots, mouvement réduit propre (`r-01`, `r-02` : hiddenText 0, moving false). |
| Accessibilité | 7,5 | 0 violation sur les pages du gabarit ; 5 contrastes à revoir ; la violation de la 404 (`.kyw-footer__note` 4,36:1) est sur la 404 racine du dépôt, pas sur celle du gabarit. |
| WPO | 8,5 | LCP bureau 324 ms, mobile 1 124 ms ; FPS 60 ; page la plus lourde ~196 Ko. CLS mobile accueil 0,105 (au-dessus de 0,1). |
| Responsive | 8 | titre groupé d'un bloc à 390 (`m-01`, `m-home`), 0 débordement à 360 et 390. |
| Markup/Métadonnées | 7,5 | `noindex`, mention de maquette et `kyw-signature` sur les 19 HTML ; og.jpg propre au gabarit. |

## Lecture étalon : `proche`

Planche `planche-etalon-final.png` (`home/d-01-hero` / harbottle `desktop-frame-1`). **Composition** : égale. Une
phrase seule en serif capitales commande l'écran sur un aplat d'une seule teinte, et la moitié droite, vide en passe 1,
porte maintenant la preuve (convention d'honoraires) en haut et la présentation et l'appel en bas. **Typographie** :
égale pour le titrage (serif condensée à fort contraste, mots empilés, pas de lettres écartées). **Détail** : un cran
en dessous. Harbottle donne à sa phrase d'accompagnement un serif de 34 px centré qui prolonge le titrage ; d04 met ses
phrases de marge en sans-serif de 21 px, d'une autre voix. Harbottle ajoute la bande bicolore et le bandeau photo. Le
gabarit tient la comparaison.

## Lecture métier

- **Parcours principal** (V2, exposer sa situation) : « Exposer votre dossier » est le bouton plein de l'en-tête sur
  les 18 pages (lien `exposer` vérifié dans chaque `index.html`) ; sur mobile, « Exposer » est le premier bouton.
  Trouvable en 3 s, à 1 clic de partout. « Appeler » (`tel:`) l'accompagne (V3). Conforme.
- **Contenus obligatoires** : matières à situations et questions ✔ ; avocats (statut, inscription, portraits réels)
  ✔ ; honoraires (convention, barème, abonnement, protection juridique, TVA) ✔ ; premier rendez-vous en étapes
  marquées `exemple` ✔ ; contact (adresse, téléphone, courriel, fax, horaires) ✔ ; mentions (dénomination, siège,
  BCE 0463.855.780, TVA, barreau, AVOCATS.BE) ✔. Absents parce que vides dans les données, sans rien d'inventé : coût et
  durée du premier rendez-vous, aide juridique, indemnité de procédure, parking, PMR, plan, RC professionnelle.
- **Marquage** : badges `exemple` sur les données illustratives (page exposer) ; mention « Maquette KYW, certaines
  données sont illustratives » sur chaque page. Aucun chiffre non vérifié relevé : 0 occurrence de « 30 ans » ou
  « 90 ann » dans `dist/gabarits/avocats-d04`.

## Vérification des corrections de la revue de collection (`REVUE-COLLECTION.md` § 7 d04 et § 9)

| # | Correction demandée | Constat | État |
|---|---|---|---|
| 1 | F2 design · mobile : titre d'un bloc à 390, phrases de marge après le titre | `home/m-01-hero` et `m-home` (390 x 800) : PRENONS / LE / TEMPS / *d'en parler…* d'un seul bloc, puis les trois phrases et « Un conseil ? Exposer votre dossier ». Même chose sur `gabarits-item/m-01-hero` et `m-exposer_`, `m-contact_`. | **fait** |
| 2 | F2 contenu · preuve du hero = convention ou « avocats au barreau de Namur… », jamais « 90 années » | `d-01-hero` : « Notre mandat se matérialise en toute transparence dans le cadre d'une convention d'honoraires. » en haut à droite, « HEGER Association d'avocats, avocats au barreau de Namur, pour les entreprises et les particuliers. » en bas. `grep -rlE "30 ans|90 ann"` sur le dist du gabarit : 0 fichier. La phrase mobile « … mettent leur expérience en commun… » n'a plus de chiffre. | **fait** |
| 3a | F2 design · hero bureau : moitié droite vide, « Un conseil ? » orphelin | `d-01-hero` : colonne droite occupée en haut (preuve) et en bas (présentation, « Un conseil ? » devant le bouton, sur la ligne de base de TEMPS). Il reste un vide entre les deux, à hauteur de LE : il répond à l'interligne de la pile, il est voulu. | **fait** |
| 3b | F2 design · 11 heroes identiques : varier Particuliers, Entreprises, matières | Particuliers et Famille blanc à mots garance, Entreprises et Créances garance clair à texte encre, Honoraires rose, les autres garance (`d-particuliers_`, `d-matieres_famille_`, `d-matieres_entreprises_`, `d-honoraires_`, `gabarits-item/d-01`). La vignette distingue maintenant les publics ; la composition reste la même (voir correction n° 4). | **fait** |
| C1 | Défaut commun 1 (« plus de 30 ans / 90 années ») | 0 occurrence dans le dist du gabarit. | **fait** |
| C2 | Défaut commun 2 (« Droit Pénal Finacier ») | `grep -rl Finacier` sur le dist du gabarit : 0. | **fait** |
| C3 | Défaut commun 3 (valeurs nues du premier rendez-vous) | Aucune durée, aucun coût, aucune visio affichés ; étape « Premier rendez-vous au cabinet » marquée `exemple`. Pas de « à préciser par le cabinet » non plus (voir n° 3 ci-dessous, F3). | **conforme** |

## Corrections, les plus rentables d'abord

1. **F3 · contenu** : `gabarits-item/m-02` et les listes « Vos matières » (Particuliers, Entreprises). Des
   descriptions finissent sur « : » sans suite (« … est compétent pour juger : »). Couper la phrase avant les deux-points
   ou afficher la liste qui suit.
2. **F3 · contenu** : Famille, Pénal, Circulation, Dommage corporel (WARN « sentence repeated » de l'audit : 5, 3, 3,
   3), et la même situation (« Je souhaiterais me séparer… ») en marge des heroes Particuliers et Famille. Une phrase
   n'apparaît qu'une fois par page ; sur Famille, prendre une autre situation de la matière.
3. **F3 · contenu** : premier rendez-vous et contact. Coût et durée du premier rendez-vous, parking, PMR sont absents :
   écrire « à préciser par le cabinet » à leur place (modèle d12, d15) pour que le visiteur sache que la question est
   prévue.
4. **F3 · design** : heroes intérieurs. Le fond change mais la composition est la même partout (mots empilés à gauche,
   deux lignes de 13 px à droite). Porter les phrases de marge à 17 px au bureau et, sur les matières, remplacer une des
   deux phrases par le portrait du référent.
5. **F3 · technique** : CLS mobile de l'accueil 0,105 (seuil 0,1). Réserver la hauteur de la pile avant le chargement
   des polices ou de l'entrée des mots.
6. **F3 · creativite** : `h-07` (« Exposer » d'en-tête, mobile au survol) : seule la bordure s'éclaircit. Lui donner le
   même remplissage que `h-01`.
7. **F3 · technique** (hors gabarit) : la 404 racine du dépôt a un contraste de 4,36:1 sur `.kyw-footer__note`
   (#6b787d sur #fbfaf8). À corriger dans le composant ou la 404 racine, pas dans d04.

## Mesuré

LCP mobile 1 124 ms, CLS mobile 0,105 (accueil) ; entreprises 1 004 ms et 0. FPS 60 bureau et mobile. 0 erreur
console, 0 requête en échec. Axe : 0 violation sur les pages du gabarit (1 serious sur la 404 racine, hors gabarit).
Débordement : aucun (360 et 390, 6 pages, éléments de `main` mesurés). `noHoverChange` : h-05 (wordmark, non
critique). `colorOnly` : h-01, h-03, h-04, h-07 ; les paires h-01 (fond plein qui s'éclaircit) et h-04 (ligne qui
change de fond) sont de vrais traitements, h-07 non. Audit : 0 FAIL, 56 WARN. Non noté : le ressenti du scrub et du
rideau.

## Verdict : **ACCEPTE**

Estimation jury environ 8,4 ≥ seuil 8 ; étalon `proche` ; 0 F0, 0 F1. Les quatre corrections de la revue de
collection et les défauts communs qui touchent d04 sont faits et vérifiés. Il reste sept F3 facultatifs.
