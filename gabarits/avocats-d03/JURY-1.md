# avocats-d03 « Barème en disques » : jury, passe 1

Estimation, sans lien avec Awwwards. **Auto-évaluation** (aucun outil Agent dans cette session : critique non
indépendant, mené strictement sur preuves, sans lecture du code source ni de DESIGN.md), à partir de 10 types de page,
le 23/12/2026. Serveur `serve.mjs dist --port 4505` (arrêté en fin).

Preuves : `.shots-avocats-d03-jury1/` (accueil, honoraires, 404 racine, agent captures) et captures ciblées
`.shots-avocats-d03-jury1-cible/` (matieres, matieres-famille, avocats, avocats-bayet, dossier, contact, 404.html du
gabarit, `interaction/` : saisie du montant 3 000 / 80 000 / 400 000 € en bureau, formulaire dossier à 390 px).
Les FPS et LCP mobiles des captures ciblées sont gonflés (7 shoots en parallèle) : seuls ceux de l'agent captures
(passe seule) comptent.

**L'idée, telle que lue :** le barème proportionnel réel du cabinet (15 / 12 / 10 / 8 / 6 %) devient l'ouverture du
site, cinq disques pleins qui se chevauchent, et la saisie d'un montant cerne la tranche et en agrandit le taux ; le
disque devient ensuite la forme de toute la navigation (matières, contact, 404, jauge du formulaire).
(Conforme au pitch de la direction.)

