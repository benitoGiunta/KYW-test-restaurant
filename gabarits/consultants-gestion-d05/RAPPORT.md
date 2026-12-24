# Rapport · consultants-gestion-d05

Concept : le cabinet se présente par ses trois associés, côte à côte ; la colonne qu'on désigne s'élargit et mène à la
personne.

## Contrôle
QA de l'étape heros (essai 1, après la révision de la photo d'ouverture) : `qa/controle-heros.json`, 23 pages, 0 FAIL,
0 WARN. Captures refaites : `qa/captures/` (1440, 1024, 768, 390, 360, mouvement normal et réduit, 1040 captures,
104 planches, 0 erreur). Planches relues : accueil aux cinq largeurs (Rémy Templier en tête partout), fiche d'un
associé et son portrait collant (le texte défile à côté, pas d'épinglage à vide), bande « Les deux autres associés »
à 1440, 1024 et 768 (visages entiers). Aucune correction de code nécessaire à cette étape.

## Corrigé en QA
Fiche d'un associé, bande « Les deux autres associés » : à 1440 les visages étaient coupés sous les yeux (case de
256 px pour des colonnes de 720 px). Hauteur portée à `clamp(12rem, 26vw, 23rem)` pour deux colonnes ; vérifié à 1440,
1024, 768 et 390. Les planches de `qa/captures` des fiches de personne datent d'avant cette retouche.

## Choix assumés
- Portrait d'une fiche de personne jusqu'à 90 svh : à 768 et 390, le nom arrive en bas du premier écran ou juste dessous.
- Sans interaction, la signature se lit au repos en trois colonnes égales ; à 390, premier toucher élargit, second ouvre.
- Une seule erreur de console possible, « Transition was aborted », quand le navigateur saute la transition de vue.

## Leçons structurelles
- Une bande de portraits à hauteur fixe doit voir sa hauteur suivre la largeur de colonne : le passage de trois à deux
  colonnes coupe les visages sans qu'aucun contrôle automatique ne le signale.
