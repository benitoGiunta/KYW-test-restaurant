# Jury final · installation-electrique-d11 « Caché, montré »

23/12/2026 · passe finale · seuil jury 8 · serveur `serve.mjs dist --port 4521` (racine `dist/`, base
`/gabarits/installation-electrique-d11/`), arrêté en fin de passe.

Estimation, sans lien avec Awwwards. **Auto-évaluation** : la session n'a pas d'outil Agent (ni dans les outils
différés), donc pas de critique neuf possible. Notation faite à l'aveugle sur captures et mesures d'abord (ni code
source, ni JURY-1 / JURY-2, ni calibration) ; seule `REVISION-collection.md` a été lue avant, pour la vérification
demandée. 6 types de page : accueil, domotique, réalisations, fiche « Tableau domotique », devis, 404 du gabarit.

Preuves : `QA-final.md` (`.shots-installation-electrique-d11-final/` : accueil, domotique, 404 racine) et trois
captures ciblées ajoutées pour les preuves manquantes (`.shots-installation-electrique-d11-jury-final/` :
`realisations/`, `realisations-tableau-domotique/`, `devis/`), plus menu mobile, 404 du gabarit (390 / 1440) et
mesure de débordement des éléments de `main` à 360 et 390 sur 12 pages (`.logs/jury-d11f-ovf.log`).

**L'idée, lue sur l'écran :** un électricien qui montre côte à côte ce qu'il cache dans les murs (tableaux, faisceaux
verts) et ce que le client voit (suspensions, ruban LED, bureau), deux moitiés séparées par une poignée laiton, chaque
paire légendée « Caché / Montré » et « Deux chantiers différents ». Elle correspond au pitch de la direction.

**Note pondérée stricte : 7,2** (0,4 × 7,2 + 0,3 × 7,3 + 0,2 × 7,0 + 0,1 × 7,3 = 7,20)
**Estimation jury : environ 8,3** (stricte + 1,1) · bande Site of the Day (7,2 et plus)

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,2 | `home/d-01-hero`, `d-02`, `d-03` : paires plein cadre bord à bord, couture nette, étiquettes Caché / Montré discrètes, palette lin / vert sapin / laiton tenue sur 6 pages (`home/d-05` bloc projet vert, `devis/d-02`). Serif display + grotesque, hiérarchie propre. Retenu : photos de chantier brutes de qualité inégale (`home/d-02` gaine noire, `realisations/d-01` rack), titre d'accueil à échelle modeste, pages intérieures sur une même formule photo à gauche / texte à droite (`devis/d-01`, `realisations-tableau-domotique/d-01`), vides verticaux sur mobile (`devis/m-02`, `realisations-tableau-domotique/m-02`). |
| Usabilité (30 %) | 7,3 | « Parler de mon projet » permanent dans l'en-tête bureau ; Appeler / Devis / Menu en en-tête mobile (`home/m-01`) ; lien d'évitement en premier arrêt clavier ; focus visible partout (0 invisible) ; filtres sur `realisations/d-03` ; formulaire devis qualifiant (type de travaux, année, PV de contrôle, photos du tableau : `devis/d-03`). Retenu : Réalisations à 2 touches sur mobile (menu déroulant `menu-390`), liens texte au survol en couleur seule. |
| Créativité (20 %) | 7,0 | La paire glissante est une vraie idée de métier, reprise en mode volet sur les fiches et la 404 du gabarit (« Rien derrière ce mur. », `404-gab-390`). Hors signature, sections classiques (triptyque, garanties, FAQ). |
| Contenu (10 %) | 7,3 | Données du client (adresse Boninne, TVA, horaires, téléphone), RGIE en trois étapes et règle des 18 mois, forfaits ; marques Niko / Loxone / Qbus / Zigbee ; les données d'exemple portent un badge « exemple » à l'endroit même (`realisations-tableau-domotique/d-02` : commune, année, ampleur, contrainte) avec la légende « Les mentions exemple marquent ce que la photo ne prouve pas ». Retenu : audit WARN phrase répétée « à partir de 55 € HTVA » (forfaits du client). |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique / SEO | 7,5 | un h1 par page (6/6), 23 pages + 404, `sitemap-index.xml` et `robots.txt` présents dans le dist du gabarit (les WARN de l'audit viennent du service à la racine) ; noindex voulu (maquette). |
| Animations / transitions | 6,5 | boutons pleins en balayage laiton (`home/h-01`, `h-07`), bouton contour qui s'inverse (`h-03`), soulignement de nav (`h-06`) ; mais liens texte en couleur seule (`home/h-02`, `realisations` h-02) et carte du triptyque sans changement visible (`home/h-04`, `changed: []`). Mouvement réduit : écran immobile. |
| Accessibilité | 8,0 | 0 violation axe sur les 5 pages du gabarit capturées ; cibles tactiles ≥ 24 px ; clavier sans blocage. |
| WPO | 8,0 | LCP mobile ralenti 1,4 à 2,0 s, CLS ≤ 0,012, 60 fps ; page la plus lourde `realisations/` ~1,87 Mo (images). |
| Responsive | 7,5 | 0 élément de `main` hors écran à 360 et 390 (12 pages) ; hero mobile recomposé (paire puis titre). |
| Markup / métadonnées | 7,5 | noindex, mention « Maquette KYW, certaines données sont illustratives » et `kyw-signature` sur 24/24 fichiers HTML ; og.jpg, favicon. |

## Lecture étalon (fontini.com, `captures/fontini/desktop-haut.png`) : `proche`

Planche : `gabarits/installation-electrique-d11/etalon-final.png` (hero d11 / fontini, puis paire 3 de l'accueil et
fiche « Tableau domotique »). Composition : même structure en deux moitiés de matières opposées, nettes, titre posé
sous la frontière et jamais à cheval, comme le demande `a_egaler`. L'écart : fontini oppose deux fonds de studio maîtrisés
(aplat bleu / gris clair) et un titre d'affiche ; d11 oppose deux photos de chantier réelles, plus chargées (faisceaux
verts, plafond gris) et un titre serif à ~56 px qui ne porte pas l'écran. Soin du détail au niveau (étiquettes,
poignée laiton, filet de couture). Proche, pas égal.

