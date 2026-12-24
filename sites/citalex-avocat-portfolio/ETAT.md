# ETAT · citalex-avocat · portfolio (phase 1 sur 3)

## Fait
- Gabarit d06 copié et adapté : `src/data/site.ts` réécrit avec les seuls faits du dossier, 21 pages, build OK (`dist/citalex-avocat/portfolio/`).
- Contrôles statiques : liens internes, noindex, mention maquette, grep déontologie § 9 (restent « garantir le résultat » en négation,
  mots du cabinet ; « Garanties », « Expertise » : intitulés de matières ; « 10 % » : frais publié).

## Reste
- Phase 2 : motion (`src/motion/`, traits au stylo : reporter la réparation des traits troués signalée pour d06 sur les mots longs),
  vérifier l'en-tête, la fiche (erreurs et récapitulatif), le tableau des frais à 320-390 px, portraits en agrafes, CSS mort du gabarit.
- Phase 3 : shoot, audit, axe, clics d'en-tête et pied KYW, `RAPPORT.md`, `pnpm index`, commit et push. `public/og.jpg` à juger.

## Décisions et hypothèses
- Aucun e-mail publié : pas de mailto ; la fiche ne transmet rien. La mise en garde de la déontologie § 4 est reprise mot pour mot.
- TVA omise (numéro du site erroné, taux non précisé). Aide juridique non mentionnée.
- « Pourcentage… fonction du résultat obtenu » repris avec la réserve sur le résultat.
- Matières par avocate : d'après l'annuaire ; pénal et mandats sans attribution.
- Lien déontologie : racine `avocats.be` (adresse exacte du code non vérifiée).
