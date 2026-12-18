# Audit Hallmark · Le D'Arville · 2026-12-18

Source : https://www.ledarville.be (WordPress, Divi, widget Zenchef) ; 8 pages sauvegardées dans `.hallmark/site-actuel/`, `before.txt` / `before.json` (sloplint --render --before : 1923 FAIL, 785 REFLEX, 154 WARN, CSS externe partiellement absent). Genre inféré : editorial (table gastronomique, contenu et photographies d'abord).

## Lecture en quatre lignes
- Pour quoi : réserver une table (menus « Tendance de saison », « Balade », « Bon Plan ») ; action unique : Réserver.
- Ce qui reste : façade en vigne vierge, cuisine d'Olivier Bourguignon, Villa Barabas, 7 routes, copie du client.
- Ce qui se lit généré : slider hero (gate 18), titre centré sur photo, bouton orange « Service traiteur » comme action première (action sans rapport avec la réservation), polices Cardo et Open Sans sans système, widget flottant et bandeau cookies qui masquent le bas de l'écran.
- Ce qui est cassé : cartes en images GIF/JPG et PDF (illisibles, non indexables), monogramme 298 px, pages Séminaires et Traiteur presque sans texte, `h3` suivi de `h5`, texte justifié sans césure, pas de meta description.

## Structure d'origine
Pages : accueil, menus-et-carte, traiteur-noel, photos, seminaires, chambres-barabas, cheque-cadeau, reservation. Nav : 8 liens sur bandeau blanc ; footer : coordonnées, horaires, congés 2027, numéro d'entreprise, crédits agence. Hero : slider plein cadre (façade, Barabas), titre centré. Animations : slider. Images : photos de 2018, affiches de carte. Mobile 375 : non évalué (captures `site-actuel/mobile-*.png`). Copie : phrases du client conservées, corrigées pour les gates 19, 54, 58, 63, 69.

## Findings par tier (before.txt, résumé)
- Floor : 34 (overflow-x), 62 (contenu masqué sans script), 54/67 (libellés en capitales), 44b (hero sans action primaire visible), 46a (aucune métrique inventée à reprendre).
- Reflex : 8 (hero centré, trois cartes), 18 (slider auto), 59/79 (espacements), 83 (stock).
- Finish : F21 titres sautés, F22 texte justifié, F23 meta description absente.
- Jugées (gates.md § 5) : 6b, 8, 9, 23, 29, 44, 54, 58, 63, 66, 69, 77-79, 80-85 : à passer en phase 3.

## Axes d'amélioration (par coût)
1. Carte en HTML sémantique (Rows) au lieu d'images : coût faible, gain fort.
2. Réservation toujours visible (barre collante) et un seul bouton primaire.
3. Un seul système typographique et colorimétrique.
4. Hero Stage au lieu du slider.
Seul le mode full règle : la composition de chaque page et le thème.
