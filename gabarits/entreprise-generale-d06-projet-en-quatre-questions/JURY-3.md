# JURY 3 : entreprise-generale-d06-projet-en-quatre-questions

Estimation, sans lien avec Awwwards. **Auto-notation (self)** : pas d'outil Agent dans cette session, la critique n'a donc pas été confiée à un sous-agent neuf. Elle a été faite sur preuves seulement, sans lire le code source ni les jurys précédents. Couverture : 7 pages sur 7, le 22/12/2026.

Preuves utilisées :
- les captures de l'agent captures : `.shots-entreprise-generale-d06-projet-en-quatre-questions-jury3/{home,gabarits-item,404}/` et leurs `report.json` (postérieurs au dernier build : `dist` 22:40, report 22:42) ;
- l'audit (`.logs/…-jury3-audit.log`) ;
- des captures ajoutées par le jury, serveur sur le port 4511 : `.shots-…-jury3/pages/` ;
  - pleines pages bureau 1440 et mobile 390 de Réalisations, L'entreprise, Contact, TVA et permis, `404.html` et Services ;
  - le parcours de la signature, rempli de bout en bout (`d|m-bon-1a`, `-2`, `-fin`), puis Contact et TVA une fois la fiche remplie.

**L'idée, telle que le critique l'a lue :** un bon de demande imprimé, en quatre questions ; chaque réponse se tape dans la fiche sombre de droite, avec ce qui sera vérifié à la visite. La fiche suit ensuite le visiteur sur toutes les pages (étiquettes « Case 2 · Commune vide »), puis part telle quelle sur la page Contact.

