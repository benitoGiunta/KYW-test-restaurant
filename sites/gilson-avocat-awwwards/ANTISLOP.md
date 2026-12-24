# Anti-slop : gilson-avocat, variante awwwards (avocat v2, 24/12/2026)

## Mesures Impeccable 4.13.20 (`--no-config`, dist)
| | total | slop | quality | défauts distincts |
|---|---|---|---|---|
| Avant | 7 | 0 | 7 | 2 |
| Après | 7 | 0 | 7 | 2 |

## Changements
- Texte (404) : « L’adresse demandée n’existe pas. Celle du cabinet, elle, est bien la Place d’Hastedon. »
  devient « Cette adresse web n’existe pas. Le cabinet se trouve Place d’Hastedon 4/1, à Namur. » (chute en opposition).
- UI, faux contenu, faits : aucun changement.

## Passe manuelle
- Aucune capitale espacée, flèche décorative, dégradé de texte, lueur, ombre, marquee ni question posée à une personne.
- Repos : ni `repeat: -1`, `setInterval`, `wrap` ni boucle propre au site. `gsap.ticker` ne sert qu'à Lenis (`scroll.ts`)
  et au chargeur du moteur, qui n'est pas utilisé. Les cordons bougent à l'entrée du rang (< 1 s) puis sur interaction.
- Contrôle métier : aucune ALERTE ; les occurrences § 9 sont légitimes (mots du cabinet, diplôme, prestation).

## Signalements gardés
- `cramped-padding` `.pied__numero` (6 pages) et `.affiche__numero` (accueil) : filet de 2 px sous le grand numéro,
  composition du concept ; les captures 1440 et 390 montrent un espace entre les chiffres et le filet (faux positif).
- « une ligne directe pour chaque dossier » (h1) et « Aucune page au bout de cette ligne » (404) : concept (DESIGN.md).
- Textes repris du cabinet (valeurs, biographies) : la voix reste (R-37).

## Contrôle
Build vert. Captures 1440 et 390 (accueil, matières, 404, pied) : débordement nul, 0 erreur de page.
