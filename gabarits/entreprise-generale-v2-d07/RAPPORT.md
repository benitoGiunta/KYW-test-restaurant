# Rapport · d07 « Maison en coupe »

Concept : un propriétaire pense en parties de sa maison ; la maison dessinée sert de sommaire et de premier champ du devis.

## Contrôle (qa/controle-build.json)
21 pages, 0 FAIL, 13 WARN.

| WARN | Nombre | Justification |
|---|---|---|
| page-pauvre | 10 | Zone (184 mots) et neuf fiches (173 à 233) : la matière réelle est épuisée (un texte d'une phrase, sans commune, année ni surface) ; non gonflées. |
| cliche-metier | 2 | « Un devis gratuit, clair et détaillé » (méthode) et « 25 ans d'expérience » (fondateur) viennent du dossier. |
| phrases-copiees-accueil | 1 | /devis/ : trois phrases du formulaire du socle, présent aussi à l'accueil. |

## Leçons structurelles
- Sans GSAP, l'épinglage se fait par scène `sticky` et piste de 149 vh posée par une classe JS, avec repli si la scène déborde.
- `animation-timeline: view()` laisse les sections vides dans les captures pleine page : écarté.
- Le chargeur du socle ne transmet pas `nettete` : `parties.ts` la lit dans `actifs.json`.
