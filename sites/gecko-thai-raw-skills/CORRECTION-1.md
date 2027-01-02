Anti-slop : avant 17/5 → après 17/5 (Impeccable 4.13.20)

| id | catégorie | décision | changement | preuve |
|---|---|---|---|---|
| P1 | disposition | corrige | `.pied .pied__signe { margin-top: 2.5rem }` | écart mesuré 0 → 40 px ; capture shoot.mjs de l’accueil vue (.shots-a4-apres-gecko-thai-raw-skills/accueil, supprimée après contrôle) |
| P2 | disposition | corrige | `.lien-externe` relatif, `.sr` ancré en haut à gauche | pas de débordement horizontal à 390 et 1440 |
| P3 | slop | corrige | titres « Adresses et horaires », « Les équipes de Namur et de Grez-Doiceau », « La carte numérotée » ; chapeau « La carte est numérotée de 11 à 82. » | build ; carte, infos et maison vues par captures Playwright 390 et 1440 (shoot.mjs trop lent sur ces trois pages, arrêté) |
| P4 | slop | refuse | rangée « En bref » : la corriger change la mise en page | planche maison |
| — | slop | refuse | 17 signalements restants : natte, ombre d'encre, fond riz, titre serré, déclarés dans ANTISLOP.md | mesure inchangée |

Points du développement vérifiés : chaque adresse est affichée avec le téléphone du même établissement ; aucune note 4,6 / 521 avis dans les pages ; « Pas de précuit, pas de réchauffé » gardé (formule du client, ANTISLOP.md).
