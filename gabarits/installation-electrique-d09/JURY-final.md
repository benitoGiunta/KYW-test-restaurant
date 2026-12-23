# JURY final : installation-electrique-d09 « Rénovation par lots »

Estimation, sans affiliation avec Awwwards. **Auto-notation** : l'outil Agent (sous-agent neuf) n'est pas disponible
dans cette session. J'ai noté seul, en suivant la consigne du critique de `references/quality-bar.md` : captures et
mesures seulement, aucun code source lu, jurys précédents non ouverts. Limite de cette note : j'ai lu
`REVISION-collection.md` et la revue de collection avant de noter. Le jugement n'est donc pas aveugle à l'intention.
Notation sur 3 pages capturées par QA-final (accueil, conformité, sonde 404), complétées par des captures ciblées
faites par moi le 23/12/2026 (port 4517) : lots/tableau, réalisations, tarifs, devis, contact, 404 du gabarit, en
1440 et 390. Mesures DOM sur 15 pages à 1440, 390 et 360.

Preuves : `.shots-installation-electrique-d09-final/` (planches QA) ; captures ciblées et planches dans
`/tmp/claude-0/s/467410499116/scratchpad/jury-d09f/` (`pl-d.png`, `pl-m.png`, `hover.png`, `pages.png`,
`etalon.png`, `photo.png`) ; mesures dans `.logs/jury-d09f-mesure.log`.

**L'idée, telle que je la lis à l'écran :** une rénovation électrique vendue comme un métré en quatre lots. Quatre
objets réels du client (tableau, applique, rack, borne) sont posés sur un établi à filets ocre. Chaque lot se coche
pour le devis, et la conformité RGIE vient à la fin.
**Note pondérée stricte : 7,36** (0,4 × Design + 0,3 × Usabilité + 0,2 × Créativité + 0,1 × Contenu)
**Estimation jury : environ 8,5** (note stricte + 1,1)
**Bande, d'après l'estimation :** Site of the Day (7,2 et plus)

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,4 | `home/d-01-hero` : système tenu (ardoise, ocre, lin), grotesque grasse, numéros en mono dans des cases. L'établi à quatre objets donne une composition nette. `d-02-scroll` : l'objet actif agrandi sur son filet et le grand « 02 » ocre, belle frame. En retrait : deux objets sont des photos rectangulaires avec leur fond (01 Tableau, 03 Réseau), les deux autres sont détourés (applique, borne). 01 et 03 se lisent tous deux « coffret à câbles verts » (`photo.png`). Moitié droite vide sur le devis et les réalisations en bureau (`pl-d.png` : `d_devis_`, `d_realisations_2`). Liste « Les documents à fournir » en très petit corps (`d-04-scroll`). |
| Usabilité (30 %) | 7,5 | « Devis rénovation » ocre dans l'en-tête de chaque page, « Devis » en mobile (mesure : lien devis visible dans l'en-tête sur 15/15 pages, à 1440, 390 et 360). « Ajouter le lot NN à mon devis » sur chaque lot, cases à cocher reprises dans le formulaire (`m-05-scroll`). Premier arrêt clavier « Aller au contenu » (`keyboard.stops[0]`), focus visible partout, 0 piège clavier. En retrait : en mobile, les libellés des lots apparaissent deux fois de suite (sous les objets puis dans la barre d'onglets, `m-01-hero`). Le lot 01 est marqué actif sur contact et tarifs, alors que ces pages ne traitent pas du tableau (`pl-m.png` : `m_contact_` ; `d_tarifs_`). |
| Créativité (20 %) | 7,1 | Le métré par lots se voit, il ne reste pas déclaratif : l'établi, le lot qui se soulève, les postes numérotés 1.1 à 4.3, le devis qui se coche lot par lot. La 404 « Lot 05 : il n'existe pas. » prolonge l'idée. En retrait : le même établi ouvre toutes les pages (lots, conformité, réalisations, tarifs, contact, 404 : `pl-d.png`, `pl-m.png`). Les pages se ressemblent, et l'objet du lot n'est pas mis en avant sur sa propre page (`d_lots_tableau_`). |
| Contenu (10 %) | 7,3 | Données du client vérifiées dans `client/` : adresse rue des Inhauts 46, garantie 5 ans / 2 ans, délai de 18 mois, avis d'Elisabeth D. sourcé (« Source : site de l'entreprise »), forfaits HTVA. Marquage honnête : « Certifications — à confirmer », « donnée absente du dossier » sur le devis, « une façon KYW de présenter les travaux » dans le hero. En retrait : la phrase des 18 mois dit deux fois « si le rapport est négatif » (`d-04-scroll`). Dépannage et tertiaire sont rangés dans le lot « Tableau » (`d-02-scroll`, `d_lots_tableau_2`). |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique / SEO | 7,5 | Un h1 par page, distinct sur les 15 pages (mesure). Audit : 0 FAIL. Les avertissements robots et sitemap viennent de l'audit lancé à la racine de la collection : `robots.txt` et `sitemap-index.xml` existent dans `dist/` du gabarit. |
| Animations / transitions | 6,5 | `h-01` et `h-05` : remplissage plein au survol (ocre, encre). `h-03` : léger soulèvement et opacité de l'objet. Transition de page présente (`d-90-transition-a/b/c`). Aucun mouvement au repos. Les trois `colorOnly` du rapport sont des remplissages de fond, pas un simple changement de couleur du texte. |
| Accessibilité | 8 | 0 violation axe sur l'accueil et la conformité. Les deux violations de contraste notées par QA-final concernent la 404 **racine** de la collection (sonde `/__shoot-missing-page`), pas la 404 du gabarit. Lien d'évitement en premier, 0 focus invisible, 0 cible tactile trop petite sur les pages du gabarit. |
| WPO | 7,5 | LCP mobile bridé 1 768 ms (accueil) et 1 076 ms (conformité) ; CLS 0,001 ; 59-60 i/s. La page réalisations pèse ~2,8 Mo, dont 2,7 Mo d'images. |
| Responsive | 7,5 | À 360 et 390 : 0 élément de `main` hors écran sur 15 pages, `scrollWidth - innerWidth` = 0 (mesure). Les quatre objets tiennent dans le premier écran à 390 (`m-01-hero`). |
| Balisage / métadonnées | 7,5 | `noindex`, mention « Maquette KYW, certaines données sont illustratives » et pied `kyw-footer` (un seul logo) présents sur les 15 pages. |

