# Jury 1 — avocats-d01 « Fardes tirées »

Estimation, sans lien avec Awwwards. **Auto-notation (self)** : pas d'outil Agent dans cette session, donc pas de
critique indépendant. Le jury n'a pas lu le code source ni les jurys précédents ; il note sur les captures et les
mesures seulement. 11 types de page sur 12 (home, matières, matière Famille, matière Entreprises, mémo, avocats, fiche
avocat, exposer, honoraires, contact, mentions, 404 du gabarit), le 23/12/2026, passe 1, seuil 8.

Preuves : `.shots-avocats-d01-jury1/` (agent captures : home, matières, 404 racine) et
`.shots-avocats-d01-jury1/cible/` (ajouts du jury : pleines pages 1440 et 390, `mesures.txt` à 1440, 390 et 360,
changement de matière `home-clic-famille-*`, survol de carte `home-hover-carte.png`), planche étalon
`.shots-avocats-d01-jury1/etalon-d01-vs-stripe.png`. Captures prises après le dernier build (report.json 03:23 >
dist 03:21).

**L'idée, telle que le critique la lit :** les questions du cabinet rangées dans un tiroir de dossiers suspendus vu en
plongée, une cote de couleur par matière ; on tire un dossier pour lire la réponse.

**Note stricte du critique : 7,0** (0,4 × 7,0 Design + 0,3 × 7,0 Usabilité + 0,2 × 7,2 Créativité + 0,1 × 6,8 Contenu)
**Estimation jury : environ 8,1** (note stricte + 1,1, calibration.md)
**Bande (d'après l'estimation) :** Site of the Day (7,2 et plus)

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,0 | `home/d-01-hero` : vraie composition (tiroir en perspective, 20 fardes, barre de 9 cotes colorées), système typographique net (serif display, grotesque de texte, capitales espacées pour les cotes), palette tenue noir / farde / jaune d'action ; la 404 (`cible/p404-d-top` : tiroir vide, « Ce dossier n'est pas au classement. ») et la fiche mémo (`cible/memo-d-full` : feuille à onglet) prolongent le langage. Mais : tiroir en aplats sans matière ni lumière ; onglets du fond illisibles, étiquettes coupées par la farde suivante (« BV 18 », « BV 20 ») ; pages intérieures en rangées génériques (`gabarits-item/d-01-hero`, `cible/avocats-d-full` : vignettes au bas beige vide) ; grilles à orphelin (`home/d-04` : « Formation » seule en 2ᵉ ligne ; `cible/honoraires-d-full` : TVA et Protection juridique seules) ; « ? » rejeté seul à la ligne (`home/d-01` BV 07, `home/m-02` BV 11 et BV 12), « : 10 € » et « ; déplacements » en début de ligne (`cible/honoraires-d-full`, colonne Frais), apostrophes droites et courbes mélangées (`home/d-03` « d'en parler... » à trois points, `cible/p404` « n'est »). |
| Usabilité (30 %) | 7,0 | Rapide : LCP 444 ms bureau, 1 376 ms mobile ralenti, CLS 0, pas de préchargeur ; aucun débordement à 1440, 390 et 360 (`cible/mesures.txt`) ; « Exposer ma situation » en jaune dans l'en-tête et barre fixe Appeler / Exposer au téléphone (`home/m-01`) ; lien d'évitement en premier, 0 focus invisible, rien ne bouge en mouvement réduit. Mais au téléphone le tiroir devient une pile plate de 20 cartes, suivie de la liste « Les autres titres » qui répète 15 de ces titres, puis d'une FAQ qui en répète 5 (`cible/famille-m-full` : 8 561 px) ; la barre de cotes mobile ne montre que CR, DC, RM, la cote active (BV) est hors écran (`home/m-01`) ; une carte « Réponse » mène à un extrait de 4 lignes puis renvoie au site du cabinet (`cible/memo-d-full`) ; FPS bureau 49 sur la home. |
| Créativité (20 %) | 7,2 | Une idée propre au sujet (le classement du cabinet comme objet), portée sur plusieurs pages (cote et onglet sur mémo, fiche avocat, formulaire « Nouveau dossier », 404). Le changement de matière fait passer tout le tiroir à la couleur de la cote (`cible/home-clic-famille-250`), la carte survolée se soulève en jaune (`cible/home-hover-carte`). Mais pas de geste « tirer un dossier » visible, aucune vie au repos (`desktop.idleMotion` false), idée absente au téléphone, et les pages intérieures redeviennent des listes. |
| Contenu (10 %) | 6,8 | Contenu réel et précis du cabinet (barème proportionnel, frais chiffrés, Eurojuris, publications de G. de Fauconval, juridictions). Mais chiffre faux en accroche (« 44 avec une réponse », 43 pages mémo construites) ; phrase tronquée « …qui est compétent pour : » sans suite, deux fois sur `cible/famille-d-full` ; parcours de l'avocat en un seul paragraphe sans séparateurs (`cible/fauconval-d-full` : « …en 2011 Prestation de serment… 2013 Collaborateur… ») ; la carte Excellence répète mot pour mot le chapeau (`home/d-04`) ; deux titres identiques « Qu'est-ce qu'un contrat de bail ? » (BV 14, BV 15) sans distinction. |

