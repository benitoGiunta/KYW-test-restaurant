# Anti-slop : diabolo-events, legacy (23/12/2026)

## Mesures (Impeccable 4.13.20)
| | total | slop | quality | distincts |
|---|---|---|---|---|
| avant | 1 | 0 | 1 | 1 |
| après | 1 | 0 | 1 | 1 |

## Changements
- Texte : accroche du formulaire de devis (formule creuse remplacée par ce qu'il faut indiquer).
- Texte : « Une vraie course » devient « Course et podium » ; « Le service commence le soir » devient « Début du service ».
- Texte : chute à deux-points et triade retirées du chapô des formules.
- UI : étapes d'inscription numérotées 1, 2, 3 (sans zéro décoratif).
- Faux contenu : le formulaire de devis annonce avant l'envoi qu'il n'envoie rien sur cette maquette.

## Gardé
- `tight-leading` 0,95 : grands titres en Barlow Condensed (affirmation du podium), interlignage display voulu.
- « À table. Prêts. Raclez. », « D'abord les Qualifs. Ensuite la raclette. », critères en trois : voix du client.
- Capitales des titres et boutons, positions P3, P2, Pole position, carte par virages : signatures de DESIGN.md.
- Texte à 12 px : pied KYW (`packages/kyw-footer`, hors périmètre).

## Faits
Aucune correction. Le bandeau et les horaires ne tiennent pas compte des jours fériés (25/12 et 01/01 tombent un vendredi,
annoncé ouvert) : à vérifier auprès du restaurant.
