# ETAT · consultants-gestion-d07

## Fait (phase 1, structure et contenu)
- DESIGN.md (concept, système, wireframes, 22 consignes) ; polices Clash Display 600 + General Sans 400/500 locales.
- Accueil : bande d'encre + 4 bandes (`Bandes.astro`, ouverture/filets 8 px, flèches haut/bas, Échap, formulaire unique
  `#entretien-accueil` déplacé dans la bande ouverte et besoin prérempli), conseil financier, 9 cas en 3 groupes,
  chiffre FUSACQ, associés, entretien V1.
- /expertises, /expertises/[id] (8), /etudes-de-cas, /cabinet, /contact (V1, choix en bandes), /proposition (V2), 404.
- Données d07 : `src/data/situations.ts` ; styles : section « d07 » de `base.css`, aplats dans `tokens.css`.
- Build OK ; controle-gabarit : 0 FAIL.

## Fait (phase 2, signature et mouvement)
- Signature (`Bandes.astro`) : mesure des hauteurs avant / après le changement d'état, puis Web Animations 500 ms
  (`cubic-bezier(0.7, 0, 0.25, 1)`) sur la bande d'encre et les quatre bandes. Classe `.en-mouvement` pendant la course
  (overflow clip, `min-height: 0`, `flex-basis: auto`, sinon le `min-height` de la bande ouverte et le `flex: 0 0 8px`
  des filets écrasent la hauteur animée). La bande ouverte grandit jusqu'au bas de l'écran (plafond calculé depuis sa
  position de départ) puis prend sa hauteur entière dans le dernier cinquième : à mi-course les filets du dessous
  restent visibles. Les bandes qui deviennent filets gardent leur question (`.se-replie`) et l'effacent en 180 ms ;
  celles qui quittent l'état de filet la font revenir après 280 ms ; le panneau entre en cascade (260 ms + 60 ms/rang).
  Image fixe vérifiée à 0 / 250 / 400 ms / repos, 1440 et 390 : aucun texte coupé, aucune bande vide résiduelle.
- Plus de `scrollIntoView` (qui coupait le h1) : la bande ouverte arrive d'elle-même sous le titre ; on remonte au
  héros seulement si on l'a quitté (flèches dans un long panneau). Focus avec `preventScroll`.
- États : survol avant choix = la bande prend `flex-grow: 1.6` (350 ms) + soulignement ; appui = aplat foncé 10 % ;
  filet survolé ou focus = 2 rem et affiche son nom ; focus-visible du socle.
- 390 : h1 32 px, sous-titre 16 px, quatre bandes qui tiennent dans l'écran (encre 216 px, bandes 129-153 px) ;
  tête de la bande ouverte plus serrée ; même déploiement en accordéon, panneau en cascade.
- Entrées M1 : `data-motion="cascade"` (lignes du conseil financier, groupes de cas, portraits) + `Cascade.astro`
  (IntersectionObserver sans filet 2,5 s, rattrapage au défilement) ; masquage du socle neutralisé pour cette valeur.
- Reduced motion : état final immédiat (`etat()` sans animation), cascades visibles. Testé : clavier haut/bas, Échap,
  formulaire déplacé et prérempli, 0 erreur console ; capture-gabarit accueil : 0 erreur, aucun épinglage, tout visible.
- Mouvement au repos : aucun, décision voulue (aplats immobiles, le geste du dirigeant est le seul mouvement).

## Fait (phase 2b, pages intérieures, 24/12)
- Fiches /expertises/[id] : bloc « Le dossier en trois temps » (Réflexion / Préparation / Mise en œuvre, une phrase par
  temps, filet 4 px du déroulé) pour les quatre fiches sans déroulé publié ; repères ajoutés pour conseil stratégique,
  montage, reporting ; paragraphe « premier échange » (exemples.json) dans la colonne d'entretien ; phrase de
  coordination sur la transmission familiale. Les fiches en encre ne sont plus noir sur noir (sections blanches au milieu).
- Bandes voisines (`.voisines`, signature à petite échelle) avant l'entretien : les trois autres situations en couleur,
  ou le reste du conseil financier en encre ; survol = la bande s'épaissit (350 ms) + soulignement, reduced motion sans transition.
- /etudes-de-cas : ligne « année · secteur » (n'est plus la ligne « secteur, année » de l'accueil : 5 phrases copiées levées).
- /contact : « Les bureaux » ramené à `--t-l` (`.bureaux__titre`).
- Mots visibles : / 310 ; /expertises 305 ; cession 519 ; acquisition 420 ; levée 379 ; conseil stratégique 366 ;
  montage 338 ; évaluation 332 ; reporting 330 ; transmission familiale 308 ; /etudes-de-cas 1147 ; /cabinet 1257 ;
  /contact 317 ; /proposition 207 ; 404 38 (mots_min 40 au cahier, pas de WARN).
