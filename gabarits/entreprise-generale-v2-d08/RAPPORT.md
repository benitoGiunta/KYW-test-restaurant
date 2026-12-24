# Rapport · d08 « Calque annoté »

Concept : une photo de gros œuvre prise au téléphone devient une preuve technique dès qu'on montre ce qu'elle contient.

## Contrôle (qa/controle-build.json)
21 pages, 0 FAIL, 25 WARN.

| WARN | Nombre | Justification |
|---|---|---|
| page-pauvre | 15 | Entreprise, zone, sept fiches et six services : textes du dossier d'une ligne, sans commune, année ni surface ; non gonflés. |
| phrases-copiees-accueil | 8 | Postes des lots et légendes des photos (exigés à l'accueil), zone du pied, capacités BCE. |
| cliche-metier | 2 | « Devis gratuit » (/devis/) et « 25 ans d'expérience » (/entreprise/) sont des faits du client. |

## Passe QA
- Fiche annexe en brique : le portique, sans repère (« 0 repère » affiché), reprend les quatre repères de l'ouverture.
- Deux mentions internes d'actifs.json ne sont plus affichées (visages, lumière) ; « 2 fini » accordé en « 2 finis ».
- Fiches à cinq photos ou plus : fiche technique non collante (épinglage de 208 vh).
- Repères des neuf fiches revus sur capture à 390 ; 768 et 1440 revus sur planches.
- Combles à 1440 : la quatrième planche (petit format) reste seule en bas, laissé.

## Leçons structurelles
- Les sections en `animation-timeline: view()` paraissent pâles dans les captures pleine page : juger sur les positions.
- Une photo présente à l'accueil avec des repères propres (`OUVERTURE`) doit aussi avoir son entrée dans `reperes.ts`.
- Le sujet d'actifs.json sert de légende visible : y filtrer les notes internes entre parenthèses.
