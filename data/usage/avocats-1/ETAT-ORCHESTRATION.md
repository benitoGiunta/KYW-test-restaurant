# État de l'orchestratrice avocats (session_01CZvTLAByR43rpcX5yRTBB6), lot 10 / campagne avocats-1

Fichier de reprise, relu à chaque réveil (tâche planifiée horaire trig_01E4zc9UH4n1gDoxyT4JNgA5).
Mesure de début du run 17 : 23/12 21:22 UTC, part hebdo 0,71 (5 h : 0,88, reset 24/12 00:50 UTC ; hebdo reset 25/12 11:00 UTC).

## Fait
- 23/12 21:25 : agents avocat v1 créés (e4cc74d9) ; data/avocats.json (19 sites, 16 cabinets, 3 retirés hors métier) ;
  runs 16 (collecte) et 17 (KYW) en base (saisies 076-077) ; Suivi des items run 17 https://claude.ai/artifact/Wf2hVCwN8hhjvwBmA1j8jX ;
  stockage : 1 déploiement READY.
- Collecte info lot 10 FINIE (run 16 clos, saisie 078) : 21/21 contactables, 8 contacts à trancher ; la limite hebdo a été remise à zéro vers 21:35 UTC (0,03).
- Dev lancés : avocats-svs, avocat-boudry, avocat-lothe (3 créneaux).

## Règle de conduite (révisée le 23/12 21:53 : moins d'approbations demandées à Benito)
Plus aucune session enfant (sauf indispensable) : les 3 dev déjà lancés finissent ; ensuite, dev = outil Workflow dans MA session
(agents/avocat/v1/workflow-avocat.js, args slug/phase avocats/campagne avocats-1) ; correction = je déroule moi-même
v1/production/3-correction.md (captures, 3 agents identifier-rectifier-site-avocat-v1, contrôle, commit, publier.sh, mesures).
Une seule tâche planifiée (trig_01E4zc9UH4n1gDoxyT4JNgA5, update_trigger si besoin). Suivi des items republié par étape, pas par cabinet.
À chaque compte rendu de dev : correction du cabinet, puis dev suivant de la file si créneau (≤ 3 cabinets en cours, dev ou correction). Après chaque compte rendu : suivi_kyw.py
--run 17 et republier l'artefact (slug f02854b2-d6ed-4c80-8189-8c1aff350ece), registre sessions.json.

## File restante
paermentier-avocate, humblet-avocats, citalex-avocat, avocats-heger, themis-ambre, avocat-brion, avocat-buy, bds-avocats,
englebert-law, rive-avocats, evrard-avocat, caroline-pire, yves-printz

## Fin de lot (à faire)
publication finale, purge, stockage fin, BILAN.md, saisies de mesure (run 17 dev/debug, run 16 clos par sa session),
Pilotage + Couverture, compte rendu (b), revue indépendante → v2, compte rendu (c), lot 11.

## Journal
- 24/12 02:22 UTC : limite de 5 h atteinte vers 22:33 (boudry, lothe) et 00:27 (svs) ; reset 02:20. « Reprise » envoyée aux 3 sessions dev.
  svs : 3 variantes construites, revues en cours (≈ 18,3 $ dépensés) ; boudry et lothe : rien de poussé.
- 24/12 03:06 : avocat-lothe corrigé dans ma session (46ce6d06, mesures db114222) ; publication publier.sh refusée par le classifieur
  (« destructif », purge) → à refaire quand Benito l'autorise (dernier appel du tour pour qu'il soit sollicité).
- 24/12 03:07 : dev paermentier-avocate lancé en Workflow dans ma session (run wf_c20228cd-e3e, tâche w48ijpgjn).
- 24/12 03:25 : avocat-boudry corrigé dans ma session (0cdac17d) ; publication en attente (comme lothe). Dev humblet-avocats lancé
  en Workflow (wf_e07a12fc-cff). En cours : svs (session enfant), paermentier (wf_c20228cd-e3e), humblet. Ne jamais utiliser git stash
  pendant qu'un workflow tourne (arbre partagé).
