# RAPPORT d08 « Rack de besoins »

Concept : un besoin = un module à sa hauteur U inséré dans un rack dessiné, puis devenu panneau plein écran.

## QA (phase 3, 23/12/2026)
- Build OK, 14 pages. 13 routes et la 404 parcourues à 1440, 1024, 390 et 360 : 0 erreur console, 0 débordement, un h1 par page, aucune violation axe sérieuse (1440 et 390).
- LCP mobile (CPU 4x, réseau bridé) 1,2 à 1,5 s et CLS 0 sur 4 pages ; desktop < 0,4 s.
- Clavier (accueil, devis) : seul arrêt signalé, le champ date (faux positif connu).
- Corrigé : rack de l'accueil à 278 px au lieu de 358 px en mobile (colonnes implicites) ; tiret dans les horaires ; titre et phrase répétés sur les pages besoin ; meta descriptions courtes.

## Placeholders
Certifications « à confirmer (illustratif) » ; fréquence et prix de maintenance non affichés ; meta description par défaut ; photos des types de locaux tirées de chantiers réels, pas forcément du type de la ligne (note affichée) ; `public/og.jpg` = spots d'un bureau.

## Ce qui manque
Photo de caméra (dessin au trait), certifications confirmées, conditions des contrats.

## Leçons structurelles
- Une règle `grid-column: 1 / span 6` plus spécifique que la règle mobile `1 / -1` crée des colonnes implicites : rétrécit le voisin sans débordement détectable ; mesurer la largeur des blocs à 390.
