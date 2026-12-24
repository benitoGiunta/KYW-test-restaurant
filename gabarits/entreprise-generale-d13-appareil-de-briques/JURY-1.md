# Jury 1 — entreprise-generale-d13-appareil-de-briques (passe 1)

Estimation, sans lien avec Awwwards. **Auto-évaluation sur preuves** : aucun outil de sous-agent n'était disponible
dans cette session, la note n'est donc pas celle d'un critique indépendant au sens de la skill `jury`. Le juge n'a
construit ni lu le code source du gabarit. Il a regardé les captures avant de lire le pitch, et le texte des pages
construites n'a servi qu'à la lecture métier. Pages examinées : accueil, Réalisations, 404 (captures
`.shots-entreprise-generale-d13-appareil-de-briques-jury1/`) et trois captures ciblées faites pour les preuves
manquantes : devis, fiche « maison-brique-baie-cintree » et matières
(`.shots-entreprise-generale-d13-appareil-de-briques-jury1-cible/`). Date : 22/12/2026, serveur local sur le port 4525
(arrêté).

**L'idée lue sur les captures :** une entreprise de maçonnerie dont l'accueil et les réalisations forment un mur
appareillé. Photos de chantier et blocs de couleur brique, pierre bleue et noir sont posés en rangs décalés sur un
mortier beige, et chaque bloc se soulève au survol. Cette lecture correspond au pitch de la direction.

**Note pondérée du critique : 6,65** (0,4 × 6,5 Design + 0,3 × 7,0 Usabilité + 0,2 × 6,5 Créativité + 0,1 × 6,5 Contenu,
sur l'échelle stricte)
**Estimation jury : environ 7,8** (critique + 1,1, offset de `calibration.md`)
**Bande :** fourchette Site of the Day selon l'estimation, mais la note du critique (6,65) reste sous le `seuil_jury` de 8.

| Critère | Note | Preuves |
|---|---|---|
| Design (40 %) | 6,5 | `home/d-01-hero.png` : l'appareil est net. Les joints sont réguliers et le décalage d'une demi-brique se lit, avec une palette brique, pierre bleue, noir et mortier cohérente et un didone de titrage tenu. En revanche, dans `home/d-02` à `d-06`, tout ce qui suit le hero (cartes Matières, liste Services, bloc Entreprise) est une mise en page de gabarit standard, sans l'appareil. Les briques vides couleur mortier (bords des rangs, dernier rang de `gabarits-item/d-07`) se lisent comme des trous. Sur la fiche projet (`cible/realisations-…/d-02` à `d-04`), une grille à deux colonnes remplace le mur. Les étiquettes des tuiles font environ 10 px dans `d-01`. |
| Usabilité (30 %) | 7,0 | Le bouton « Devis » est présent dans l'en-tête de chaque page (`d-01` de toutes les pages) et le téléphone est cliquable dans le mur (`home/d-01`). Le focus est visible et le lien d'évitement apparaît (`home/k-01`, `k-03`). Pas de débordement, CLS 0 et LCP mobile de 1,6 s (`summary.json`). Défauts : les filtres de Réalisations forment deux groupes sans intitulé (`gabarits-item/d-01`), le champ fichier natif affiche « Choose Files / No file chosen » en anglais (`cible/devis/d-01`), et le formulaire ouvre la messagerie. |
| Créativité (20 %) | 6,5 | Le concept est lisible et propre au métier : `home/d-01` et `gabarits-item/d-01`, le survol qui soulève la brique avec une ombre (`home/h-03`, `h-04`, `report.json` hover : transform et boxShadow sur 7 cibles sur 8), la pose des briques pendant la transition (`home/d-90-transition-c`). Mais l'idée s'arrête aux deux grilles : les pages Matières (`cible/matieres/d-01`), Entreprise, la fiche projet et le devis sont classiques, et les briques de couleur autour du devis sont décoratives. |
| Contenu (10 %) | 6,5 | Les photos sont celles des vrais chantiers, nombreuses et légendées (`gabarits-item/d-03` à `d-07`). Les preuves sont réelles : BCE, TVA, accès à la profession (`home/d-06`), services détaillés (`home/d-04`). En revanche, « Construction neuve et gros œuvre » sert de sous-titre aux quatre matières de l'accueil (`home/d-02`), y compris Bois et Pierre bleue. Les fiches projet n'ont ni commune, ni année, ni surface (`cible/realisations-…/d-01`), le devis n'annonce aucun délai de réponse et les photos d'amateur ne sont pas retouchées (ciels brûlés, `home/d-01` « Façade à baie cintrée »). |

| Développeur | Note | Preuves |
|---|---|---|
| Sémantique/SEO | 7 | Titres de page distincts (« Devis et contact · Entreprise Depasse »), h1 par page. L'audit signale robots.txt et sitemap absents à la racine (WARN), alors qu'ils existent dans le dossier du gabarit. |
| Animations/Transitions | 6,5 | Transition de page en pose de briques (`d-90-a` à `c`) et survol de soulèvement. Le bouton « Préparer l'e-mail » ne change que de couleur (`colorOnly`), et « Tout » et « Réalisations » ne réagissent pas au survol (`noHoverChange`). `idleMotion` faux, ce qui est acceptable. |
| Accessibilité | 7 | 0 violation axe grave sur les pages du gabarit. Les 2 `color-contrast` signalées sont sur la 404 commune. Le focus est visible et le mouvement réduit est respecté (`movingReduced` faux). |
| WPO | 7 | LCP mobile de 1600 ms sur l'accueil et de 1004 ms sur Réalisations, CLS 0, FPS mobile entre 54 et 58. Réalisations pèse environ 2,6 Mo, dont 2,5 Mo d'images. |
| Responsive | 7 | Le mur passe à deux colonnes au mobile sans casse (`home/m-01`, `gabarits-item/m-01` à `m-04`). Les briques vides prennent beaucoup de place au mobile (`home/m-01`, `devis/m-01`). |
| Balisage/Métadonnées | 6,5 | `noindex` présent, mention « Maquette KYW, certaines données sont illustratives » et pied KYW sur chaque page. La 404 servie est celle de la collection et parle de « restaurants namurois » (`404/d-01`). |

## Lecture étalon

Planche à deux : `home/d-01-hero.png` et `gabarits-item/d-03-scroll.png`, face à
`data/portfolio-entreprise-generale/captures/palaraiffeisen/desktop-frame-6.png` et `-frame-5.png`.

**Verdict : `proche`.** Le gabarit tient ce que l'étalon demande à égaler : la mosaïque est posée bord à bord, photos
et cartes de texte se tiennent sans désordre, les joints sont réguliers et la densité est maîtrisée. Trois écarts le
gardent sous l'étalon :
- **Composition.** Toutes les tuiles ont le même module. PalaRaiffeisen fait varier l'échelle (grande carte de texte,
  bandeau photo pleine largeur, cellules de chiffres).
