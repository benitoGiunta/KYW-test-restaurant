# Jury 1 : entreprise-generale-d11-carnet-de-chantier (passe 1, seuil 8)

Estimation, sans lien avec Awwwards. **Auto-notation (`self`)** : pas d'outil Agent dans cette session, le critique
n'a donc pas pu être un sous-agent neuf. Le juge n'a ni construit le site ni lu son code source (ni `src/`, ni
DESIGN.md, ni les jurys précédents) : notation sur preuves seulement, en partant de 6 dans chaque catégorie.
Preuves : `.shots-entreprise-generale-d11-carnet-de-chantier-jury1/` (home, albums, 404 brute de serve.mjs ; build de
21:15, captures de 21:18, donc postérieures), plus des captures ciblées prises par le jury sur le port 4521 pour les
pages que le crawl n'a pas couvertes : `devis/`, `le-patron/`, `albums/neuf/`, `404.html`
(`/tmp/claude-0/s/467410499116/scratchpad/jury1-d11-{devis,patron,neuf,404}-{d,m}.png`, journal
`.logs/jury1-d11-pages.log`). Sept pages vues, le 22/12/2026.

## Score card

**L'idée, telle que le critique la lit :** un carnet de chantier sur papier ivoire, où chaque photo réelle est une
planche numérotée « Pl. NN » et porte un cadre rouge vectoriel à poignées qui désigne ce qu'on y voit, avec un sommaire
des planches épinglé à gauche.

**Note pondérée du critique : 6,8** (0,4 × 6,5 + 0,3 × 7,0 + 0,2 × 7,0 + 0,1 × 6,5, échelle stricte)
**Estimation jury : environ 7,9** (critique + 1,1, décalage de `calibration.md`)
**Bande, d'après l'estimation :** fourchette Site of the Day (7,2 et plus). Note pondérée stricte sous le seuil 8.

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 6,5 | Système net et cohérent : mono de titrage, texte en sans, fond ivoire, rouge unique réservé au repère (d-01-hero, d-02, d-04). Le cadre à poignées est repris au survol des boutons (h-02, h-03 : contour rouge décalé), au focus (k-02) et sur la 404 (« Pl. — : planche manquante », 404-d). Mais : le titrage reste petit et sage pour un hero (« Entreprise Depasse » ~70 px dans une colonne de 450 px, d-01) ; le rythme est un seul motif photo + légende répété ~50 fois (neuf-d : Pl. 01, 02, 03 de même largeur, simple décalage de 56 px) ; photos à bandes blanches (d-03 et patron Pl. 18 : bandes de ~70 px en haut et en bas) et filigrane du logo client visible (d-03, d-05 Pl. 43, m-03 albums) ; champ fichier natif « Choose Files » en anglais (d-07, devis-d) ; bloc « Bureau » du pied mêlant mono 16 px et sans 14 px sur une ligne (d-07). |
| Usabilité (30 %) | 7,0 | Rapide : LCP mobile bridé 1 380 ms (home) et 2 292 ms (albums), CLS 0, 59/54 fps (home), 60/60 (albums). Nav claire, « Devis » en bouton plein sur chaque page, téléphone et horaires épinglés dans la colonne gauche, sommaire des planches avec section active surlignée (d-02 « Annexes », d-04 « Abords ») ; mobile composé, sommaire replié (m-01). Freins : l'en-tête mobile tient sur deux lignes et reste collé (~140 px sur 844, m-02 à m-06) ; aucun mouvement propre sur les CTA au-delà d'un contour (h-02) ; formulaire en un seul long bloc. |
| Créativité (20 %) | 7,0 | Idée propre au sujet et portée partout : numérotation « Pl. », repère vectoriel sur chaque photo, sommaire « Planches », 404 « planche manquante », hover = repère. Elle ne pilote pourtant ni la mise en page (colonne photo pleine largeur répétée, neuf-d) ni le mouvement : `idleMotion: false`, transition de page en simple fondu (d-90-transition-a), rien n'est tracé ou zoomé sur les captures. |
| Contenu (10 %) | 6,5 | Photos réelles du client, légendes concrètes (« Gros œuvre : ossature métallique et blocs, baie courbe », d-02), services détaillés en 6 familles (d-06), BCE et accès à la profession sourcés « KBO Public Search » (patron-d), zone de travail (patron-d), TVA 6 % marquée « (exemple) » avec lien officiel. Mais la ligne « Repère : … » redit la légende (« Pl. 01 Maison en construction avec échafaudage / Repère : Échafaudage », neuf-d) ; aucun récit de chantier (ni avant/après, ni problème résolu) ; page « Le patron » en listes à puces sèches. |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 8 | Un h1 par page (report `desktop.h1`, log jury1-d11-pages : « Albums », « Le patron », « À vous : décrivez votre chantier », « Construction neuve »), `lang="fr"`, titres uniques, vrai 404.html (h1 « Pl. — : planche manquante. »). Audit : 0 FAIL ; WARN robots/sitemap = faux positif sous `base` (robots.txt et sitemap-index.xml présents dans dist). |
| Animations/Transitions | 6 | Fondu de page (d-90-a), pas de transition continue ; hover de lien texte = couleur du soulignement seule (`colorOnly` h-04, h-06, h-07, h-08) ; repère au survol des photos = trait épaissi (h-05). Rien au repos. |
| Accessibilité | 8 | 0 violation axe sérieuse sur home et albums ; lien d'évitement en premier arrêt (`keyboard.stops[0]` « Aller au contenu ») ; focus visible partout (k-02, `noVisibleFocus` 0) ; `reduced.hiddenText` 0. La violation `color-contrast` ×2 de la 404 porte sur la réponse brute de serve.mjs, pas sur 404.html. |
| WPO | 8 | LCP mobile 1,38 s / 2,29 s, CLS 0, pas de loader (`loaderMs` null), page la plus lourde 1,88 Mo (albums/abords). |
| Responsive | 8 | Aucun débordement, 0 petite cible (home, albums), mise en page mobile recomposée (m-01 : titre encadré, CTA, sommaire replié). En-tête collé trop haut sur mobile (voir Usabilité). |
| Méta-données | 8 | Audit 0 FAIL, og.jpg et favicon.svg présents dans dist, alt sur les planches. |

