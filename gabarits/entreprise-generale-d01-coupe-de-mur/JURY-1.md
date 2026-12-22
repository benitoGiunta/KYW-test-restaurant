# Jury 1 : entreprise-generale-d01-coupe-de-mur (passe 1)

Estimation, sans lien avec Awwwards. **Auto-notation (`self`)** : la session d'agent n'a pas d'outil Agent, donc pas
de critique neuf possible (leçon commune). Le juge n'a lu ni le code source, ni DESIGN.md, ni FICHE.md, ni RAPPORT.md,
ni aucun jury antérieur. La notation repose sur les captures et les mesures seulement. Fait sur 8 types de page le 22/12/2026.

Preuves :
- `.shots-entreprise-generale-d01-coupe-de-mur-jury1/` (accueil, services, 404 racine, résumé `QA-jury1.md`) ;
- captures ciblées ajoutées pour les pages que le crawl n'a pas couvertes, faites à 1440 et à 390 après 5,5 s
  d'attente (serveur port 4501, arrêté). Elles sont rangées dans `.shots-…-jury1/extra/` : `realisations-*`,
  `realisation-item-*` (maison-brique-baie-cintree), `entreprise-*`, `devis-*`, `404-*` (le `404.html` du gabarit),
  avec les planches `s-real-d.png`, `s-autres-d.png` et `s-m.png` ;
- planche étalon : `.shots-…-jury1/etalon-planche.png`.

Ces captures sont postérieures au dernier build : les rapports datent de 21:18, `dist/` de 21:15.

**L'idée, telle que le juge la lit :** une entreprise de construction raconte un mur en coupe, couche après couche
(semelle, élévation, isolant, coulisse, parement, enduit, toiture), pour montrer le travail qu'on ne voit plus une
fois la maison finie, puis renvoie vers le devis.

**Note pondérée du critique : 6,9** (0,4 × 7,0 + 0,3 × 6,5 + 0,2 × 7,5 + 0,1 × 6,5, échelle stricte)
**Estimation jury : environ 8,0** (critique + 1,1, décalage mesuré sur deux sites)
**Bande, d'après l'estimation :** au-dessus de la fourchette des Sites of the Day (7,2 et plus). Ce n'est pas le seuil
retenu ici, qui porte sur la note du critique.