**Note du critique : 7,3** (0,4 × 7,0 Design + 0,3 × 7,5 Usabilité + 0,2 × 7,5 Créativité + 0,1 × 7,5 Contenu, sur l'échelle stricte du critique).
**Estimation jury : environ 8,4** (note du critique + 1,1, décalage de `calibration.md`).
**Bande, d'après l'estimation :** Site of the Day (7,2 et plus).

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,0 | **Pour :**<br>• `home/d-01-hero` : système typographique net (grotesque large en titre, mono pour les étiquettes et les valeurs, grotesque de texte), une seule couleur d'accent (vert) réservée aux cases remplies, fiche sombre à encoches de ticket et filet perforé : la frame tient seule.<br>• `pages/d-bon-fin` : la fiche remplie en mono, avec « Modifier » à chaque ligne, est très soignée.<br>• `pages/d-404html` : la 404 reprend les cases du bon.<br>**Contre :**<br>• `pages/d-a-propos` et `pages/d-tva-et-permis` sont des listes à filets en deux colonnes sur blanc, sans la matière du bon. On croirait un modèle, avec de grands vides à droite.<br>• `home/d-03`, `d-04` : trois photos de téléphone au même format, et le même séparateur pointillé entre toutes les sections, d'où un rythme uniforme.<br>• Le pied de page reste neutre. |
| Usabilité (30 %) | 7,5 | **Pour :**<br>• Orientation immédiate : une question et une action par écran (`d-01-hero`, `m-01-hero`).<br>• Mobile pensé pour la main : barre basse « 2/4 remplies Malonne ▲ » (`pages/m-bon-2`, `m-bon-fin`).<br>• Lien d'évitement en premier (`keyboard.stops[0]`), focus visible partout, axe serious 0, aucun texte masqué ni mouvement en mouvement réduit.<br>• LCP mobile ralenti de 1,4 s (accueil) et 2,2 s (Services) ; défilement à 52 et 60 FPS.<br>**Contre :**<br>• Services : le bouton principal « Remplir le bon avec ce type » ne change que de couleur au survol (`gabarits-item/h-01`, `colorOnly`).<br>• `pages/m-contact` : au téléphone, la fiche arrive après le formulaire.<br>• Au survol, une case d'option se remplit (■) comme si elle était choisie (`pages/m-bon-2`, « 10 ans ou moins » sous le pointeur). |
| Créativité (20 %) | 7,5 | Le concept gouverne la mise en page et le parcours :<br>• la fiche se tape lettre à lettre (`pages/d-bon-1a` : « Rénova▌ ») ;<br>• « À vérifier à la visite » se remplit à chaque réponse (`d-bon-2`) ;<br>• les pages internes portent l'état des cases (`d-tva-et-permis` : « Case 3 · Logement vide », Services « Case 1 · Travaux, réponse 2 sur 6 ») ;<br>• la page Contact reprend la fiche remplie (`d-contact-rempli`).<br>L'idée reste pourtant cantonnée au formulaire et aux étiquettes : les pages L'entreprise, TVA et Réalisations ne la mettent pas en scène. |
| Contenu (10 %) | 7,5 | Textes précis et honnêtes :<br>• « Cette page ne conclut rien pour votre maison. Elle dit quoi vérifier et où. », « Qui vient à la visite » ;<br>• BCE et accès à la profession sourcés « KBO Public Search » ;<br>• photos réelles de l'entreprise, légendées « Pendant le chantier » ou « Après » ;<br>• données d'exemple marquées sur place.<br>Un défaut : la valeur du client « La transparence : des échanges clairs, du devis à la fin de chantier » devient « Transparence du devis à la fin de chantier », un contresens (`d-a-propos`). |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique / SEO | 7 | Audit : 0 FAIL ; les 2 WARN (robots, sitemap) sont attendus pour une maquette en `noindex`. Titres uniques par page, `lang="fr"`, vraie 404 avec h1. Sur l'accueil, le h1 est l'étiquette mono « PRÉPAREZ VOTRE DEMANDE… » et le grand titre visible est un h2. |
| Animations / Transitions | 7 | Transition entre pages par un volet sombre (`home/d-90-transition-a..c`). La fiche se tape lettre à lettre. Les cases et les numéros d'étape bougent au survol (`h-01`, `h-02` « moves »). Deux liens ne changent que de couleur (`h-06`, `h-07`). Aucun mouvement au repos (`idleMotion` false). |
| Accessibilité | 8 | Lien d'évitement en premier, 12 arrêts de tabulation tous visibles, aucun piège, axe serious 0 (accueil, Services), `hiddenText` 0, rien ne bouge en mouvement réduit. |
| WPO | 7 | LCP mobile de 1,4 s et 2,2 s, CLS 0,001, aucun préchargeur. Réalisations pèse ~2,1 Mo, dont 2,0 Mo d'images. |
| Responsive | 8 | Aucun débordement, aucune petite cible, barre de fiche basse composée au téléphone (`m-bon-fin`). |
| Balisage / Métadonnées | 7 | Audit : 0 FAIL dans le domaine. Le partage n'a pas été vérifié au-delà de l'audit. |

## Lecture étalon

Planche : `/tmp/claude-0/s/467410499116/scratchpad/d06j3/etalon.png`. On y compare la frame la plus forte du gabarit (`pages/d-bon-fin`) à la référence Cover (`data/portfolio-entreprise-generale/captures/cover/desktop-frame-4.png`).

- **Composition : tient la comparaison.** Une seule action par écran, une grande carte sombre en vis-à-vis, des marges larges.
- **Typographie : un cran en dessous.** Cover respire davantage : une liste d'étapes en grand corps qui s'éclaire par degrés de gris, des angles adoucis. La fiche du gabarit est plus dense ; son bloc « À vérifier à la visite » en mono 14 px à lignes longues alourdit le bas et dépasse le pli à 900 px.
- **Soin du détail : à égalité ou mieux.** Encoches de ticket, « Modifier » par ligne, compteur « 4/4 remplies », étiquettes « Durées d'exemple ».

Verdict étalon : **`proche`**.

## Lecture métier

- **Parcours principal (V2, demande qualifiée) : trouvable en 3 s.** C'est le premier écran de l'accueil. Il est à un clic depuis chaque page :
  - nav « Le bon » ;
  - « Remplir le bon » sur L'entreprise et TVA ;
  - « Un projet comme celui-ci » sur chaque réalisation ;
  - « Demander un devis » en pied de page ;
  - les cases de la 404.

  L'envoi part vers Contact avec la fiche remplie (`d-contact-rempli`). Les photos et plans passent par l'e-mail qui s'ouvre, et c'est annoncé.
- **Contenus obligatoires :**
  - présents : services (6 types avec le détail inclus), réalisations (7 fiches : commune, année, surface, durée, contrainte, photos pendant et après), méthode en six étapes avec leurs durées, demande de devis, TVA et permis avec renvois officiels (SPF Finances, SPW), entreprise (équipe, BCE, accès à la profession), zone, coordonnées et horaires, mention « Maquette KYW… » et `noindex, nofollow` sur les 7 pages ;
  - manque : le filtre par commune des réalisations (seul le filtre par type existe).
- **Données d'exemple : marquées là où elles s'affichent.**
  - « Titre, texte et données d'exemple » sur chaque réalisation, plus l'avertissement en tête de page ;
  - « Étape d'exemple » et « Durées d'exemple » sur la méthode.
- **Faits vérifiés dans `client/`** : 25 ans d'expérience, deux ouvriers et un apprenti, bachelier en construction, zone Namur, Hainaut et Brabant wallon, devis gratuit, présence quotidienne sur chantier. Un seul contresens : l'engagement « transparence » (voir Contenu).

## Corrections, les plus rentables d'abord

1. **F1 · design** : `pages/d-a-propos`, `d-tva-et-permis`, `d-contact` sont des listes à filets en deux colonnes qui pourraient venir de n'importe quel modèle. C'est ce qui tient la note Design à 7. Il faut leur donner la matière du bon :
   - TVA : la case 3 de la fiche en grand, avec sa conséquence (« Plus de 10 ans → taux réduit possible, à vérifier ») et les deux renvois officiels en pied de ticket ;
   - L'entreprise : une carte « Visite » (qui vient, ce qu'il regarde, combien de temps) au lieu d'une liste d'équipe ;
   - Contact : un en-tête à deux colonnes qui remplit la largeur.
