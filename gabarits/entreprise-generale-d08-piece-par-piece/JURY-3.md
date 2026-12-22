# Jury 3 : entreprise-generale-d08-piece-par-piece (passe 3)

22/12/2026. Estimation, sans lien avec Awwwards. **Auto-notation (self)** : cette session n'a pas d'outil Agent, donc
pas de critique neuf en sous-agent. La note vient des seules captures et mesures, sans lecture du code source. Le juge a
lu `REVISION-2.md` : la note n'est donc pas aveugle aux intentions. 6 pages notées (accueil, services, réalisations,
entreprise, devis, 404 du gabarit), sur bureau 1440 et mobile 390.

Preuves :
- `.shots-entreprise-generale-d08-piece-par-piece-jury3/` (agent captures : accueil, services, 404 brute) ;
- captures complémentaires du jury dans `/tmp/claude-0/s/467410499116/scratchpad/d08jury3/shots/` (serveur sur le
  port 4515, script `capt.mjs`, journal `.logs/d08jury3-capt.log`). On y trouve les pleines pages bureau et mobile de
  devis, entreprise, réalisations et `404.html`, la traversée de l'accueil en 10 arrêts (`home-d-stepNN`), le panneau
  final coché (`home-d-coche`), le devis prérempli, le focus clavier et le survol d'un lien, ainsi que `res.json`
  (axe, débordement, petites cibles, h1, robots, mention) ;
- planche étalon : `.shots-entreprise-generale-d08-piece-par-piece-jury3/etalon.png`.

**L'idée, telle qu'on la lit à l'écran :** cinq parties de maisons défilent à l'horizontale. À chacune, une colonne
fixe allume les services qu'elle a demandés. À la fin, le visiteur coche ses propres parties et part vers un devis
prérempli.

