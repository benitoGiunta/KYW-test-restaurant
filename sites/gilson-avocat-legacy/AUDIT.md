# Audit Hallmark · Van de Laer, Gilson & Associés · 24/12/2026

Source : https://gilson-avocat.be/ (copie `.hallmark/site-actuel/index.html`, rendu par `--url`), captures `data/avocats/gilson-avocat/site-actuel/`. Genre inféré : editorial (cabinet de plusieurs avocats, publications abondantes, ton posé).

## Lecture en quatre lignes
- Pour quoi : appeler le 0471/22.42.65 (nouveau client) ou la ligne directe de son avocat (dossier ouvert).
- Ce qui reste : les deux chemins téléphoniques, les quatre principes, l'équipe avec coordonnées, les compétences, les publications, les liens, les portraits homogènes.
- Ce qui se lit généré : bannière de colonnes avec texte incrusté (cliché), grille de 4 valeurs centrées en capitales, bordeaux + Playfair.
- Ce qui est cassé : défilement horizontal à 320 px (34), pas de focus visible (26a), contrastes 3,19 à 4,02 (40), 307 mots sur un écran (58), script `google is not defined`.

## Structure d'origine
Multipage : accueil, compétences, avocats + fiches, publications, liens, contact. Nav en barre (logo à gauche, liens à droite), pied 3 colonnes. Accueil : bannière image (posture : nom seul), encadré « nouveau client » (le contact ouvre), principes, consultations sur rendez-vous, 8 cartes d'avocats. Aucune animation notable, aucun formulaire. Mobile : texte long, numéros non mis en avant.

## Findings (before.txt : 21 FAIL, 13 REFLEX, 8 WARN)
- Floor : 26a, 34, 40, 48, 58, 73, 76, erreur de script.
- Reflex : 25 (mesure 89 signes), 26b, 39b, 49b, 79 (606 à 810 px de vide).
- Finish : 77, F1 (apostrophes droites), F21, F26.
- Jugées : 54 aucun eyebrow ; 63 néant ; 69 pied qui répète l'équipe ; 83 image de banque (colonnes) ; 85 néant.

## Axes (par coût)
1. Accessibilité et débordement (faible). 2. Deux chemins d'appel visibles dès le premier écran (faible). 3. Une phrase par écran (moyen). 4. Remplacer la bannière par les personnes (moyen, seul le full le règle). 5. Système typographique et couleur tenus par des jetons (full).
