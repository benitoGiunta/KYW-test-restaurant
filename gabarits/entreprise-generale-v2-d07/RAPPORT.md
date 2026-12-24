# Rapport · d07 « Maison en coupe »

Concept : un propriétaire pense en parties de sa maison ; la maison dessinée sert de sommaire et de premier champ du devis.

## Contrôle (qa/controle-heros.json, étape heros, 24/12/2026)
21 pages, 0 FAIL, 14 WARN. Captures : 845 vues, 0 erreur (qa/captures).

| WARN | Nombre | Justification |
|---|---|---|
| page-pauvre | 11 | Zone, neuf fiches et /services/toiture-facade/ (237 mots, une seule photo nette hors accueil) : la matière réelle est épuisée ; non gonflées. |
| cliche-metier | 2 | « Un devis gratuit, clair et détaillé » (méthode) et « 25 ans d'expérience » (fondateur) viennent du dossier. |
| phrases-copiees-accueil | 1 | /devis/ : trois phrases du formulaire du socle, présent aussi à l'accueil. |

Premier écran : toiture ouverte par défaut (sauge), sélection en vert d'eau (détail : REVISION-heros.md).

Limite connue : à 1280×900 et 1100×900 la scène dépasse l'écran (légendes longues du panneau), l'épinglage ne
s'active pas et l'accueil défile normalement (repli `sans-epingle`), le choix au toucher restant complet.

## Correction en phase 3
Épinglage de l'accueil : la scène collait sous l'en-tête, la course débordait de sa hauteur (panneau coupé en haut à 100 %).
Elle colle désormais à `top: 0` avec l'en-tête dans son padding ; positions 0, 50 et 100 % vérifiées sur la planche.

## Leçons structurelles
- Sans GSAP, l'épinglage se fait par scène `sticky` et piste de 149 vh posée par une classe JS, avec repli si la scène déborde.
- `animation-timeline: view()` laisse les sections vides dans les captures pleine page : écarté.
- Le chargeur du socle ne transmet pas `nettete` : `parties.ts` la lit dans `actifs.json`.