| Développeur | Note | Preuve |
|---|---|---|
| Semantics/SEO | 8 | 1 h1 par page, titres uniques (`cible/mesures.txt`), 404 propre au gabarit ; audit : 0 FAIL, WARN titres de mémos > 70 signes ; WARN sitemap/robots = faux positif sous base (`sitemap-index.xml` et `robots.txt` présents dans dist). |
| Animations/Transitions | 6,5 | `d-90-transition-a` : écran vide puis page chargée (coupe franche) ; changement de matière terminé à 250 ms sans mouvement de fardes visible ; survols : logo sans changement (`hover.noHoverChange`), téléphone en couleur seule (`colorOnly`) ; immobile au repos. |
| Accessibility | 8 | 0 violation sérieuse sur les pages du gabarit ; les 2 nœuds color-contrast de QA-jury1 viennent de la 404 racine du dépôt, pas du gabarit ; lien d'évitement en premier (`keyboard.stops[0]`), 0 focus manquant, `hiddenText` 0, `moving` false. |
| WPO | 8 | LCP mobile 1 376 ms, CLS 0, pas de préchargeur, FPS mobile 54 à 57 ; `settledMs` mobile 5 756 ms sur la home. |
| Responsive | 7 | Aucun débordement à 390 et 360, 0 petite cible ; mais composition mobile en pile (signature perdue) et pages de 8 500 px. |
| Markup/Meta-data | 8 | Audit : 0 FAIL ; `og.jpg` et `favicon.svg` présents ; `noindex, nofollow` sur toutes les pages, mention « Maquette KYW, certaines données sont illustratives » partout (`mesures.txt` : mention=true). |

## Lecture étalon — `en_dessous`

Planche `.shots-avocats-d01-jury1/etalon-d01-vs-stripe.png` (d01 home d-01 à gauche, stripe desktop-haut à droite).

- **Composition** : stripe remplit tout l'écran avec la collection, sans interface parasite ; d01 garde au-dessus du
  tiroir un titre et un chapeau, et le tiroir n'occupe que 55 % de la hauteur. La plongée de biais est là, l'idée est
  reconnaissable : proche sur l'intention, en dessous sur l'occupation.
- **Typographie** : stripe fait du titre une image (grands titres condensés en bandeau, dos de livres composés un par
  un) ; chez d01 le titre de hero est modeste (≈ 48 px) et le titre « porté par l'onglet lui-même » (ce que la direction
  demande d'égaler) ne vaut que pour les 7 fardes du premier plan : les 13 du fond n'ont qu'une cote en 8 px, coupée.
- **Soin du détail et matière** : stripe = textures, reliures, lumière, ombres portées ; d01 = aplats beige unis, filets
  sans épaisseur, aucune lumière ni ombre de papier. C'est le point que `a_egaler` vise en premier (« la densité et la
  matière ») : la densité est là (20 fardes), la matière manque.

## Lecture métier

- **Parcours principal (V1/V2 « exposer ma situation »)** : trouvable en moins de 3 s et à 1 clic depuis chaque page
  (bouton jaune de l'en-tête en bureau, barre fixe « Exposer ma situation » en mobile, rappel en pied de chaque matière,
  mémo, fiche avocat et 404). Formulaire qualifiant complet (particulier ou entreprise, matière, urgence, date
  d'audience, partie adverse pour les conflits d'intérêts, assurance protection juridique, avertissement de secret
  professionnel). Conforme.