| Critère | Note | Preuves |
|---|---|---|
| Design (40 %) | 7,0 | Points forts : `home/d-01-hero.png` montre un serif display ample et la coupe au trait qui tient la moitié gauche (composition nette, sans bruit) ; `home/d-02`, `d-04` montrent la coupe en couleur et des épaisseurs en très grands chiffres (« 14 cm », « 1,5 cm ») avec des repères numérotés ; `gabarits-item/d-01`, `d-03` montrent une coupe par métier où les couches touchées sont en couleur, un système cohérent. Pertes : `home/d-03`, `d-04`, `d-05` montrent une vignette photo coupée sous l'en-tête, posée en haut de la colonne droite, sans rapport avec la couche affichée ; `home/d-06` (3e carte) et `gabarits-item/d-03` montrent une photo à cadre blanc avec un filigrane « …35 26 » ; `home/m-03` laisse un vide d'environ 300 px entre une photo et sa légende ; sur les pages réalisations, fiche, entreprise et devis (`extra/s-real-d.png`, `s-autres-d.png`), la signature disparaît : grille et listes génériques. |
| Usabilité (30 %) | 6,5 | Points forts : « Demander un devis » est dans l'en-tête de chaque page en bureau, avec une barre collante en mobile (`m-*`) ; le lien d'évitement est le premier arrêt du clavier (`report.json` keyboard.stops[0]) ; 0 violation axe serious sur l'accueil et les services ; la 404 du gabarit propose « Couche introuvable » et un retour à l'accueil (`extra/404-d-00`). Pertes : un préchargeur sombre d'environ 4,9 s à chaque page (`summary.json` heroSettledMs 4934 et 4831 ; `home/d-00-firstpaint.png`, `gabarits-item/d-00`, écran vide avec « 2/7 ») ; dans `home/d-03`, le pager indique « 3/7 · Isolant » alors que le texte affiche « 04 Coulisse » ; les réalisations n'ont pas de filtre ; le champ « Photos ou plans » ne fait rien, car le formulaire prépare un mailto (`extra/devis-d-01`) ; l'en-tête mobile prend 210 px sur 844 (`m-01`). |
| Créativité (20 %) | 7,5 | Le concept se lit sans légende : la coupe se monte au défilement (`home/d-02` à `d-05`, compteur « couche 0/7 » dans `d-01`), le titre « Ce qui tient la maison finit sous l'enduit. » et la 404 « Couche introuvable » le prolongent. La transition de page passe par un rideau sombre (`d-90-a/b/c`). Limite : rien de la mécanique ne passe dans les réalisations, la fiche projet ni le devis. |
| Contenu (10 %) | 6,5 | Points forts : de vraies photos de chantier légendées (« Pendant le chantier. Chantier : coffrage et armature d'une grande arche », `extra/s-real-d.png`) ; des faits sourcés (« Ce qui est vérifiable », BCE et accès à la profession, source KBO, `extra/entreprise-d-01`) ; des marquages honnêtes (« épaisseur d'exemple », « texte à confirmer », « étape d'exemple », « à vérifier »). Pertes : chaque épaisseur est un exemple ; les fiches projet n'ont ni commune, ni année, ni surface (les données sont nulles) ; « Extensions et annexes » se résume à « Annexes », « Garages » (`gabarits-item/d-03`) ; la rubrique Aides ne contient qu'une ligne « à vérifier » (`gabarits-item/d-07`) ; le formulaire n'a ni budget ni message. |

| Développeur | Note | Preuves |
|---|---|---|
| Sémantique/SEO | 7 | Un h1 par page, des titres de page distincts (« Réalisations \| Entreprise Depasse »…), `noindex, nofollow` conforme au prompt ; WARN robots/sitemap sous `base` = faux positif connu. |
| Animations/Transitions | 7 | Coupe scrubée au défilement, rideau de transition (`d-90-*`) ; pager sans réaction au survol (`h-02`, noHoverChange) ; liens de service en couleur seule (colorOnly h-06, h-07) ; préchargeur de 4,9 s. |
| Accessibilité | 7 | 0 serious sur l'accueil et les services, lien d'évitement présent, focus visible partout ; les six liens « Demander un devis pour ce métier » ont le même nom (keyboard.stuck sur les services) ; la 404 racine à 4,36:1 vient de `dist/404.html` (index), pas du gabarit. |
| WPO | 7 | LCP mobile 1980 ms sur l'accueil et 992 ms sur les services, CLS 0 ; page la plus lourde ~1,3 Mo dont 1,17 Mo d'images ; le préchargeur retarde le contenu à ~4,9 s. |
| Responsive | 7 | Aucun débordement ni cible trop petite ; formulaire en étapes en mobile (`extra/devis-m-01`, « Suivant 1 sur 7 ») ; en-tête mobile trop haut, vide sous une photo (`m-03`). |
| Balisage/Métadonnées | 7 | Titres, robots, og.jpg présents ; mention « Maquette KYW, certaines données sont illustratives » et pied KYW sur toutes les pages capturées. |

## Lecture étalon (dwell.au, `captures/dwell/molette-4.png`, 7,8)

Planche : `.shots-entreprise-generale-d01-coupe-de-mur-jury1/etalon-planche.png` (hero, frame 6 « Enduit », dwell).

- **Composition** : le hero tient la comparaison. Un seul objet (la coupe au trait) occupe la gauche, le titre serif
  ample la droite, et rien ne parasite l'écran. Dans les chapitres, ce n'est plus le cas. La colonne droite empile une
  vignette photo coupée par l'en-tête, un filet, le numéro, le titre, le chiffre, l'étiquette « épaisseur d'exemple »,
  deux paragraphes et le nom du métier ; le pager à 7 cases s'ajoute sous la coupe. Dwell n'a qu'un objet, trois lignes
  de texte et un bouton.
- **Typographie** : égale, voire plus affirmée. Le serif display à fort contraste et les chiffres géants
  (« 1,5 cm ») ont plus de présence que le titrage léger de dwell.
- **Soin du détail** : en dessous. On voit des photos à cadre blanc et filigrane, une vignette coupée sous l'en-tête, un
  décalage entre le pager et le texte (`d-03`) et un trou sous la photo en mobile (`m-03`).
- **Réponse : `proche`**. La coupe a autant de présence que la photo de dwell dans le hero et dans les frames 2 à 6,
  mais les chapitres portent trop d'interface.

## Lecture métier

- **Parcours principal V2 (devis)** : il se trouve en moins de 3 s et à 1 clic depuis chaque page. En bureau, le bouton
  plein « Demander un devis » est en haut à droite de l'en-tête sur les 8 pages capturées ; en mobile, une barre
  collante est en bas de chaque page (`m-*`, `extra/*-m-*`). La page devis existe (`/devis/`), avec le téléphone, le
  courriel, l'adresse, les horaires et un formulaire (en étapes en mobile). Réserve : le formulaire n'a ni budget ni
  message alors que `donnees.json` les prévoit, et le champ de pièces jointes est inerte (mailto).
- **Contenus obligatoires** :
  - services : présents (6 métiers avec leur coupe) ;
  - réalisations : présentes (7 fiches), mais sans filtre par type ;
  - méthode : présente (« Du premier passage à la réception », 5 étapes) ;
  - demande de devis : présente ;
  - zone : présente (Malonne, provinces de Namur et de Hainaut, Brabant wallon ; pas de rayon, valeur nulle dans les
    données) ;
  - garanties et conformité : présentes (BCE, accès à la profession, sources KBO).

  Aucune décennale n'est affichée, et c'est correct : aucune preuve n'existe.
- **Données d'exemple** : elles sont marquées là où elles s'affichent (« épaisseur d'exemple » sous chaque chiffre,
  « texte à confirmer » sur chaque carte, « titre et texte à confirmer » sur la fiche, « étape d'exemple »,
  « à vérifier » sur la TVA 6 %). Les faits de la page Entreprise (2010, 25 ans, bachelier, deux ouvriers, un
  apprenti, horaires 08:00-19:00, info@) ont été vérifiés par grep dans `client/donnees.json` et le site actuel : ils
  sont prouvés. Je n'ai relevé aucune invention non marquée.

## Corrections, les plus rentables d'abord

1. **F1 · usabilite** : un préchargeur sombre d'environ 4,9 s s'affiche avant chaque page (`summary.json`
   heroSettledMs 4934 sur l'accueil et 4831 sur les services ; `home/d-00`, `gabarits-item/d-00` montrent un écran vide
   avec « 2/7 »). Le jouer une seule fois par session et seulement sur l'accueil ; viser moins de 1,5 s, ou le remplacer
   par le tracé de la coupe du hero, qui est déjà l'intro.
2. **F2 · design** : la vignette photo des chapitres de l'accueil (`home/d-03`, `d-04`, `d-05`) arrive coupée sous
   l'en-tête, en haut de la colonne droite, et charge chaque chapitre. La retirer des chapitres, ou la placer sous le
   texte de la couche, entière, et ne plus la laisser glisser sous l'en-tête. Garder la colonne droite à numéro, titre,
   chiffre, une phrase et le métier, comme dwell.
3. **F2 · design** : les photos à cadre blanc et à filigrane (`home/d-06`, carte « Transformation d'un bâtiment en
   pierre » ; `gabarits-item/d-03` ; `extra/s-real-d.png`) doivent passer par `sharp().trim()` puis voir leurs
   dimensions recalculées ; recadrer pour éliminer le filigrane « …35 26 ».
4. **F2 · usabilite** : le pager et le texte se décalent (`home/d-03` montre « 3/7 · Isolant » à côté de
   « 04 Coulisse »). Basculer la couche active au moment où le titre du chapitre passe le milieu de l'écran, pour que
   le dessin, le pager et le texte disent toujours la même couche.
5. **F2 · creativite** : les pages réalisations, fiche projet, entreprise et devis abandonnent la coupe
   (`extra/s-real-d.png`, `s-autres-d.png`). Il suffirait d'une trace de la signature : un repère numéroté de couche
   sur chaque carte selon le type, une mini-coupe des couches touchées en tête de fiche, et une coupe « 0/7 » en
   attente sur la page devis.
6. **F2 · contenu** : les réalisations n'ont pas de filtre par type, alors que la fiche métier le demande et que les
   types existent (extension, neuf, rénovation, intérieur). Ajouter une rangée de filtres sur `/realisations/`.
7. **F2 · contenu** : le formulaire de devis n'a ni champ « Budget (fourchette) » ni champ « Message », pourtant prévus
   dans `donnees.devis.champs` (`extra/devis-d-*`). Les ajouter. Pour le champ « Photos ou plans », qui n'envoie rien
   via mailto, le remplacer par la consigne « joignez vos photos à l'e-mail » ou le retirer.
8. **F2 · design** : en mobile, l'en-tête collant fait 210 px sur 844 (`home/m-01`, logo et trois liens sur deux
   lignes). Le passer sur une ligne (logo et bouton menu) ou le masquer au défilement vers le bas. Dans `home/m-03`, il
   faut aussi supprimer le vide d'environ 300 px entre la photo et sa légende.
9. **F3 · contenu** : « Extensions et annexes » ne liste que « Annexes », « Garages » (`gabarits-item/d-03`) et
   « Aides » ne contient qu'une ligne (`gabarits-item/d-07`). Les fusionner ailleurs ou les étoffer depuis les données
   (sans rien inventer).
10. **F3 · technique** : les six liens identiques « Demander un devis pour ce métier » ont besoin d'un nom distinct
    (`aria-label` avec le nom du métier, cf. keyboard.stuck sur les services). Le pager ne réagit pas au survol (`h-02`)
    et les liens de service ne changent que de couleur (`h-06`, `h-07`) : leur donner un état de survol réel.
11. **F3 · design** : le bouton de fichier natif s'affiche en anglais et sans style (« Choose Files / No file chosen »,
    `home/d-07`). Le styler, ou il disparaît avec la correction 7.

## Verdict

**A_REVISER.** La note pondérée du critique, 6,9, est sous le seuil de 8. Il reste 1 F1 (le préchargeur), et
l'étalon est à `proche`. La signature est juste et lisible. Ce qui coûte : le soin des chapitres (corrections 2 à 4),
la signature absente des pages secondaires (5) et le préchargeur (1).