**Note pondérée du critique : 7,65** (0,4 × 7,5 + 0,3 × 8,0 + 0,2 × 7,5 + 0,1 × 7,5, échelle stricte)
**Estimation jury : environ 8,8** (critique + 1,1, décalage de `calibration.md`)
**Bande, d'après l'estimation :** zone Site of the Day (7,2 et plus)

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,5 | `home/d-01-hero` : capitales condensées en deux lignes, colonne de services à gauche, photo sur la piste, palette vert sapin et lin tenue partout. `entreprise-d-full-0` : affiche « Le patron coordonne… » en 5 lignes, face au bloc vert. `p404-d-full-0` : 404 dessinée (cadres vides de l'enfilade). Ce qui manque pour 8 : les cases à cocher sont natives (cases blanches système, `home-d-coche`, `devis-d-full-0`), hors du système. Pendant la traversée, le titre de la partie active passe sous la colonne (`home-d-step04` « À BAIE CINTRÉE », `step06` « SE », `step08` « S EN PIERRE BLEUE »). Il reste un vide de 140 px dans le bloc « Ce qu'il coordonne ». La photo du hero, prise au téléphone, est molle à 864 px. |
| Usabilité (30 %) | 8,0 | LCP mobile 1 052 ms (accueil) et 1 136 ms (services), CLS 0, 60 fps sur bureau et mobile, aucun loader. Le bouton « Devis » est dans l'en-tête de chaque page, comme le téléphone. L'enfilade a un compteur « 3 / 5 » et des boutons Précédente / Suivante (`home/d-03`). Le focus est visible, en pointillés, sur les vignettes (`devis-d-focus`). Le survol des liens trace un trait (`devis-d-linkhover`) et `noHoverChange` vaut 0 sur l'accueil. Les 2 cas de services sont le bouton « Photo précédente » désactivé à 1/3 : faux positif. En mouvement réduit, l'enfilade devient une pile verticale complète (`home/r-02-mid`). Défaut : le devis prérempli par `?partie=terrasse&partie=salle-de-bain` garde « Construction neuve » en type de travaux (`devis-d-prerempli`). |
| Créativité (20 %) | 7,5 | La colonne qui s'allume porte l'accueil, puis le devis (« Vos parties, ses services », `devis-d-prerempli` : 2 vignettes cochées, 2 services allumés) et la page entreprise (« Ce qu'il coordonne »). L'idée vient du sujet et va jusqu'à la conversion. Le mécanisme de base reste une galerie horizontale épinglée, un motif courant. |
| Contenu (10 %) | 7,5 | Données réelles et vérifiables : BCE 0886.342.250 « Source : KBO Public Search », accès à la profession, équipe chiffrée 1 / 2 / 1, adresse, horaires et zone, tous retrouvés dans `client/donnees.json`. Copy avec une voix (« Cette pièce n'existe pas », « Vous êtes au bout de l'enfilade »). Les fiches de réalisation sont courtes (pas de commune, d'année ni de durée), et les « Engagements » restent génériques (« Qualité du travail », « Passion du métier »). |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 8 | Un seul h1 par page (`res.json`), titres uniques, `robots.txt` et sitemap dans `dist/`. Les WARN d'audit sous `base` sont des faux positifs connus. La 404 du gabarit est réelle. |
| Animations/Transitions | 7,5 | Rideau vert continu entre les pages (`home/d-90-transition-b`), traversée scrubbée à 60 fps, trait des liens. Le titre actif est rogné pendant le glissement. |
| Accessibilité | 8 | axe : 0 violation sur devis, entreprise, réalisations, services et `404.html` (`res.json`), 0 sur l'accueil. Focus visible partout, `hiddenText` 0 en mouvement réduit. La seule violation de l'agent captures (4,36:1) est sur la 404 racine du dépôt, pas sur celle du gabarit. |
| WPO | 7,5 | LCP mobile autour de 1,1 s, JS 6 Ko gz. La page Réalisations pèse 3 021 Ko (cible < 3 Mo, dont 2 948 Ko d'images). |
| Responsive | 8 | Aucun débordement à 390 (6 pages). Le mobile est recomposé : chips de services sous chaque partie (`home/m-03`), liste à vignettes (`home/m-05`), grille 2 × 3 des vignettes du devis (`devis-m-full-0`). |
| Markup/Méta | 8 | `noindex, nofollow`, OG, JSON-LD GeneralContractor fidèle aux données, mention « Maquette KYW… » sur chaque page. |

## Lecture étalon (zzdp.nl, `captures/zzdp/desktop-frame-3.png`)

Planche `etalon.png` : hero de l'accueil, panneau final coché, puis l'étalon. Ce qu'il faut égaler : la bande. Le
gabarit la tient. Aplat franc vert sapin, colonnes nettes (colonne de services de 360 px, piste photo, titre sous
l'image), typographie couleur sur couleur (lin sur vert), glissement horizontal sans à-coup (60 fps). L'étalon reste
au-dessus sur deux points :
- la photographie : images d'architecte nettes, contre des photos de téléphone un peu molles ;
- le détail : cases natives, et titre rogné par la colonne pendant le glissement, alors que les cadrages de zzdp sont
  coupés exprès.

**Étalon : `proche`.**

## Lecture métier (`fiche-metier.json`)

- **Parcours V2 (devis, essentiel)** : le bouton « Devis » est en haut à droite de chaque page (6 sur 6) et le
  téléphone est cliquable dans l'en-tête. On le trouve en moins de 3 s et en 1 clic. Le formulaire contient le type de
  travaux, les parties, la commune, la surface, le budget, l'échéance et le projet, avec envoi par la messagerie et
  « Devis gratuit ». Il n'annonce aucun délai de réponse, ce qui est acceptable si la donnée n'est pas prouvée.
- **Parcours V5 (réalisations puis contact, essentiel)** : « Réalisations » est dans la navigation. L'accueil mène à
  « Toutes les réalisations ». Chaque fiche finit par « Un devis pour… » avec la partie transmise.
- **Contenus obligatoires** :
  - Services : 6, avec leurs prestations.
  - Réalisations : 9 fiches, filtrées par type ; pas de filtre par commune, faute de donnée.
  - Méthode : 5 étapes, sans durées.
  - Devis.
  - Zone : communes et provinces.
  - Garanties : BCE et accès à la profession, sources citées ; aucune décennale affichée, ce qui est correct si elle
    n'est pas prouvée.
- **Données d'exemple** marquées là où elles s'affichent :
  - « Exemple : services associés d'après les photos. » sous la colonne (accueil, services, devis) ;
  - « Titre et descriptif d'exemple… » (réalisations, liste de l'accueil) ;
  - pastilles « exemple » sur les étapes non prouvées (entreprise).
- Pied de page KYW et mention présents partout. Rien d'inventé sans marque n'a été trouvé.

## Corrections, les plus rentables d'abord

| # | Niveau | Nature | Correction |
|---|---|---|---|
| 1 | F2 | design | Cases à cocher natives (cases blanches système de 18 × 18) dans le panneau final de l'accueil et le devis (`home-d-coche`, `devis-d-full-0`). Les dessiner dans le système : carré à filet lin, coche vert sapin, au moins 24 px. Le cadre lin de la vignette cochée existe déjà et doit rester. |
| 2 | F2 | design | Pendant la traversée, le titre et la ligne « Chantier : … » de la partie active passent sous la colonne fixe, alors que la colonne a déjà allumé ses services (`home-d-step04`, `step06`, `step08`, `home/d-03`). Garder le bloc légende de la partie active dégagé de la colonne : légende décalée ou retenue au bord de la colonne tant que la photo glisse. |
| 3 | F2 | usabilite | Devis prérempli par `?partie=terrasse&partie=salle-de-bain` : les vignettes et services sont justes, mais « Type de travaux » reste sur « Construction neuve » (`devis-d-prerempli`). Déduire le type des parties transmises, ou ouvrir sur un choix vide « Choisir… ». |
| 4 | F3 | technique | Réalisations : 3 021 Ko, dont 2 948 Ko d'images, au-dessus de la cible de 3 Mo. Charger en différé les diapositives hors champ de chaque fiche, ou servir la variante 960 au lieu de 1280 dans la piste. |
| 5 | F3 | design | Entreprise, bloc « Ce qu'il coordonne » : un vide d'environ 140 px sépare la liste des services de la bande des cinq vignettes (`entreprise-d-full-0`). Resserrer, ou aligner la bande sur le bas de l'affiche de gauche. |
| 6 | F3 | contenu | « Engagements » (qualité du travail, écoute, passion du métier…) est générique à côté de « Vérifiable ». Rattacher chaque engagement à une preuve du dossier, ou garder seulement ceux qui en ont une. |
| 7 | F3 | design | Le hero de l'accueil s'ouvre sur la salle de bain, la photo la plus molle à 864 px. La remplacer en premier cadre par la plus nette des cinq (façade en brique), ou la montrer plus petite. |

Hors gabarit : la 404 racine du dépôt (`dist/404.html`, servie par `serve.mjs`) a une note de pied de page à 4,36:1
(`.kyw-footer__note`, `#6b787d` sur `#fbfaf8`). La 404 du gabarit n'a aucune violation.

## Mesures

| Mesure | Valeur |
|---|---|
| LCP mobile, accueil / services | 1 052 / 1 136 ms |
| LCP bureau | 288 ms |
| CLS | 0 partout |
| Loader | aucun |
| Scroll | 60 fps (bureau et mobile, 59 sur services mobile) |
| axe sérieux sur les pages du gabarit | 0 |
| Débordement à 390 | aucun (6 pages) |
| `noHoverChange`, accueil | 0 |
| `noHoverChange`, services | 2 (bouton désactivé, faux positif) |
| `colorOnly` | 0 |
| Mouvement au repos | oui (accueil) |
| Audit | 0 FAIL, 8 WARN (2 phrases répétées dans les liens de devis, robots/sitemap sous `base`, poids de Réalisations) |
| Petites cibles | téléphone et e-mail du pied de page à 24 px (limite), cases de 18 px dans un label plus grand |

Non noté : la sensation du scrub et du rideau, que des images fixes ne montrent pas.

## Verdict

**A_REVISER**. Note pondérée stricte 7,65, sous le seuil de 8. Étalon `proche`, 0 F0, 0 F1, 3 F2 et 4 F3.

Les corrections 1 et 2 font monter le Design, la 3 l'Usabilité.
