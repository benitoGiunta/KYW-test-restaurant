# Rapport · entreprise-generale-v2-d01 « Numéro direct »

Concept : la carte d'un artisan agrandie à l'écran, la liste des services liée au numéro d'appel.

## Contrôle (`qa/controle-build.json`)
21 pages, 0 FAIL. WARN justifiés :
- cliche-metier (2) : « devis gratuit » et « 25 ans d'expérience » sont des faits fournis par le client.
- page-pauvre (2) : salle de bain (245 mots) et zone (172) ; matière réelle épuisée, pas de remplissage.
- Entreprise (294 mots, cahier 380) et devis (175, cahier 200) : aucune donnée réelle de plus.
- formulaire-envoi-rempli : vu une fois sur un contrôle complet (serveur chargé), absent en contrôle ciblé de `/devis/`.

## QA visuelle (phase 3)
Planches 1440, 1024, 768, 390, 360 (normal ; accueil aussi en mouvement réduit). Corrigé : le numéro de fin était
invisible sur les captures pleine page (entrée `view()` partant d'une découpe totale) ; il part désormais d'une
opacité de 0,3 et ne disparaît jamais.

## Leçons
- Une entrée `animation-timeline: view()` ne doit pas partir d'un état invisible : la capture pleine page la fige à 0 %.
