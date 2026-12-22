# Jury 2 : entreprise-generale-d11-carnet-de-chantier (passe 2)

Estimation, sans lien avec Awwwards. **Auto-notation (self)** : l'outil Agent n'est pas disponible dans cette session,
le critique n'a donc pas pu être un sous-agent neuf. Notation faite sur les seules preuves (captures et mesures), avant
toute lecture d'intention, sans lire le code ni JURY-1.md. 6 types de pages vus le 22/12/2026 : accueil, albums,
album « Construction neuve », le patron, devis, 404 réelle.

Preuves : `.shots-entreprise-generale-d11-carnet-de-chantier-jury2/` (home, gabarits-item = `/albums/`, 404 brute) ;
captures complémentaires du jury (serveur port 4521, Playwright 1440 / 390, molette avant capture) dans
`.shots-entreprise-generale-d11-carnet-de-chantier-jury2/extra/` : `d|m-patron-full`, `d|m-devis-full`,
`d|m-neuf-full`, `d|m-404-full`, `m-home-pl16-4s`, `d-hero-devis-rest|hover`. Captures postérieures au build (22:07 et
après, `dist/` à 22:04).

**L'idée, telle que le critique la lit :** le site est un carnet de chantier : chaque photo réelle est une planche
numérotée « Pl. 01 », un cadre rouge à poignées (comme une sélection de logiciel de dessin) désigne ce qu'on y voit et
une légende en mono la nomme ; la même sélection encadre le titre, les boutons au survol, le focus clavier et la 404.

