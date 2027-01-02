Anti-slop : avant 9/3 → après 9/3 (Impeccable 4.13.20)

Revue : `data/review/le-54/raw-skills.json` (complete, 4 pages desktop et mobile). Scan brouillon : 0 avant, 0 après. Marqueur refusé (hook de lecture non chargé), les 4 planches ont été ouvertes avant correction.

| id | catégorie | décision | changement | preuve |
|---|---|---|---|---|
| P1 | disposition (mineur) | corrige | `.saison__rail` mobile : `padding-bottom` → `padding-block: 1rem` (losanges rognés en haut) | débord vertical 10 → 0 px ; `.shots-a4-apres-le-54-raw-skills/carte/planche.png` (regardée, supprimée ensuite) |
| V1 | contenu | a_verifier | Menu 4 services : 65 € (site du restaurant) conservé ; Gault&Millau indique 62 € | donnees.json `menus` |
| V2 | contenu | a_verifier | Lundi : « Appelez-nous » conservé (sources contradictoires) | donnees.json `horaires.lundi` |
| V3 | contenu | a_verifier | « garniture estivale » (cochon de lait) conservée, texte du site du restaurant, à confirmer en hiver | donnees.json `carte` ; ANTISLOP.md |

Les heures de fin de service ne sont pas affichées (seules les dernières commandes, sourcées) ; la note Gault&Millau n'est pas chiffrée.

Signalements Impeccable restants, inchangés : `cream-palette` (palette du lieu), `cramped-padding` « cote » (photo à fond perdu), `low-contrast` #cc9933 sur #f4efe6 (faux positif : lien de navigation actif posé sur l'en-tête sombre).
