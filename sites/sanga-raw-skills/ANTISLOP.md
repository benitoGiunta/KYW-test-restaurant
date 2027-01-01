# Sanga · raw-skills · passe anti-slop

## Mesures (Impeccable 4.13.20, dist/sanga/raw-skills)
| | total | slop | quality | défauts distincts |
|---|---|---|---|---|
| avant | 21 | 8 | 13 | 9 |
| après | 18 | 5 | 13 | 6 |

## Texte (18 passages)
- Chutes à deux-points reformulées : chapeaux accueil et carte, note bouillon, vedette, phrase `aria-live`, méta-descriptions.
- Questions rhétoriques retirées : « Votre bol choisi ? », « Un bol ce soir, ici ou chez vous ? ».
- Formules : « Des nouilles, un bouillon, un bol » devient « Soupes de nouilles et donburi » ; « Trois façons de tenir le bol » devient « Sur place ou chez vous » ; « Ce qu'on en dit après le dernier bol » devient « Avis de clients » ; « Reste à choisir votre bol » devient « Choisissez votre bol » ; 404 sans « Le reste de la carte vous attend ».

## UI
- 8 surtitres retirés (accueil 3, carte 1, esprit 1, 404 1, boutons de commande 2 sur infos). La baseline passe dans le paragraphe du héros, « erreur 404 » dans le texte.
- Capitales espacées retirées (pied de page, « Rue Saint-Loup » du plan). Titre des cases de commande à interligne 1,3, calé en bas.
- Faux contenu : aucun trouvé. Faits : aucun modifié.

## Contrôles
- Build OK, `verifier-livraison.mjs` OK. 5 pages à 390, 800 et 1440 : aucun débordement, aucun texte < 13 px, 0 erreur console. Captures accueil, carte, esprit, infos, 404 relues.

## Gardé
- `cream-palette` (5) : porcelaine tirée des photos, palette protégée.
- `cramped-padding` (11) : faux positifs (marge portée par `.conteneur`, filets de liste, plan SVG plein cadre).
- `tight-leading` (1, 1,10) : interligne de titre display.
- Étiquettes verticales « Colonne » et damier : signatures de DESIGN.md. `text-shadow` cobalt du h1 : lisibilité sur l'anneau.
- Les réserves F3 de REVUE-3 hors périmètre anti-slop restent ouvertes.
