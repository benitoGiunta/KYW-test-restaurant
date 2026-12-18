# Audit Hallmark · La Piste Mettet (Diabolo Events) · 2026-12-18

Source : `data/restaurants/diabolo-events/site-actuel/` (HTML sauvegardé, captures), site réel https://lapiste-bistro.be/ (redirection depuis diabolo-events.be). Genre inféré : **playful** (restaurant éphémère à thème course automobile, ton de commissaire de piste, groupes et entreprises).

## Lecture en quatre lignes
1. Pour quoi : inscrire une écurie (une table de 2 à 20 pilotes) à la raclette à volonté, ou demander un devis de privatisation. Action unique : « Inscrire mon équipe ».
2. Ce qui reste : le concept écurie et podium, la copie (« À table. Prêts. Raclez. »), la carte complète avec prix, les trois formules, l'option Qualifs Sim-Area, les routes `/` et `/entreprises/`.
3. Ce qui se lit généré : tirets (19), mot en accent dans un titre (38iii), 1281 mots sur la page (58), surfaces sombres sans texte clair déclaré (41), cinq graisses (F19), contrastes à 3,98:1 sur le rouge (40).
4. Ce qui est cassé : défilement horizontal à 320 px (34), `overflow-x: hidden` sur body (34), bague de focus à 1,62:1 (26a), flèches de calendrier désactivées par l'opacité seule (39a), hero qui s'arrête à 597 px sur 900 (44c).

## Structure d'origine
One-page Astro : bandeau (Règlement, La carte, Calendrier, Entreprises, bouton d'inscription), hero sombre texte à gauche et photo de table à droite avec damier, règlement en trois critères, formules écurie, carte en cinq « virages », option Qualifs, grille de départ, bloc entreprises, FAQ. Page `/entreprises/` : privatisation 30 à 75 personnes, formulaire de devis. Palette encre, crème, rouge, jaune ; Anton et Archivo. Trois photos de table, un logo. Mobile 375 : le hero devient plein cadre photo sous le texte, lisible.

## Findings par tier (before.txt : 93 FAIL, 47 REFLEX, 18 WARN, extraits)
- Floor : 19 tirets, 26a focus, 34 débordement et `hidden`, 39a désactivé par opacité, 40 contraste.
- Reflex : 38iii, 39b (boutons de 60 px), 44c, 49b, 59 (espace entre sections 95 px), 71, 75 (texte 10 px).
- Finish : F1 apostrophes droites ×42, F3 pas de `text-wrap: balance`, F19, F20, F17.
- Jugées : 8 (hero, trois cartes), 58 (1281 mots), 63 (points médians et flèches « → »), 69 (horaires dits deux fois), 83 (aucune photo sous le hero sauf une).

## Axes d'amélioration (par coût)
1. Faible : apostrophes, tirets, contraste, focus, `overflow-x: clip`.
2. Moyen : échelle de texte (plus de 10 px), carte en rangées nettes, hero qui tient l'écran.
3. Seul le full règle : système de couleurs (rouge à fond sombre vers cobalt sur neige, logo sur fond clair), composition d'ensemble, rythme des sections.
