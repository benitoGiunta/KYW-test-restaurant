# État · consultants-gestion-d10 « Le rapport de gestion »

## Fait (phase 1, 2026-12-24)
- Copie du socle, `fiche.json` motion M0, Source Serif 4 et Source Sans 3 (un fichier variable chacune), `DESIGN.md`.
- 15 pages écrites : accueil (sommaire, sections 1 à 5, annexes A et B, proposition), /expertises, 8 fiches,
  /etudes-de-cas (cas dépliables sans JS et registre), /cabinet, /contact, /proposition, 404.
- Annotations à l'encre rouge statiques déjà en place : `components/rapport/` (Entoure, Fleche, Note, Renvoi,
  Vignette), styles dans `styles/rapport.css`, textes et comptes dans `data/rapport.ts`.
- Build OK (`dist/gabarits/consultants-gestion-d10/`) ; `controle.json` : 0 FAIL, 9 WARN `page-pauvre` (fiches,
  /expertises ou /proposition sous le seuil : matière non publiée, pas de remplissage). Pas commité.
- h1 80 px à 1440 et 32 px à 390 ; chiffres d'annexe 72 / 28 px ; entourage et flèche du sommaire visibles au
  premier écran à 1440×900 et 390×844.

## Fait (phase 2, 2026-12-24)
- Encre retravaillée (détail dans `DESIGN.md`, section Phase 2) : entourage à la main incliné, deux tracés
  (`Entoure trace="mot|chiffre"`), souligné en un trait étiré, `mix-blend-mode: multiply`.
- 50 % : section 3 annotée (`.section--annotee`) : souligné en fin de ligne (`<br class="saut">` ≥ 900 px), note 4
  descendue à sa hauteur et flèche par ancrage CSS (`Fleche ancree`) ; repli sans ancrage ou < 900 px : renvoi 4.
- 100 % : ligne de total de l'annexe A (filet simple / filet double, 28 entouré en tracé chiffre), flèche du 23.
- États : survol = souligné rouge à la main (sommaire, titres de section, transactions, renvois, pied), focus rouge
  3 px (`--focus-clair`) ; renvois de fin de section soulignés en noir au repos (accessoire rouge retiré).
- En-tête sur le kraft (grain) ; 404 : entourage décalé (`h1 .entoure`). M0 : aucun mouvement, décision écrite.
- Vérifié par captures ciblées 1440, 1024 et 390 (0 erreur de page) ; build OK. `controle.json` (15 pages) : 0 FAIL,
  11 WARN : 9 `page-pauvre` (phase 1, inchangés) et 2 `contraste` sur /expertises/evaluation et /reporting
  (« – nos valeurs humaines… » de la note 2) : artefact de mesure, la ligne passe à moitié sous l'en-tête collant
  kraft au moment de la capture (fond dominant kraft) ; sur le feuillet le texte est à 6,4:1. À justifier en QA.

