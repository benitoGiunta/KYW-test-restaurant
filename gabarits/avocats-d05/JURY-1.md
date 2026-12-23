# JURY 1 : gabarits/avocats-d05 (direction d05 « Douze juridictions »)

Estimation, sans affiliation avec Awwwards. **Auto-notation (self)** : pas d'outil Agent dans cette session d'agent
(leçon commune), notation faite sous le critic brief de la skill `jury`, sur captures et mesures seulement, sans lire
le code source ni les jurys précédents. 23/12/2026, passe 1, seuil 8.

Preuves : `.shots-avocats-d05-jury1/` (home, matieres, 404 de l'agent captures ; ajoutées par ce jury :
`p-avocats/`, `p-rendez-vous/`, `p-matieres-circulation/`, `p-honoraires/` desktop ; `p-acces` non terminé, couvert
par l'audit seulement), panneau ouvert au clic (scratchpad `avocats-d05-jury1-panel-d.png` / `-m.png`, résumé
ci-dessous), audit `.logs/avocats-d05-jury1-audit.log` (16 pages, 0 FAIL, 11 WARN), planche étalon
`.shots-avocats-d05-jury1/etalon-planche.png`.

**L'idée, lue sur l'écran :** un cabinet namurois qui montre d'abord où il plaide, une carte à plat de la Wallonie et
de Bruxelles tamponnée de douze juridictions, chaque tampon donnant distance et cour d'appel et ouvrant une fiche.
Lecture conforme au pitch d05.