**Note stricte : 7,1** (0,4 Design + 0,3 Usabilité + 0,2 Créativité + 0,1 Contenu)
**Estimation jury : environ 8,2** (stricte + 1,1)
**Bande :** Site of the Day (7,2 et plus)

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7 | `home/d-01-hero` : aplats francs sans ombre, serif display + grotesque, palette corail / saumon / vert / encre / blanc tenue partout ; motif repris en `cible/matieres/d-01` (9 disques), `cible/contact/d-01` (Appeler / Écrire / Venir), `cible/404.html/m-01` (disque pointillé « Ce montant ne pèse rien »). Retenu : bande vide de ~140 px entre le champ et les disques (`d-01-hero`, y 190-330), disques qui ne débordent jamais du cadre, `gabarits-item/d-01` (honoraires) répète l'accueil presque à l'identique, formulaire collé au bord gauche à 390 px (`interaction/dossier-m-80000b`), notes de bas de hero en ~12 px. |
| Usabilité (30 %) | 7 | Accueil mobile bridé LCP 1 104 ms, CLS 0, 57 fps ; axe 0 violation sérieuse sur toutes les pages du gabarit (la violation de la « 404 » de QA vient de `dist/404.html` racine) ; « Aller au contenu » premier arrêt ; « Rendez-vous » dans l'en-tête de chaque page ; mouvement réduit complet (`r-01-hero`). Retenu : formulaire dossier mobile à `left: 0` (h1 à 23 px), focus non visible sur « Appeler » (contact), un disque de matière (matieres, famille) ; honoraires mobile 45 fps (pire image 100 ms). |
| Créativité (20 %) | 7,5 | `interaction/home-3000`, `-80000-mid`, `-400000` : anneau fin autour du disque de la tranche et taux agrandi au-dessus, « Aucun total calculé. » ; idée propre au sujet (le tabou des honoraires en ouverture), portée jusqu'au formulaire (`cible/dossier/m-01`) et à la 404. Retenu : au repos, aucune tranche cernée (le « 18 000 » est un placeholder gris, valeur vide) : le geste signature n'existe pas tant qu'on ne tape pas. |
| Contenu (10 %) | 7 | Données réelles du cabinet (barème, taux horaire 125 € HTVA, frais d'ouverture 50 €, débours, TVA 21 %, juridictions, bios), situations à la première personne par matière (`cible/matieres-famille/m-02`), déroulé et « À apporter » marqués « exemple » (dossier). Retenu : « Collaborateur » pour Me Bayet (`cible/avocats-bayet/m-01`), bio en liste collée sans séparateurs (« …en 1989 Prestation de serment… Coauteur… »), « Mercredi à bureau fermé » (contact et pied de page de chaque page), durée et coût du premier rendez-vous absents. |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 7 | un h1 par page, titres uniques (« Contact et accès \| HEGER… »), 404 du gabarit dédiée ; audit 0 FAIL, WARN robots.txt et sitemap (présents dans `dist/gabarits/avocats-d03/`, absents à la racine servie) ; phrase répétée sur matieres/circulation |
| Animations/Transitions | 7 | `d-90-transition-b` : volet corail plein entre pages ; anneau et taux agrandi à la saisie ; boutons à remplissage plein (`h-02`, `h-04`). `noHoverChange` : bouton-disque « 15 % » du hero, disques de matières, lien « Le parcours de Me… » |
| Accessibilité | 7,5 | 0 sérieuse, lien d'évitement en tête, piège clavier non, `hiddenText` 0, rien ne bouge en réduit ; 1 arrêt sans focus visible sur 3 pages |
| WPO | 8 | LCP mobile 1,1 s (accueil) et 1,7 s (honoraires) en passe seule, CLS 0, pas de loader, page la plus lourde ~238 Ko |
| Responsive | 6,5 | aucun débordement, aucune petite cible, nav sur deux lignes composée ; mais formulaire dossier à 0 px du bord à 390 px, disques du hero empilés en colonne sur ~2,5 écrans (`gabarits-item/m-01`, `m-02`), disque « 6 % » blanc invisible sur fond blanc dans la jauge mobile (`home/m-04`, `gabarits-item/m-05` : « 6 % » flotte sans disque) |
| Markup/Méta | 7 | `og.jpg`, favicon, viewport, noindex, mention « Maquette KYW… » sur chaque page ; alt présents (portraits) |

## Lecture étalon (kuemmerlein, `data/portfolio-avocats/captures/kuemmerlein/desktop-frame-1.png`)

**proche.** Même aplat plat à bord franc, sans ombre ni dégradé, même gris calme, même serif fin pour le titre : la
netteté demandée est atteinte (`home/d-01-hero`), et la variante « un seul chiffre agrandi à la fois » marche
(`interaction/home-80000-mid`). Ce qui manque pour `egal` : l'échelle d'affiche. Kuemmerlein pose un disque de 570 px
qui sort du cadre en haut et en bas, le texte réduit à un mot ; ici les cinq disques tiennent sagement dans une bande
centrale (330-760 px), aucun ne déborde, et la colonne vide au-dessus dilue la composition.

## Lecture métier

- **Parcours V1 (rendez-vous)** : « Rendez-vous » corail en haut à droite de chaque page, bureau et mobile, à 1 clic
  (vérifié sur accueil, matière, fiche avocat, honoraires, mentions → `/contact/`). Trouvable en moins de 3 s. Le
  contact donne téléphone, courriel, adresse, carte, horaires ; il manque la durée, le coût et la modalité (cabinet ou
  visio) du premier rendez-vous (fiche métier V1, « durée et coût du premier rendez-vous annoncés »).
- **Parcours V2 (exposer sa situation)** : CTA « Demander le calcul pour mon dossier » sous le hero, passe le montant
  (`/dossier/?montant=80000`) ; formulaire qualifiant complet (particulier / entreprise, matière, montant, urgence,
  date d'audience, partie adverse pour le conflit d'intérêts, protection juridique, disponibilités), avertissement de
  confidentialité. Honoraires : taux horaire, proportionnel, abonnement, forfait, frais, débours, TVA 21 %, protection
  juridique ; absents : provision, indemnité de procédure, aide juridique (acceptée ou non).
- **Contenus obligatoires** : matières (9, situations concrètes) oui ; avocats (fiches, statut, année de barreau,
  portraits réels ou initiales « PC ») oui ; honoraires oui (lacunes ci-dessus) ; premier rendez-vous partiel ;
  contact oui ; mentions déontologiques partielles (barreau, BCE, AVOCATS.BE, vie privée ; manquent assurance RC
  professionnelle via l'Ordre et médiation des litiges d'honoraires).
- **Données d'exemple marquées** : le déroulé et la liste « À apporter » portent l'étiquette « exemple » ; le barème
  et les frais sont les données réelles du cabinet (`client/donnees.json`) ; mention « Maquette KYW, certaines données
  sont illustratives » au pied de chaque page. Mentions : « Portraits issus du site du cabinet, droits à confirmer ».

## Corrections, les plus rentables d'abord

1. **F1 · usabilite** — `/dossier/` à 390 px : le formulaire est à `left: 0` (bord d'écran) alors que le h1 et le
   chapeau sont à 23 px, champs décalés à gauche (`interaction/dossier-m-80000b`, `cible/dossier/m-01`). Donner au
   formulaire la même marge de page que le reste (padding inline du conteneur) à toutes les largeurs mobiles.
2. **F2 · creativite** — Au repos, le hero ne montre pas la signature : champ vide avec placeholder gris « 18 000 »,
   aucune tranche cernée. Pré-remplir une vraie valeur (ou animer une saisie d'exemple au chargement, figée en
   mouvement réduit) pour que la frame d'arrivée montre l'anneau et le taux agrandi.
3. **F2 · design** — Hero bureau : resserrer la bande vide entre le champ et les disques et laisser au moins le
   dernier disque sortir du cadre (droite ou bas), comme l'étalon, pour gagner l'échelle d'affiche.
4. **F2 · design** — `/honoraires/` reprend l'accueil presque à l'identique (`gabarits-item/d-01` contre `home/d-01`) :
   donner à la page sa propre ouverture (par exemple les trois façons de compter ou le tableau des frais en tête), le
   barème venant ensuite.
5. **F2 · creativite** — Survol sans changement sur les cibles principales en disque : bouton-disque « 15 % » du hero,
   disques de `/matieres/` et des matières (`noHoverChange`), lien « Le parcours de Me… ». Leur donner le geste du site
   (anneau fin de la tranche cernée, ou léger grossissement du disque).
6. **F2 · contenu** — « Mercredi à bureau fermé » (contact et pied de page de toutes les pages) est illisible et
   contredit « Du lundi au vendredi » : vérifier sur avocatsheger.be et réécrire (par exemple « Mercredi après-midi :
   bureau fermé ») ou retirer la ligne.
7. **F2 · contenu** — Premier rendez-vous : ajouter durée, coût et modalité (cabinet ou visio), marqués « exemple » si
   non sourcés ; honoraires : provision, indemnité de procédure, aide juridique ; mentions : assurance RC via l'Ordre
   et médiation des litiges d'honoraires (marqués s'ils sont illustratifs).
8. **F2 · usabilite** — Focus non visible sur « Appeler +32 81 23 08 13 » (contact) et sur un disque de matière
   (`matieres`, `matieres-famille`, `keyboard.noVisibleFocus`) : même anneau de focus que les autres liens.
9. **F3 · contenu** — Fiches avocates : « Collaboratrice » pour Me Bayet (et les autres avocates) ; bio de Me Bayet en
   liste à puces au lieu d'une phrase collée.
10. **F3 · design** — Jauge mobile du formulaire : le disque « 6 % » blanc disparaît sur fond blanc (`home/m-04`,
    `gabarits-item/m-05`) : filet ou fond de section teinté.
11. **F3 · design** — Hero mobile : les cinq disques empilés occupent ~2,5 écrans (`gabarits-item/m-01`, `m-02`) ;
    les chevaucher davantage en colonne pour tenir en un écran et demi.

## Mesures

Accueil (passe seule) : LCP mobile bridé 1 104 ms, CLS 0, 57 fps ; honoraires : 1 672 ms, 45 fps. Pas de loader.
Axe : 0 violation sérieuse sur les pages du gabarit (404 du gabarit comprise). Débordement : aucun. Petites cibles :
0. `noHoverChange` : logo (toutes pages), bouton-disque « 15 % », disques de matières, lien parcours avocat.
`colorOnly` : « Rendez-vous » (fiche avocat), mais le survol remplit tout le disque (traitement réel). Audit : 0 FAIL,
3 WARN. Non noté : ressenti du mouvement.

## Verdict

**A_REVISER** — estimation jury 8,2 ≥ seuil 8, étalon `proche`, 0 F0, mais **1 F1** (formulaire dossier mobile collé
au bord). Révision ciblée : corrections 1 à 8.
