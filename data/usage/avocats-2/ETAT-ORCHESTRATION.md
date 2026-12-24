# État d'orchestration · campagne avocats-2 (lot 11, agents avocat v2, run 19)

File : arcis-avocats, gilson-avocat, terra-law, goisse-lamal, andre-ghesquiere, boplaw, davreux-avocats, wallaw, proesmans-avocat (3 en parallèle).
Retiré : ucm-namur (hors métier). Déjà produits au lot 10 : avocat-buy, avocats-heger (+ AVOLEX), englebert-law.
Dev : Workflow agents/avocat/v2/workflow-avocat.js (args slug, phase avocats, campagne avocats-2, lecons false) ; reprise resumeFromRunId.
Correction : Agent identifier-rectifier-site-avocat-v2, 3 par cabinet ; commits via scratchpad/outils/commit-wt.sh (index principal en conflit).

## Journal
- 24/12 13:35 : v2 commitée (346587e7c). Dev lancés : arcis-avocats (wf_dac38df2-d29), gilson-avocat (wf_3d1953a1-d60), terra-law (wf_29448749-9de).
  En parallèle : retouche lot 1 (contrôle métier v2 : lien code, Google Fonts, placeholders, notes) par un sous-agent, puis régénérer claude/avocats-publication.
- 24/12 14:55 : gilson-avocat développé (c0fa01ca7 ; prospect Justine Nienhaus retirée : BCE arrêtée 01/10/2026). Dev goisse-lamal lancé (wf_30567aa1-196). Captures gilson en cours, puis correction v2.
