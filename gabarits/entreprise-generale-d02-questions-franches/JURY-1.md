# Jury 1 : entreprise-generale-d02-questions-franches

Estimation, sans lien avec Awwwards. **Auto-notation (`self`)** : la session n'a pas d'outil Agent, donc pas de critique
neuf ; notée sur preuves seules (captures et mesures), sans lire le code source, DESIGN.md ni les jurys précédents.
6 pages (accueil, questions, devis, réalisations, services, 404 du gabarit), 22/12/2026, serveur `dist` sur le port 4503.

Preuves :
- captures de l'agent captures : `.shots-entreprise-generale-d02-questions-franches-jury1/` (home, questions = `gabarits-item`, 404 générique) ;
- captures ciblées de cette passe (pages que le crawl n'avait pas prises) : `.shots-entreprise-generale-d02-questions-franches-jury1-cible/{devis,realisations,services,404}/` ;
- planche étalon : `gabarits/entreprise-generale-d02-questions-franches/etalon-jury1.png`.

**L'idée, telle que lue à l'écran** : une FAQ d'entrepreneur mise en scène, une question en très grand dans la colonne
gauche, la réponse franche à droite, et le fond qui passe du gris bleu du matin au crème, au vert puis au noir du soir.

**Note pondérée du critique : 6,8** (0,4 × 6,5 + 0,3 × 7 + 0,2 × 7 + 0,1 × 7, échelle stricte)
**Estimation jury : environ 7,9** (critique + 1,1)
**Bande, d'après l'estimation** : Site of the Day range (7,2 et plus)

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 6,5 | home/d-01, d-02, d-05 : système typographique net (serif display, bascule romain → italique sur la fin de la question, grotesque de lecture), palette qui change par chapitre. Mais l'accueil est la seule page qui porte la signature : questions/d-91 et d-03 = accordéon ordinaire avec 5/12 vides à gauche, devis/d-01 à d-06 = formulaire à une colonne, services/d-02 à d-05 = grille de cartes générique. Photos à noirs bouchés (home/d-03, realisations/d-04, services/d-02) et à bord blanc (realisations/d-04, services/d-02 droite). Le héros d-01 dispute l'attention entre la question gauche (≈ 90 px), le h1 droit, la liste de 6 et le numéro en 50 px. |
| Usabilité (30 %) | 7 | Devis à un clic depuis l'en-tête sur toutes les pages, LCP mobile ralenti 1,06 s (home, questions), CLS 0 partout, aucun débordement ni cible trop petite, focus visible, réduit sans texte caché. Mais devis/d-02 à d-05 : 9 champs identiques sans étapes ni regroupement, contrôle fichier natif en anglais (« Choose Files / No file chosen ») ; devis/m-05 : « Lundi au vendredi 08:00-19:00 » collé au titre « Questions rapides » ; LCP mobile 3,08 s (réalisations) et 3,76 s (services). |
| Créativité (20 %) | 7 | Une idée propre au sujet (la question qui reste, la réponse qui défile, la lumière d'une journée de chantier), menée sur l'accueil (d-01 → d-07) et dans la 404 (« Bonne question. Cette page n'existe pas. »), abandonnée sur les quatre autres pages. Transition de page en rideau noir (home/d-90-b), sans lien avec l'idée. |
| Contenu (10 %) | 7 | Copy précise et honnête (« Aucun montant sérieux ne se donne sans connaître le chantier »), « ce qui dépend de la visite » sous chaque réponse, marquages visibles (« Réponse d'exemple », « Titre et description à confirmer »), vraies photos de chantier. Méthode de chantier absente, fiches réalisation sans aucun fait (lieu, année, durée), cartes d'équipe tautologiques (services/d-06 : « Un apprenti / Apprenti »). |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 7 | un h1 par page, titres uniques (6 `<title>` distincts), 404 dédiée au gabarit ; WARN robots/sitemap = faux positif sous `base` (leçons communes). |
| Animations/Transitions | 6 | rideau noir entre pages (d-90 a/b/c), survols par fond (h-03), `noHoverChange` : lien actif « Questions » (questions/h-05) et logo (réalisations/h-04) ; FPS bureau 47 sur l'accueil (plancher logiciel). |
| Accessibilité | 8 | 0 violation sérieuse sur les 5 pages du gabarit, lien d'évitement premier arrêt, focus visible, `hiddenText` 0, rien ne bouge en réduit. La violation de contraste du QA porte sur la 404 générique du dépôt, pas sur celle du gabarit. |
| WPO | 6 | LCP mobile 1,06 s (home), mais 3,08 s (réalisations, img) et 3,76 s (services, img) ; réalisations ≈ 2,9 Mo dont 2,77 Mo d'images. |
| Responsive | 7 | aucun débordement, aucune petite cible ; mobile empilé proprement (home/m-01, m-04), mais devis/m-05 (titres collés) et home/m-03 (ligne de la question coupée pendant la révélation). |
| Markup/Méta | 7 | noindex et mention « Maquette KYW, certaines données sont illustratives » sur les 6 pages, favicon, og.jpg présent ; apostrophes droites résiduelles (« Transformation d'un », « d'une habitation »). |

## Lecture étalon (`dwell.au`, molette-2, 7,8)

Planche : `etalon-jury1.png` (home/d-01, home/d-07, dwell/molette-2). **Verdict : `proche`.**
- Ce qui tient : la même famille de serif à empattements fins, même retenue de palette, même soin des détails (filets,
  boutons, pied de page). home/d-07 « On en parle ? » sur aplat noir atteint la tension d'une seule phrase géante.
- Ce qui manque : l'étalon demande « une seule phrase très grande sur un aplat uni, sans rien d'autre qui la dispute »
  dans la colonne 5/12. Au héros d-01 et dans d-02 à d-05, la question partage sa colonne avec un numéro en 50 px, un
  bouton et un mini-index, et le h1 de droite a un poids comparable : deux titres se battent. Sur les pages intérieures
  la colonne 5/12 est vide (questions/d-91, devis/d-01).

## Lecture métier

- **Parcours principal V2 (devis)** : trouvable en moins de 3 s et à 1 clic depuis chaque page (bouton noir « Devis »
  en haut à droite, home/d-01, devis, réalisations, services, 404), et répété dans chaque chapitre. Conforme.
  Mais le formulaire (devis/d-02 à d-06) n'est pas « en étapes » comme le veut la fiche : une colonne de 9 champs nus.
  Pas de délai de réponse affiché, ce qui est juste (`devis.delai_reponse` null dans les données).
- **Contenus obligatoires** : services (OK, services/d-02 à d-05), réalisations (OK, mais sans lieu, année ni filtre :
  les données n'en ont pas, rien à inventer), demande de devis (OK), zone d'intervention (OK, question 6 et services/d-06),
  garanties et conformité (OK, BCE et accès à la profession sur services/m-06, seulement ce qui est prouvé).
  **Méthode de chantier absente** : aucune suite d'étapes (visite, devis, préparation, chantier, réception) alors que
  `client/donnees.json` → `methode` en donne 5 (3 marquées illustratives).
- **Données d'exemple marquées** : oui là où elles s'affichent (réponses 2, 3, 5 de l'accueil, 4 réponses de /questions,
  la TVA 6 % « Information d'exemple, à vérifier », titres des fiches réalisation). Les réponses non marquées (devis
  gratuit, patron présent chaque jour, zone) sont prouvées par les données. Équipe et BCE conformes aux données.

## Corrections, les plus rentables d'abord

1. **F1 · design** : porter la signature au-delà de l'accueil. /questions (d-91, d-03) est la page qui porte le nom
   du concept et c'est un accordéon avec 5/12 vides : y mettre la colonne fixe (la question ouverte en très grand à
   gauche, qui change quand on ouvre ou fait défiler), et réutiliser cette colonne sur devis (« Et votre question à
   vous ? » fixe à gauche du formulaire), services et réalisations (la question du chapitre en titre fixe).
2. **F1 · contenu** : ajouter la méthode de chantier (5 étapes de `methode`, marquer « illustratif » les étapes 1, 3, 5),
   de préférence comme une 7e question du refrain (« Et après la visite ? ») sur l'accueil, avec le même gabarit
   question/réponse.
3. **F2 · design** : héros de l'accueil, rendre la question gauche seule maîtresse du cadre (étalon) : réduire le
   numéro de téléphone de la colonne (50 px → taille de lecture ou le sortir du héros), baisser le h1 droit d'un cran
   ou l'intégrer en chapeau, pour qu'une seule phrase domine.
4. **F2 · design** : traitement photo, relever les noirs (niveaux, pas de noir pur dans les ombres : home/d-03,
   realisations/d-04, services/d-02) et rogner les bords blancs des sources (`sharp().trim()`, realisations/d-04,
   services/d-02 et d-03) ; unifier couleur/gris (realisations/d-02 et d-03 montrent des photos en couleur au milieu
   d'une série grise).
5. **F2 · usabilité** : formulaire de devis en 3 étapes (travaux et lieu / budget et échéance / pièces et contact) ou au
   moins en groupes titrés, remplacer le contrôle fichier natif anglais par un bouton français stylé (« Joindre des
   photos ou des plans »), occuper la colonne gauche vide.
6. **F2 · technique** : LCP mobile 3,1 s (réalisations) et 3,8 s (services) sur une image : `srcset`/AVIF, largeur
   adaptée au mobile, `fetchpriority="high"` et pas de lazy sur la première image ; réalisations sous 2 Mo.
7. **F2 · usabilité** : home/d-03 et d-06, la colonne fixe se vide pendant l'intermède réalisation et en fin de
   chapitre alors que l'index indique « 3 Durée » / « 6 Zone » : garder la question affichée jusqu'au chapitre suivant ;
   home/m-03, la ligne de la question est coupée pendant la révélation sur mobile.
8. **F2 · design** : devis/m-05, ajouter l'espace entre « Lundi au vendredi 08:00-19:00 » et le titre « Questions rapides ».
9. **F3 · contenu** : cartes d'équipe tautologiques (« Deux ouvriers qualifiés / Ouvriers », « Un apprenti / Apprenti ») :
   une seule ligne par carte ou un rôle qui dit quelque chose de prouvé.
10. **F3 · contenu** : apostrophes typographiques (« Transformation d'un », « d'une habitation » en `&#39;`).
11. **F3 · usabilité** : réponse au survol du lien de navigation actif et du logo (questions/h-05, réalisations/h-04).
12. **F3 · créativité** : la transition de page en rideau noir (d-90) ne dit rien de l'idée : la faire passer par la
    couleur du chapitre suivant (la lumière de la journée), ou par la question qui glisse.

## Verdict

**A_REVISER** : note pondérée 6,8 sous le seuil 8, 2 corrections F1 (signature limitée à l'accueil, méthode de
chantier absente) ; étalon `proche`, 0 F0.

Mesures : LCP mobile 1060 ms (home), 1064 ms (questions), 1020 ms (devis), 3084 ms (réalisations), 3764 ms (services),
CLS 0 partout ; pas de loader ; FPS scroll mobile 57 à 60, bureau 47 (home, plancher logiciel) ; axe sérieux 0 sur les
pages du gabarit ; débordement 0 ; `noHoverChange` : 2 cibles secondaires ; audit 0 FAIL, 8 WARN (phrases répétées
voulues par le refrain, robots/sitemap faux positifs). Non noté : le ressenti du mouvement (fondu de palette au
défilement), invisible sur des images fixes.
