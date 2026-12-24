# Rapport · entreprise-generale-v2-d10 « L'enveloppe »

Concept : le relevé à la craie sur ardoise, puis la photo du même bâtiment découverte rang par rang.

## Contrôle (`qa/controle-build.json`)
21 pages, 0 FAIL, 4 WARN justifiés :
- cliche-metier (3) : « devis gratuit » (FAQ et méthode du client) et « 25 ans d'expérience » (Eric Depasse) sont des
  faits du dossier, une fois par page.
- page-pauvre (1) : zone, 199 mots (cible du cahier 180 atteinte, matière réelle épuisée).

## QA visuelle (phase 3)
Planches à 1440, 1024, 768, 390 et 360, mouvement normal et réduit, positions d'épinglage à 1440 et 1024.
Corrigé : notes internes affichées en légende et en `alt` (« visages non reconnaissables », « faible lumière ») ;
intertitre « La fin d'un chantier » des fiches plus petit que le texte.
Sur les captures pleine page à 1024 et 1440, la piste collante apparaît vide sous le dessin : effet de la capture,
les positions d'épinglage montrent la course complète. `qa/captures/` précède les deux corrections.
`apercu.png` : haut de l'accueil à 1440 x 900, relevé entièrement tracé.

## Leçons
- Les `sujet` d'actifs.json portent des notes de tri : les filtrer dès `charger.ts`, `controle-gabarit` ne les voit pas.
