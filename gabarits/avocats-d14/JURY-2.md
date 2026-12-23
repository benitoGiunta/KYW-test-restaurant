# Jury 2 : gabarits/avocats-d14 (« Le fil à deux voies »), passe 2

Estimation, sans lien avec Awwwards. **Auto-notation** (aucun outil de sous-agent dans cette session) : faite à
l'aveugle, à partir des seules captures et mesures, sans lire le code du gabarit, son DESIGN.md ni les jurys et
révisions précédents. Elle porte sur 9 pages, le 23/12/2026, servies par `serve.mjs dist --port 4527`.

Preuves : crawl de l'agent captures `.shots-avocats-d14-jury2/` (accueil, fiche Famille ; sa « 404 » est celle de la
racine, écartée) et captures ciblées `.shots-avocats-d14-jury2-cible/` (avocats, mémos, honoraires, rendez-vous,
contact, fiche Entreprises, `404.html` du gabarit). Dossier remis à la notation : scratchpad `j14p2/shots/` et
`audit.txt` (copie de `.logs/avocats-d14-jury2-audit.log`). Contrôles Playwright complémentaires : `.logs/j14p2-test2.log`.

**L'idée, telle que je la lis :** une question de droit (« Comment divorcer ? ») ouvre un tronc vert qui se divise en
deux voies nommées ; on choisit la sienne et la page ne garde que les étapes publiées par le cabinet sur cette voie,
jusqu'au premier rendez-vous.

**Note stricte : 7,35** (0,4 × 7,0 Design + 0,3 × 7,5 Usabilité + 0,2 × 7,5 Créativité + 0,1 × 8,0 Contenu)
**Estimation jury : environ 8,5** (note stricte + 1,1, `calibration.md`)
**Bande, d'après l'estimation :** Site of the Day (7,2 et plus)

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,0 | `home/d-01` : composition calme et sûre, serif à italique (« Comment / *divorcer ?* »), une seule masse verte qui fourche, pastilles corail, marges alignées (logo et h1 à x = 112). Les pages intérieures sont propres mais plates : la même barre verte à pastilles sert de frise sur contact (téléphone, courriel, adresse en « étapes »), mémos (9 arrêts serrés aux libellés de 3 lignes, `memos/d-01`), honoraires, avocats. Texte courant petit sur bureau (`honoraires/d-03`, `avocats/d-02`). Sur mobile la fourche devient une accolade et deux boutons verts (`home/m-01`) : le signe unique se perd. |
| Usabilité (30 %) | 7,5 | Navigation stable avec état actif souligné et fil d'Ariane (`matiere-famille/d-01`) ; clic sur une voie : défilement vers elle, l'autre voie masquée, bouton « Revoir les deux voies » (`.shots-avocats-d14-jury2-cible/extra/apres-juge.png`) ; formulaires étiquetés, select « Je ne sais pas encore » (`rendez-vous/d-03`). Focus visible sur les branches (contour sombre, `extra/focus-voie.png`). Mobile : « Rendez-vous » seulement derrière « Menu » (`*/m-01`). Liens d'avocat sans retour au survol (`home/h-05`, `matiere-famille/h-06`, `matieres-entreprises` h-05). |
| Créativité (20 %) | 7,5 | La fourche comme sommaire de FAQ réelles est propre au métier et elle fonctionne (filtrage vérifié) ; la 404 « Étape inconnue, le fil s'arrête ici » avec route coupée (`404/d-01`) la prolonge. Le motif est ensuite dilué en frise générique sur les autres pages, et la fiche Entreprises n'a qu'une barre droite sans voie (`matieres-entreprises/d-01`, et un moignon de 20 px sur `m-01`). |
| Contenu (10 %) | 8,0 | Réponses du cabinet citées et reliées (« Lire la réponse »), CV d'avocats datés, publication de Me de Fauconval, barème au résultat (0 à 6 500 € : 15 %…), 125 € HTVA, TVA 21 %, juridictions plaidées, fax : tout se retrouve dans `client/donnees.json`. Étapes du premier rendez-vous et « À apporter » marquées « exemple » là où elles s'affichent (`rendez-vous/d-02`). Coût et durée du premier rendez-vous absents (non publiés par le cabinet, et dit tel quel pour les forfaits). |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 7,0 | Titres de page propres ; h1 de l'accueil = la question, pas le cabinet ; pas de robots.txt ni de sitemap (cohérent avec `noindex` de maquette) ; audit : 0 FAIL, 62 WARN dont 60 phrases répétées. |
| Animations/Transitions | 6,5 | Survol réel sur la branche (assombrie, `home/h-02`) et sur les CTA ; liens d'avocat inertes ; peu de mouvement au repos, rien à juger de plus sur images fixes. |
| Accessibilité | 8,0 | 0 violation axe sérieuse sur les 9 pages du gabarit (celle de QA-jury2 vient de la 404 racine) ; « Aller au contenu » en premier arrêt (`home/k-01`) ; `noVisibleFocus` sur `#voie-accord`/`#voie-juge` = faux positif (contour SVG vérifié). |
| WPO | 9,0 | LCP mobile bridé 1 100 ms, bureau 216 ms ; CLS 0 ; 58 à 60 fps ; 0 erreur console ni requête en échec. |
| Responsive | 7,5 | Aucun débordement ni titre rogné sur 10 pages à 1024 et 390 px (script `j14p2-test2`) ; mobile soigné (`pages-m`), mais fourche réduite. |
| Markup/Méta-données | 7,5 | `noindex`, mention de maquette et pied KYW présents ; titres et libellés cohérents. |

