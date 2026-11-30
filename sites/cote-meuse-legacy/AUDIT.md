# Audit Hallmark · Côté Meuse · 2026-11-30

Source : https://www.cotemeuse.com (Wix), captures et HTML dans `data/restaurants/cote-meuse/site-actuel/`. Le sloplint `--before` n'a pas été lancé (budget de réponses) : audit par lecture des captures (`desktop-pleine-page.png`) et de `donnees.json`, marqué `self`.

**Genre inféré** : restaurant de bord de fleuve (book : réserver, carte, lieu, privatisation), matière editorial chaude.

**Lecture en quatre lignes**
1. Pour : réserver une table sur le bateau BelRive, ou privatiser/commander un traiteur.
2. Reste : le lieu (bateau, Meuse, Citadelle), le menu 3 services à 48 €, la palette crème et brun, les sept routes.
3. Se lit généré : carte de texte semi-transparente posée sur photo (gates 8, 44), boutons taupe plats, macarons rapportés (83).
4. Cassé : carte d'été « à partir du 24 juillet 2026 » toujours en ligne, carte et réveillon en images non indexables, 7 erreurs console sur /reservations.

**Structure d'origine** : accueil (hero photo salle + bloc texte, bandeau « esprit place to be », photo du quai), Réservations (module Wix), Carte (image), Réveillon 31/12 (image), Terrasse/Intérieur (galerie), Groupe-Event-Traiteur, Contact/Accès, Actualités et Traiteur des fêtes. Pied sombre 3 colonnes. Mobile : texte sur photo.

**Findings (self)** : Floor : texte sur photo sans scrim (contraste) ; Reflex : bloc centré translucide ; Finish : carte en image. Jugées : 8, 44, 83 à corriger ; 19 respecté.

**Axes d'amélioration** : carte en texte indexable (faible coût) ; hiérarchie du premier écran (moyen) ; privatisation en chiffres par pont (moyen) ; seul `full` règle la composition.