## Lecture étalon (acron.no/energyupgrades, `captures/acron/desktop-frame-1.png`) : `proche`

Planche `etalon.png` : `home/d-01-hero` à gauche, frame acron à droite. Composition et chapitrage tiennent la
comparaison. On retrouve le grand numéro de chapitre en couleur d'accent (« 02 » ocre de `d-02-scroll`, « 01 » jaune
d'acron), un titre court sur deux lignes et un objet posé seul. La typographie est d'un niveau comparable. La
grotesque grasse de d09 est plus dense, l'interlettrage est maintenant compensé (mesure : -0,04 em et
`word-spacing` 0,1 em). Ce qui reste en dessous : la netteté des objets. Acron pose un rendu 3D seul sur fond uni. d09
mêle deux détourages propres (applique, borne) et deux photos rectangulaires avec leur fond (tableau, rack). Sur
l'établi, les quatre objets n'ont donc pas la même finition. Ce n'est pas `egal`, mais c'est nettement au-dessus de
`en_dessous`.

## Lecture métier

- **Parcours principal V2 (devis rénovation) :** trouvable en moins de 3 s, à 1 clic depuis chaque page (bouton ocre
  dans l'en-tête, mesuré sur 15/15 pages à trois largeurs). Il est aussi relié depuis chaque lot (« Ajouter le lot NN
  à mon devis »). L'appel (V3) reste accessible : numéro dans l'en-tête, y compris à 390.
- **Contenus obligatoires (FICHE.md) :** coordonnées, horaires, zone (13 communes), quatre lots, réalisations
  photographiées par lot, étapes et documents RGIE, forfaits publiés, FAQ (6 questions), avis sourcé. Tout y est.
- **Données d'exemple marquées là où elles s'affichent :** certifications « à confirmer » avec « Information
  illustrative », délai de réponse « donnée absente du dossier », découpage en lots présenté comme « une façon KYW ».
  Je n'ai vu aucune donnée inventée sans marque.

## Vérification des corrections de la revue de collection (d09)

