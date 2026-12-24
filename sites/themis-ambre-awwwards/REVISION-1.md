# Révision 1 (24/12/2026) · REVUE-1, liste F0 à F2

Aucun F0 dans la revue. 3 F1 et 6 F2 corrigés, 0 refusé, 0 impossible. F3 (10 à 14) hors périmètre, non traités.

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| 1 F1 | corrigé | `stroke-dasharray` retiré des brins et du fil vif, tracé par `clip-path` sur `--trace` (`styles/motion.css`) | captures de l'accueil et du pied à 1920, 1440 (dont mouvement réduit), 1024, 390, 360 : brins joints au lit, tirets sur les brins |
| 2 F1 | corrigé | phrase « sans passer devant un juge » et lien mort retirés (accueil, `matieres.astro`, `data/site.ts`) ; pas de réécriture juridique | grep dist : `avocats.be/fr` et la phrase absents |
| 3 F1 | corrigé | pénal dans le chapeau et la meta description ; ligne « Et aussi : droit pénal et médiation » avec liens (`index.astro`) | capture et grep |
| 4 F2 | corrigé | droit des étrangers : titre seul ; « Autres situations » ; « Un taux horaire, des frais détaillés, un devis écrit sur demande. » | grep dist |
| 5 F2 | corrigé | lien « Appeler » dans l'en-tête sous 60rem (`Base.astro`, `base.css`) | 63 x 44 px à 390 et 360, en-tête 73 px, aucun débordement |
| 6 F2 | corrigé | photo de salle d'audience retirée de l'accueil (`index.astro`, `base.css`) | grep `Au tribunal` absent |
| 7 F2 | corrigé | filet de courant de l'en-tête supprimé (`motion.css`, `confluent.ts`) | captures d'en-tête 390 et 1440 |
| 8 F2 | corrigé | « 125 € » géant retiré ; le montant reste dans le texte avec sa base de septembre 2018 et l'indexation (`honoraires.astro`) | capture honoraires 390 |
| 9 F2 | corrigé | 1,5rem entre les avocats (`base.css`) | captures « Vos interlocuteurs » 390 et 1440 |

Build vert (`scripts/q.sh revision-build pnpm build:site sites/themis-ambre-awwwards`). Aucune erreur console sur les accueils mesurés. `DESIGN.md` mis à jour. Grep déontologique : seules les occurrences de `honoraires/` déjà jugées légitimes. Pas de QA complète, pas de commit.
