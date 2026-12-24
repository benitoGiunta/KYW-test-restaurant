# Rapport · d14 Place des Célestines

**Concept** : les sept bureaux sur une ligne en schéma, Namur en tête ; la station active remplit un grand panneau.

## Contrôle (`qa/controle-build.json`)
15 pages, **0 FAIL**, 7 WARN.
- WARN `page-pauvre` x7 (fiches expertise sous 300 mots) : prévu par le cahier pour les fiches peu documentées ;
  acquisition (279) et levée de fonds (263) visaient 350, matière du dossier épuisée, pas de remplissage.

## QA (phase 3)
- Captures de 15 pages, 5 largeurs, mouvement normal et réduit : 0 erreur (`qa/captures/`).
- Épinglage : 119 vh à 1440, 112 vh à 1024, stations lisibles à chaque position ; aucun épinglage sous 900 px. L'aplat
  vide sous la scène en pleine page vient de l'espaceur d'épinglage.
- Corrigé : sur /cabinet (900 à 1440 px), les noms des sept stations de la plaque étaient coupés au milieu des mots
  (« Watermae / l-Boitsfort ») ; noms désormais sur deux rangs alternés. Vérifié par capture ciblée à 900, 1024, 1440 ;
  les planches de /cabinet dans `qa/captures/` datent d'avant cette correction.
- `apercu.png` : haut de l'accueil à 1440×900.

## Leçons structurelles
- Une ligne de N stations en colonnes égales coupe les noms longs dès N > 4 dans une demi-largeur : prévoir des rangs
  alternés (`overflow-wrap: anywhere` masque le défaut aux contrôles automatiques).
