# Bilan · campagne avocats-3 (lot 12, agents avocat v3)

Run KYN 21 (dev + debug), collecte run 20. Du 24/12/2026 22:38 UTC au 25/12/2026 13:30 UTC.
Orchestratrice : session_01CZvTLAByR43rpcX5yRTBB6. Mesures en base : saisie KYN 087.

## Résultat

- **7 cabinets × 3 variantes = 21 sites** développés (agents avocat v3) et corrigés (identifier-rectifier-site-avocat-v3), commités avec `dist/`.
- 20 entreprises → 7 sites : retirés hors métier La Boutique de Gestion, FormaProjet, NOTAVISIT, Droits quotidiens (2 BCE) et dethier-confidentielles (médiatrices agréées, non avocates, constaté à la recherche) ; proesavo.com déjà produit au lot 11 ; sites partagés : bouvier.be, stubla.law, derenne.law, helius-avocats.be ; huet-duvivier : seul avocatshd.be est le site du cabinet (avocat-namur.be = service tiers).
- Pied KYW à 17 px par le paquet commun (décision de Benito du 25/12) et par la surcharge v3 (identique).
- **Publication : à faire** avec la reconstruction des lots 1 et 2 (branche `claude/avocats-publication`), sous l'accord de Benito.

| Cabinet | Problèmes trouvés (P/A/L) | Déontologie |
|---|---|---|
| bouvier-avocats | 1/4/1 | 0 |
| helius-avocats | 0/2/1 | 0 |
| derenne-associes | 3/2/2 | 1 |
| stubla | 1/1/2 | 1 |
| huet-duvivier | 1/1/1 | 2 |
| lydie-potelle | 1/0/1 | 1 |
| strepenne-avocat | 0/3/1 | 0 |
| **Total** | **29** (28 corrigés) | **5** |

**Trois versions comparées** (problèmes en correction, par cabinet) : v1 (lot 1) 7,9 dont 1,0 déontologique ; v2 (lot 11) 5,2 dont 0,3 ; v3 (lot 12) **4,1** dont 0,7. La v3 baisse encore le total ; les 5 manquements restants sont de nature nouvelle (promesse reprise d'une page source, statuette de Thémis sur une photo, matière attribuée par la seule méta description, libellé du barreau, responsabilité médicale), tous corrigés.

## Points d'identité à vérifier avant envoi

- **derenne-associes** : statut de Me Michel Derenne (absent de l'annuaire) ; « SNC » sur le site, SRL à la BCE.
- **bouvier-avocats** : Me Henri Lesne « Associé » (en-tête de fiche) ou « Collaborateur » ; Me Lise Roiseux sans fiche à l'annuaire.
- **huet-duvivier** : responsabilité médicale de Me Huet (retirée) ; « collaboratrice » face à son cabinet propre ; contact principal de Me Huet = adresse de Me Duvivier (collecte).
- **lydie-potelle** : aussi collaboratrice de Derenne & Associés (non repris) ; TVA déduite de la BCE.
- **stubla** : « expert agréé » (chèques-entreprises : prestataire sans ces mots).
- **strepenne-avocat** : inscrit au Barreau de Bruxelles (annuaire), site et siège BCE à Namur.
- **helius-avocats** : politique de vie privée de 2024 portant la BCE d'une SRL de 2026.
- Détail : `<slug>/corr-resume.json` (`a_verifier`).

## Coût et durée

- Coût : la session mère est passée de 623,41 $ (24/12 20:45) à 874,38 $ (25/12 13:30), soit 251 $ pour le lot, la revue v3, la fin de la collecte du lot 12 et la reconstruction des lots 1 et 2 compris : majorant d'environ 36 $ par cabinet.
- Durées cumulées : développement 42,4 h et correction 9,4 h, gonflées par les arrêts (limite de 5 h ≈ 01:17 → 03:20, limite hebdomadaire ≈ 03:50 → 11:00 le 25/12) ; reprises par `resumeFromRunId` et `SendMessage` sans perte.

## Incidents et constats

- Limite hebdomadaire atteinte pendant le lot (arrêt de 7 h) ; relance sur demande de Benito.
- `captures-pages.sh` corrigé en v3 (HTTP 200 exigé, port 9600-9999) : aucune planche d'erreur au lot 12.
- Les agents de développement ne poussent pas (branche distante en avance) : commits faits par l'orchestratrice depuis un worktree propre.
- Leçons proposées : `lecons-proposees/<slug>.md`.