## Lecture étalon (sidweberlaw, desktop-haut) : `proche`

Planche à deux : `.shots-avocats-d14-jury2-cible/extra/etalon.png` (gauche `home/d-01-hero.png`, droite
`data/portfolio-avocats/captures/sidweberlaw/desktop-haut.png`). Le gabarit reprend ce que l'étalon tient : un grand
titre serif dont l'italique porte la seconde moitié, et un seul objet fort qui occupe l'écran (la route verte au lieu
de la photo du phare), dans le même calme. Il ne l'égale pas sur le soin du détail : l'étalon cadre son hero (filet,
boussole N/S/E/O, en-tête en cases), alors qu'ici la route a un léger ressaut au raccord du tronc (x ≈ 500 à 600,
`home/d-01`), son contour de focus est coupé net à x = 600 (`.shots-avocats-d14-jury2-cible/extra/focus-voie.png`), et la vignette mobile ne garde
pas la fourche. Composition et typographie au niveau, détail un cran dessous.

## Lecture métier

- **Parcours principal (rendez-vous) :** bouton « Rendez-vous » plein dans l'en-tête de chaque page sur bureau,
  1 clic, trouvable en moins de 3 s ; relances « En parler au premier rendez-vous » au bout de chaque voie. Sur mobile,
  2 gestes (« Menu » puis « Rendez-vous ») ; seul l'accueil offre « Exposer ma situation » dans le premier écran.
- **Contenus obligatoires :** matières (9) avec situations concrètes et questions, avocats (5 fiches, statut, année de
  prestation de serment, matières, portrait réel ou initiales), honoraires (taux horaire, barème au résultat, frais,
  TVA 21 %), premier rendez-vous (3 étapes, documents, formulaire avec partie adverse et date d'audience), contact et
  accès (carte OpenStreetMap, heures, juridictions). Manquent coût et durée du premier rendez-vous : non publiés par le
  cabinet, rien d'inventé.
- **Données d'exemple :** pastilles « exemple » sur les étapes et la liste « À apporter » ; mention « Maquette KYW,
  certaines données sont illustratives » au pied de chaque page.

## Corrections, les plus rentables d'abord

| # | Niveau | Nature | Correction |
|---|---|---|---|
| 1 | F2 | design | Mobile (`home/m-01`, `matiere-famille/m-01`) : la fourche devient une accolade et deux boutons ; garder un tronc qui se divise (vertical, deux branches qui s'écartent) pour que le signe se lise en vignette. |
| 2 | F2 | creativite | Réserver la route à pastilles aux vrais parcours : sur contact (téléphone, courriel, adresse), honoraires et mémos, la frise ne mène nulle part ; y préférer une liste ou des ancres sans pastilles, et donner à la fiche Entreprises une voie nommée plutôt qu'une barre nue (moignon de 20 px sur `matieres-entreprises/m-01`, carré isolé sur `404/m-01`). |
| 3 | F2 | usabilite | Mobile : « Rendez-vous » visible hors du menu (pastille à côté de « Menu » ou barre basse), pour le parcours à 1 geste. |
| 4 | F2 | design | `memos/d-01` : 9 arrêts aux libellés de 3 lignes en ~11 px ; passer à une liste de matières lisible (une ligne par matière, compte à droite). Remonter le texte courant de bureau d'un cran (`honoraires/d-03`, `avocats/d-02`). |
| 5 | F2 | design | Liens d'avocat sans retour au survol (`home/h-05`, `matiere-famille/h-06`, `matieres-entreprises` h-05) : soulignement ou portrait qui passe en couleur. |
| 6 | F3 | design | `home/d-01` : ressaut du tronc entre x ≈ 500 et 600 (bord haut 552 → 545 px) ; lisser le raccord. Contour de focus de la branche coupé net à x = 600 (`.shots-avocats-d14-jury2-cible/extra/focus-voie.png`). |
| 7 | F3 | usabilite | Cibles tactiles : logo « Heger Association » 141 × 22 px sur mobile ; agrandir la zone cliquable à 44 px de haut. |

0 F0, 0 F1.

## Mesures

LCP mobile 1 100 ms (accueil), 1 036 ms (fiche) ; CLS 0 partout ; 58 à 60 fps ; 0 violation axe sérieuse sur les pages
du gabarit ; pas de débordement (1440, 1024, 390) ; `noHoverChange` : liens d'avocat et onglet actif « Créance
impayée » ; `colorOnly` : « Lire la réponse » (soulignement qui se scinde, traitement réel) ; mouvement réduit
respecté (`reduced.moving: false`) ; audit 0 FAIL, 62 WARN. Non noté : la sensation du mouvement.

## Verdict : **ACCEPTE**

Estimation jury environ 8,5 ≥ seuil 8, étalon `proche`, 0 F0, 0 F1. Les F2 ci-dessus restent à traiter si une passe
de finition est prévue.
