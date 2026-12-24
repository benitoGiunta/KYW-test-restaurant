# ETAT · evrard-avocat-legacy · phase 1/3 terminée (24/12/2026)

## Fait
- AUDIT.md, comp.md (c2), DESIGN.md, tokens brand, photos WebP.
- Pages : /, infractions/, victimes/, autres-matieres/, contact/, mentions/, 404. Build OK vers dist/evrard-avocat/legacy/.
- Contrôles statiques : noindex et mention KYW sur les 7 pages, aucun tiret long.

## Reste
- Phase 2 : motion (un reveal, états), menu mobile (les liens passent sur une 2e ligne), favicon, reviews, QA navigateur (375 px : panneaux, pied ; 1280x800 : hero), sloplint --render sur le build servi.
- WARN sloplint ouverts : 3 (filet du poteau), 23, F4.
- Phase 3 : RAPPORT.md, Sweep, `pnpm index` (non lancé : fichier partagé), publication par la correction.

## Décisions et hypothèses
- « Titre de spécialiste » repris : publié par le cabinet (déontologie § 3), non recoupé à l'annuaire.
- « Avocat » sans barreau local ; pas de page équipe ; pas d'aide juridique ; pas de montant ; « réponse gratuite en quelques lignes » et « même la veille de l'audience » non repris.
- « Nous » du cabinet gardé (ses mots) ; un seul avocat présenté.
- Mentions : les deux numéros BCE cités (divergence à signaler au cabinet). Lien avocats.be/fr/deontologie à vérifier.
- Skill Hallmark lue partiellement (Floor, flow) par sobriété.
- « Expertise médicale » : terme légitime, faux positif du grep déontologie.
