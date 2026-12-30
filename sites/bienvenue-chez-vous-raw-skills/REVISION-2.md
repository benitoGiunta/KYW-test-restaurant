# Révision 2 · Bienvenue chez vous · raw-skills

Portée : F0, F1, F2 de REVUE-2.md (révision ciblée, pas de QA complète). 4 corrigés, 0 refusé, 0 impossible.

| Finding | Décision | Ce qui a été changé | Preuve |
|---|---|---|---|
| N1 pictogramme sur la photo de Maison | corrigé | `src/assets/09-carte-visite-serviette.jpg` recadré de 1440x1799 à 1440x1575 | captures de Maison à 900x800, 1024x900, 1440x900 : plus de pictogramme, carte de visite entière dans la source |
| N2 « voyage du jour » | corrigé | `index.astro` : « Le chef signe « Les Saveurs du Mois ». » | grep `dist/` : 0 occurrence |
| N3 « voyage de ce mois-ci » | corrigé | `carte.astro` : « Le voyage d’octobre » | grep `dist/` : ancienne phrase 0, nouvelle présente |
| N4 chaînettes détachées | corrigé | `site.css` : boîte `.potence` arrêtée sous la barre (16 px) ; rangs empilés : écart égal à la longueur de chaîne ; potence des formules affichée sur téléphone ; 404 : inclinaison -3°, chaînette droite raccourcie, potence élargie | écart chaîne/support ≤ 3 px sur 5 pages à 390, 768, 1024, 1440 ; 404 contrôlée à la capture ; 0 débordement à 360, 390, 1440 |

F3 (dont R11, R12) : hors portée, non traités.
