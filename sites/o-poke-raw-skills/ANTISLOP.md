# ANTISLOP · O'Poké (raw-skills), passe du 01/01/2027

## Mesures Impeccable 4.13.20 (`dist/o-poke/raw-skills/`)
| | total | slop | quality | distincts |
|---|---|---|---|---|
| avant | 10 | 5 | 5 | 6 |
| après | 10 | 5 | 5 | 6 |

## Texte
- h1 carte « La carte, du bol aux boissons » → « La carte » ; h1 sauces « Un bol se finit à la sauce » → « Les sauces » (titre et méta-description sans formule ni points de suspension).
- Accueil : intro sans chute à deux-points ; h2 « Six gyoza, quatre karaage, cinq takoyaki » (triade) → « Les entrées japonaises ».
- Infos : « Cinq jours, deux services » → « Du mercredi au dimanche » ; question rhétorique → « Appeler O'Poké ».
- Carte : « prix à confirmer » (mention de méthode, refusée par `verifier-livraison.mjs`) → « prix exact à la commande » sur les deux Arizona (3,90 € et 3,80 € dans donnees.json).

## UI / qualité
- Cibles de 44 px pour la navigation et les boutons des sauces (zone `::after`, rendu inchangé) ; vérifié à 390 et 1440 px.
- Contrôlé à 390, 800 et 1440 px : aucun débordement, aucun texte sous 13 px, aucune erreur JS. Ni capitales espacées, ni glyphes d'icône, ni boucle relevés.
- Aucun faux contenu retiré. `verifier-livraison.mjs` : OK après la passe.

## Gardé, et pourquoi
- `cream-palette` (×5) : fond « riz » de la palette déclarée au DESIGN.md.
- `cramped-padding` (×5) : faux positifs, le contenu est dans `.cadre`, en retrait de la gouttière (captures).
- 404 « Ce bol est vide » : liée au concept (anneau vide), suivie d'une phrase explicite.
- Anneau, bol, baguettes, tirets, « O » rouge, citation « Incroyable » et note Takeaway (dossier.md), mentions « Photo d'illustration » : signatures ou faits.
- Images og : non régénérées (titres factuels).

## À signaler
- PLAN-SECTIONS.md et les revues citent les anciens titres.