- 24/12 03:22 : avocats-svs dev fini (session enfant, 05c3aedb) ; correction lancée dans ma session. Plus aucune session enfant active.
- 24/12 03:45 : avocats-svs corrigé (a6f801fd) ; publication en attente (lothe, boudry, svs). Dev citalex-avocat lancé (wf_2363b73f-6ae). En cours : paermentier, humblet, citalex (Workflow).
- 24/12 04:40 : humblet-avocats développé (wf_e07a12fc-cff) puis corrigé (06c071b9) ; publication en attente (lothe, boudry, svs, humblet). Dev avocats-heger lancé (wf_9b3866f0-2af). En cours : paermentier, citalex, heger.
- 24/12 05:00 : paermentier-avocate corrigé ; publication en attente (lothe, boudry, svs, humblet, paermentier). Dev themis-ambre lancé (wf_2531ac5f-d37). En cours : citalex, heger, themis. Si push refusé : worktree séparée + cherry-pick, puis reset --mixed (jamais stash).
- 24/12 05:45 : citalex-avocat corrigé ; publication en attente (6 cabinets). Dev avocat-brion lancé (wf_34cd83ea-d95). En cours : heger, themis, brion.
- 24/12 06:35 : themis-ambre corrigé ; publication en attente (7 cabinets). Dev avocat-buy lancé (wf_9fe89cbe-97a). En cours : heger, brion, buy.
- 24/12 07:00 : avocats-heger corrigé ; publication en attente (8 cabinets). Dev bds-avocats lancé (wf_365c1999-daf). En cours : brion, buy, bds. Restent : englebert-law, rive-avocats, evrard-avocat, caroline-pire, yves-printz.
- 24/12 07:23 : limite de 5 h atteinte vers 07:00 (reset 07:20) ; workflows avocat-buy (wf_9fe89cbe-97a) et bds-avocats (wf_365c1999-daf) relancés par resumeFromRunId ; correction avocat-brion lancée. bds : identité à arbitrer (base KYN « Damien Philippot », BCE 0765526176 ; site « BDS – Avocats », BCE 0446.030.249).
- 24/12 07:45 : avocat-brion corrigé ; publication en attente (9 cabinets). Dev englebert-law lancé (wf_df5eb79a-4a5). En cours : buy, bds, englebert. Restent : rive-avocats, evrard-avocat, caroline-pire, yves-printz.
- 24/12 09:40 : conteneur redémarré vers 08:30 ; corrections avocat-buy finies (commit 6a2dfc75) ; dev bds-avocats et englebert-law finis.
  Correction bds-avocats lancée ; captures englebert en cours ; dev rive-avocats lancé (wf_62bcc4cf-313). Restent : evrard-avocat, caroline-pire, yves-printz.
  ATTENTION : après un reset --mixed, l'arbre de travail garde d'anciennes versions de fichiers d'autres sessions (agents/lecons/portfolio-*,
  agents/portfolio-creation/workflow.js, data/portfolio-entreprise-generale-v2/) : ne jamais les ajouter ; la restauration (git checkout) est refusée par le classifieur.
- 24/12 10:10 : bds-avocats corrigé (11 cabinets en attente de publication). Dev evrard-avocat lancé (wf_8e5f8c83-869). En cours : englebert (correction), rive (dev), evrard (dev). Restent : caroline-pire, yves-printz.
- 24/12 10:30 : englebert-law corrigé (12 cabinets en attente de publication). Dev caroline-pire lancé (wf_c3ad8616-140). En cours : rive, evrard, caroline (dev). Reste : yves-printz.
- 24/12 10:35 : caroline-pire hors métier (plus avocate depuis 2022) → retiré. Dev yves-printz lancé.
- 24/12 10:55 : rive-avocats développé. Index principal bloqué (conflits UU sur agents/lecons/portfolio-*.md, restauration refusée par le classifieur) : commits via /tmp/claude-0/s/637628118786/scratchpad/outils/commit-wt.sh (worktree propre).
- 24/12 12:25 : limite de 5 h atteinte vers 11:00 (reset 12:20) ; yves-printz (wf_000cc73e-5f3) et evrard-avocat (wf_8e5f8c83-869) repris par resumeFromRunId ; correction rive awwwards reprise. Index principal toujours en conflit (2 UU) : commits via commit-wt.sh.
- 24/12 13:20 : evrard-avocat développé, correction lancée (dernier cabinet du lot 1). Run 18 (collecte lot 11, saisie 079) lancé en sous-agent (audit + collecte) en parallèle.
- 24/12 13:20 : lot 1 TERMINÉ (15 cabinets corrigés). Run 17 clos (saisie KYN 080, f9baae9), BILAN.md (42a1912cc), Pilotage/Couverture/Suivi run 17 republiés, compte rendu (b) envoyé. Publication toujours bloquée (classifieur). En cours : revue v2 (agent a30f8bd990c2042d0), collecte lot 11 (agent a8403c297e0859f08).
- 24/12 13:25 : collecte lot 11 FINIE (run 18 clos, saisie 081 : 21/21 contactables, 7 contacts à trancher, UCM hors métier). Campagne avocats-2 préparée : 9 cabinets (data/avocats.json, campagnes/avocats-2.json), run 19 créé (saisie 082), suivi https://claude.ai/artifact/Lswh1zsA5c3xLJZS2ce6R7. Publication lot 1 : branche claude/avocats-publication (96ad7ee4b) prête, publier.sh en attente de l'accord de Benito. Attente : revue v2.
- 24/12 13:55 : retouche lot 1 commitée (4292de412 : liens du code, polices auto-hébergées, placeholders, notes). Branche claude/avocats-publication mise à jour (c67d8e1b0) : 488 pages contrôlées (pied KYW, noindex, mention), aucun Google Fonts, aucun lien de déontologie faux. publier.sh en attente de l'accord de Benito.
- 25/12 11:16 : PUBLIÉ (accord de Benito) : lots 1 et 2, 24 cabinets, publication b81fa7c64 via scripts/publier.sh ; purge : 1 ancien déploiement supprimé, en ligne dpl_69atFPRseSDQZkQxcHgbrNZRLjHy ; vérif en ligne : pied KYW et noindex OK (lothe, arcis, wallaw, evrard).
