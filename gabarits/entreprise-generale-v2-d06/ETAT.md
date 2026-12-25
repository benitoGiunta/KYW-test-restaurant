# ETAT · d06 · révision finale 3 (JURY-final3 → REVISION-final3.md) faite (25/12/2026)

## Révision finale 3
- Pile active à 1440×900, 1440×800, 1280×800, 1366×768, 1536×864, 1024×768 (héros resserré, tailles liées à la hauteur, réserve d'onglet seulement sur l'aplat 01) ; 1280×720 en flux (repli).
- Accueil : « Couleur du métier » et sous-titre retirés ; mobile h1 → photo → faits → bouton ; volet 03 sur garage-piscine-07 ; cartes métiers à 480 px ; cadres réduits à leur photo bornée.
- Fiches : « Ce qui a été fait » (sujets d'actifs.json) à côté de la photo de tête ; zone/mentions en neutre `t-encre` ; logotype en onglet ; BCE une fois ; devis « Qui lit votre demande ».
- Restent : héros des services, étapes de l'accueil sans image, zone sans carte, parcours d'Eric sur /entreprise/, photos sombres, avant/après au même cadrage (aucune série vérifiée).

# (historique) ETAT · d06 · révision finale 2 (JURY-final2 → REVISION-final2.md) faite (24/12/2026)

## Révision finale 2
- F0 horaires du week-end retirés ; photos bornées partout (Photo.astro `data-borne` + gabarit.css ; volets de l'accueil `borneDe`) : 0 écart mesuré sur 372 photos.
- Héros : faits (Eric Depasse, 25 ans, chaque jour sur le chantier, équipe) + sous-titre du cahier ; sommaire des métiers sous 900 px.
- Services sans « Comment se déroulent… » ; devis : engagement de suivi et chantier à droite, mention données ; page /mentions/.
- Contrôle : 0 FAIL, 39 WARN. Restent (F2) : héros des services, avant/pendant/après grande, têtes de pages intérieures, carte de zone, photos sombres ; F3 tuiles orphelines, bloc-marque mobile.

# (historique) ETAT · d06 · révision finale (revue de collection) faite (24/12/2026)

## Révision collection (REVUE-COLLECTION → REVISION-collection.md)
- Couverture jamais « avant travaux » ; légendes sans « en cours » contradictoire ; couvertures d'annexes choisies.
- Champ fichier retiré du devis (phrase e-mail du socle) ; casse EPDM / Eternit.
- Pile sous l'en-tête (onglets 01 et 02 visibles) ; 5 volets à photo mi-largeur pleine hauteur ; filet du Classeur
  rétabli (texte qui dépasse → flux : 1280×720, 1366×768, 1024×768 en flux, 1440×900 en pile).
- Contrôle : 0 FAIL, 23 WARN (`qa/controle-revision.json`).

## Révision 2 (JURY-2 → REVISION-2.md)
- Couleur = métier (6 teintes, olive ajoutée) ; engagements adossés à un chantier (`APPUIS`, collection.ts).
- Pile : rangées d'onglet à fond uni (`--aplat-avant`), course 142 vh, onglet 02 qui dépasse ; /realisations/ en flux.
- Héros en flux borné (règle passée en `:global`) ; légendes « en cours » d'après la phase seule.
- Fiches : résultat d'abord, étapes avant/pendant/après, engagement retiré, autres réalisations en cartes ;
  services : « Comment se déroulent ces travaux », autres travaux en cartes ; devis : champ fichier, gratuité une fois.
- Contrôle : 0 FAIL, 23 WARN (`qa/controle-revision.json`). Restent : n° 22 (/entreprise/), 23 (/zone/), 28 (logotype).


## Révision 1 (JURY-1 → REVISION-1.md)
- Pile : palier de lecture 18 vh + pas 30 vh + repos 12 vh (204 vh accueil), contenu en haut ; héros affiche (photo
  moitié droite) ; règle de couleur une teinte = un engagement ; services de l'accueil en cartes à onglet ; devis en
  onglets, étape photos retirée ; BCE retiré des services, source retirée partout ; fiches : grande photo puis 2 col.
- Contrôle : 0 FAIL, 24 WARN (`qa/controle-revision.json`). Restent : F3 n° 11 et 27.


## Fait
- Gabarit copié du socle v2, installé, 21 pages construites : `dist/gabarits/entreprise-generale-v2-d06/`.
- `DESIGN.md`. Polices dans `public/fonts/`, apparence dans `src/styles/tokens.css` + `gabarit.css`.
- Réglages (teintes, photos, voix, h1, action) : `src/data/collection.ts`.
- Composants propres : `Intercalaire`, `Classeur` (pile sticky, clic d'onglet = retour à l'aplat, focus clavier,
  repli en flux), `Vignette` ; `CarteRealisation`, `Methode` réécrits ; `Formulaire` : prop `intertitres` ajoutée ;
  `Base` : prop `appeler` (vraie par défaut : téléphone en en-tête exigé par le cahier).
- Vérifié à 1440×900, 1280×720, 1024×768, 390×844 : aucun débordement horizontal, aucune erreur console, h1 sur
  3 lignes (1440, 1024) et 4 (390), bouton visible sans défiler, pile à 0 / 50 / 100 % lisible.

## Contrôle (controle-gabarit, lancé en fin de phase 1) : 2 FAIL, 38 WARN
- FAIL `epinglage-trop-long` sur `/` à 1440 (349 et 355 vh, `section#engagement-1` et `-2`). Cause : la mesure prend
  la course du conteneur sticky (5 aplats pleine hauteur, exigés par le cahier). À trancher en phase 2 ; rien ne fige
  l'écran (l'aplat suivant monte en continu), mais un aplat arrive toutes les 66 à 85 vh, pas toutes les 50.
  Pistes : ne rendre collants que les onglets (< 0,8 vh, non mesurés) avec un fond d'aplat qui suit, ou raccourcir la
  course ; ne pas contourner la mesure sans le dire.
- WARN : `page-pauvre` (17, dossier court, longueurs = cibles), `cliche-metier` (« devis gratuit », donnée du client),
  `phrases-copiees-accueil` (11 : méthode, zones et engagements repris mot à mot sur les pages intérieures).

## Phase 2 (signature, mouvement) · fait
- FAIL `epinglage-trop-long` levé à sa cause : la pile n'est plus cinq aplats sticky dans un conteneur de 5 écrans,
  mais une scène collante (`Classeur.astro`, `.classeur__scene`) où chaque aplat suivant monte par timeline de
  défilement CSS (`animation-timeline: --pile`, `animation-range: cover …`) et se pose sous l'onglet du précédent
  en 40 vh de défilement, puis 20 vh de repos. Course mesurée : 180 vh (accueil), 140 vh (/realisations/) :
  WARN justifiable (contenu qui change tous les 40 vh, exception 250 vh). `Classeur` prend la prop `feuilles`.
- Contrôle ciblé (`--pages /,/realisations/`) : 0 FAIL, 2 WARN (épinglage 180 vh justifié, « devis gratuit »
  donnée du client).
- Vérifié à 1440×900, 1280×720, 1024×768 : états 0 / 50 / 100 % / repos conformes au cahier, clic d'onglet = aplat
  posé (±1 px), Tab dans chaque aplat = aplat posé et focus visible au-dessus, 0 erreur console. 390 et reduced
  motion : flux, rien de masqué. Sans `animation-timeline` (Firefox) : flux.
- Photo d'aplat bornée par rang (plus grande sur l'aplat 01 : 588 px à 1440×900 au lieu de 368).
- Onglet : barre crème 4 px au survol/focus, 6 px à l'appui, nom souligné. Mobile : décision écrite (DESIGN.md).