| # | Correction demandée (REVUE-COLLECTION.md) | État | Preuve |
|---|---|---|---|
| 1 | F2 design : refaire `lot-tableau.webp` à partir de `tableau-domotique.jpg` (coffret entier), et non plus de `tableau-electrique` (photo-signature de d14) | **fait** | `photo.png` : `lot-tableau.webp` servi = recadrage de `tableau-domotique.jpg` (même armoire, faisceaux verts, rangées de modules). Plus rien de `tableau-electrique.jpg`, que d14 montre en grand (`apercu.png` de d14). Les fichiers `dist/` du gabarit et de la collection sont identiques. À 320 px, d09 (quatre objets) et d14 (un tableau en gros plan) ne se confondent plus. Réserve, sans correction : `tableau-electrique` reste dans les réalisations (lot 01) de d09, ce qui est acceptable hors ouverture. |
| 2 | F2 design : en mobile, les quatre objets en rangée sous le titre, au lieu du tableau en grand coupé par le bord | **fait** | `home/m-01-hero` : les quatre objets sur leurs filets avec 01-04, entiers, dans le premier écran à 390. Mesure : 0 élément hors écran à 360 et 390 sur 15 pages. La vignette se lit « quatre lots ». |
| 3 | F3 design : titre à -0,04 / -0,05 em, espaces de mots serrés (-0,02 em ou `word-spacing: 0.1em`) | **fait** | Mesure du h1 : `letter-spacing` -3,67 px et `word-spacing` 9,18 px pour un corps de 91,84 px à 1440 (-0,04 em et +0,1 em) ; -1,76 px et 4,4 px pour 44 px à 390. `d-01-hero` : « Quatre lots, un / seul électricien. », espaces lisibles. |
| — | Défaut commun 1 (ouvertures en double) et défaut commun 3 (interlettrage) | **fait** | Voir n° 1 et n° 3. |
| — | Défaut commun 2 (survols faibles) | **fait localement** | `hover.png` : « Ajouter le lot 01 à mon devis » se remplit en ocre, « Préparer mon contrôle RGIE » s'inverse en encre. |

## Corrections classées (les plus rentables d'abord)

1. **F2 · creativite** : `pl-d.png`, `pl-m.png`. Le même établi à quatre objets ouvre toutes les pages intérieures.
   Sur une page de lot, montrer en grand l'objet du lot (comme la frame active de `d-02-scroll`) et réduire les trois
   autres ; sur contact, tarifs et 404, garder l'établi sans lot actif.
2. **F2 · design** : `photo.png`, `d-01-hero`. 01 Tableau et 03 Réseau sont des photos rectangulaires avec leur fond,
   et 02-04 sont détourés. Détourer le coffret et le rack (ou poser les quatre sur le même fond uni) pour égaliser la
   finition. C'est ce qui sépare d09 de l'étalon.
3. **F3 · usabilite** : `m-01-hero`. Les libellés « 01 Tableau … 04 Borne » se répètent dans la barre d'onglets juste
   sous l'établi. Masquer la barre tant que l'établi est à l'écran, ou retirer les libellés sous les objets en mobile.
4. **F3 · usabilite** : `m_contact_`, `d_tarifs_`. Le lot 01 est marqué actif (case ocre) sur des pages qui ne
   parlent pas du tableau. N'activer aucun lot hors des pages de lot et de conformité.
5. **F3 · design** : `d_devis_`, `d_realisations_2`. La moitié droite est vide en 1440. Passer le formulaire sur deux
   colonnes, ou mettre la photo de réalisation et sa légende côte à côte.
6. **F3 · contenu** : `d-04-scroll`. « … est de 18 mois à partir de la date de vente si le rapport est négatif »
   répète la condition du début de phrase. Écrire : « Rapport négatif : 18 mois à partir de la vente pour mettre
   l'installation en conformité. » Monter aussi « Les documents à fournir » au corps du texte courant.
7. **F3 · technique** : page réalisations ~2,8 Mo. Servir les variantes `-600` en `srcset` et charger en différé
   sous le premier écran.

## Mesuré

LCP mobile 1 768 ms (accueil), CLS 0,001, 59-60 i/s, 0 erreur console, 0 requête en échec. 0 violation axe sur les
pages du gabarit (2 sur la 404 racine de la collection, hors gabarit). Aucun débordement à 360, 390 et 1440 (éléments
de `main` mesurés). `noHoverChange` 0 ; `colorOnly` 3 (des remplissages). Mouvement au repos : aucun. Audit : 0 FAIL,
4 WARN (phrase « À partir de 55 € HTVA » répétée, robots/sitemap vus depuis la racine). Non noté : la sensation du
mouvement (soulèvement du lot actif), que des images fixes ne montrent pas.

## Verdict : `ACCEPTE`

Estimation jury environ 8,5 (note stricte 7,36 + 1,1), au-dessus du seuil de 8. Étalon `proche`. 0 F0, 0 F1. Les
trois corrections de la revue de collection sont faites et vérifiées. Les corrections ci-dessus (F2, F3) sont une
réserve pour une passe facultative ; aucune ne bloque.
