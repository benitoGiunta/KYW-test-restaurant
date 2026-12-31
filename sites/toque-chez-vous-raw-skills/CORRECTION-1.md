Anti-slop : avant 37/27 → après 37/27 (Impeccable 4.13.20)

Signalements restants, tous déclarés gardés dans ANTISLOP.md : italique Cormorant (DESIGN.md), fond crème (palette), surtitre « broderie » de l'accueil, cramped-padding (faux positifs).

| id | catégorie | décision | changement | preuve |
|---|---|---|---|---|
| R1 | contenu | corrige | JSON-LD `LocalBusiness` au lieu de `Restaurant`, sans champs de restaurant | dist : `"@type":"LocalBusiness"` |
| R2 | langue | corrige | « Montant libre. Un repas du chef… » | dist accueil |
| R3 | slop | corrige | « Le chef, Quentin Dupont » ; « Un tartare préparé par le chef. » | .shots-a4-apres-toque-chez-vous-raw-skills/accueil (supprimé après contrôle) |
| R4 | slop | corrige | flèches retirées des liens internes (accueil, 404) | idem accueil |
| R5 | contenu | corrige | titre « La cuisine du chef » | .shots-a4-apres-toque-chez-vous-raw-skills/planche.png, page chef (supprimé après contrôle) |
| R6 | contenu | corrige | « Les autres sites du chef » | .shots-a4-apres-toque-chez-vous-raw-skills/planche.png, page devis (supprimé après contrôle) |
| R7 | contenu | corrige | à partir du 1/02/2027, la date de session n'est plus annoncée (calcul au build) | src/data.js |
| R8 | contenu | impossible (a_verifier) | suite du walking dinner Découverte B absente de donnees.json (PDF du client), rien d'inventé | donnees.json |

Points du développement : adresse BCE de Namur absente du site (seule l'adresse de Spontin, publiée par le client) ; menu des fêtes 2026 déjà retiré ; atelier du 8/12 déjà remplacé par « fin janvier, date à annoncer » (publié par le client, à vérifier).