- **Typographie.** Dans les tuiles, le titrage est moyen et les étiquettes minuscules. L'étalon pose des capitales mono
  très grandes dans ses cartes, d'où son contraste « net ».
- **Soin du détail.** Les briques vides couleur mortier semblent des emplacements non remplis. L'étalon a des repères
  de coupe et des filets qui donnent du sens aux joints.

## Lecture métier

- **Parcours principal V5 (réalisations puis contact).** Il se trouve en 3 s, avec « Réalisations » en tête du menu
  et le mur de photos dès l'accueil. Il reste à 1 clic depuis chaque page (menu présent partout, tuile « Demander un
  devis » insérée dans le mur des réalisations, bouton « Demander un devis » en fin de fiche). Le parcours V2 (devis)
  est à 1 clic partout grâce au bouton « Devis » de l'en-tête. Le formulaire qualifie la demande : type, commune,
  surface, budget, échéance, photos.
- **Contenus obligatoires de `fiche-metier.json`.**
  - Services : présents, 6 rubriques.
  - Réalisations : présentes et filtrables par matière et par type, mais **les fiches n'ont ni commune, ni année, ni
    surface, ni durée** et le filtre par commune manque.
  - Méthode : 5 étapes sur la page Entreprise, sans durées typiques.
  - Demande de devis : présente, mais sans délai de réponse et pas en étapes.
  - Zone d'intervention : présente (Malonne, provinces de Namur et de Hainaut, Brabant wallon), sans rayon.
  - Garanties : BCE, TVA et accès à la profession sont là, l'assurance décennale n'est pas affichée (absence correcte
    faute de preuve).
- **Données d'exemple.** Elles sont marquées là où elles s'affichent : « Titre et texte d'exemple » sur la fiche,
  « titre d'exemple » sur Matières, « Étape d'exemple » sur trois étapes de la méthode. Les faits sur l'entreprise
  (25 ans d'expérience, deux ouvriers et un apprenti, zone, engagements) viennent du site du client
  (`client/site-actuel`). Aucun fait inventé non marqué n'a été relevé.

## Corrections, les plus rentables d'abord

1. **F1 · design.** `home/d-02` à `d-06` : sous le hero, l'accueil devient un gabarit générique (cartes Matières,
   liste Services, bloc Entreprise). Il faut prolonger l'appareil : poser Matières et Services en assises de briques
   (rangs décalés, cartes de texte aux mêmes joints) plutôt qu'en cartes et en tableau. C'est le premier frein au
   seuil de 8.
