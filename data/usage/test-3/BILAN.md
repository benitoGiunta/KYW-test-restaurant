# Bilan de la campagne test-3 (lot 6, 30 restaurants avec site)

Session mère `session_01CZvTL6uswtJDjQGPd3Wex5`. Développement A7 (Opus 5.5, workflow), correction A5 puis **A5.1** à partir du 30/11 22:35 UTC (Haiku 5.5). Mode figé, `parallele_max` 4.

- **Premier passage** : 27/11 07:46 → 12:25 UTC. 4 restaurants publiés et 4 développements coupés par la limite de 5 h (voir l'historique).
- **Reprise** décidée par le porteur le 30/11 à 16:57 UTC. Il a fixé un plafond de 0,50 de limite hebdomadaire, réduit le périmètre au 16e restaurant à 21:10, puis annulé cette réduction à 21:40 (« toute la file jusqu'à 50 % hebdo »).
- **Clôture** : 01/12 vers 05:05 UTC.
- **Résultat** : 23 restaurants publiés sur 30 (69 sites). Les 7 derniers ne sont pas lancés, à cause du plafond hebdomadaire.

## Restaurants

| # | Restaurant | État | Dév. | Corr. | Début → fin (UTC) | Publication |
| --- | --- | --- | --- | --- | --- | --- |
| 01 | bienvenue-chez-vous | publié | 17,87 $ | 1,08 $ | 11-27 07:46 → 11-27 09:10 | 86e6d42c |
| 02 | ne5t | publié | 19,96 $ | 0,66 $ | 11-27 07:46 → 11-27 09:34 | de4294ad |
| 03 | mon-epi | publié | 19,17 $ | 0,72 $ | 11-27 07:46 → 11-27 09:23 | 8fdc77d4 |
| 04 | bergerie-lives | publié | 18,58 $ | 0,87 $ | 11-27 07:46 → 11-27 09:23 | d92510d2 |
| 05 | novobel | publié | 23,60 $ | 0,75 $ | 11-27 09:10 → 11-30 17:23 | e9ab5643 |
| 06 | oh-la-vache | publié | 23,75 $ | 0,61 $ | 11-27 09:24 → 11-30 17:53 | fcbd07cf |
| 07 | dumont-bouge | publié | 22,22 $ | 0,65 $ | 11-27 09:24 → 11-30 17:37 | 47119afa |
| 08 | bayti | publié | 24,03 $ | 0,65 $ | 11-27 09:34 → 11-30 18:13 | 9244a32d |
| 09 | loco-lunch | publié | 24,04 $ | 0,68 $ | 11-30 17:23 → 11-30 20:45 | 9e53e736 |
| 10 | cote-meuse | publié | 22,35 $ | 0,80 $ | 11-30 17:38 → 11-30 20:38 | 5cf2cd46 |
| 11 | oh-happy-food | publié | 20,90 $ | 0,85 $ | 11-30 17:54 → 11-30 20:41 | 1c0032ac |
| 12 | parfums-d-asie | publié | 19,38 $ | 0,51 $ | 11-30 18:13 → 11-30 20:49 | a7f0ce18 |
| 13 | pizzeria-de-boninne | publié | 18,57 $ | 0,89 $ | 11-30 20:39 → 11-30 22:07 | 0254f101 |
| 14 | coulisses-de-namur | publié | 18,67 $ | 0,79 $ | 11-30 20:41 → 11-30 22:12 | ff5ac5e9 (session mère) |
| 15 | royal-snail | publié | 19,05 $ | 0,86 $ | 11-30 20:46 → 11-30 22:39 | ff5ac5e9 (session mère) |
| 16 | kolanta | publié | 19,82 $ | 0,52 $ | 11-30 20:49 → 11-30 22:16 | ff5ac5e9 (session mère) |
| 17 | brasserie-francois | publié | 20,10 $ | 0,93 $ | 11-30 22:08 → 12-01 01:41 | 23983400 |
| 18 | napoli-jambes | publié | 20,81 $ | 0,82 $ | 11-30 22:12 → 12-01 02:02 | a839221e |
| 19 | terrasses-du-prince | publié | 22,07 $ | 0,87 $ | 11-30 22:17 → 12-01 01:58 | 256d1c86 |
| 20 | la-chine-namur | publié | 22,05 $ | 0,45 $ | 12-01 01:16 → 12-01 02:49 | 3ce8d9b9 |
| 21 | chez-rouge | publié | 21,00 $ | 0,61 $ | 12-01 01:41 → 12-01 03:16 | e1379ea6 |
| 22 | pizzeria-roma | publié | 20,90 $ | 0,62 $ | 12-01 01:58 → 12-01 03:42 | 488c03a5 |
| 23 | yummy-ramen | publié | 19,33 $ | 0,88 $ | 12-01 03:29 → 12-01 04:50 | 4cd73b30 |
| 24 | toque-chez-vous | non lancé | | | | |
| 25 | six-boulettes | non lancé | | | | |
| 26 | pho-bo | non lancé | | | | |
| 27 | yang-guo-fu | non lancé | | | | |
| 28 | la-toque-noire | non lancé | | | | |
| 29 | o-poke | non lancé | | | | |
| 30 | brasserie-entre-nous | non lancé | | | | |


Coûts = `usage.cost_usd` de `get_session`. Une ligne de développement additionne toutes ses sessions : pour novobel, oh-la-vache, dumont-bouge et bayti, la session coupée le 27/11 et la reprise du 30/11.
- **23 restaurants publiés** : 495,26 $ (développement 478,19 $, correction 17,07 $), soit **21,53 $ par restaurant et 7,18 $ par site**. En moyenne, 20,79 $ de développement et 0,74 $ de correction.
- **Session mère** : 60,24 $ pour tout le pilotage (27/11 et 30/11 → 01/12, purge comprise).
- **Total de la campagne : 555,50 $.**

## Utilisation
- **Hebdomadaire** :
  - 27/11 : 0,59 → 0,71, avant la réinitialisation du 27/11 à 11:00 ;
  - reprise : 0,03 le 30/11 à 16:57 → **0,47 le 01/12 à 04:49**.
  - On mesure environ 9,8 $ par point de limite. **Un restaurant ≈ 2,2 % de la limite hebdomadaire** (2 % pour le développement, moins de 0,1 % pour la correction).
- **Règle d'arrêt appliquée** : un nouveau développement ne part que si hebdo + 0,03 < 0,50.
  - yummy-ramen est parti à 0,45.
  - À 0,47, aucun autre lancement n'était possible.
  - J'ai aussi retenu des lancements à 02:02 et 02:42, en comptant ce que les développements en cours allaient encore consommer.
- **Fenêtre de 5 h** :
  - épuisée deux fois pendant la reprise (19:20-19:56 et ~23:15-23:20 UTC) ;
  - 4 développements coupés la première fois, 3 la seconde (brasserie-francois, napoli-jambes, terrasses-du-prince) ;
  - tous repris avec `resumeFromRunId` après la réinitialisation, par un message de la session mère et sans aucune perte (tâche horaire plus `send_later` à la réinitialisation, car `create_trigger` est refusé aux filles).

## Changement de version pendant la campagne : correction A5.1 (30/11, décision du porteur)
- **Constat** : mail Vercel, stockage à 75 % des 10 Go. 14 déploiements conservés, chacun une copie complète de `dist/` (environ 0,8 Go). La règle du 20/11 limitait le nombre de publications, pas leur cumul.
- **Action** : purge de 13 déploiements via l'API Vercel (jeton injecté par le proxy). Publications suspendues de 22:10 à 22:35.
- **A5.1** : `scripts/publier.sh` complète un clone superficiel, publie, puis lance `scripts/purger-deploiements.sh`, qui garde le déploiement en ligne et ne supprime rien tant que le nouveau déploiement n'est pas READY. Documentée dans VERSIONS.md, 3-correction.md, 5-verification.md, campagnes/README.md, CLAUDE.md et lecons/publication.md (ff5ac5e9).
- **Permission** : le mode auto a refusé `publier.sh` à la correction de royal-snail, car le script était devenu destructeur. Le porteur a autorisé le script dans `.claude/settings.json` (d3c6305d). Toutes les corrections suivantes ont publié et purgé elles-mêmes : 7 sur 7, chacune avec « purge : 1 supprimé ».

## Interventions (`interventions.json`, `etat-mere`)
1. Consigne préventive à chaque développement : `git status` vide avant la mesure, avec commit des fichiers oubliés par le workflow.
2. Consignes ciblées aux corrections, tirées des comptes rendus de développement :
   - défaut F1 transmis (napoli-jambes) ;
   - adresse au siège BCE (terrasses-du-prince, yummy-ramen) ;
   - photos illustratives et avis non sourcés (la-chine-namur, chez-rouge, yummy-ramen) ;
   - `grep « à confirmer »` en plus du scan.
3. Reprise après la limite de 5 h : terrasses-du-prince (01:15), et les 4 développements de 20:16 le 30/11.
4. Suspension des publications (22:10-22:35), puis une publication groupée par la session mère (ff5ac5e9 : coulisses-de-namur, kolanta et royal-snail).
5. Purge Vercel des 13 anciens déploiements, et purge de fin de campagne.

## Anomalies
- **Fichiers laissés hors commit par le workflow A7** : défaut récurrent (napoli-jambes, chez-rouge, pizzeria-roma, brasserie-francois…), corrigé à chaque fois par l'orchestrateur grâce à la consigne préventive. Plusieurs fois, l'agent « publication » du workflow a annulé un rebase ou poussé sur une base périmée.
  - la-chine-namur : la branche a divergé de 10 commits en avance et 47 en retard. L'orchestrateur a fusionné en gardant sa propre version (`merge -X ours`). Vérifié par la session mère : sources et `dist/` des restaurants publiés identiques à `publication`.
  - **À corriger dans le workflow** : l'agent « publication » du développement ne devrait plus pousser.
- **Protection des secrets GitHub** : un jeton Mapbox `pk.*` se trouvait dans les sites actuels de brasserie-francois et pizzeria-roma. Il a été remplacé dans les commits locaux non poussés (`filter-branch`), sans réécriture côté GitHub. Le scraper `site-actuel` devrait neutraliser ces jetons.
- **Sobriété** : 1,0 à 1,3 M de caractères hors `q.sh` par développement (cat, sed). Jusqu'à 58 refus du hook chez les agents (terrasses-du-prince). Le curl de la vérification prescrite est refusé dans `q.sh bash -c`.
- **Corrections** :
  - captures après correction souvent partielles ;
  - la-chine-namur trop rapide (agents de 14 à 27 s), avec un compte rendu envoyé avant la fin d'un agent ;
  - comptes rendus qui annoncent « à confirmer » en ligne quand Vercel sert encore l'ancien déploiement (yummy-ramen, napoli-jambes, chez-rouge) ;
  - le scan brouillon ne voit pas les formulations « (année à confirmer) » ou « photo … à confirmer ».
- **« à confirmer » encore en ligne** : parfums-d-asie/legacy (contrôle final). La Super-orchestratrice a aussi signalé coulisses-de-namur portfolio et legacy, ainsi que le millésime du menu des fêtes de terrasses-du-prince portfolio. Pas de republication sans décision du porteur.
- **Scan brouillon de fin** : 0 libellé partout, sauf novobel/portfolio (1) et yummy-ramen/portfolio (4 légendes « Illustration » voulues).
- **Établissements qui ne sont pas des restaurants** : novobel (rénovation), oh-happy-food (animatrice culinaire), mon-epi (boulangerie), bergerie-lives (maison d'hôtes), ne5t (hôtel-spa), royal-snail (hôtel).
- **Adresses et coordonnées à vérifier** : ne5t, kolanta, royal-snail, terrasses-du-prince (siège BCE ; restaurant au 95 avenue des Combattants, Gembloux), yummy-ramen (siège BCE à Dinant ; Rue de Bruxelles 26, Namur).
- **Fichiers ETAT obsolètes** : `sites/ETAT-dumont-bouge.md` et `sites/ETAT-bayti.md`. Plusieurs sessions filles ont aussi laissé des stashes « autostash » et une branche `sauvegarde-la-chine-local` dans leur conteneur, sans effet sur le dépôt.

## Contrôle final (01/12 ~05:00 UTC)
69 sites (23 × 3) : HTTP 200, pied de page KYW, `noindex` et mention « données illustratives » partout. 0 « à confirmer », sauf parfums-d-asie/legacy (1).

## Fichiers de mesure manquants
- Aucun `dev-*` ni `corr-*` manquant n'a été signalé par les sessions.
- Relevés incomplets : la-chine-namur correction (hebdo non lisible) ; yummy-ramen et chez-rouge correction (hebdo de début non relevé) ; corr-phases royal-snail (1 marqueur sur 3).
- Coûts relevés par `get_session` à la fin de chaque session ; quelques-uns quelques minutes avant la fin effective.

## Stockage
- **Début de la reprise** : 14 déploiements READY, 75 % des 10 Go (mail Vercel).
- **Après la purge du 30/11** : 1 déploiement.
- **Fin** : 1 déploiement READY (`dpl_DC3t3SwuJv5z1SL3uiBmDWYopMxo`, 4cd73b30). `dist/` pèse 814 Mo pour 11 639 fichiers, soit ≈ 8 % des 10 Go.
- **Publications de la campagne** : 21 distinctes (20 par les corrections, plus une groupée par la session mère pour 3 restaurants). La publication finale du lot n'a pas eu lieu, puisque `dist/` était identique à `publication` (« rien à publier »). Purge de fin de campagne : 1 ancien déploiement supprimé.

## Reste à faire
- 7 restaurants non lancés : toque-chez-vous, six-boulettes, pho-bo, yang-guo-fu, la-toque-noire, o-poke, brasserie-entre-nous. Estimation : 7 × 21,5 ≈ 150 $, soit ≈ 15 % d'une limite hebdomadaire, en 2 fenêtres de 5 h à 4 en parallèle.
- Décisions du porteur :
  - « à confirmer » restants (parfums-d-asie, coulisses-de-namur, terrasses-du-prince) ;
  - établissements qui ne sont pas des restaurants ;
  - adresses contestées.

## Suite du 01/12 : restaurants 24 et 25 (décision du porteur, « continuer progressivement »)
- Lancés à 11:57 UTC (hebdo 0,48), seuil d'arrêt des sessions relevé à 0,56 pour qu'ils aillent au bout.
- **toque-chez-vous** : publié par sa correction (3e03f1df). Coût : développement 21,37 $, correction 0,73 $. Ce n'est pas un restaurant : chef à domicile et traiteur (Quentin Dupont, Spontin). À trancher : « La Salle sur Demande » est gardée sur portfolio et legacy, retirée sur awwwards.
- **six-boulettes** : publié par sa correction (e13c9ab3, purge : 1 supprimé). Coût : développement 21,22 $, correction 0,48 $. À vérifier : origine des visuels du portfolio (retouchés ou générés).
- **Contrôle en ligne** des 6 sites : HTTP 200, footer, `noindex`, mention, 0 « à confirmer ».
- **Hebdomadaire** : 0,48 → 0,54, soit environ 0,03 par restaurant ce jour-là (≈ 7 $ par point, contre 9,8 $ la veille).
- **Total publié** : 25 restaurants sur 30. Restent pho-bo, yang-guo-fu, la-toque-noire, o-poke, brasserie-entre-nous.

## Suite du 01/12 soir : restaurants 26 à 30 (plafond du porteur 0,70, relevé à 0,75 à 22:08)
- 20:33 : hebdo 0,59, et non 0,54 (le compte a servi ailleurs entre-temps). pho-bo, yang-guo-fu et la-toque-noire lancés ; o-poke lancé puis annulé aussitôt (0,75 $) pour rester sous 0,70.
- Publiés par leur correction :

| Restaurant | Développement | Correction | Publication | À noter |
| --- | --- | --- | --- | --- |
| pho-bo | 20,19 $ | 0,55 $ | 010100e0 | Rebase manuel par l'orchestrateur après l'abandon de l'agent de publication. Vérifié sans dégât. |
| la-toque-noire | 20,05 $ | 0,53 $ | (publié) | Horaires du midi seulement dans les annuaires ; données d'exemple de la legacy à vérifier. |
| yang-guo-fu | ≈ 17,9 $ (relevé partiel) | 0,54 $ | 20839ef4 | Écart de téléphone et horaires du dimanche non vérifiés par la correction. |

- Hebdo : 0,59 → 0,66 pour les 3, soit ≈ 0,023 par restaurant.
- Contrôle en ligne à 22:33 : 9 sites en HTTP 200, footer, `noindex`, mention, 0 « à confirmer ».
- Vercel : 3 publications rapprochées. Les corrections n'ont rien pu purger, car le nouveau déploiement n'était pas encore READY. La session mère a purgé à 22:33 : 3 anciens supprimés, 1 seul déploiement conservé.
- 22:08 : plafond relevé à 0,75. o-poke et brasserie-entre-nous lancés (hebdo 0,66).

## Fin du lot : 29 et 30, totaux (02/12 ~00:05 UTC)
- **o-poke** (relancé à 22:08) :
  - publié par sa correction (358a0685) ; développement 18,06 $, correction 1,04 $ ;
  - bandeau Takeaway remplacé par une photo libre en portfolio et legacy ; **awwwards le garde** (crédité, libellé illustratif) : à trancher.
- **brasserie-entre-nous** :
  - publié par sa correction (42fed5c4) ; développement 20,29 $, correction 0,75 $ ;
  - prix des tagliatelles retiré ; à vérifier : entrecôte 23 €, penne 18,50 €, horaires, adresse (Carmes ou Inquiétude) ;
  - l'agent de publication du développement a écrasé le fichier de leçons proposées, restauré par l'orchestrateur.
- **Contrôle final des 90 sites (30 × 3)** :
  - HTTP 200, footer, `noindex` et mention partout ; 0 « à confirmer », sauf **parfums-d-asie/legacy (1)**.
  - Scan brouillon : seuls des libellés voulus restent (légendes « Illustration », crédits photo) sur yummy-ramen, o-poke et novobel (404).
- **Vercel** : purge finale, 1 seul déploiement (dpl_4dPs1pvg9vtkFSnZVXK1z5Pp9TtK, 358a0685) ; `dist/` ≈ 860 Mo, ≈ 8,5 % des 10 Go.
- **Totaux du lot (30 restaurants, 90 sites)**, coûts `get_session`, avec les sessions coupées et reprises :
  - développement 617,25 $ et correction 21,69 $, soit **638,94 $, 21,30 $ par restaurant** ;
  - o-poke annulé à 20:33 : 0,75 $ ; session mère : 84,95 $ ;
  - **total de la campagne ≈ 724,64 $**.
- **Hebdomadaire** : 0,48 le 01/12 à 11:56 → 0,72 le 02/12 à 00:03 pour les 7 derniers restaurants, avec d'autres usages du compte entre 14:26 et 20:20. Réinitialisation le 04/12 à 11:00 UTC.
