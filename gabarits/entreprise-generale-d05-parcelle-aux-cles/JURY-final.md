# Jury final : entreprise-generale-d05-parcelle-aux-cles (De la parcelle aux clés)

Date : 22/12/2026. Passe finale, seuil 8. Serveur `serve.mjs dist --port 4509` (arrêté en fin).
Estimation, sans lien avec Awwwards. **Auto-notation** (pas d'outil de sous-agent dans cette session) : faite à
l'aveugle, sur captures et mesures seulement, sans lire le code source ni `DESIGN.md`, et sans reprendre les notes
des jurys précédents. 7 pages notées le 22/12/2026.

Preuves :
- `QA-final.md` et ses captures `.shots-entreprise-generale-d05-parcelle-aux-cles-final/` (accueil, Les étapes, 404).
- Captures ciblées de 4 pages intérieures (`shoot.mjs --no-throttle`) : `.shots-entreprise-generale-d05-parcelle-aux-cles-jfinal/`
  (`realisations/`, `services/`, `rendez-vous/`, `devis/`), avec les planches `p-real.png`, `p-serv.png` et `p-etalon.png`.
- Mesure Playwright des 6 pages en 1440 et en 390 px, après défilement complet : journal `.logs/d05-jf-mesure.log`.

## Score card

**L'idée, telle que la lit le critique :** une entreprise générale qui raconte la maison dans l'ordre du chantier.
Un cordeau de craie rouge tire un trait sous chaque titre, sur des aplats changeants, et de vraies photos de gros
œuvre s'alignent dessous.

**Note du critique : 7,65** (0,4 Design + 0,3 Usabilité + 0,2 Créativité + 0,1 Contenu, barème strict)
**Estimation jury : environ 8,8** (critique + 1,1, décalage de `calibration.md`)
**Bande, d'après l'estimation :** zone Site of the Day (7,2 et plus)

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,5 | `home/d-01-hero` : la frame d'ouverture tient seule comme une affiche. Le slab « Construire, rénover, agrandir » fait 140 px, avec la phrase de métier et deux actions à droite, et le cordeau coupe la page juste au-dessus de la photo. Le système typographique est net (slab display, grotesque de texte, numéros rouges). Les aplats changent par section (gris, sable, rose, sauge). Les pages intérieures sont remontées : titres de fiche à 65 px, texte à 24 px, cordeau sous chaque en-tête (`p-real.png`, `p-serv.png`). Cela reste sous 8 : l'accueil répète deux fois la même grille de 3 cartes (`home/d-03`, `d-04`). « Services et zone » laisse sa moitié gauche vide (`home/d-05`). Sur la page Services, les sous-listes ne font qu'un mot (« Annexes », « Garages ») à côté d'une vignette (`services/d-03`). Le 404 n'est pas fini (contraste, lien sans survol). |
| Usabilité (30 %) | 8 | LCP mobile bridé à 1,28 s (accueil) et 1,37 s (Les étapes), CLS 0, 59 à 60 i/s, aucun chargeur. 0 violation axe grave sur les 6 pages de contenu. Focus visible à chaque arrêt, lien d'évitement en premier arrêt. Aucun débordement en 1440 ni en 390 sur les 6 pages. « Rendez-vous » est dans l'en-tête de chaque page, comme « Devis ». L'accueil et Les étapes sont maintenant distincts (`home/d-91-after-nav` : h1 et ouverture différents). Seul défaut : le 404 (`404/` : contraste 4,36:1, cible de 20 px). |
| Créativité (20 %) | 7,5 | Le cordeau claqué est propre au sujet et il porte la mise en page : numéro d'étape en cartouche sur le trait (`gabarits-item/d-05` : « 05 Arche et baies »), trait sous chaque titre de fiche et sous chaque en-tête intérieur. Il reste le même trait horizontal partout. Le site est immobile au repos (`idleMotion` false). Le moment signature ne change pas de forme d'une page à l'autre. |
| Contenu (10 %) | 7,5 | Photos réelles de l'entreprise, chacune légendée avec son album d'origine. Les étapes disent ce qu'on fait (« On implante le volume sur le terrain… ») et « Dans nos travaux ». Les engagements reprennent les mots du client. Les données d'exemple portent la marque « exemple » ou « texte d'exemple ». Les réalisations n'ont ni commune, ni année, ni surface, et aucune fiche à part (`realisations/d-01` : filtre par type seulement). |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 7,5 | Un seul h1 par page, et chaque h1 est distinct. L'audit ne remonte aucun FAIL. Avertissements : pas de robots.txt ni de sitemap à la racine du service (ils existent dans le dossier du gabarit) ; phrase « Type de travaux : Construction neuve » répétée sur Réalisations. |
| Animations/Transitions | 7 | Transition de page en volet (`home/d-90-transition-a..c`). 0 `noHoverChange` sur les pages de contenu. Aucun mouvement au repos, par choix. |
| Accessibilité | 7,5 | 0 violation axe grave hors 404. 404 : `color-contrast` ×2 (#6b787d sur #fbfaf8, 4,36:1). |
| WPO | 7,5 | LCP mobile de 1,3 à 1,4 s. La page la plus lourde, `/realisations/`, pèse environ 2,8 Mo. Les variantes 800 px existent, mais pas de 640 ni de 960. |
| Responsive | 8 | `m-*` composés, sans débordement ni petite cible sur les 6 pages. Seul écart : le lien du 404 (128×20). |
| Balisage/Métadonnées | 8 | Balise noindex, mention « Maquette KYW… » et pied KYW sur les 7 pages. Image OG présente. Favicon. |

Non noté : ce que des images fixes ne montrent pas (le claquement du cordeau en mouvement).

## Lecture étalon : `proche`

Planche `.shots-entreprise-generale-d05-parcelle-aux-cles-jfinal/p-etalon.png` : `home/d-01-hero`, `gabarits-item/d-05-scroll`
(frame la plus forte) et `schaerholzbau/desktop-frame-2`.
- **Composition** : ce qu'il fallait égaler est là, à savoir un trait unique et franc qui structure chaque étape, posé
  sur un aplat plein. « 05 Arche et baies » montre une hiérarchie nette : numéro, puis titre, puis cartouche sur le
  cordeau, puis grande photo et vignette légendée. L'étalon garde l'avantage d'un parcours continu : son trait relie
  les étapes entre elles, alors que le cordeau de d05 recommence à chaque section.
- **Typographie** : égale ou supérieure. Le slab display de d05 a plus de présence que la grotesque de l'étalon.
- **Soin du détail** : en dessous de l'étalon sur les marges de composition (moitiés vides, grilles de 3 répétées),
  et au niveau de l'étalon sur les légendes.

## Lecture métier

- **Parcours principal V1 (rendez-vous sur place)** : trouvable en 3 s. Bouton noir « Rendez-vous » en haut à droite
  de chaque page, à 1 clic. Il est aussi au premier écran de l'accueil, avec le téléphone. Les parcours secondaires
  Devis (en-tête) et appel (`tel:` dans le hero et dans le pied) sont à 1 clic.
- **Contenus obligatoires** : services (6 prestations), réalisations (filtre par type), méthode (6 étapes, puis
  chantier, réception provisoire et réception définitive), devis (travaux, commune, surface, budget, échéance,
  photos ou plans, délai de réponse), zone (Malonne, provinces de Namur et de Hainaut, Brabant wallon), garanties
  (mention d'assurance sur Services, TVA BE0886342250 dans le pied) : tout est présent. Manque : la commune, l'année et
  la surface des réalisations, et le filtre par commune (V5 essentiel).
- **Données d'exemple** : marquées là où elles s'affichent (« exemple » ou « texte d'exemple » : 5 marques sur
  l'accueil, 8 sur Les étapes, 6 sur Devis, ainsi que sur les fiches de Réalisations). L'introduction de Réalisations
  annonce aussi que « les titres et les descriptions sont des exemples, à confirmer ».

## Vérification des corrections de la revue de collection (§ 7, d05, puis défauts communs 2 et 4)

| # | Correction demandée | État | Preuve |
|---|---|---|---|
| 1 | F1 usabilité : l'accueil et `/les-etapes/` sont identiques. Faire de l'accueil une page courte. | **fait** | h1 « Construire, rénover, agrandir » contre « Les étapes, une par une ». Hauteurs de 5 599 px contre 11 963 px (1440). L'accueil contient une phrase de métier, les 3 métiers, 3 étapes en aperçu (01, 04, 06) avec « Les six étapes », 3 réalisations, les services en une ligne avec la zone, puis le rendez-vous (`home/d-01` à `d-06`). `home/d-91-after-nav` arrive sur une autre ouverture. |
| 2 | F2 design : `neuf-03` est flou à 860 px. Grand format pour une photo nette, photos faibles en vignettes de 410 px. | **fait** | L'accueil ouvre sur `exterieur-08` (srcset 800/1600, net dans `home/d-01-hero`). `neuf-03` est absent de `index.html`. Les étapes ouvrent sur `annexe-02`. Cartes de l'accueil à 410 px (`home/d-03`, `d-04`). |
| 3 | F2 design : pages intérieures sous-dimensionnées. Titres au niveau de l'accueil, texte à 16 px. | **fait** | `.fiche__titre` : 65,28 px en 1440 et 36 px en 390. `.fiche__texte` : 24 et 20 px. Listes de Services : 18 et 16 px (`.logs/d05-jf-mesure.log`). Le cordeau passe sous l'en-tête de Réalisations, de Services, de Rendez-vous et de Devis (`p-real.png`, `p-serv.png`). |
| D2 | Défaut commun 2 : contresens « Transparence du devis à la fin de chantier ». | **fait** | `grep` dans le dist : absent des 7 pages. Services affiche « Des échanges clairs, du devis à la fin de chantier ». |
| D4 | Défaut commun 4 : image cassée ou variante absente. | **fait** (variantes 640 et 960 : relève du socle) | `broken: []` sur les 6 pages, en 1440 comme en 390, après défilement. `exterieur-08-800.webp` et `annexe-02-800.webp` sont présents. |

## Corrections, les plus rentables d'abord

1. **F2 · design** : la page Services et la section « Services et zone » de l'accueil sont maigres. `services/d-03` : la
   sous-liste « Annexes », « Garages » est en corps de liste, à côté d'une vignette, sous un grand vide. `home/d-05` : la
   moitié gauche est vide sous « Services et zone ». Donner à chaque service une phrase sur ce qui est inclus (reprise
   du site client) et une photo de la largeur de la colonne. Sur l'accueil, placer la zone (communes) dans la colonne
   de gauche.
2. **F2 · contenu** : Réalisations (V5 essentiel) n'a ni commune, ni année, ni surface, et le filtre ne porte que sur
   le type (`realisations/d-01`). Afficher la commune et l'année quand l'album les donne, sinon une ligne « commune à
   confirmer » marquée exemple. Ajouter le filtre par commune, ou au moins des ancres de fiche à partager.
3. **F2 · technique** : 404. `color-contrast` ×2 (#6b787d sur #fbfaf8, 4,36:1) : foncer la note du pied jusqu'à au moins
   4,5:1 sur ce fond. Le lien « la page d'accueil » ne réagit pas au survol et sa cible fait 20 px de haut : lui donner
   le style de bouton du site.
4. **F3 · design** : l'accueil enchaîne deux grilles identiques de 3 cartes (étapes, puis réalisations : `home/d-03`,
   `d-04`). Varier le rythme d'une des deux, par exemple une grande carte et deux petites, ou décaler le cordeau.
5. **F3 · créativité** : le cordeau a toujours la même forme. Le faire relier deux sections, par exemple de l'aperçu
   des étapes vers « Les six étapes », pour se rapprocher du parcours continu de l'étalon.
6. **F3 · usabilité** : bande rose vide d'environ 100 px, puis un filet, avant « Rendez-vous sur place » (`home/d-05`,
   bas de frame ; c'est l'épinglage de la section, déjà noté en révision). La réduire.

## Verdict : **A_REVISER**

0 F0 et 0 F1, étalon `proche`, mais la note pondérée du critique est de 7,65, sous le seuil de 8. Les trois corrections
de la revue de collection et les défauts communs 2 et 4 sont faits et vérifiés. Pour gagner le plus de points, il faut
traiter les points 1 (Design) et 2 (Contenu), puis le point 3 (404).