2. **F2 · design.** `cible/realisations-maison-brique-baie-cintree/d-01` à `d-04` : la fiche projet abandonne le mur
   pour une grille à deux colonnes. Il faut reprendre l'appareil pour la galerie (une photo maîtresse sur deux
   modules, joints réguliers) et poser le titre dans une brique.
3. **F2 · design.** `home/d-01` et `gabarits-item/d-07` : les briques vides couleur mortier en bout de rang et au
   dernier rang ressemblent à des trous. Il faut remplir les demi-briques avec des détails de matière (gros plans de
   joints, de pierre bleue, de bois) ou les teinter comme des briques posées.
4. **F2 · design.** `home/d-01` : toutes les tuiles ont le même module et les étiquettes font environ 10 px. Il faut
   introduire 2 ou 3 boutisses doubles (photo maîtresse, carte « Demander un devis ») et monter les étiquettes à
   13–14 px pour gagner le contraste d'échelle de l'étalon.
5. **F2 · contenu.** `cible/realisations-…/d-01` : les fiches n'ont ni commune, ni année, ni surface, ni durée. Il
   faut ajouter une ligne de données par fiche (valeurs marquées « exemple » si elles ne sont pas prouvées) et un
   filtre par commune.
6. **F2 · contenu.** `home/d-02` : « Construction neuve et gros œuvre » apparaît sous les quatre matières. Il faut
   remplacer ce sous-titre par l'usage propre de chaque matière (« Façades et murs porteurs », « Seuils, marches,
   pavage », etc.), sans inventer.
7. **F2 · usabilité.** `cible/devis/d-01` et `home/m-06` : le champ fichier natif affiche « Choose Files / No file
   chosen ». Il faut un bouton en français (« Joindre des photos ou des plans ») et la liste des fichiers choisis.
8. **F2 · contenu.** `cible/devis/d-01` : aucun délai de réponse ni visite gratuite n'est annoncé (preuves V2 de la
   fiche). Il faut ajouter une ligne sous le titre, marquée « exemple » si elle n'est pas prouvée.
9. **F2 · design.** `home/m-01` et `cible/devis/m-01` : au mobile, les briques vides prennent un tiers de la largeur
   et la ligne de briques nues au-dessus du devis n'a pas de contenu. Il faut réduire les demi-briques mobiles ou les
   retirer au-dessus du formulaire.
10. **F3 · usabilité.** `gabarits-item/d-01` : les deux groupes de filtres n'ont pas d'intitulé. Il faut ajouter
    « Matière » et « Travaux » en petites capitales.
11. **F3 · design.** `home/h-01` et `cible/devis/h-01` : le survol de « Préparer l'e-mail » ne change que la couleur.
    Il faut lui donner le même soulèvement que les briques.
12. **F3 · contenu.** Sur la page devis, l'audit relève la phrase « Bureau : lundi au vendredi, 08:00-19:00 » en
    double. Il faut la garder seulement dans le pied de page.
13. **F3 · technique.** La page `realisations/` pèse environ 2,5 Mo d'images. Il faut servir des vignettes plus
    petites (`srcset`, environ 600 px pour un module).
14. **F3 · technique (collection, hors gabarit).** `404/d-01` : la 404 servie est celle du portfolio de restaurants,
    avec 2 contrastes insuffisants. Elle est à signaler à la session de collection.

## Mesures

LCP mobile de 1600 ms sur l'accueil, 1004 ms sur Réalisations et 332 ms sur la 404. CLS 0 partout. Hero stabilisé
entre 2,2 et 2,7 s. FPS bureau 60, mobile 54 à 61. Violations axe graves : 0 sur le gabarit, 1 règle sur la 404
commune. Pas de débordement. `noHoverChange` : 2 sur Réalisations (« Tout », « Réalisations »). `colorOnly` : 1 sur
l'accueil, 2 sur Réalisations, 3 sur le devis. `idleMotion` faux. Audit : 0 FAIL, 3 WARN (phrase en double,
robots.txt, sitemap).

Non noté : la sensation du mouvement (pose des briques, soulèvement), que des images fixes ne montrent pas.

## Verdict

**A_REVISER.** La note pondérée de 6,65 est sous le `seuil_jury` de 8 et il reste une correction F1 (accueil générique
sous le hero), même si l'étalon est `proche` et qu'aucun F0 n'a été relevé.
