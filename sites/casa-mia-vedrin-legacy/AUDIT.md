# Audit Hallmark · Casa Mia (Vedrin) · 2026-12-17

Source : casamiavedrin.be (HTML et captures sauvegardés dans `data/restaurants/casa-mia-vedrin/site-actuel/`). Genre inféré : atmospheric (fond anthracite, salle sombre, accent orange). Job : book (réserver, consulter la carte).

## Lecture en quatre lignes
- Pour quoi : trouver Casa Mia, pizzeria de Vedrin ; l'action unique serait réserver (téléphone), mais le site ne donne aucun contact.
- Ce qui reste : la photo de salle, le nom « Casa Mia à Vedrin », « Pizzeria », les deux liens FR/NL vers la-carte.be, le fond anthracite et l'orange.
- Ce qui se lit généré : rien de généré, le site est vide (gate 77 : 0 section).
- Ce qui est cassé : aucun horaire, téléphone, adresse ni carte sur le domaine ; pas de focus visible (26a) ; défilement horizontal de 808 px sous 768 px (34) ; feuille de style `pagesite.css` absente de la sauvegarde.

## Structure d'origine
Une page, pas de nav ni de footer, une photo (800 px) cadrée de blanc, h1, h2 « Pizzeria », deux liens sur pavés bleu-gris. Pas d'animation. Mobile 375 : débordement horizontal. Copie : 5 mots.

## Findings (before.txt)
- Floor : 26a pas de :focus-visible ; 34 pas d'overflow-x: clip, débordement à 320, 375, 414, 768.
- Reflex : 26b pas de :active.
- Finish : 77 aucune section ; rendu en repli (CSS externe absente).
- Jugées : 8 (page vide, pas de gabarit), 54 (aucun eyebrow), 58 (copie minimale), 69 (aucun fait répété) : sans objet.

## Axes d'amélioration (par coût)
1. Gratuit : focus, :active, overflow, lang, meta description, noindex.
2. Faible : horaires, adresse, téléphone, lien de réservation `tel:` issus du dossier.
3. Moyen : la carte en texte (150 lignes de `donnees.json`) au lieu d'images de 2023 sur un annuaire tiers.
4. Seul full règle : système typographique et composition (page vide à page de restaurant).
