# Anti-slop · yummy-ramen · raw-skills (31/12/2026)

## Mesures Impeccable 4.13.20 (dist/yummy-ramen/raw-skills)
| | total | slop | quality | défauts distincts |
|---|---|---|---|---|
| avant | 3 | 2 | 1 | 3 |
| après | 0 | 0 | 0 | 0 |

## Changements
- **UI** : les 2 surtitres au-dessus de titres retirés (accueil, h1 et plat signature). La mention « Yummy’s signature ramen, n° 18 » passe sous le titre, à côté du prix ; l'adresse du héros reste au dernier bloc et au pied.
- **UI** : capitales espacées retirées (libellés de la carte, titres de cadre) ; halo (`text-shadow`) du h1 retiré ; rangées du héros mobile renumérotées.
- **Qualité** : interligne de la phrase d'horaires 1,25 → 1,35.
- **Texte** : triades, chute à deux-points et question rhétorique réécrites (chapeaux accueil, carte et le bol, titres des menus, du bol, des boissons et des fins de page, 404, méta de la carte) ; CTA « Venir chez Yummy » → « Voir l’adresse et les horaires ».
- **Texte** : « (Yummy’s signature ramen) » n'est plus répété sous le même libellé dans la sélection de la carte.
- **Faux contenu** : rien à retirer. Aucun fait modifié.

## Contrôle
Build et `verifier-livraison.mjs` OK. Captures 1440 et 390 des 5 pages, aucun débordement à 1440, 800 et 390. Palette, polices, mise en page et concept inchangés.

## Gardé
- Composants de la carte (bande verticale, cadre-prix, pastilles numérotées, anneau rouge) : signatures de DESIGN.md.
- Flèches SVG des CTA et liens externes ; h1 « La carte, numéro par numéro » et 404 « Ce numéro n’est pas à la carte » (liés au concept).
- Ombre du CTA mobile collant (le détache du contenu).