**Note du critique : 7,25** (0,4 × 7,5 + 0,3 × 7 + 0,2 × 7 + 0,1 × 7,5, échelle stricte)
**Estimation jury : environ 8,4** (critique + 1,1, `calibration.md`)
**Bande (estimation) :** zone Site of the Day (7,2 et plus)

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,5 | `home/d-01-hero` : titre mono monumental en capitales dans un cadre rouge, photo de l'arche avec sélection à poignées ; affiche forte. Système tenu partout (kraft, encre, rouge unique, mono de titrage + sans de lecture) : `extra/d-patron-full`, `extra/d-404-full` (« Pl. — : planche manquante » dans le cadre). Rythme varié dans l'album (`extra/d-neuf-full` : pleine largeur puis paires décalées). Retenu sous 8 : le pied de page (`home/d-07-scroll`) et les sections Services / formulaire (`home/d-06`, `extra/d-devis-full`) sont des listes et champs génériques sans le langage des planches ; la sidebar identique sur toutes les pages aplatit la composition ; au téléphone la colonne de légende des paires se réduit à un mot par ligne et coupe « menuiseri / es » (`extra/m-home-pl16-4s`). |
| Usabilité (30 %) | 7 | LCP mobile 1,6 s (accueil), 2,3 s (albums), CLS 0, desktop 60 fps ; lien d'évitement en premier, focus visible au cadre rouge (`home/k-02-focus`) ; Devis noir dans l'en-tête de chaque page. Retenu : FPS mobile 49 (pire frame 100 ms) ; nav mobile à défilement horizontal où « Services » est mangé par le fondu (`home/m-01-hero`) ; les légendes se tapent lettre à lettre au téléphone et restent tronquées pendant le défilement (`home/m-02-scroll` : « baie co », « d'un bardag »), complètes après ~4 s seulement (`extra/m-home-pl16-4s`) ; accueil de 10 857 px au téléphone. |
| Créativité (20 %) | 7 | Une idée propre au sujet et portée partout (photos, titre, survol `extra/d-hero-devis-hover` : aplat rouge + poignées, focus, 404). Retenu sous 8 : la sélection est toujours le même rectangle à quatre poignées, sans contenu (aucune cote, étiquette ou repère dans le cadre, sauf deux mentions « Repère : » en légende) ; `idleMotion` false ; la transition de page est un fondu (`home/d-90-transition-a/b`). |
| Contenu (10 %) | 7,5 | Photos réelles de chantiers (pas de banque d'images), légendes descriptives sobres, BCE et accès à la profession sourcés « KBO Public Search » (`extra/d-patron-full`), services détaillés par poste, méthode en 5 étapes, zone de travail, TVA 6 % marquée « (exemple) ». Retenu : aucune fiche de réalisation (commune, année, contrainte), aucun délai de réponse ; la méthode alterne étapes marquées « (illustratif) » et non marquées. |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 8 | audit 0 FAIL, un h1 par page, titres uniques (« Le patron \| Entreprise Depasse », « Devis et contact \| … »), vraie 404 avec h1 ; WARN robots/sitemap attendus (noindex de maquette). |
| Animations/Transitions | 7 | Survols dessinés (Devis : aplat rouge + poignées ; téléphone : poignées) ; fondu entre pages ; légendes tapées au téléphone qui retardent la lecture. `noHoverChange` (Devis, téléphone) est un faux positif : `extra/d-hero-devis-hover`, `home/h-03-hover`. `colorOnly` sur « Construction neuve Pl. 01 à 08 » (sommaire : seul un soulignement). |
| Accessibilité | 7,5 | 0 violation axe sur accueil et albums, lien d'évitement premier, focus visible, rien ne bouge en reduced motion ; 404 brute : contraste 4,36:1 sur la note du pied KYW (paquet commun) ; lien « la page d'accueil » de 20 px de haut (404 brute). |
| WPO | 7 | LCP mobile 1,6 à 2,3 s, CLS 0, pas de loader ; page la plus lourde 2,5 Mo dont 2,35 Mo d'images ; FPS mobile 49. |
| Responsive | 7 | Pas de débordement, cibles ≥ 24 px ; mais légendes à un mot par ligne et mot coupé dans les paires (`extra/m-home-pl16-4s`), nav tronquée (`home/m-01-hero`). |
| Markup/Méta | 8 | audit 0 FAIL (OG, favicon, viewport, alt). |

## Lecture étalon : `proche`

Planche à deux : `home/d-01-hero` et `extra/d-neuf-full` (Pl. 01, Pl. 04) contre
`data/portfolio-entreprise-generale/captures/builtenvirons/desktop-frame-3.png`. Même mécanique (sélection vectorielle
nette posée sur une photo réelle de chantier) et même netteté du trait. Le gabarit gagne en typographie (titre mono
monumental, légendes « Pl. » en mono : plus propre au sujet que la grotesque condensée de l'étalon) et en cohérence (la
sélection sert aussi au focus, au survol, à la 404). Il perd sur le soin du cadre lui-même : l'étalon a des poignées
aux milieux, une grille pointillée en tiers à l'intérieur, un voile sombre qui fait ressortir la sélection et une
étiquette colorée posée sur l'image ; ici un rectangle rouge fin à quatre poignées, identique sur chaque photo, qui se
perd sur les photos chargées (`home/d-03-scroll`, branchages). Composition comparable, détail un cran en dessous :
`proche`.

## Lecture métier

- **Parcours principal V2 (devis)** : « Devis » en bouton noir dans l'en-tête de chaque page (bureau et téléphone,
  premier élément de la nav mobile), plus « Demander un devis » en pied de page et en fin d'album
  (`extra/d-neuf-full`) : trouvable en moins de 3 s, à 1 clic partout. Page devis : appeler, écrire, formulaire
  (type de travaux, commune, projet, photos, nom, téléphone), marqué « Formulaire de démonstration ». V5 : « Albums »
  dans la nav, sommaire des planches dans la sidebar.
- **Contenus obligatoires** : services ✓ ; réalisations ✓ sous forme d'albums par type (sans commune, année ni
  contrainte : ces champs n'existent pas dans les données client, pas d'invention) ; méthode ✓ ; demande de devis ✓
  (formulaire en une page, sans délai de réponse) ; zone d'intervention ✓ ; garanties et conformité ✓ (BCE, accès à la
  profession sourcés ; pas de décennale, non prouvée).