Non noté : ce que des images fixes ne montrent pas (sensation du mouvement, éventuel tracé animé du repère).

## Lecture étalon (builtenvirons.com.au, `captures/builtenvirons/desktop-frame-3.png`)

Planche à deux : `/tmp/claude-0/s/467410499116/scratchpad/jury1-d11-etalon.png` (d-01-hero du gabarit au-dessus,
frame 3 de l'étalon dessous).

- **Signature (le point « à égaler »)** : tenue. Le cadre rouge 1 px à quatre poignées carrées blanches posé sur la
  photo (d-01, d-02, d-04) a la netteté d'un outil de dessin, comme le cadre vert de l'étalon.
- **Composition** : en dessous. L'étalon pose trois photos bord à bord sous une ligne de titre monumentale ; le
  gabarit reste dans un partage 1/3 texte, 2/3 photo, très courant, et sur la suite de la page une seule photo
  centrée par écran (d-02 à d-05).
- **Typographie** : en dessous. L'étalon a un grotesque condensé gras, interlettrage serré, à la taille d'une ligne
  d'affiche ; ici le titre en mono fait ~70 px et ne sert jamais d'image.
- **Soin du détail** : en dessous. L'étalon ajoute un quadrillage pointillé dans son cadre et des légendes
  incrustées ; le gabarit laisse des bandes blanches et des filigranes dans ses photos (d-03, patron Pl. 18) et un
  champ fichier natif.

**Verdict étalon : `en_dessous`** (signature égale, cadre autour en dessous sur 3 axes sur 3).

## Lecture métier

- **Parcours principal V5 (parcourir les réalisations puis contacter) et V2 (devis)** : trouvables en moins de 3 s et
  à 1 clic depuis chaque page vue : « Albums » et « Devis » (bouton plein) dans la nav fixe, téléphone épinglé
  (d-02 à d-07, devis-d, patron-d, 404-d, m-01). Chaque section d'album finit par « Voir l'album, Pl. NN à NN » (d-05).
- **Contenus obligatoires de la fiche** : services par type ✓ (d-06, 6 familles) ; réalisations ✓ sous forme
  d'albums par type (sans commune, année ni surface, absentes des données client, donc à raison) ; demande de devis ✓
  (type de travaux, commune, projet, photos, nom, téléphone ; aucun délai de réponse affiché, conforme au dossier
  « pas de délai de réponse ») ; zone d'intervention ✓ mais seulement sur « Le patron » ; garanties et conformité ✓
  pour ce qui est prouvé (BCE, accès à la profession, sourcés), l'assurance décennale n'est pas affirmée, conforme au
  dossier (« ne rien affirmer ») ; **méthode de chantier absente** (aucune étape visite, devis, chantier, réception ;
  le dossier ne la donne pas, mais un parcours en étapes sans durées ni promesses reste possible et marqué
  illustratif).
- **Données d'exemple marquées** : formulaire « Formulaire de démonstration » (devis-d) ; « TVA à 6 % (exemple) » ;
  mention « Maquette KYW, certaines données sont illustratives » et pied KYW sur chaque page vue. Repères
  « 2010 », « 25 ans d'expérience », « deux ouvriers qualifiés, un apprenti », « bachelier en construction », zone
  Namur/Hainaut/Brabant wallon : tous présents dans `client/donnees.json` ou `dossier.md`. Légende Pl. 04 conforme au
  sujet de `photos/index.json`. Aucune donnée inventée non marquée relevée.

## Corrections, les plus rentables d'abord

1. **F1 · design** — Hero (d-01) et titres de section : le titrage mono à ~70 px ne tient pas la comparaison avec
   l'étalon. Faire du titre une ligne d'affiche (12 à 14vw sur bureau, sur toute la largeur au-dessus de la planche
   ou en surimpression sur son bord), et donner aux titres d'album (« Annexes », « Garage et piscine », d-05) une
   taille de titre de chapitre, pas de sous-titre.
2. **F1 · design** — Rythme des planches (d-02 à d-05, neuf-d) : 50 fois le même bloc photo pleine colonne + légende.
   Varier les formats par album : une planche maîtresse pleine largeur (bord à bord jusqu'à la colonne gauche) puis
   2 ou 3 planches en vignettes côte à côte, comme la rangée de l'étalon ; sur la page d'album, alterner grande et
   paire.
3. **F1 · creativite** — Le repère ne bouge jamais à l'écran (`idleMotion: false`, h-05 : trait épaissi seulement).
   Le tracer à l'entrée de chaque planche (contour qui se dessine, poignées qui apparaissent), et au survol
   d'une planche faire un léger zoom sur la zone cadrée ; transition de page : le cadre de la planche cliquée devient
   le cadre de la page suivante (d-90-transition-a n'est qu'un fondu). Sous mouvement réduit, cadre fixe.
4. **F2 · design** — Photos à bandes blanches (d-03 et patron Pl. 18, ~70 px en haut et en bas) : rogner le cadre
   blanc (sharp `.trim()`) et mettre à jour les dimensions. Filigrane du logo client dans le coin (d-03, d-05 Pl. 43,
   m-03 albums) : recadrer ces photos pour l'exclure.
5. **F2 · design** — Champ « Photos de votre chantier » natif « Choose Files / No file chosen » en anglais (d-07,
   devis-d, devis-m) : bouton stylé dans le système (mono, contour noir) et libellé français « Joindre des photos ».
6. **F2 · usabilite** — En-tête mobile collé sur deux lignes (~140 px sur 844, m-02 à m-06) : une seule ligne
   (nom court + « Devis » + menu ou nav défilante), ou en-tête qui se replie au défilement.
7. **F2 · usabilite** — Le survol des CTA « Devis », « 0479 25 26 16 » et « Préparer l'e-mail » ne donne qu'un contour
   rouge fin (h-02, h-03 ; l'outil les classe `noHoverChange`) et les liens texte ne changent que la couleur du
   soulignement (h-04, h-07) : ajouter les poignées du repère aux coins du bouton survolé et un trait de soulignement
   qui se trace, dans la voix du site.
8. **F2 · contenu** — Ajouter une planche « Méthode » en 4 ou 5 étapes (visite, devis, chantier, réception) sans
   durées ni promesses, marquée illustrative, et reprendre la zone d'intervention sur l'accueil et sur « Devis »
   (aujourd'hui seulement sur « Le patron »).
9. **F3 · contenu** — La ligne « Repère : … » répète la légende (neuf-d Pl. 01 « Échafaudage », Pl. 02 « Pignon ») :
   lui faire nommer le détail cadré, différent du sujet de la photo, ou la supprimer quand elle redit la légende.
10. **F3 · design** — Pied de page, bloc « Bureau » : « lundi au vendredi » en mono 16 px à côté de « 08:00-19:00 »
    en sans 14 px (d-07) ; une seule police, une seule taille. Dans le hero, le cadre rouge du titre (d-01) touche le
    texte à gauche : marge interne égale sur les quatre côtés.

## Mesures

LCP mobile 1 380 ms (home) et 2 292 ms (albums), CLS 0 partout, pas de loader, FPS 59/54 (home) et 60/60 (albums),
0 violation axe sérieuse sur les pages réelles, aucun débordement, 0 petite cible, `noHoverChange` 3 (contour rouge
visible en réalité), `colorOnly` 4, `idleMotion` false, mouvement réduit sans texte caché ; audit 0 FAIL, 2 WARN
(faux positifs sous `base`).

## Verdict

**A_REVISER** : note pondérée stricte 6,8 < 8, étalon `en_dessous`, 3 corrections F1 (0 F0).
