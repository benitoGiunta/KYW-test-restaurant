# Anti-slop : La Brasserie du Quai, portfolio (23/12/2026)

## Mesures (impeccable 4.13.20)
| | total | slop | distincts |
|---|---|---|---|
| avant | 61 | 2 | 9 |
| après | 19 | 0 | 5 |

## Changements
- Texte : superlatifs et formules retirés (« authentique et variée » en H1, « vue imprenable », « vraie carte », « s'est posée », « La table, elle… »), titres rendus directs.
- UI : 4 surtitres retirés (jours de l'écailler repris en texte sur l'accueil), numéros 01/02 des listes, 2 flèches, 1 pastille en double.
- Qualité : interlignage 1,3 (nav, listes, avis), textes à 13 px minimum (`--t-xs`, frise, pastilles, plan ; DESIGN.md disait 12 px).
- Faux contenu : le formulaire de réservation dit maintenant qu'il n'envoie rien.

## Gardés
- `cramped-padding` (16) : sections et héros bord à bord, houle et plan (composition du gabarit, faux positif).
- `low-contrast` (3) : texte crème de l'en-tête sur la photo avec voile bleu ; le détecteur lit le fond écume sous la photo (vu en capture).
- Capitales Martian Mono (meta, citation) : typographie déclarée dans DESIGN.md.
- « Une expérience au fil de l'eau » : accroche du client. Houle animée et mot « marée » (404, loader) : concept.
- Pastilles « spécialités » et « à savoir » : composant du gabarit, contenu réel.

## Faits
Aucun fait corrigé.

## Hors périmètre (déjà présent avant)
- Accueil : la frise des horaires est plus large que sa colonne (1440 et 390), les services du soir ne se voient qu'en faisant défiler.