**Note pondérée stricte : 7,07** (0,4 Design + 0,3 Usabilité + 0,2 Créativité + 0,1 Contenu)
**Estimation jury : environ 8,2** (stricte + 1,1)
**Bande (estimation) :** zone Site of the Day (7,2 et plus)

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,0 | `home/d-01-hero` : composition forte (titre serif 3 lignes, carte, index des 12 cours à droite), palette crème/sable/rouge tampon tenue sur toutes les pages. Retenu : tampons au fini inégal (zoom planche étalon : Wavre chevauche Namur, arc des villes ~7 px illisible à 1440, « 112 km » touche l'anneau), `home/m-02` : km qui débordent l'anneau intérieur sur les 12 tampons de liste, `p-avocats/d-03` : bloc gris « Portrait à fournir », `p-avocats/d-02` portraits de tailles incohérentes, `home/d-03`-`d-04` : colonne droite vide sous la photo, `gabarits-item/d-05` : 4 colonnes de petit texte serré, séparateur « —— Heger » répété sur chaque page sans rôle. |
| Usabilité (30 %) | 7,3 | Rendez-vous à 1 clic partout (bouton d'en-tête desktop, barre fixe « Rendez-vous / Appeler » sur tous les `m-*`) ; panneau ouvert sur la même page, Échap rend le focus au tampon ; filtres Tous/Particuliers/Entreprises ; lien d'évitement en premier (`keyboard.stops[0]`). Retenu : `home/m-01` tampons de carte sans nom de ville (seulement « 53 km »), bande de nav mobile coupée à « Venir » sans indice de défilement, `p-rendez-vous/d-02` formulaire long sur une colonne étroite. |
| Créativité (20 %) | 7,0 | La carte tamponnée est une vraie idée métier et sert d'interface (`home/h-02` : tampon qui s'encre en rouge plein au survol). Au-delà du hero, les pages sont un gabarit de cabinet classique ; le tampon redevient un badge décoratif (« 5001 » sur `home/d-03` et `p-rendez-vous/d-01`, « 9 / 12 juridictions », « 125 € »). |
| Contenu (10 %) | 6,8 | Données réelles et riches : honoraires complets (`p-honoraires/d-01`-`d-02` : taux, barème proportionnel, TVA 21 %, frais, débours, protection juridique), formulaire qualifiant (juridiction, partie adverse, urgence, protection juridique), étapes marquées « EXEMPLE ». Retenu : même question « juge compétent en cas d'accident de la route » dans les 12 fiches de juridiction (audit : 12x) avec la même liste de 9 matières ; bios aplaties sans ponctuation (`p-avocats/d-01` : « …en 2011 Prestation de serment… 2013 Collaborateur… ») ; `p-matieres-circulation/d-01` chapeau qui finit sur « : » ; « Dans le détail » avec 2 cartes sur 3 sans texte (`d-03`) ; « COLLABORATEUR » sous Me Perrine Colot, « Tribunal de police qui est compétente ». |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 7,0 | audit 0 FAIL ; WARN sitemap/robots = faux positif sous `base` ; phrases répétées (9 WARN) |
| Animations/Transitions | 6,5 | `desktop.idleMotion: false`, survols réels sur tampons et boutons (`h-02`, `h-05`, `h-06`), mais liens de matières, « Les avocats du cabinet », nom d'avocat en couleur seule (`colorOnly`) |
| Accessibilité | 7,5 | axe 0 violation sur home, matières, avocats, rendez-vous, circulation, honoraires ; 404 : `color-contrast` serious sur `.kyw-footer__note` (4,36:1) et cible « la page d'accueil » 128x20 px |
| WPO | 8,0 | LCP mobile 1,0 à 1,3 s (throttlé 4x), CLS 0 partout, FPS scroll 57-60 |
| Responsive | 7,0 | aucun débordement ; tampons de carte non identifiables à 390 (`home/m-01`), étiquettes de matière tantôt dessous, tantôt à droite (`home/m-05`) |
| Markup/Méta | 7,0 | noindex, mention maquette et pied KYW présents (`home/d-07`) |

## Lecture étalon (streathersdaynessmith, desktop-frame-6) : `proche`

Planche : `.shots-avocats-d05-jury1/etalon-planche.png`. À égaler : « des tampons ronds qui portent une information
réelle et servent d'interface, nets et sobres, sur une surface calme ».
- Information et interface : **à niveau**, voire au-dessus. Chaque tampon porte ville, distance et cour (données
  client prouvées, `donnees.json` → `acces.juridictions`), ouvre une fiche ; l'étalon n'affiche que le code postal.
- Composition et surface : **à niveau**. Surface crème calme, carte en fond, index typographique à droite ; la
  carte reste un fond comme demandé.
- Netteté et soin du détail : **en dessous**. Les tampons SDS sont des marques vectorielles nettes, aérées, une par
  case, arc lisible ; ceux de d05 ont un bord « grunge », un arc de ville d'environ 7 px illisible à 1440, se
  chevauchent (Wavre/Namur, Nivelles/Bruxelles serrés) et sont décalés de leur point de ville ; sur mobile la
  distance déborde l'anneau intérieur (`home/m-02`).
Ensemble : `proche` (fonction et composition tenues, fini du tampon à reprendre).

## Lecture métier

- **Parcours principal (V1, rendez-vous)** : trouvable en 3 s et à 1 clic depuis chaque page vue (bouton rouge
  d'en-tête desktop, barre fixe mobile, CTA en fin de matière et d'honoraires). Page `rendez-vous` : téléphone,
  e-mail, formulaire qualifiant (partie adverse pour le conflit d'intérêts, protection juridique, date d'audience),
  avertissement de confidentialité, étapes et pièces à apporter marquées « EXEMPLE ». Manquent : durée et coût du
  premier rendez-vous, au cabinet ou en visio.
- **Contenus obligatoires** : matières (9, situations et FAQ par matière), avocats (fiches, statut, année, matières),
  honoraires (complets), premier rendez-vous (partiel, voir ci-dessus), contact et accès (page `acces` non capturée,
  adresse et horaires partout), mentions déontologiques (Barreau de Namur, TVA/BCE, lien AVOCATS.BE). Contrevient à
  la fiche : « portrait réel ou rien » (bloc « Portrait à fournir » x2 dans `avocats/`).
- **Données d'exemple marquées** : oui, là où elles s'affichent (« EXEMPLE » sur les étapes, « distances indicatives
  (position du cabinet à vérifier) » sous la carte, mention maquette en pied).

## Corrections, les plus rentables d'abord

1. **F1 · contenu** — `p-avocats/d-03`, `m-03` : bloc gris « Portrait à fournir » (2 occurrences dans
   `avocats/index.html`). La fiche métier impose « portrait réel ou rien » : supprimer le bloc et passer la fiche en
   mise en page sans portrait (texte pleine largeur ou initiales typographiques), jamais un placeholder visible.
2. **F2 · design** — tampons de la carte (`home/d-01`, zoom planche étalon) : écarter Wavre/Namur et
   Nivelles/Bruxelles pour supprimer tout chevauchement, poser chaque tampon sur son point de ville (ou relier par un
   filet), monter l'arc de ville à 10-11 px avec plus d'interlettrage, adoucir le bord « grunge » vers un trait net.
   C'est l'écart à l'étalon.
3. **F2 · design** — `home/m-02` (et les 12 tampons de liste mobile) : la distance déborde l'anneau intérieur
   (« 112 km » mord l'anneau) ; réduire le corps de la distance dans le tampon ou agrandir le tampon de liste, et
   retirer la distance répétée sur la ligne de texte à côté.
4. **F2 · usabilite** — `home/m-01` : à 390 px les tampons de carte ne portent que « 53 km », aucune ville ; garder
   le nom de ville (arc ou étiquette courte) ou numéroter tampons et liste.
5. **F2 · contenu** — panneau de juridiction : les 12 fiches répètent la même question « juge compétent en cas
   d'accident de la route » et la même liste de 9 matières (audit : 12x). Donner à chaque fiche ce qui la distingue
   (ressort, tribunal, adresse du palais si prouvée) ou retirer la FAQ du panneau ; corriger « compétente » →
   « compétent ».
6. **F2 · contenu** — `p-avocats/d-01`-`d-03` : parcours d'avocat aplati en une phrase sans ponctuation ; le rendre
   en liste datée (année · étape). Accorder « Collaboratrice » sous Me Perrine Colot (3 « Collaborateur » pour
   2 « Collaboratrice » dans la page).
7. **F2 · contenu** — `p-matieres-circulation/d-01` : chapeau qui finit sur « : » ; `d-03` « Dans le détail » :
   2 cartes sur 3 sans texte, en Title Case (« Infractions de la Route ») ; compléter ou retirer ces cartes.
8. **F2 · design** — `p-avocats/d-02` : portraits de tailles différentes (Bayet large, van Helleputte vignette) ;
   uniformiser le cadre. `home/d-03`-`d-04` : colonne droite vide sous la photo d'équipe, remonter Matières ou
   équilibrer la grille.
9. **F2 · design** — `gabarits-item/d-05` : « Comment le cabinet intervient » en 4 colonnes de ~13 px, listes de
   questions serrées ; passer à 2 colonnes à 16 px minimum.
10. **F2 · usabilite** — `home/m-01` : bande de nav mobile coupée à « Venir » sans indice de défilement ; fondu de
    bord ou menu compact.
11. **F3 · design** — liens de matières, « Les avocats du cabinet », noms d'avocat : survol en couleur seule
    (`colorOnly`) ; ajouter un filet ou un décalage, comme sur les tampons.
12. **F3 · creativite** — séparateur « —— Heger » répété sur chaque page et tampon « 5001 » réutilisé (home, rendez-vous) :
    réserver le tampon aux informations qu'il est seul à porter.
13. **F3 · contenu** — `p-rendez-vous/d-01` : sous-titre « Sur rendez-vous uniquement » sur la page « Prendre
    rendez-vous » ; y annoncer durée et coût du premier rendez-vous (contenu obligatoire, marqué EXEMPLE s'il n'est
    pas prouvé).
14. **F3 · technique** — 404 : `.kyw-footer__note` 4,36:1 (minimum 4,5:1) et cible « la page d'accueil »
    128x20 px.
15. **F3 · design** — `home/d-06` : « 10 € » coupé en fin de ligne (espace insécable) ; étiquettes de matière
    alignées en haut et non sur la ligne de base du titre (`home/d-05`).

## Mesures

LCP mobile 1 012 à 1 328 ms, CLS 0 sur toutes les pages capturées ; FPS scroll desktop 60, mobile 57-60 ; axe
serious : 1 (404 seulement) ; débordement : aucun ; `noHoverChange` : « Tous » (bouton déjà actif) ; `colorOnly` :
5 liens ; idle motion : non ; audit 0 FAIL, 11 WARN (9 phrases répétées, 2 faux positifs sitemap/robots).
Non noté : le ressenti du mouvement.

## Verdict : **A_REVISER**

Estimation jury 8,2 ≥ 8 et étalon `proche`, mais 1 F1 (portrait placeholder visible, contraire à la fiche métier).
0 F0. Une seule correction F1 sépare ce gabarit de l'acceptation ; les F2 1 à 4 rapprochent l'étalon.
