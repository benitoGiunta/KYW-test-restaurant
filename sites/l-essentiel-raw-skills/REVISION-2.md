# Révision 2 · L'Essentiel · raw-skills (ciblée : F0, F1, F2 de REVUE-2)

F0 : aucun. F1 : 1 corrigé. F2 : 1 corrigé. F3 hors périmètre (non traités).

| id | état | correction | vérification |
|---|---|---|---|
| F1-6 | corrigé | `global.css` : photo et texte de `/infos/` empilés jusqu'à 72rem (au lieu de 52rem) ; au-delà, colonne de texte bornée à 14rem minimum ; `sizes` de la photo aligné sur 72rem | largeur de `[data-etat]` : 381 px à 834, 411 à 900, 468 à 1024, 502 à 1100, 224 à 1153, 298 à 1440 ; ni rognage, ni recouvrement par la photo, ni débordement horizontal de 390 à 1440 ; captures 834 et 1153 relues |
| F2-7 | corrigé | `infos.astro` : alt repris de `maison.astro` | ancien alt : 0 occurrence dans `dist/` |

Rebuild : `scripts/q.sh reviseur-build pnpm build:site sites/l-essentiel-raw-skills`, code 0. Pas de QA complète.
