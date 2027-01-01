Anti-slop : avant 14/10 → après 8/4 (Impeccable 4.13.20)

# Correction 1 · yang-guo-fu / raw-skills (2027-01-01)

| id | catégorie | décision | changement | preuve |
|---|---|---|---|---|
| RS-01 | brouillon | corrige | « Prix relevés sur la commande en ligne » devient « Tarifs de la commande en ligne » (accueil, carte) | build, scan brouillon à 0 |
| RS-02 | brouillon | corrige | « Dimanche : horaire non communiqué » devient « Dimanche : renseignez-vous au 081 60 08 89 » (numéro insécable, vu à la capture) | `.shots-a4-apres-yang-guo-fu-raw-skills/infos/` |
| RS-03 | contenu | corrige | titre « Midi et soir, six jours » devient « Midi et soir » | idem |
| RS-04 | slop | corrige | cinq surtitres retirés | `.shots-a4-apres-yang-guo-fu-raw-skills/` |
| RS-05 | slop | corrige | courbe `--tampon` sans dépassement | impeccable après |
| RS-06 | slop | corrige | « Le bol vous attend » devient « Horaires et commande » | `.shots-a4-apres-yang-guo-fu-raw-skills/accueil/` |
| V-01 | contenu | a_verifier | téléphone : seul 081 60 08 89 est affiché (site actuel) ; restaurants.json donne +32 475 94 88 89 | donnees.json `manques` |
| V-02 | contenu | a_verifier | horaire du dimanche inconnu | donnees.json `horaires.dimanche` = null |
| V-03 | contenu | a_verifier | horaires du lundi au samedi : une source tierce (Namur CentreVille) les contredit | donnees.json `manques` |

Signalements Impeccable restants, préexistants : `low-contrast` (chiffres de 24 px gras et numéro de rue de 43 px, grand texte, seuil 3:1 atteint : faux positif), `cramped-padding` (sceau rond), `cream-palette` et `organic-clip-path` (palette et concept, gardés).

Photos de salle, de façade et d'équipe absentes : aucune n'est affichée, rien à corriger.