- **Contenus obligatoires** : matières (situations, FAQ, avocats de la matière) ✔ ; avocats (statut, année
  d'inscription, publications, matières) ✔, mais la page index ne montre ni matières ni années ; honoraires (mode de
  calcul, barème, frais, TVA 21 %, protection juridique) ✔, sans indemnité de procédure ni aide juridique ; premier
  rendez-vous (3 étapes, documents à apporter) ✔ marqué EXEMPLE ; contact (adresse, téléphone, courriel, fax, plan,
  horaires, juridictions) ✔, mais le texte d'accès du client (« à quelques pas du Palais de Justice », transports en
  commun, dans `donnees.json` `acces.texte_client`) n'apparaît pas ; mentions (barreau, BCE, TVA, déontologie,
  confidentialité) ✔ (RC pro `null` dans les données, rien d'affiché : correct).
- **Marquage des données d'exemple** : « FORMULAIRE D'EXEMPLE » et badges « EXEMPLE » sur « Comment cela se passe » et
  « À apporter » ; mention de maquette sur chaque page. Aucun contenu inventé non marqué relevé.

## Corrections, les plus rentables d'abord

1. **F1 · design** — Étalon `en_dessous` : donner sa matière au tiroir du hero (grain de carton sur les fardes, ombre
   portée de chaque farde sur la suivante, tranche éclairée, légère variation de teinte par farde) et faire porter le
   titre par les onglets du fond aussi (titre court lisible ≥ 11 px sur chaque onglet, étiquettes non coupées par la
   farde suivante : décaler l'onglet au-dessus du bord). Envisager d'agrandir le tiroir pour qu'il remplisse l'écran
   sous l'en-tête (titre de hero porté par la façade ou réduit à une ligne).
2. **F1 · usabilite** — Mobile (`cible/famille-m-full`, `home/m-01` à `m-03`) : le tiroir devient une pile plate de 20
   cartes, puis la liste répète 15 titres et la FAQ 5 autres. Garder au téléphone une version du tiroir (fardes
   empilées en perspective, 5 à 7 fardes visibles, les autres en onglets serrés) et supprimer la répétition : une seule
   liste des titres par page, la FAQ limitée aux questions qui ne sont pas déjà au tiroir. Faire défiler la barre de
   cotes jusqu'à la cote active (BV hors écran sur `home/m-01`).
3. **F1 · contenu** — Accroche fausse : « 44 avec une réponse » alors que 43 pages mémo sont construites (et 43 liens
   `/memos/` dans tout le site). Calculer le nombre à partir des pages réellement générées.
4. **F2 · creativite** — Le geste « tirer un dossier » n'existe pas : au survol, la farde devrait sortir du tiroir
   (translation vers le haut + ombre), au clic l'animation de sortie devrait mener à la page mémo (transition de page
   continue au lieu de la coupe de `d-90-transition-a`) ; changement de matière : faire glisser les fardes (sortie de
   l'ancienne série, entrée de la nouvelle) plutôt qu'un changement de couleur instantané.
5. **F2 · contenu** — Phrase tronquée « …qui est compétent pour : » (deux fois sur la page Famille, chapeau et « Dans
   cette matière ») : couper avant les deux-points ou compléter avec la liste du site client.
6. **F2 · design** — Typographie : espace insécable avant « ? », « : », « ; » et entre nombre et « € » (BV 07, BV 11,
   BV 12 ; colonne Frais des honoraires : « 50 € », « : 10 € », « ; déplacements ») ; apostrophes courbes partout
   (« d'en parler », « n'est », « d'une expérience » du chapeau) ; « … » au lieu de « ... ».
7. **F2 · contenu** — Parcours de l'avocat en un seul paragraphe (`cible/fauconval-d-full`) : une ligne par étape
   (année en cote, libellé), comme les rangées de matières.
8. **F2 · design** — Grilles à orphelin : « Formation » seule en 2ᵉ ligne (home, 5 valeurs sur 4 colonnes) et
   TVA / Protection juridique seules (honoraires) ; passer à 5 ou 3 colonnes, ou fusionner. La carte « Excellence »
   répète le chapeau mot pour mot : la retirer.
9. **F2 · usabilite** — Mémo « Réponse » : 4 lignes d'extrait puis renvoi externe. Afficher la réponse complète du site
   client (ou au moins tous les paragraphes disponibles) ; sinon renommer le badge (« Extrait » au lieu de « Réponse »).
10. **F2 · contenu** — Contact : ajouter le texte d'accès du client (Palais de Justice à quelques pas, transports en
    commun), seule preuve V6 disponible ; page Avocats : ajouter matières et année d'inscription sous chaque nom
    (vignettes au bas vide).
11. **F3 · design** — Survols : logo sans changement, téléphone en couleur seule ; leur donner le soulignement ou le
    mouvement des autres liens.
12. **F3 · contenu** — BV 14 et BV 15 ont le même titre « Qu'est-ce qu'un contrat de bail ? » : afficher le
    sous-titre ou l'URL de destination pour les distinguer, ou n'en garder qu'un.

## Mesuré

LCP mobile 1 376 ms (home), 1 016 ms (matières) ; CLS 0 ; préchargeur : aucun ; FPS bureau 49 (home) / 60, mobile
54 / 57 ; axe sérieux : 0 sur les pages du gabarit (2 nœuds sur la 404 racine du dépôt, hors gabarit) ; débordement :
aucun à 1440, 390, 360 sur les 11 pages ; `noHoverChange` : logo (home), logo et « Matières » actif (matières) ;
`colorOnly` : téléphone ; idle motion : non ; audit : 0 FAIL, 103 WARN (titres > 70 signes, sitemap/robots sous base).

Non noté : ce que des images fixes ne montrent pas (sensation du mouvement).

## Verdict : **A_REVISER**

Estimation jury environ 8,1 ≥ 8, mais étalon `en_dessous` et 3 corrections F1 (0 F0).
