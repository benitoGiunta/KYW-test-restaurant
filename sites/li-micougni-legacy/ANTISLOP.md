# Anti-slop : li-micougni legacy (23/12/2026)

## Mesures (Impeccable 4.13.20, dist/li-micougni/legacy/)
Avant : 0 signalement (0 slop, 0 distinct). Après : 0 signalement (0 slop, 0 distinct).

## Changements
- Texte : h1 « Notre histoire, votre expérience » → « Notre histoire » ; « Un évènement ? » → « Évènement privé ».
- Texte : retrait de « au cœur de Namur » (2 méta-descriptions), « chaleureux et accueillant », « sont à l’honneur », « plats savoureux », « cadre chaleureux », « déguster vos plats favoris ».
- Texte : chutes à deux-points réécrites (vitrine, grillades en terrasse) ; « vous accompagne » remplacé par l'action.
- UI : rien à traiter (pas d'eyebrow, de capitales espacées, de dégradé de texte, d'ombre ni de boucle).
- Faux contenu : aucun. Le formulaire dit déjà qu'il n'envoie rien.

## Gardés
- « Votre nouveau restaurant à Namur » et « même les demi-fous » : voix du client (site d'origine, signature DESIGN.md).
- « deux passionnés de l’horeca » (accueil, À propos) : fait du client (dossier.md, phrase 1).
- Palette oxblood/or, Grenze Gotisch, plaque, double filet : DA protégée.

## Fait corrigé
- Horaires mercredi-vendredi : « Midi et soir » affiché comme acquis → « Midi et soir (à confirmer) » (donnees.json, `horaires.mercredi` à `vendredi`).

## Vérification
Build OK ; captures accueil, évènement, À propos en 1440 et 390 : DA inchangée, 0 débordement.
