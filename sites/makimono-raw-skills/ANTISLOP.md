# Passe anti-slop, makimono-raw-skills

Impeccable 4.13.20 (`--no-config`, dist/makimono/raw-skills/) :

| | total | slop | quality | défauts distincts |
|---|---|---|---|---|
| avant | 6 | 5 | 1 | 2 |
| après | 5 | 5 | 0 | 1 |

## Texte (Avoid AI Writing FR)
- Accueil : sur-titre « Rue Saint-Loup · Namur » retiré (kicker qui répétait le h1 et le pied), avec son CSS.
- Accueil : « Huit pièces, pas une de moins » devient « Huit pièces par roll » (PLAN-SECTIONS.md aligné) ; chute à deux-points du chapeau remplacée par une virgule.
- La maison : chapeau sans « au cœur de Namur » ni triade à deux-points ; méta-description sans « créatif, rapide et frais » ; « À table, ce qui compte » devient « À table ».

## UI et qualité
- Interlignage de la citation 1,25 vers 1,3 (seul signalement quality) ; légende des coupes et libellé du filtre 1,2 vers 1,3.
- Cibles 44 px : navigation d'en-tête, liens du pied, index de la carte.

## Gardé
- `cream-palette` (5) : fond riz #FBF6EC, palette protégée (DESIGN.md).
- Ombres pleines nori (bandes photo, h2, survol des boutons) : « Bande de nori », concept déclaré.
- Voix du client (manifeste, « Rapide & frais », « Fait avec amour ») ; « Ce roll s'est déroulé » (concept).
- Flèches déjà en SVG ; tirets demi-cadratins des plages horaires et de jours (signalés par audit.mjs, typographie correcte).
- Noms de plats et titres de familles à interlignage 1,1 : titres en police d'affiche.
- Aucun faux contenu trouvé ; avis « Exceptionnel. » et 4,6/5 (532) conformes à donnees.json. Aucun fait modifié.

## Contrôles
Build OK. 5 pages à 390, 768, 800, 1280 et 1440 px : aucun débordement, aucun texte < 13 px. Captures accueil et La maison (1440, 390) : site inchangé d'aspect. `audit.mjs` : 0 FAIL.
