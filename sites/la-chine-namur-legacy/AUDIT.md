# Audit Hallmark · La Chine (Namur) · 2026-12-01

Source : https://www.lachinenamur.be (page provisoire « Nouveau site en préparation », sauvegardée dans `data/restaurants/la-chine-namur/site-actuel/`). Genre inféré : atmospheric (fond brun-noir, photo de salle de nuit, rouge et or).

**Lecture en quatre lignes**
1. Pour réserver par téléphone ou ouvrir la carte PDF : une action (appeler le 081 41 47 88).
2. Reste : horaires, adresse, itinéraire, −10 % à emporter, sceau 中國飯店, palette brun-noir, brique et or, Bodoni Moda.
3. Se lit généré : titre de 9 mots avec un mot en italique corail (38i, 58), 10 familles de polices (37), 0 section (77), blocs en `#000` et `#fff` (7b).
4. Cassé : carte seulement en PDF, aucune page à indexer, pas de :active ni de :disabled (26b), contrastes de menu mobile et champ (40).

**Structure d'origine** : 1 page (904 px), pas de nav ; hero plein écran photo de salle avec voile ; logo dragon, titre, phrase, deux boutons (Réserver : téléphone, Carte 2026 en PDF) ; carte vitre à droite (horaires, adresse, itinéraire, −10 %) ; pied avec crédit Atomes. Pas d'animation. Mobile 375 : une colonne (voir `mobile-pleine-page.png`). Copie courte, tout réel.

**Findings par tier** (`.hallmark/before.txt`, 259 FAIL, 68 REFLEX, 19 WARN, presque tous du thème WordPress Divi) : Floor 34 et 26a absents ; Reflex 7b (noir et blanc purs), 24b (échelle 4 px), 26b (états), 37 (10 polices) ; Finish F1 (apostrophes droites), F3 (text-wrap), F15 (deux largeurs de conteneur, 1080 et 1240) ; jugées : 58 (h1 9 mots), 77 (0 section), 54 et 63 (étiquettes en capitales espacées et point médian dans les horaires de l'original).

**Axes d'amélioration** : coût faible, titre court, états des boutons, apostrophes ; coût moyen, horaires en liste lisible, jour courant ; ce que seul full règle : la carte en HTML (104 plats), l'ordre des sections, la hiérarchie typographique.
