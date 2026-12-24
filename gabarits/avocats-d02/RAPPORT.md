# Rapport : avocats-d02

Concept : le visiteur lit sa propre phrase, elle s'écarte, et l'avocat qui y répond monte dans l'arche.

## Données d'exemple (marquées « exemple »)
Étapes et documents du premier rendez-vous, durée et coût, visio, disponibilités, assurance de responsabilité civile.

## Manque
- Portraits de Me Colot et Me Pierard (initiales) ; portrait de Me van Helleputte en faible définition (172 px).
- Avocat désigné pour le pénal ; incohérence à faire trancher : Me Bayet répond à la phrase circulation à l'accueil, la fiche matière désigne Me de Fauconval.
- Le dossier donne « collaborateur » aussi pour les avocates : accord à confirmer avec le cabinet.
- Chiffres d'expérience et affiliation Eurojuris retirés faute de preuve.

## QA
- Build : 22 pages. Audit : 0 FAIL ; WARN restants : répétitions de phrases issues du dossier, robots.txt et sitemap non vus sous le chemin du gabarit (noindex posé).
- Accueil : 0 erreur console, 0 violation axe, CLS 0, LCP mobile 1,0 s (mesure faite avant les retouches de phase 3).
- Phase 3 : tirets retirés des horaires, titres ramenés à 70 caractères, descriptions des avocats complétées, favicon et image de partage propres au gabarit ; contrôle à 1440, 820 et 390 px de 8 pages sans débordement ni erreur console.

## Leçons structurelles
- Une phrase géante coupée en deux colonnes exige des accroches courtes ou des césures écrites à la main.
- Les horaires en texte libre avec tiret demi-cadratin déclenchent l'audit sur toutes les pages : écrire « à ».