2. **F2 · design** : accueil sous le hero (`home/d-03` à `d-07`). Les trois photos au même format et le même séparateur pointillé entre toutes les sections donnent un rythme uniforme. Il faut varier :
   - une grande photo et deux petites, légendées avec le type et la commune ;
   - des séparateurs réservés aux changements de « partie » du bon.
3. **F2 · usabilité** : `pages/m-contact`. Au téléphone, la fiche arrive sous le formulaire, et vide elle ne propose rien. Il faut placer la fiche (ou la barre « n/4 remplies ») au-dessus des champs, et afficher « Remplir le bon d'abord » quand elle est vide.
4. **F2 · contenu** : `pages/d-a-propos`, liste « Engagements annoncés ». « Transparence du devis à la fin de chantier » est un contresens. Reprendre la phrase du client : « Transparence : des échanges clairs, du devis à la fin de chantier ».
5. **F2 · contenu (métier)** : Réalisations n'a qu'un filtre par type, alors que la fiche métier demande aussi un filtre par commune. L'ajouter ; les communes sont déjà affichées, en données d'exemple.
6. **F3 · design** : bloc « À vérifier à la visite » de la fiche (`d-bon-fin`). Mono 14 px sur des lignes longues, c'est dense, et le bloc dépasse le pli à 900 px. Passer ces phrases dans la grotesque de texte et garder la mono pour les valeurs.
7. **F3 · usabilité** : au survol, une case d'option se remplit (■) comme une case choisie (`pages/m-bon-2`, « 10 ans ou moins »). Au survol, garder le seul contour, et réserver le carré plein à la sélection.
8. **F3 · usabilité** : le survol de quatre liens ne change que la couleur :
   - Services : « Remplir le bon avec ce type » (`gabarits-item/h-01`, `colorOnly`, fond seulement) ;
   - accueil : « Voir toutes les réalisations » (`home/h-06`) ;
   - logo « Entreprise Depasse » (`home/h-07`, `gabarits-item/h-03`).

   Leur donner le geste des cases du bon (déplacement, ombre).
9. **F3 · technique** : Réalisations pèse ~2,1 Mo d'images, et le LCP mobile de Services est de 2,2 s. Servir un `srcset` à ~800 px au téléphone.
10. **F3 · technique** : sur l'accueil, le h1 est l'étiquette mono et la question visible est un h2. Faire de « Préparez votre demande de devis en quatre réponses » et de la question un seul titre de niveau 1, ou assumer l'étiquette comme h1 en lui donnant plus de poids.

## Mesures

- **Accueil :** LCP mobile 1 400 ms, CLS mobile 0,001, aucun préchargeur, FPS 60 au bureau et 52 au mobile.
- **Services :** LCP mobile 2 224 ms, CLS 0, FPS 60.
- **Accessibilité :** axe serious 0 (accueil, Services). La violation de contraste de la 404 brute de `serve.mjs` (`kyw-footer__note`) ne concerne pas la vraie `404.html`.
- **Mise en page :** aucun débordement horizontal, aucune petite cible.
- **Survol :** `noHoverChange` vide ; `colorOnly` : accueil `h-06`, `h-07`, Services `h-01`, `h-03`.
- **Mouvement :** aucun mouvement au repos ; en mouvement réduit, `hiddenText` 0 et rien ne bouge.
- **Audit :** 0 FAIL, 2 WARN (robots, sitemap : attendus).

Non noté : ce que des images fixes ne montrent pas (sensation du mouvement de frappe, durée exacte du volet de transition).

## Verdict

Note pondérée du critique : 7,3, sous le `seuil_jury` de 8. Étalon `proche`, aucune F0, une F1 (design des pages secondaires).

**A_REVISER**