## Phase 2b (pages intérieures) · fait
- `data/collection.ts` : `CHOIX_ACCUEIL` (réalisations de l'accueil, importé par index.astro), `PHOTOS_ACCUEIL`,
  `autreVue(r)` (photo finie, nette, absente de l'accueil ; nettete lue dans actifs.json brut), `PHOTO_SERVICE`
  (photo d'intercalaire nette et hors accueil par service), `CAPACITES_SERVICE` + `capacites` / `capacitesDe`
  (capacités enregistrées publiées, filtrées par début de libellé), `reponse(motif)` (FAQ).
  `CarteRealisation` : props `photo`, `sizes`. `Methode` : prop `textes` (texte propre à une page, par étape).
- /realisations/ : vignettes de la scène en `auto-fit` pleine largeur, photo bornée par la place sous les onglets
  (`clamp(9rem, 100svh − en-tête − (rang+2)·onglet − 2u − 13rem, 26rem)`) ; posé à 1440×900 : débord 0 sur les 4 aplats.
  Cartes en `autreVue` (plus de légende reprise de l'accueil).
- Fiche : type · nombre de photos, texte en phrase, 360 px légendées ; « Les travaux que l'on y voit » (service,
  résumé, inclus) ; onglet 01 « La qualité du travail » lié à /entreprise/ ; autres réalisations du type en onglets titrés.
- Service : intercalaire du service (résumé, « Compris dans ce service (n) », photo hors accueil) ; onglet de
  l'engagement associé, sur l'aplat les capacités enregistrées qui couvrent ces travaux + source BCE ; « n chantiers
  où l'on voit ces travaux » (autreVue + texte) ; « Les autres travaux » en onglets. Méthode retirée (copie de l'accueil).
- Devis : méthode réécrite par étape avec les réponses de FAQ (joindre, gratuité une seule fois, suivi de chantier).
- Entreprise : cinq aplats (texte des engagements mot à mot, exigé), appui sur 03 (FAQ « Qui suit le chantier ? ») et
  05 (fondateur, 25 ans) ; capacités en liste (10) + source ; méthode retirée.
- Zone : FAQ « Quels travaux » + « Devis gratuit » ; « Ce que nous y construisons » (6 services, filet de teinte).
- Premier bloc (h1) à 1440 / 390 : accueil 824 / 880 ; /realisations/ 344 / 271 ; fiche 1034 / 2039 ; service
  639 / 984 ; devis 312 / 243 ; entreprise 344 / 299 ; zone 700 / 638 ; 404 328 / 324. 0 erreur console, 0 débord.
- Contrôle complet (controle-gabarit, toutes pages) : 0 FAIL, 22 WARN (page-pauvre 17, cliche-metier 4 « devis
  gratuit » donnée du client, epinglage-trop-long 1 justifié) ; phrases-copiees-accueil : 0 (11 en phase 1).
- Mots visibles (controle-gabarit) : /realisations/ 281 ; fiches 136 à 173 ; services 159 (extensions) à 223
  (extérieur) ; devis 217 ; entreprise 221 ; zone 158 ; 404 40. Cibles du cahier non atteintes faute de matière
  (consigne : aucune page gonflée) : WARN page-pauvre attendus sur fiches, services, entreprise, zone.
- Phrases copiées de l'accueil restantes (sous le seuil) : /entreprise/ (3 engagements, mot à mot exigés par le
  cahier) ; fiches : légendes des photos que l'accueil montre aussi (≤ 2 par fiche).

## Phase 3 (QA, build) · fait
- controle-gabarit : 0 FAIL, 22 WARN (`qa/controle-build.json`) ; captures : 0 erreur (`qa/captures/`).
- `apercu.png` (1440x900), `FICHE.md`, `RAPPORT.md` à jour. Aucun correctif de code nécessaire.

## Reste
- Devis : étapes en en-têtes numérotés teintés (onglet esquissé) ; pourrait devenir de vrais onglets d'aplat.

## Pièges
- Photo de l'accueil reprise sur une page intérieure = sa légende (≥ 40 car.) compte comme phrase copiée : passer par `autreVue` / `PHOTO_SERVICE`.
- `.vue > img` seulement (un `.vue img` écrase le recadrage des vignettes de `/services/[id]/`).
- Aplats empilés : padding haut du corps ≥ 56 px et `align-content: safe center`, sinon le contenu de l'aplat
  précédent dépasse dans la bande d'onglet du suivant.
- Captures pleine page : la scène collante montre l'aplat 01 puis un vide (la course) ; les états se capturent par
  défilement (pas = 40 % de la hauteur d'écran, aplat i posé à haut de pile − en-tête + i × pas).
- `--depart` = 100svh − en-tête : suppose une scène collée sous l'en-tête ; changer `top` de la scène = changer
  `--depart`.
