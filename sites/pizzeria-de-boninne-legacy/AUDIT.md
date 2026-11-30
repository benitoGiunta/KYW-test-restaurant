# Audit Hallmark · La Dolce Vita, Boninne · 30/11/2026

**Source** : http://www.pizzerialadolcevita.be (HTML sauvegardé et captures dans `data/restaurants/pizzeria-de-boninne/site-actuel/`). Genre inféré : atmospheric (one-page sombre noir et or, four à bois, soirée), thème dealt Darkroom.

**Lecture en quatre lignes**
1. Pour quoi : manger une pizza au feu de bois à Boninne ; action unique : appeler ou réserver.
2. Reste : noir et or, logo, « Depuis 12 ans », les trois PDF de carte, horaires, adresse, formulaire.
3. Se lit généré : trois cartes à icônes rondes (gate 3), titres à 24 px (78), 148 mots sur un écran (58), hero au fond de stock (83).
4. Cassé : carte en PDF seulement, débordement horizontal à 320 px (34), 90 % du texte caché après chargement (62), bandeau de fermeture de septembre périmé, pas de meta description.

**Structure d'origine** : une page ; nav Menu, À propos, Contact + Facebook ; hero logo sur photo Pexels ; Notre Carte (3 cartes, 3 PDF) ; Notre Histoire (photo four + texte + 3 valeurs) ; Contact (formulaire 4 champs, adresse, horaires) ; pied centré. Animations de révélation, mobile en burger propre.

**Findings (before.txt)** : Floor 26a, 34, 58, 62 ; Reflex 26b, 39b, 44c, 49b, 59, 71, 77, 78 ; Finish F1 (apostrophes droites), F23 (pas de meta description) ; jugées : 3 (icônes en pastille), 54 (libellés en capitales espacées), 83 (stock), 85 (« Tous droits réservés »).

**Axes d'amélioration** : peu cher (tokens, échelle, meta, apostrophes) ; moyen (carte lisible en HTML au lieu de PDF, barre de réservation) ; seul le full règle la composition (hero, sections, pied).
