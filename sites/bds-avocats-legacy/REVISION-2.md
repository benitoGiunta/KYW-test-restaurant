# Révision 2 · BDS - Avocats · legacy (REVUE-2.md, révision ciblée)

| id | décision | ce qui a été changé | preuve |
|---|---|---|---|
| F0-1 numéro d'entreprise de Me PHILIPPOT | corrigé | `src/pages/mentions-legales.astro` : ligne « Damien PHILIPPOT : BCE BE 0765.526.176. » sous le BCE de l'association (source : base KYN, `donnees.json`), sans l'adresse de la base KYN | build `scripts/q.sh` exit 0 ; grep dans `dist/bds-avocats/legacy/mentions-legales/` : numéro présent ; « Lecocq » : 0 occurrence dans `dist/bds-avocats/legacy/` |

F1 et F2 : aucun dans la revue. F3 : hors périmètre de cette révision, non traités.