- Premier bloc (px, 1440 / 390) : accueil 824 / 780 ; /expertises 467 / 470 ; cession 639 / 572 ; reporting 696 / 707 ;
  /etudes-de-cas 363 / 303 ; /cabinet 486 / 411 ; /contact 446 / 363 ; /proposition 490 / 418 : tous différents de l'accueil.
- controle-gabarit toutes pages : 0 FAIL, 11 WARN (phrases-copiees-accueil seulement ; page-pauvre 5 → 0).

## Reste
- 404 à 38 mots visibles (cahier : 45) : une phrase à ajouter si la QA le demande.
- /cabinet : en-tête blanc simple au-dessus de la bande d'encre de la méthode (voulu : éviter deux bandes d'encre collées).
- Phase 3 : QA 768/1024 (à 1024 l'en-tête du socle tronque « Closing » et passe « Études de cas » sur deux lignes),
  apercu.png, FICHE.md, RAPPORT.md.

## Pièges et WARN connus
- Sans JS tous les panneaux des bandes sont dépliés et le formulaire reste en bas (`html.js` les replie).
- Les filets de 8 px sont des boutons (cliquables) hors état initial : cible basse, voulue par le cahier.
- Ne pas remettre de transition CSS sur `height`/`flex-basis` hors de l'état filet : la fin de `.en-mouvement` en lancerait une.
- phrases-copiees-accueil (11 WARN) : questions des expertises (h1 des fiches et /expertises, mot pour mot, voulu par
  le cahier) et notes du formulaire / mention RGPD du socle, présentes à l'accueil (formulaire `#entretien-accueil`).

## Phase 3 (QA, 24/12, essai 1) : terminée
- 0 FAIL, 11 WARN (`qa/controle-build.json`). En-tête 1024-1279, portraits mobiles et 404 corrigés ; FICHE.md,
  RAPPORT.md, apercu.png écrits. La section « Reste » ci-dessus est soldée.

## Révision 1 (25/12, jury p1 A_REVISER 6.65)
- Voir REVISION-1.md (27 corrections : 23 faites, 2 en partie, 2 non faites). controle-gabarit 0 FAIL, 13 WARN ; apercu.png recopié.
- Signature : filets de 44 px nommés ; bande ouverte en 2 colonnes ≥ 1200 px (formulaire déplacé), sous 1200 px formulaire
  en bas prérempli + bouton ; cadrage sous l'en-tête (cible mesurée juste après `etat()`, recalage à l'image suivante en réduit).
- Reste : 1024×768 dépasse de 40 px ; /contact et /proposition sans donnée dans la moitié droite du héros ; associé référent
  et repreneur absents des données.

## Révision 2 (25/12, jury p2 A_REVISER 6.95, étalon en dessous)
- Voir REVISION-2.md (27 corrections : 22 faites, 3 en partie, 3 non faites). controle-gabarit 0 FAIL, 12 WARN ; apercu.png recopié.
- Système prolongé sous le héros : bandes d'encre du conseil, histoires en aplats, bande d'encre du chiffre ; signe « + / − » sur
  toutes les bandes dépliables ; études de cas dépliées (situation / action / issue) ; registre lié par titre exact.
- Reste : blanc à côté des formulaires de /contact et /proposition ; numéro sous 1280 px ; composition de la bande ouverte
  différente sous 1200 px.

## Révision finale (25/12, revue de collection)
- Voir REVISION-collection.md (4 corrections : 4 faites). controle-gabarit 0 FAIL, 12 WARN ; apercu.png inchangé.
- Méta-discours « publiées par le cabinet » retiré ; formules de communiqué réduites par `fait()` ; cas en aplat de leur
  situation avec résumé (parties, secteur, rôle) et dossier replié ; transition entre pages centralisée dans `Passage.astro`
  (bande → tête de fiche, question → h1 ; histoire → cas).

## Révision finale 2 (25/12, jury final A_REVISER 6.95)
- Voir REVISION-final2.md (21 corrections : 19 faites, 1 en partie, 1 non faite). controle-gabarit 0 FAIL, 12 WARN ; apercu.png inchangé.
- Cas en lignes compactes (résumés `RESUMES`, filet de couleur), rubriques renommées ; registres en 5 lignes + « Voir les autres » ;
  chiffre FUSACQ daté et expliqué ; transition bande → fiche sans superposition ; têtes d'encre + `FiletsSituations` (cabinet,
  contact, proposition, 404, menu mobile) ; corail réservé à la cession.
- Reste : bande ouverte à 768/390 (aplat vide sous le dernier lien) ; à 1280×720 la bande ouverte dépasse de ~70 px.

## Révision final3 (25/12/2026)
- 22 corrections du jury final2 traitées (REVISION-final3.md) : portraits plafonnés, source FUSACQ courte, récit Fidusud,
  section `temps-forts` des fiches, études de cas en 3/6/3 avec repère secteur, cas le plus proche pour la transmission
  familiale, formulaire court au téléphone, « 23 » en très grand, accordéon /expertises dans la couleur.
- controle-gabarit : 0 FAIL, 12 WARN (phrases-copiees-accueil). Reste : bande ouverte à 768 / 1280×720 (F3).
