# ETAT · entreprise-generale-v2-d02

## Fait (phase 1, 24/12/2026)
- Socle copié, motion M2, Syne + Instrument Sans variables (un fichier par famille), DESIGN.md.
- `data/chantier.ts` (phases, aplats, sujets, plafonds de largeur, capacités BCE), composants `Cadre`,
  `Etiquette`, `Emboitement`.
- Toutes les pages (21), mise en page statique. Build OK ; `controle-gabarit` : 0 FAIL.

## Fait (phase 2, 24/12/2026)
- Signature tenue à 1440, 1024, 768 (scène collante 245 vh) et 390 (défilement horizontal chorégraphié en CSS) ;
  détail dans DESIGN.md (Système → Mouvement). États 0/25/50/75/100 % vérifiés sur la planche d'épinglage.
- Entrées (`monte`, `ouvre`), survols et focus par rôle, décision écrite sans mouvement au repos, reduced motion complet.
- Boutons Précédente/Suivante (clavier) bornés ; CLS 0 à 1440 ; capture étalon zzdp comparée.
- Build OK ; `controle-gabarit` (21 pages) : 0 FAIL, 59 WARN (interlettrage 21, page-pauvre 17, image-surdimensionnee 8,
  cliche-metier 8, phrases-copiees-accueil 4 = inclus du service repris tels quels, epinglage-trop-long 1 = 245 vh
  admis car le contenu change tous les 50 vh).

## Fait (phase 2b, 24/12/2026)
- Fiche (`realisations/[slug].astro`) : la mécanique de l'accueil pilotée par boutons. Avec mouvement, toutes les
  photos dans une même case ; la suivante attend en rectangle (18 % de la largeur du cadre précédent, `--depart`
  calculé, même centre) et s'ouvre au clic sur « Photo suivante », sur le rectangle lui-même ou sur son étiquette
  d'index (transition CSS du clip-path, 0,95 s) ; « Photo précédente » la referme dans son rectangle ; l'aplat de la
  section suit la phase (sable, béton, bleu). Index de toutes les légendes en étiquettes de phase (active en encre,
  `aria-pressed`), annonce `aria-live`, flèches gauche/droite. Sans mouvement : colonne de cadres sur leurs aplats.
  La scène entière (photo, statut, boutons, index) tient dans 900 px de haut à 1440.
- Registre : la deuxième photo s'ouvre entière dans la première au survol/focus (cadre centré plafonné à sa propre
  `largeur_max`, `--max2`) et sa légende remplace celle de la première (clip-path). `Cadre` : prop `sizesSuivante`.
- Services : inclus numérotés 01…05 en étiquettes de phase ; emboîtement court au survol des réalisations liées
  (la suivante grandit à 18 % d'inset). Devis : une étiquette de phase numérotée par champ (compteur CSS, encre au
  focus), `Formulaire.astro` non modifié.
- Hauteur du premier bloc (1440 / 390) : accueil 309/495 ; registre 366/277 ; fiche 379/317 ; service 500/789 ;
  devis 1639/1776 ; entreprise 1734/1654 ; zone 405/339 ; 404 740/560 (toutes différentes de l'accueil).
- Mots visibles (main) : accueil 275, registre 310, fiche garage-et-piscine 132, combles-amenages 167, service
  construction-neuve 168, devis 217, entreprise 172, zone 87, 404 23.
- Build OK ; `controle-gabarit` (21 pages) : 0 FAIL, 52 WARN (interlettrage 21, page-pauvre 17, cliche-metier 8,
  phrases-copiees-accueil 4, epinglage-trop-long 1, image-surdimensionnee 1). Console sans erreur à 1440 et 390.

## Reste
- Longueurs sous le cahier, faute de matière (consigne 7, aucune page gonflée) : fiches 71-167 mots pour 250,
  services ~170 pour 300, entreprise 172 pour 350, zone 87 pour 180, 404 23 pour 60.
- Phase 3 : captures complètes (par lots), QA à 768 et 1024 (fiche : vérifier la case à 1024 × 768), apercu.png,
  FICHE.md, RAPPORT.md.

## Pièges et écarts au cahier
- h1 : 2 lignes à 1440 (4,38cqi ; Syne 800 est très large : 0,8em par caractère), 4 lignes à 390 au lieu de 3
  (3 lignes demanderaient 18 px, sous le plancher de 28 px) ; 3 lignes probables à 1024.
- Les sujets du chantier viennent de `donnees.json` (dernière légende imposée), les autres de `actifs.json`.
- WARN restants : interlettrage négatif (voulu par le cahier), pages courtes (aucun gonflage), « devis gratuit »
  (texte de la méthode du client, une fois par page), images surdimensionnées (cadres recadrés en 16/10 ou 4/5).
- Phase 2 : la scène de l'emboîtement est collante en `top: 0` (l'en-tête passe sur sa marge haute) pour que la course
  mesurée par capture-gabarit vaille exactement `--course` ; ne pas la remettre en `top: var(--entete-h)`.
