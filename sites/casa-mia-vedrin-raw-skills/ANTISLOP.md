# Anti-slop · casa-mia-vedrin · raw-skills (02/01/2027)

## Mesures (Impeccable 4.13.20, `detect --no-config` sur dist/)
| | total | slop | quality | distincts |
|---|---|---|---|---|
| avant | 19 | 18 | 1 | 6 |
| après | 11 | 10 | 1 | 3 |

## Changements
- Texte : « au cœur de » retiré (2 titres, 2 méta) ; questions rhétoriques « Une table ce soir ? » et « Le choix est fait ? Il reste la table. » → « Réserver une table » ; « La carte, elle, est toujours là » retiré de la 404 ; titres parallèles de La maison réécrits en titres descriptifs ; « Bon à savoir » → « Services et paiement » ; « Et pour ceux qui ne prennent pas de pizza » → « Les plats hors pizzas » ; bouton de la carte aligné sur « Appeler pour réserver ».
- « Simplicité, convivialité, générosité » : présenté comme citation du client (dossier.md, source la-carte.be) au lieu de « trois mots que l'équipe s'est donnés ».
- UI : surtitres « Erreur 404 » et « Cuisine et bar » retirés (« Erreur 404 » repris dans le texte) ; 5 libellés en capitales espacées passés en casse de phrase ; halo orange autour de la photo du four (accueil) retiré.
- Faux contenu : rien à retirer. Faits : aucun changé.

## Signalements gardés
- `overused-font` (Instrument Sans) et `cream-palette` : DA protégée (DESIGN.md).
- `cramped-padding` sur `.scene` : voulu, les coupoles du héros montent du bas de la section.

## Gardé en cas de doute
- H1 404 « Cette page n'est pas sortie du four » (voix du concept) ; flèches SVG des boutons ; lueur de braise dans les bouches (signature) ; « — » des midis sans service dans le tableau.

## Contrôles
Build et `verifier-livraison.mjs` OK ; captures 1440 et 390 des 5 pages, aucun débordement horizontal.
PLAN-SECTIONS.md cite encore les anciens titres.
