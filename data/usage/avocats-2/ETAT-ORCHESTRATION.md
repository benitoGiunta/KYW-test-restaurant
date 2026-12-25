# État d'orchestration · campagne avocats-2 (lot 11, agents avocat v2, run 19)

File : arcis-avocats, gilson-avocat, terra-law, goisse-lamal, andre-ghesquiere, boplaw, davreux-avocats, wallaw, proesmans-avocat (3 en parallèle).
Retiré : ucm-namur (hors métier). Déjà produits au lot 10 : avocat-buy, avocats-heger (+ AVOLEX), englebert-law.
Dev : Workflow agents/avocat/v2/workflow-avocat.js (args slug, phase avocats, campagne avocats-2, lecons false) ; reprise resumeFromRunId.
Correction : Agent identifier-rectifier-site-avocat-v2, 3 par cabinet ; commits via scratchpad/outils/commit-wt.sh (index principal en conflit).

## Journal
- 24/12 13:35 : v2 commitée (346587e7c). Dev lancés : arcis-avocats (wf_dac38df2-d29), gilson-avocat (wf_3d1953a1-d60), terra-law (wf_29448749-9de).
  En parallèle : retouche lot 1 (contrôle métier v2 : lien code, Google Fonts, placeholders, notes) par un sous-agent, puis régénérer claude/avocats-publication.
- 24/12 14:55 : gilson-avocat développé (c0fa01ca7 ; prospect Justine Nienhaus retirée : BCE arrêtée 01/10/2026). Dev goisse-lamal lancé (wf_30567aa1-196). Captures gilson en cours, puis correction v2.
- 24/12 15:13 : gilson-avocat corrigé (53b6cdbce) : 3 problèmes mineurs, 0 déontologie (v2 : forte baisse vs lot 1). En attente de publication (branche claude/avocats-publication à compléter en fin de lot). En cours : arcis, terra, goisse (dev).
- 24/12 15:38 : terra-law développé (867de7b91). Dev andre-ghesquiere lancé (wf_87b8e7e9-798). Captures terra en cours, puis correction v2. En cours : arcis, goisse, andre-ghesquiere (dev).
- 24/12 15:50 : arcis-avocats développé (c8c48c256 ; portfolio non publiable en fin de dev : 2 F1, à traiter en correction ; awwwards/legacy : retouches non revues). Dev boplaw lancé (wf_7cf146d7-853). Rebuild portfolio + captures arcis en cours. En cours : goisse, andre-ghesquiere, boplaw (dev) ; terra (correction).
- 24/12 17:25 : limite de 5 h atteinte vers 16:00 (reset 17:20). Repris : goisse-lamal (wf_30567aa1-196), andre-ghesquiere (wf_87b8e7e9-798), boplaw (wf_7cf146d7-853) par resumeFromRunId ; corrections terra portfolio/awwwards relancées (awwwards fini : 3 mineurs, 0 déontologie ; legacy fini : 2 mineurs). Corrections arcis lancées (3 variantes ; portfolio : 2 F1 + 52 défauts de bords).
- 24/12 17:42 : terra-law corrigé (7d11d670e, 7 mineurs). arcis-avocats corrigé (8 problèmes, 5 corrigés, 0 déontologie ; F1 du dev résolus).
- 24/12 18:09 : goisse-lamal développé (daf1e59fd). Dev davreux-avocats lancé (wf_fce516f1-7bd). Captures goisse puis correction.
- 24/12 18:26 : andre-ghesquiere développé (3601ebd00). Dev wallaw lancé (wf_d4ad615d-af9). goisse-lamal corrigé (6 problèmes, 1 déontologie : devise non sourcée retirée). Captures andre-ghesquiere en cours.
- 24/12 18:32 : session portfolio : gabarits avocats d03, d06, d13 et _socle corrigés à la source et publiés (publication a2e70290e). Les sites déjà produits ne sont pas touchés (lot 1 déjà retouché sur les mêmes points). Note : origin/publication a avancé ; publier.sh fusionnera claude/avocats-publication avec elle.
- 24/12 18:37 : andre-ghesquiere corrigé (6 mineurs, 0 déontologie). Lot 1 : claude/avocats-publication fusionnée avec publication a2e70290e (c012afa66), publier.sh toujours refusé.
- 24/12 18:43 : boplaw développé (0c9e914d7 ; photos du site actuel avec noms de clients : versions recadrées seules). Dev proesmans-avocat lancé (wf_dcbea290-8d9, dernier de la file). Captures boplaw puis correction.
- 24/12 18:53 : INCIDENT captures boplaw : pages ERR_CONNECTION_REFUSED (serveur de captures-pages.sh arrêté en cours de route, couverture pourtant « complete ») ; recapturées par les correcteurs. Contrôle des 5 cabinets déjà corrigés : aucune planche d'erreur dupliquée (md5 des d-01). À traiter en v3 : captures-pages.sh doit vérifier le statut HTTP de chaque page (port aléatoire 4500-4899 partagé avec les serveurs des workflows).
- 24/12 18:55 : boplaw corrigé (7 problèmes, 2 déontologie dans legacy : conditions des montants, image de documents non appelée supprimée).
- 24/12 19:27 : davreux-avocats développé (8f5122a1b ; site thales.be = bureau THALES Namur, 5 avocats). Captures puis correction.
- 24/12 19:40 : davreux-avocats corrigé (6 problèmes, 0 déontologie).
- 24/12 19:47 : wallaw développé (cabinet Steinier/Leblanc ; prospect Alix Embrechts présentée comme avocate, lien à vérifier). Captures puis correction.
- 24/12 19:57 : wallaw corrigé (2 problèmes, 0 déontologie).
- 24/12 20:09 : proesmans-avocat développé (dernier de la file). Captures puis correction.
- 24/12 20:21 : proesmans-avocat corrigé (2 mineurs). LOT 11 TERMINÉ (9 cabinets). Collecte lot 12 (run 20, saisie 083) lancée en sous-agent.
- 24/12 22:26 : limite de 5 h (≈20:50 → 22:20) ; revue v3 et collecte lot 12 reprises par SendMessage. Run 19 clos (saisie KYN 085), BILAN (eaed1a569), suivi run 19 mis à jour, compte rendu (b) envoyé. claude/avocats-publication = lots 1 + 2 (b81fa7c64), publier.sh en attente de l'accord de Benito.
- 25/12 11:16 : PUBLIÉ (accord de Benito) : lots 1 et 2, 24 cabinets, publication b81fa7c64 via scripts/publier.sh ; purge : 1 ancien déploiement supprimé, en ligne dpl_69atFPRseSDQZkQxcHgbrNZRLjHy ; vérif en ligne : pied KYW et noindex OK (lothe, arcis, wallaw, evrard).
