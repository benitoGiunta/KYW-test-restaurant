# État d'orchestration · campagne avocats-3 (lot 12, run 21)

File : derenne-associes, bouvier-avocats, helius-avocats, stubla, huet-duvivier, lydie-potelle, strepenne-avocat, dethier-confidentielles (3 en parallèle).
Retirés : boutique-de-gestion, formaprojet, notavisit, droits-quotidiens (hors métier). Déjà produit : proesmans-avocat (lot 11).
Version : celle de la revue indépendante du lot 11 (v3 ou v2 reconduite) ; lancement après la revue.
Dev : Workflow agents/avocat/<v>/workflow-avocat.js ; correction : Agent identifier-rectifier-site-avocat-<v> ; captures avec contrôle md5 des planches.

## Journal
- 24/12 22:31 : collecte lot 12 finie (run 20 clos, saisie 084 : 20/20 contactables, 18 sûres). Campagne préparée (data/avocats.json, campagnes/avocats-3.json), run 21 créé (saisie 086), suivi https://claude.ai/artifact/VWMWwhSDHMjYykE9vhoBE8. Attente : revue v3.
- 24/12 22:36 : v3 commitée (31613d5ec ; captures-pages.sh vérifie le HTTP 200). Dev lancés en v3 : derenne-associes (wf_7e99f992-6e6), bouvier-avocats (wf_a01be8ef-c25), helius-avocats (wf_8314ec34-de2). Corrections : agent identifier-rectifier-site-avocat-v3.
- 25/12 00:39 : bouvier-avocats développé (a7b8d5311). Dev stubla lancé (wf_8d45d9bf-723). Captures bouvier puis correction v3.
- 25/12 00:51 : helius-avocats développé (e733f3c78). Dev huet-duvivier lancé (wf_44b73db2-276). Captures helius puis correction v3.
- 25/12 00:54 : bouvier-avocats corrigé (6 mineurs, 0 déontologie).
- 25/12 01:03 : helius-avocats corrigé (3 mineurs, 0 déontologie).
- 25/12 01:17 : derenne-associes développé (c28ba5eb4 ; Lydie Potelle fait partie du cabinet et a son propre site). Dev lydie-potelle lancé (wf_14250222-e2d). Captures derenne puis correction v3.
- 25/12 01:17 : limite de 5 h atteinte (reset 03:20 UTC). À reprendre : lydie-potelle (wf_14250222-e2d), stubla (wf_8d45d9bf-723) et huet-duvivier (wf_44b73db2-276) par resumeFromRunId ; corrections derenne-associes après captures.
- 25/12 03:22 : reprise après la limite : stubla, huet-duvivier, lydie-potelle relancés (resumeFromRunId) ; corrections derenne-associes lancées (3 variantes). huet-duvivier : avocat-namur.be est un service tiers, seul avocatshd.be est le site du cabinet.
- 25/12 03:50 → 11:00 : limite HEBDOMADAIRE atteinte (corrections derenne portfolio, dev stubla/huet/lydie coupés). 25/12 11:10 : relance sur demande (« relance ») : stubla, huet-duvivier, lydie-potelle (resumeFromRunId), correction derenne portfolio (SendMessage).
- 25/12 11:10 : derenne-associes corrigé (7 problèmes, 1 déontologie : promesse retirée).
- 25/12 12:09 : stubla corrigé (4 problèmes, 1 déontologie : statuette de Thémis recadrée).
- 25/12 12:28 : dethier-confidentielles HORS MÉTIER (médiatrices agréées, non avocates) → retiré. Lot 12 = 7 cabinets.
- 25/12 12:37 : huet-duvivier corrigé (3 problèmes, 2 déontologie : responsabilité médicale retirée de Me Huet).
- 25/12 12:46 : lydie-potelle corrigé (2 problèmes, 1 déontologie : libellé du barreau).
- 25/12 13:13 : strepenne-avocat corrigé (4 mineurs, 0 déontologie). LOT 12 TERMINÉ (7 cabinets).
- 25/12 13:17 : run 21 clos (saisie KYN 087, b82afbc), BILAN (42c7c0b2b), suivi/pilotage/couverture mis à jour. claude/avocats-publication = lots 1, 2 (pied 17 px) et 3 (d6896bfa1, fusionnée avec publication 244a9bfd5 ; diff = dist/<31 avocats> + index). Tâche planifiée horaire supprimée (chantier terminé). Publication en attente de l'accord de Benito.
- 25/12 20:00 : PUBLIÉ (accord de Benito) : lots 1, 2 (pied 17 px) et 3, 31 cabinets, publication d6896bfa1 ; purge : 1 ancien déploiement supprimé, en ligne dpl_E6e6Go9YNMhCiEMM3bBssu2pbR5B ; vérif en ligne : pages du lot 3 servies, pied KYW à 1.0625rem, noindex, collection entreprise-generale-v2 intacte.
