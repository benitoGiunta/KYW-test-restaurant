# Bilan · campagne avocats-1 (lot 10, agents avocat v1)

Run KYN 17 (dev + debug), collecte run 16. Du 23/12/2026 21:26 UTC au 24/12/2026 13:45 UTC.
Orchestratrice : session_01CZvTLAByR43rpcX5yRTBB6. Mesures en base : saisie KYN 080.

## Résultat

- **15 cabinets × 3 variantes = 45 sites** développés (agents avocat v1) et corrigés (identifier-rectifier-site-avocat-v1), commités avec `dist/` sur la branche de travail.
- **Retirés hors métier (4)** : be-the-boss, fja (Fédération des Jeunes Agriculteurs wallons), business-assistance, caroline-pire (plus avocate depuis 2022).
- **Publication : en attente.** `scripts/publier.sh` est refusé par le classifieur du mode auto ; il faut l'approbation de Benito. Aucun site avocat n'est en ligne.

| Cabinet | Problèmes trouvés (P/A/L) | Déontologie |
|---|---|---|
| avocat-lothe | 0/1/3 | 0 |
| avocat-boudry | 2/0/2 | 0 |
| avocats-svs | 7/1/2 | 0 |
| humblet-avocats | 5/4/2 | 1 |
| paermentier-avocate | 0/4/1 | 0 |
| citalex-avocat | 2/0/2 | 1 |
| avocats-heger | 4/3/4 | 1 |
| themis-ambre | 1/1/3 | 0 |
| avocat-brion | 0/4/1 | 0 |
| avocat-buy | 4/3/10 | 4 |
| bds-avocats | 3/3/5 | 1 |
| englebert-law | 2/2/4 | 3 |
| rive-avocats | 1/2/2 | 2 |
| yves-printz | 3/3/0 | 0 |
| evrard-avocat | 3/4/6 | 2 |
| **Total** | **119** (95 corrigés comptés, avocat-buy non compté) | **15** |

## Défauts récurrents (entrée de la revue v2)

1. Lien du code de déontologie : `https://avocats.be/deontologie` (la page `/fr/deontologie` est en 404, l'accueil ne suffit pas).
2. Textes qui parlent de la maquette ou du « site actuel » dans le contenu.
3. Formulaire « pas encore relié » ou placeholders fictifs.
4. Tarifs isolés de leurs conditions (indexation, HTVA, date, honoraire de résultat seulement complémentaire, C. jud. 446ter).
5. Photos de banque d'images, tierces personnes reconnaissables, crédits photo non sourcés.
6. Questions adressées à des personnes en difficulté (« Vous traversez un divorce ? »).
7. Attributions avocat ↔ matière déduites, sans source.
8. Identité à arbitrer entre la base KYN, la BCE et le site (voir ci-dessous).

## À vérifier avant envoi (par cabinet)

Détail dans `<slug>/corr-resume.json` (`a_verifier`). Principaux : identité — themis-ambre (Coline Blanquart absente du site), englebert-law (Élodie De Backer), rive-avocats (Rosalie Dognies), bds-avocats (BDS – Avocats BCE 0446.030.249 contre Damien Philippot BCE 0765.526.176), evrard-avocat (SRL 1026.794.983 contre numéro de personne physique), citalex-avocat (0740 contre 0470.510.173), avocat-brion (adresse BCE contre site), avocat-lothe (téléphone site ≠ BCE, laissé vide).

## Coût et durée

- Développement en sessions filles (3 cabinets) : 26,25 $, 27,16 $, 23,69 $, soit **25,70 $ par cabinet**.
- Les 12 autres développements et les 15 corrections ont tourné en sous-agents de la session mère (consigne : pas de sessions filles). Coût de la session mère au 24/12 13:45 UTC : 333,88 $, création des agents v1, pilotage, début de la revue v2 et collecte du lot 11 compris : non séparable par phase.
- Durées cumulées : développement 35,4 h, correction 7,1 h. Durée réelle : 16 h 20 (3 cabinets en parallèle), avec 3 coupures par la limite de 5 h (≈ 22:30, 07:00, 11:00) reprises par `resumeFromRunId`.
- Limite hebdomadaire : 0,71 au début, remise à zéro pendant le run : part non mesurable.
- Stockage Vercel : 1 déploiement READY au début ; aucune publication pendant le lot.

## Incidents

- `scripts/publier.sh` et `git restore` refusés par le classifieur (actions jugées destructives) ; index principal en conflit sur deux fichiers d'une autre session (`agents/lecons/portfolio-critique-directions.md`, `portfolio-directions.md`, autostash d'un agent de publication) : commits faits depuis un worktree propre.
- Redémarrage du conteneur vers 08:30 UTC : comptes de corrections d'avocat-buy perdus (fichiers sur disque intacts).
- Leçons proposées : `lecons-proposees/<slug>.md` (15 fichiers), à intégrer par la revue v2.
