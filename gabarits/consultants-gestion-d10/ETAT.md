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
