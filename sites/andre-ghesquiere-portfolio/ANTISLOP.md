# ANTISLOP · andre-ghesquiere · portfolio (avocat v2, 24/12/2026)

## Mesures Impeccable 4.13.20 sur `dist/andre-ghesquiere/portfolio/`

| | total | slop | quality | défauts distincts |
|---|---|---|---|---|
| Avant | 13 | 13 | 0 | 3 |
| Après | 13 | 13 | 0 | 3 |

## Changements (texte seul)
- `data/site.ts` : « Il est passionné par… » devient « Il s’attache en particulier… » (cliché ; mêmes trois matières, source
  `donnees.json`, bio de Blaise Ghesquiere).
- `avocats.astro` : « Tous deux exercent à Namur. » (redite) devient « Blaise Ghesquiere exerce à Namur depuis 1997,
  Julie André depuis 2001. » (`donnees.json`, `avocat_depuis`).
- `404.astro` : « Revenons à l’accueil. » (redite du bouton) devient « Aucune page ne correspond à cette adresse. »

## UI, mouvement, faux contenu
- Rien à retirer : pas de surtitre, flèche, dégradé de texte, question, avis, chiffre ni formulaire.
- Boucles : `gsap.ticker` sert au défilement Lenis (aucun mouvement de repos) et à un préchargeur qui se retire seul ;
  aucun `repeat: -1`, `wrap` ni `setInterval` ; 0 animation en cours 3 s après le chargement (accueil, matières,
  avocats, contact, à 1440 et 390).

## Signalements gardés
- `overused-font` (Instrument Serif, 7) et `cream-palette` (#efe6dd, 6) : polices et palette déclarées dans DESIGN.md.
- Titres en capitales (mots empilés) et trame de points sur les photos : signature et traitement de la DA.
- Triade « Respect, Écoute, Transparence » : mots de la présentation du cabinet, cœur du concept.
- Pied KYW à 12 px (sous le seuil de 13 px) : composant partagé `packages/kyw-footer`, hors périmètre.

## Contrôles
- Build OK ; contrôle métier sans ALERTE ; pas de débordement horizontal à 390 et 1440 ; aucune erreur de page.
- Captures de l’accueil et de trois pages intérieures : direction artistique inchangée.
- Aucun fait corrigé. Non commité (publication).
