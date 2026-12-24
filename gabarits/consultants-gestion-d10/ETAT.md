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

## Reste
- Phase 2 (art direction) : tracés d'encre à affiner (irrégularité, placement), état « 50 % section annotée »
  (soulignés présents, pas encore de flèche vers la note dans les sections 1 à 5 : le cahier cite « souligné et
  flèche vers sa note » pour la section 3), annexe (le « 28 » entouré et la flèche du « 23 »), hover et focus.
  M0 : aucune animation.
- Pages intérieures (06b), puis QA : 768, 1024 et 1280 non regardés, menu et formulaires non essayés à la main,
  `apercu.png`, `FICHE.md`, `RAPPORT.md`.

## Pièges
- h1 doit rester le plus grand texte : aucun chiffre au-dessus de `--t-chiffre`.
- Flèche : `.fleche` en flex à côté de l'élément (trait étiré en `non-scaling-stroke`, pointe séparée) ; au-dessous
  de 900 px elle est masquée et remplacée par `Renvoi` (sauf `Fleche bas` au premier écran).
- Captures pleine page : faire défiler avant la prise, sinon les vignettes en chargement différé manquent.
- Comptes par type (15, 5, 4, 3, 1, total 28) calculés au build : à justifier dans `FICHE.md`. « 23 » (FUSACQ) est un
  autre chiffre, toujours avec son libellé complet et « chiffre déclaré par le cabinet ».
