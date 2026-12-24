# JURY 1 : gabarits/avocats-d13 (direction d13, passe 1, seuil 8)

Estimation, sans lien avec Awwwards. **Auto-évaluation à l'aveugle** : cette session n'a pas d'outil de sous-agent
(Agent/Task absent), le score n'est donc pas celui d'un critique neuf. Le juge n'a ni construit le site ni lu son code
source, DESIGN.md, RAPPORT.md ou les jurys précédents ; captures et mesures regardées avant le pitch de la direction.
Preuves : `QA-jury1.md` (3 types de pages, `.shots-avocats-d13-jury1/`), plus des captures ciblées pleine page faites
ici (desktop 1440 et mobile 390, reduced motion) de `rendez-vous/`, `matieres/penal/`, `honoraires/`, `contact/`,
`memos/`, `mentions/` (`/tmp/claude-0/s/467410499116/scratchpad/caps/`, journal `.logs/avocats-d13-jury1-cap.log`).
Le 23/12/2026.

**L'idée, telle que lue :** le cabinet raconté en chapitres numérotés plein écran, un chiffre géant par matière sur
des aplats chartreuse et noirs, avec une phrase de client en guise de titre et un rideau à lamelles verticales entre
deux chapitres. (Cohérent avec le pitch d13.)