- `data-motion="emboitement"` est exclu du masquage CSS de M2 (sinon l'image LCP attend GSAP) ; la transition CSS de
  survol des `.cadres .gigogne` ne s'active qu'après `est-ouverte` (sinon elle freine le tween GSAP du clip-path).
- Fiche : les légendes des photos empilées sont masquées (sauf l'active) ; sans l'index d'étiquettes toujours visible,
  les fiches tombaient en FAIL page-pauvre (71-99 mots). Ne pas retirer l'index.
- Registre : légende « après » = sujet de la 2e photo, sauf pour le chantier de l'accueil (statut seul) pour ne pas
  recopier une légende de l'accueil (phrases-copiees-accueil).

## Fait (phase 3 build, 24/12/2026, essai 1)
- Build, captures complètes, `controle-gabarit` : 0 FAIL, 52 WARN (`qa/controle-build.json`). Aucune correction de code.
- `apercu.png`, `FICHE.md`, `RAPPORT.md` écrits. Non commité.

## Fait (révision 1, 24/12/2026, après JURY-1)
- 23 corrections traitées (détail et preuves : `REVISION-1.md`) : plus aucune photo suivante visible au repos,
  titres sans mot coupé (`--mot`), case de fiche à la largeur de la photo active + miniatures + balayage, grande
  photo d'ouverture, /entreprise/ recomposée, registre à 3 formes + filtre, zone recomposée, course 200 vh.
- `controle-gabarit` : 0 FAIL, 29 WARN (`qa/controle-revision.json`) ; `apercu.png` recopiée. Non commité.

## Reste / pièges (révision 1)
- Photos plafonnées par `largeur_max` (batiment-en-pierre 500 px, combles 200-600 px) : la fiche reste étroite pour
  elles ; seule une meilleure résolution du client y répond.
- Les fiches sont à la limite du FAIL page-pauvre (≥ 100 mots) : ne pas retirer le récit, le résumé des services
  liés ni la liste « Ce que montrent les photos ».
- WARN formulaire-envoi-rempli sur /devis/ (repli des champs facultatifs du socle) à vérifier.

## Fait (révision 2, 24/12/2026)
- JURY-2.md recopié ; REVISION-2.md : 19 corrections faites ou en partie, 6 non faites (C5, C19, C20, C24, C25 ; C7 en partie).
- Emboîtement : volet depuis le bord gauche, précédente effacée si la suivante est plus étroite, snap sur les repos,
  150 vh, même scène collante au téléphone. Fiche : même volet, photos avant le texte, récit `RECITS`.
- `couverture()`, `legende()`, `RECITS` dans `data/chantier.ts` ; listes `.filets` dans base.css.
## Reste
- /zone/ (tuiles, pas de carte faute de données), vides à 768, nom de l'en-tête, pile en réduit.
- Contrôle : 0 FAIL, 27 WARN.

## Fait (révision finale, revue de collection, 24/12/2026)
- 3 corrections faites (REVISION-collection.md) : note interne retirée du récit de batiment-en-pierre ; scène d'accueil à
  4 étapes pleines (photo 600 px laissée à la fiche), galerie des fiches par étapes (photos en hauteur dans leur format,
  deux petites côte à côte) ; code sable/béton/eau = phase de la photo partout (`codePhase`, repères nommés sur
  l'accueil, aplats et liserés des fiches), couleurs retirées des tuiles, services, entreprise, zone (liste à filets).
- `controle-gabarit` : 0 FAIL, 27 WARN (page-pauvre 17, cliche-metier 8, phrases-copiees-accueil 2). Non commité.

## Fait (révision final 2, 24/12/2026)
- JURY-final2.md recopié ; REVISION-final2.md : 25 corrections, 17 faites, 3 en partie (C9, C14, C16), 5 non faites
  (C3, C4, C23, C24 ; C16 deux colonnes et éclaircissement). F0 horaires : seuls les jours publiés, plus de statut.
- `components/SuitePhases.astro` (photos par phase sur leurs aplats) en tête des services, sur /entreprise/ et /zone/ ;
  fiche : photo bornée (`--h-photo`), barre vignettes + commandes, légende en texte simple, une vignette par photo.
- transformation-02 retirée de la série (site.ts) en attendant la réponse du client.
- `controle-gabarit` : 0 FAIL, 27 WARN (`qa/controle-revision.json`) ; `apercu.png` recopiée. Non commité.
## Reste
- Liseré de la photo voisine aux repos 2/4 et 3/4 de l'accueil (à mesurer), « 4 étapes » / « 1/5 », nom de l'en-tête à 390.

## Fait (révision final 3, 25/12/2026)
- JURY-final3.md recopié ; REVISION-final3.md : 26 corrections, 19 faites, 3 en partie (C7, C13 ; C24/C25 partielles), 4 non faites (C5, C14, C18, C22), C26 vérifiée.
- `libellePhase`/`codePhase` lisent la `phase` d'actifs.json ; `SuitePhases` = une seule réalisation nommée (`suiteDe`) ;
  `SERIES` + avant/après à curseur sur la grange ; emboîtement en case 2/1 pleine largeur, volet montant ; ouverture neuf-01 ;
  photos des services ; schéma de zone ; vignettes « Sur nos chantiers ».
- `controle-gabarit` : 0 FAIL, 28 WARN (`qa/controle-revision.json`) ; `apercu.png` recopiée. Non commité.
## Reste
- Filtre « Extérieur » (catégorie dérivée des services), nom de l'en-tête sur une ligne à 390, formulaire du devis à 1440, métiers groupés.