## Lecture métier

- **Parcours principal V5 (photo puis fiche)** : trouvable en 3 s. Sur l'accueil, chaque paire porte « Voir le tableau
  domotique / Voir les suspensions » sous la photo (1 clic, aussi sur mobile) ; « Réalisations » est dans la nav bureau
  de chaque page (1 clic) ; sur mobile, depuis une page intérieure, Menu puis Réalisations (2 touches, F3). La fiche
  renvoie à « Parler de mon projet » et « Toutes les réalisations ».
- **Contenus obligatoires** : services par besoin (`/services/`, `/domotique/`, `/eclairage/`), parcours RGIE
  (`/conformite/`, bloc accueil), réalisations (12 fiches, filtres), urgence et contact direct (Appeler en en-tête
  mobile, `devis/m-01`), zone (`/zone/`), certifications et garanties (`/certifications/`), devis qualifiant
  (`/devis/`). Tous présents.
- **Données d'exemple marquées** : oui, badge « exemple » à côté de chaque donnée non prouvée sur les fiches ; paires
  légendées « Deux chantiers différents » ; formulaire de démonstration.

## Vérification des corrections de la revue de collection (§ 7, d11)

| # | Correction demandée | Constat | Preuve |
|---|---|---|---|
| 1 | F2 design · hero mobile : ouvrir sur la paire Caché / Montré et sa poignée, pleine largeur, ≥ moitié du premier écran, titre dessous ou sur la couture ; bureau inchangé | **fait** | `home/m-01-hero` : paire empilée bord à bord (Caché en haut, Montré en bas), poignée laiton sur la couture, de 68 à ~574 px sur 844 (~60 %), titre serif dessous sur un filet laiton, h1 dans le premier écran. Planche `paire.png` (d03 jury2 / d11 final) : d03 ouvre sur la frise horaire et le titre sur fond saumon, d11 sur la paire photo ; les deux vignettes ne se confondent plus. `home/d-01-hero` : bureau inchangé (paire côte à côte, titre en bas). |

Défauts communs § 9 : d11 non concerné par les ouvertures en double (1) ni l'interlettrage (3) ; pour les survols (2),
les boutons pleins balaient bien (`h-01`, `h-07`), seuls les liens texte restent en couleur seule (correction 1
ci-dessous).

## Corrections, les plus rentables d'abord

1. **F2 · design** — `home/h-02`, `realisations` h-02, `realisations-tableau-domotique` h-02 : les liens texte
   primaires (« Voir le tableau domotique », « Voir le rack informatique », « Toutes les réalisations ») ne changent
   que de couleur au survol. Faire courir le soulignement laiton (épaisseur ou balayage) comme sur la nav (`h-06`).
2. **F3 · design** — `home/h-04` : les cartes du triptyque (Éclairage, Appareillage, Intégration) n'ont aucun retour
   au survol. Léger zoom de l'image ou filet laiton sous le titre.
3. **F3 · usabilite** — mobile, pages intérieures : Réalisations (parcours V5) à 2 touches. Remonter « Réalisations »
   en tête du menu déroulant ou ajouter le lien sous le hero des pages qui n'ont pas de paire (`devis/`).
4. **F3 · design** — `devis/m-02` et `realisations-tableau-domotique/m-02` : vides de ~150 px entre le bloc d'action et
   la section suivante à 390 ; réduire l'espacement de section sous 768 px.
5. **F3 · design** — `home/d-01-hero` contre l'étalon : titre à ~56 px sur 1440, il ne tient pas l'écran face aux
   photos ; monter le display (clamp jusqu'à ~80 px) sans le poser sur la couture.
6. **F3 · technique (hors gabarit)** — la 404 shootée par QA-final est celle du dépôt (`dist/404.html`, « restaurants
   namurois », contraste 4,36:1) ; la 404 du gabarit est juste et à la marque. À traiter au niveau du dépôt, pas ici.

Aucune F0, aucune F1.

## Mesures

LCP mobile 1,41 à 2,04 s (accueil 1,99 s), CLS max 0,012, 60 fps bureau et mobile, 0 erreur console, 0 requête en
échec, 0 violation axe sur les pages du gabarit (2 nœuds sur la 404 racine, hors gabarit), 0 débordement (shoot et
mesure `main` à 360 / 390), `noHoverChange` 0 sur l'accueil (1 sur domotique : lien de nav courant), `colorOnly` :
liens texte et logo, animation au repos au sommet de l'accueil, audit 0 FAIL / 3 WARN. Non noté : le ressenti du
glisser de la poignée.

## Verdict : `ACCEPTE`

Estimation jury environ 8,3 ≥ 8 ; étalon `proche` ; 0 F0, 0 F1. La correction de la revue de collection est faite.
