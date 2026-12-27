# ETAT — publication panorama-citadelle (raw-skills)

Fait : build raw-skills OK, index régénéré, commit 457f0ea3d poussé sur claude/laughing-wozniak-vxc1fo (rebasé), vérif locale OK (pied KYW présent, noindex, lien dans l'index).
Reste : rien côté publication. Publication sur la branche `publication` non faite (réservée à scripts/publier.sh, session de correction).
Pièges : 
- les sources raw-skills modifiées (non commitées) sont restées dans un stash `agent-publication-temp` (pop partiel : conflits sur fichiers générés) ; elles ne sont pas commitées par cette session.
- data/suivi.html et dist/suivi/index.html régénérés par `pnpm index` : conflit au rebase, résolu en régénérant.