## Fait (06b pages intérieures, 2026-12-24)
- Fiches /expertises/[id] : chapeau = ligne de sommaire (`lignes`, absente de l'accueil) au lieu du résumé copié ;
  transactions : « Le dossier, en quatre temps » (titres méthode 2 à 5, texte rédigé par type dans
  `rapport.ts` → `tempsDossier`, étapes publiées du déroulé en étiquettes) et « Les sections de conseil que le dossier
  mobilise » ; conseil : « Le champ de la section » (résumé découpé en rubriques, `champ`) et « Où cette section
  revient » (renvois vers les étapes du déroulé des transactions, `appuis`, filtrés si l'étape n'existe pas).
  Notes de marge : publications du cabinet rattachées (`publicationsDe` ; titre cité seulement s'il n'est pas à
  l'accueil, sinon sujet reformulé), invests nommés dans les cas (levée : Sambrinvest, Wallonie Entreprendre, Namur
  Invest), atouts sans le premier (déjà à l'accueil). Encadré des transactions : mandat ou conseil ponctuel.
- /expertises : bilan par ligne (opérations au registre, cas publiés), note sur les quatre publications.
- /proposition : section « Les sujets de la demande, section par section » (sommaire des huit sections).
- 404 : action principale (proposition) + accueil + annexes (cas, cabinet).
- Premier bloc (px, 1440 / 390) : accueil 921/847 ; /expertises 402/340 ; fiche cession 471/417 ; fiche reporting
  494/468 ; /etudes-de-cas 339/249 ; /cabinet 815/1054 ; /contact 420/319 ; /proposition 402/345. 0 erreur de page,
  aucun débord.
- Mots visibles (controle.json, 15 pages, 0 FAIL, 4 WARN page-pauvre) : / 501 · /expertises 332 · cession 533 ·
  acquisition 361 · levée 359 · transmission 365 · conseil stratégique 263 · évaluation 279 · montage 261 ·
  reporting 219 · /etudes-de-cas 1553 · /cabinet 1269 · /contact 208 · /proposition 247 · 404 59. Les 4 WARN sont les
  fiches de conseil peu documentées (le cahier les veut plus courtes, sans remplissage). Les 2 WARN contraste de la
  phase 2 ont disparu (note d'atouts raccourcie). Aucun phrases-copiees-accueil.
- Planches lues (1440/390) : cession, évaluation, proposition, 404 : même famille que l'accueil (feuillet, sections
  filetées, notes rouges), pas le héros.

## Fait (phase 3 QA, essai 1, 2026-12-24)
- Build OK ; captures (600, 0 erreur) ; `qa/controle-build.json` : 0 FAIL, 4 WARN `page-pauvre` (justifiés).
- Corrigé : entourage barrant le texte sur /contact (`Entoure trace="phrase"`).
- `apercu.png`, `FICHE.md`, `RAPPORT.md` écrits. Pas commité.

## Pièges
- La note de la section annotée est en `position: absolute` (≥ 900 px avec ancrage) : si un texte de note s'allonge,
  vérifier qu'elle ne descend pas sous le folio.
- Une seule flèche de section : en ajouter une autre = une autre ancre nommée (les noms `--souligne-annote` et
  `--note-annotee` sont uniques sur la page).
- h1 doit rester le plus grand texte : aucun chiffre au-dessus de `--t-chiffre`.
- Flèche : `.fleche` en flex à côté de l'élément (trait étiré en `non-scaling-stroke`, pointe séparée) ; au-dessous
  de 900 px elle est masquée et remplacée par `Renvoi` (sauf `Fleche bas` au premier écran).
- Captures pleine page : faire défiler avant la prise, sinon les vignettes en chargement différé manquent.
- Comptes par type (15, 5, 4, 3, 1, total 28) calculés au build : à justifier dans `FICHE.md`. « 23 » (FUSACQ) est un
  autre chiffre, toujours avec son libellé complet et « chiffre déclaré par le cabinet ».

## Fait (révision 1 après jury p1, 25/12/2026)
- `JURY-1.md` (verdict calculé A_REVISER 6,65) et `REVISION-1.md` (25 corrections : 23 faites, 1 en partie — durée absente du
  dossier, ajoutée à `a-demander-au-client.md` —, 1 non traitée — liseré kraft sous le pied, voulu).
- Premier écran : h1 96 px, souligné « 28 opérations publiées en 2026 » → flèche (ancrage `--souligne-heros` / `--note-heros`)
  → note 1 avec 28 entouré ; « Sommaire » sans encre. 50 % : note 6 collante avec 15 entouré. Annexe : chiffres 88 px.
- Notes 16 px encre noire, grille 3fr/2fr ; renvois visibles partout ; folio seulement à l'accueil ; encre tracée à
  l'ouverture (CSS, `prefers-reduced-motion: no-preference`) ; survol au stylo étendu.
- /cabinet : note FUSACQ, tableau d'équipe, parcours repliés, portraits 120 px, téléphones normalisés. /proposition : note
  « Aide publique », 4 champs facultatifs repliés par script de page. /etudes-de-cas : registre groupé par type, total.
  Fiches de conseil : « Ce que la section remet », « À réunir », note « Un cas du registre » (`preparer` dans rapport.ts).
- Build OK ; `qa/controle-revision.json` : 0 FAIL, 1 WARN (page-pauvre reporting 267). apercu.png recopié. Pas commité.

## Pièges (révision 1)
- Deux flèches ancrées sur l'accueil : noms d'ancre distincts (`--souligne-annote`/`--note-annotee` en section 3,
  `--souligne-heros`/`--note-heros` au premier écran) ; le souligné du héros est en `nowrap` ≥ 900 px.
- L'encre tracée est une animation au chargement, pas au défilement : une capture pleine page doit montrer les traits posés.

## Fait (révision 2 après jury p2, 25/12/2026)
- `JURY-2.md` (verdict calculé A_REVISER 6,85) et `REVISION-2.md` (20 corrections : 17 faites, 3 F3 non faites et justifiées).
- Menu mobile en feuille numérotée ; FUSACQ une seule fois (annexe A) ; entourages réservés aux chiffres sourcés ; fiches :
  note 1 chiffrée par section, section « Au registre » en grands chiffres, phrases au lieu de notes de construction ;
  reporting : tableau de bord en questions ; /cabinet en une liste dépliable ; accueil : chapeau réécrit, annexe B aux associés.
- Build OK ; `qa/controle-revision.json` : 0 FAIL, 0 WARN. apercu.png recopié. Pas commité.

## Fait (révision finale, revue de collection, 25/12/2026)
- `REVISION-collection.md` : 4 corrections faites (F0 méta-discours : 0 nœud ; titres de /expertises en encre + flèche
  rouge ; « Société » facultative ; section annotée au stylo dans les 8 fiches, soulignés sur /cabinet, /contact,
  /etudes-de-cas, /proposition). Build OK ; `qa/controle-revision.json` : 0 FAIL, 0 WARN ; apercu.png recopié. Pas commité.
- Piège : une seule section `.section--annotee` par page (noms d'ancre uniques) ; numéros des notes des fiches calculés
  dans l'ordre du DOM (`nAction`, `nRep`, `nRecu`, `nTdb`).

## Fait (révision final 2 après jury final, 25/12/2026)
- `JURY-final2.md` (verdict calculé A_REVISER 7,2) et `REVISION-final2.md` (20 corrections : 16 faites, 4 en partie — lien note-texte
  hors note 3 des fiches, enjeu et difficulté des cas absents du dossier, menu sans action ni adresse —).
- Encre posée sans animation (cause du F0 de la flèche section 3) ; appel de note = numéro cerclé, repris par « Note ① » ;
  « Mise en œuvre » en trait de marge (ancre de la flèche) ; feuillet 88 % au bureau ; /cabinet en grille de fiches ; registre des
  fiches en un tableau ; études de cas repliées, fiche opération / rôle / ce que le cabinet a fait / issue / entreprise ;
  tableau de bord du reporting supprimé ; folios retirés.
- Build OK ; `qa/controle-revision.json` : 0 FAIL, 1 WARN page-pauvre. apercu.png non recopié (seule la note 1 du premier écran a
  changé). Pas commité.

## Fait (révision final 3 après jury final 2, 25/12/2026)
- `JURY-final3.md` (verdict calculé A_REVISER 6,95) et `REVISION-final3.md` (22 corrections : 17 faites, 1 faite autrement — encre
  statique, le cahier interdit le tracé animé —, 1 en partie — marge droite des listes basses des fiches —, 3 non faites et justifiées).
- Fiches de conseil : plus de compte d'opérations « qui l'ont demandée » (déroulé type seulement), listes « Ce que vous recevez » /
  « À réunir » supprimées, repère annoté (souligné court, flèche, note) ; tête de fiche en grande composition (chiffre ou mot entouré).
- Études de cas : trois cas ouverts en tête ; annexe A : « 15 + 5 + 4 + 3 + 1 = 28 » à l'encre ; associés en portraits de 220 px ;
  menu avec entretien et adresse ; notes de publication « La demander au cabinet ».
- Build OK ; `qa/controle-revision.json` : 0 FAIL, 3 WARN page-pauvre (conseil stratégique 285, montage 299, reporting 245 : fiches courtes voulues). apercu.png recopié. Pas commité.
- Piège : un souligné en milieu de ligne fait barrer la suite du texte par la flèche ancrée ; toujours un `<br class="saut">` après.