**Note pondérée stricte : 6,95** (0,4 × 7,0 + 0,3 × 7,0 + 0,2 × 7,0 + 0,1 × 6,5)
**Estimation jury : ~8,05** (stricte + 1,1)
**Fourchette, d'après l'estimation :** Site of the Day (7,2 et plus)

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,0 | `home/d-01-hero.png` : affiche typographique franche, chiffre « 01 » de ~350 px, grotesque très grasse serrée, deux couleurs seulement, nom HEGER petit dans l'en-tête. Mais `d-02`, `d-03`, `d-04` reprennent exactement la même mise en page neuf fois ; `gabarits-item/d-02`, `d-03` : noms d'avocats en petit gras, tiers droit vide, initiales « PC » et « IP » flottant sans cadre ; `m-01-hero` et toutes les pages mobiles : ~25 % de vide chartreuse au-dessus du chiffre. |
| Usabilité (30 %) | 7,0 | Pastille « Rendez-vous » fixe sur toutes les pages (`d-01`, barre basse en mobile), barre de chapitres 01–09 avec l'actif inversé, formulaire clair (`caps/d-rendez-vous_.png`), 0 erreur console, 0 axe serious sur les pages du gabarit, focus visible partout (`keyboard`). Contre : `home/m-02-scroll.png` texte de deux chapitres superposé et haché par les lamelles ; 8 cibles tactiles de 18 px de haut sur `avocats/` (`mobile.smallTargets`). |
| Créativité (20 %) | 7,0 | Rideau à lamelles visible en `d-00-firstpaint`, `d-90-transition-a/c` ; système de glyphes de tête cohérent : RDV, €, 5001, §, numéros de matière (`caps/s1`, `s2`). Mais « 05 » en tête de `avocats/` (`gabarits-item/d-01`) ne correspond à rien (05 = Pénal sur l'accueil), et l'accueil ne varie jamais la composition d'un chapitre à l'autre. |
| Contenu (10 %) | 6,5 | Contenu réel et dense : situations à la première personne, bios datées, barème des honoraires proportionnels, FAQ pénal (`caps/d-matieres_penal_.png`). Contre : « Droit Pénal Finacier », phrase d'introduction répétée mot pour mot sous « Tribunal Correctionnel » et finissant par « : » sans suite, 3 sous-rubriques sur 4 sans texte, lien mémo « Chambre du Conseil » en double ; audit : 82 « sentence repeated 2x ». |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 7 | audit 0 FAIL ; un title de 85 caractères (`matieres/entreprises/`) ; robots/sitemap présents dans `dist/` (avertissement de l'audit lié au sous-chemin) |
| Animations/Transitions | 7 | lamelles `d-90-*`, état `d-91/92` propre ; hachure illisible en `m-02` ; pas d'idle (`idleMotion:false`), acceptable ici |
| Accessibilité | 7 | 0 serious sur accueil et avocats ; 12 arrêts de focus visibles ; contraste 4,36:1 de la note KYW sur la 404 globale |
| WPO | 8 | LCP mobile 1 072 / 960 ms, CLS ≤ 0,007, page la plus lourde ~270 KB, FPS 54/49 sur l'accueil |
| Responsive | 7 | aucun débordement ; hero mobile vide en haut ; barre « Rendez-vous » basse fixe |
| Markup/Méta | 7 | titres de page propres (« Droit pénal \| HEGER Association d'avocats ») |

## Lecture étalon (`ario`, frame 2) : `proche`

Planche : `/home/user/KYW-test-restaurant/.shots-avocats-d13-jury1/etalon-planche.png` (hero `d-01`, frame de
transition `d-90-transition-a`, capture `data/portfolio-avocats/captures/ario/desktop-frame-2.png`).
- Franchise : tenue. Un seul objet occupe l'écran et change d'état d'un cran à l'autre (chapitre plein écran, puis
  rideau de lamelles), sans couleur parasite, exactement ce que demande `a_egaler`.
- Typographie : à hauteur. Le chiffre et le titre gras serré ont autant de présence que le « 02 » d'ario.
- Soin du détail : en dessous. Ario cadre son objet par des filets, un tableau « Head of Practice / Team » et un
  volume ; d13 pose le titre dans une moitié droite dont le haut reste vide, sans filet ni donnée d'appui, et la même
  frame revient neuf fois. D'où `proche`, pas `egal`.

## Lecture métier

- **Parcours principal (V1 rendez-vous) :** trouvable en moins de 3 s et à 1 clic depuis chaque page capturée
  (pastille fixe « Rendez-vous », bouton « Rendez-vous pour cette matière » à chaque chapitre, lien dans le pied).
  V2 « exposer sa situation » : formulaire avec matière et situation sur `rendez-vous/`, ouvert dans la messagerie,
  et c'est annoncé. Téléphone pas dans l'en-tête (V3, non essentiel ici).
- **Contenus obligatoires :** matières avec situations, avocats référents et questions : oui ; fiches avocats
  (statut, barreau, formations, matières, portraits réels ou initiales) : oui ; honoraires (taux horaire, frais, TVA
  21 %, abonnement, protection juridique, barème proportionnel) : oui, mais sans coût du premier rendez-vous, ni
  indemnité de procédure, ni aide juridique ; premier rendez-vous : étapes présentes, mais ni durée, ni coût, ni
  option visio ; contact : téléphone, courriel, adresse, horaires, juridictions, mais pas de plan, parking ni PMR ;
  mentions : barreau, BCE, lien AVOCATS.BE, vie privée : oui (pas d'assurance RC ni de médiation des honoraires).
- **Données d'exemple marquées :** oui là où elles s'affichent (« (exemple) » sur les documents à apporter et les
  étapes du rendez-vous), mention « Maquette KYW, certaines données sont illustratives » dans chaque pied, origine des
  portraits indiquée sur `mentions/`.

## Corrections, les plus rentables d'abord

1. **F2 design.** Accueil `d-01` à `d-04` : les neuf chapitres ont exactement la même composition. Varier par
   chapitre au moins un paramètre visible (chiffre à droite sur les chapitres noirs, titre en bas sur un chapitre sur
   deux, ou une ligne d'appui filetée « Référent / Questions / Mémos » sous le titre comme le tableau d'ario) pour
   que le défilement raconte quelque chose au-delà du chiffre.
2. **F2 design.** `avocats/` (`gabarits-item/d-02`, `d-03`) : les initiales « PC » et « IP » flottent sans cadre
   et font croire à une image cassée ; leur donner le même carré que les portraits (aplat noir, initiales
   chartreuse). Monter les noms au corps des titres de l'accueil (`d-06`) et occuper le tiers droit vide (grille à
   3 colonnes ou matières en colonne).
3. **F2 contenu.** `matieres/penal/` : corriger « Finacier », retirer la phrase d'introduction recopiée sous
   « Tribunal Correctionnel » (et le « : » final sans suite), donner un texte d'une à deux lignes aux sous-rubriques
   vides ou les supprimer, dédoublonner le lien « compétences de la Chambre du Conseil ». Contrôler les autres
   matières (audit : 82 phrases répétées, surtout `bail-voisinage/` et `famille/`).
4. **F2 usabilité.** `home/m-02-scroll.png` : en mobile, la transition laisse superposés les textes de deux
   chapitres, hachés par les lamelles. Masquer le texte du chapitre sortant avant le passage des lamelles, ou
   raccourcir la bascule en mobile.
5. **F2 contenu.** Premier rendez-vous et honoraires : ajouter durée, coût et option visio du premier rendez-vous,
   indemnité de procédure et aide juridique (marqués « exemple » si le client ne les publie pas) ; contact : plan,
   parking, accès PMR.
6. **F2 créativité.** `avocats/` porte « 05 » alors que 05 désigne le pénal sur l'accueil : lui donner un glyphe
   propre, comme RDV, €, 5001, § sur les autres pages (par exemple « 06 » pour le nombre d'avocats, ou « Me »).
7. **F2 usabilité.** `avocats/` : les liens de matière des fiches font 18 px de haut (8 cibles,
   `mobile.smallTargets`) ; leur donner au moins 44 px de zone tactile en mobile.
8. **F3 design.** Pages en mobile (`m-01-hero`, `caps/s3.png`) : ~200 px de vide au-dessus du chiffre ; remonter
   le bloc ou agrandir le chiffre.
9. **F3 design.** Survol : le logo HEGER ne réagit pas (`noHoverChange`), la barre de chapitres et les noms ne
   gagnent qu'un soulignement ; inverser la case de chapitre au survol comme l'actif.
10. **F3 contenu.** Statut « collaborateur » affiché pour des avocates (Bayet, van Helleputte, Colot, Pierard) :
    « collaboratrice ». Title de `matieres/entreprises/` à 85 caractères : passer sous 70.
11. **F3 technique.** Note du pied KYW à 4,36:1 sur fond clair (404 globale) : foncer le gris.

## Mesures

LCP mobile 1 072 ms (accueil), 960 ms (avocats) ; CLS ≤ 0,007 ; FPS défilement 54/49 (accueil) ; 0 violation axe
serious sur les pages du gabarit (2 color-contrast sur la 404 globale) ; aucun débordement ; `noHoverChange` : logo
et un lien de matière ; `colorOnly` : chapitre « 01 Créances » et nom d'avocat ; pas d'idle ; audit 0 FAIL, 85 WARN.
Non noté : le ressenti du mouvement des lamelles, que des images fixes ne montrent pas.

## Verdict : ACCEPTE

Estimation jury 8,05 ≥ 8, étalon `proche`, 0 F0, 0 F1. Marge faible et note issue d'une auto-évaluation (pas de
sous-agent disponible) : les corrections 1 à 4 sont à traiter en priorité si une passe de finition a lieu.