- **Données d'exemple** : vérifiées contre `client/` (2010, 25 ans, bachelier, deux ouvriers et un apprenti, rue du
  Broctia 48, « Transparence du devis à la fin de chantier », « Présence quotidienne… étape après étape », « devis
  gratuit ») : sourcées. TVA 6 % marquée « (exemple) », formulaire marqué « de démonstration », mention maquette sur
  chaque page. Aucune donnée inventée non marquée vue.

## Corrections, les plus rentables d'abord

1. **F2 · design** — `extra/m-home-pl16-4s`, `home/m-02-scroll` : au téléphone, dans les paires de planches, la
   légende tient dans ~170 px à côté de « Pl. 14 » : un mot par ligne et « menuiseri / es » coupé. Passer la légende
   sous le numéro (numéro au-dessus, texte pleine largeur) sous 600 px, ou mettre les paires en une colonne.
2. **F2 · usabilite** — `home/m-02-scroll`, `home/m-03-scroll` : les légendes se tapent lettre à lettre et restent
   tronquées pendant le défilement sur téléphone ralenti (« baie co », « Perron et marches » sans « en pierre bleue »).
   Afficher la légende entière dès l'entrée (ne garder qu'un effet court sur le numéro ou le cadre), ou limiter la
   frappe à ~300 ms par légende.
3. **F2 · creativite** — signature : le cadre est le même rectangle vide sur chaque photo. Donner à la sélection un
   contenu propre au chantier sur les planches fortes : étiquette du repère posée sur le cadre (« Arche coffrée »,
   « Porte encadrée de pierre »), poignées de milieu, et le tracé qui se dessine à l'entrée ; c'est ce qui sépare le
   gabarit de l'étalon.
4. **F2 · design** — `home/d-07-scroll`, `extra/d-patron-full` : pied de page en sans générique, sans le langage des
   planches ; et sections Services / formulaire en listes et champs standard (`home/d-06-scroll`,
   `extra/d-devis-full`). Titrer les blocs du pied en mono comme les légendes, numéroter les familles de services
   comme des planches, focus des champs au cadre rouge à poignées.
5. **F3 · usabilite** — `home/m-01-hero` : nav mobile défilante où « Services » est coupé par le fondu ; réduire
   l'espacement ou passer « Le patron » à « Patron » pour que les quatre entrées tiennent à 390 px.
6. **F3 · technique** — FPS mobile 49 (pire frame 100 ms) sur l'accueil ; images 2,35 Mo sur la page la plus lourde :
   vérifier `srcset` et `sizes` des planches pleine largeur.
7. **F3 · usabilite** — `colorOnly` sur les entrées du sommaire (« Construction neuve Pl. 01 à 08 » : soulignement
   seul) : reprendre le filet rouge de l'état actif au survol.
8. **F3 · contenu** — méthode : marquer toutes les étapes de la même façon (02 et 04 sont sourcées, les autres
   « (illustratif) ») ou une seule mention sous la frise, pour que la ligne ne semble pas trouée.

F0 : 0 · F1 : 0.

## Mesuré

LCP mobile 1 604 ms (accueil), 2 280 ms (albums) ; CLS 0 ; pas de loader ; FPS desktop 60, mobile 49 (accueil) et 60
(albums) ; axe serious 0 sur pages réelles (1 sur la 404 brute de serve.mjs, note du pied KYW 4,36:1) ; débordement
aucun ; `noHoverChange` 2 (faux positifs, prouvés par survol réel) ; `colorOnly` 1 ; `idleMotion` false ; audit FAIL 0,
WARN 2 (robots, sitemap : attendus). Non noté : le ressenti du mouvement.

## Verdict : `A_REVISER`

Note pondérée du critique 7,25 < seuil 8 (étalon `proche`, 0 F0, 0 F1). Les gains les plus sûrs : corrections 1 et 2
(Usabilité, Responsive), puis 3 et 4 (Créativité, Design).
