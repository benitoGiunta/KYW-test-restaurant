# Rapport QA · d02 « Cadres emboîtés » (phase 3, étape heros, essai 1)

Concept : trois photos emboîtées qui s'écartent pour devenir les trois têtes de catégorie des services, sur un aplat canard.

## Contrôle (20 pages, 26/12/2026)
- Build, élagage, `controle-gabarit` (`qa/controle-heros.json`) : **0 FAIL**, 1 WARN ; aucune correction de code nécessaire.
- WARN `cliche-metier` justifié : « Un devis gratuit, clair et détaillé » vient de `methode[1]`, donnée du client.

## Captures (`qa/captures`, 810 captures, 81 planches, 0 erreur)
- Accueil lu (normal, réduit, épinglage à 1440 et 1024) : aplat canard présent à toutes les largeurs, cadres et têtes
  détachés par le filet d'encre, bouton principal lisible, 768 et 360 sans composition cassée. Pages intérieures
  inchangées depuis l'essai 2 de la première QA (contrôlées par le script, planches non relues).
- `apercu.png` = `captures/accueil/1440-normal-p0.jpg`.
- À juger en revue : le chapeau long de `/realisations/` (ton de remplissage) ; à la planche suivante des heros, la
  distinction « fond saturé » de d02.

## Leçons
Un contrôle qui met en cache des styles calculés doit invalider au défilement quand la page a une scène collante
(dans le gabarit : titre de scène effacé par `filter: opacity()`).
