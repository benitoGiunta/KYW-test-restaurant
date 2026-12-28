# Correction 1 · be-belge / raw-skills (28/12/2026)

Anti-slop : avant 47/31 → après 47/31 (Impeccable 4.13.20)

| id | catégorie | décision | changement | preuve |
|---|---|---|---|---|
| RS-01 | brouillon | corrige | « Prix à confirmer », « Dernier menu publié », « Au dernier menu » retirés (chapeau, plaques, formules, bloc Réserver, meta) ; période publiée et téléphone gardés en phrase neutre | scan brouillon 0 ; .shots-a4-apres-be-belge-raw-skills/accueil et carte |
| RS-01b | contenu | a_verifier | Menu du Chef 57 € / 72 € et vins 28 € / 35 € : publiés pour le 13/08 au 06/09/2026, période passée ; valeurs gardées | donnees.json `menus` |
| RS-02 | disposition | corrige | Hero : fenêtre photo plus haute (`bottom` clamp(64px, 6vw, 88px)) et `object-position` 38% 46% ; miroir entier et table dressée visibles | captures 1440×900 et 1280×800 du dist local regardées (.shots-a4-apres-*, supprimées) |
| RS-03 | lisibilite | corrige | Téléphone sur une ligne (`nowrap`, `clamp(2.25rem, 11vw, 8rem)`) | 1 ligne à 320, 360, 390 px, sans débordement ; .shots-a4-apres-be-belge-raw-skills/infos |
| RS-04 | lisibilite | corrige | Menu mobile : l'en-tête redescend quand un lien a le focus clavier | à 390 px défilé, « La carte » focalisé à y = 8 |

Mesure après : mêmes 47 signalements ; le seul libellé « nouveau » est le low-contrast #e8e0d2 sur #f3ede1 déjà présent, avec un compte différent (faux positif, texte sur plaque sombre).
