# ETAT publication · sushi-world-namur (phase test)

Fait : build de contrôle des trois variantes (portfolio, awwwards, legacy) OK, index régénéré (85 restaurants, 80 complets).
Portée des gates : F0/F1 absents des dernières revues (portfolio REVUE-2 : F0/F1 aucun ; awwwards REVUE-2 : PUBLIABLE ; legacy REVUE-2 : aucun F0/F1).
dist/ déjà commité et identique au build : seul le suivi (data/suivi.html, dist/suivi/index.html) change.
Non fait volontairement : aucun push sur la branche « publication » (réservé à scripts/publier.sh, session de correction, agents/publication.md). Mode figé : agents/ non modifié.
Reste : vérification locale (serveur de contrôle) puis publication par la session de correction.
Piège : arbre sale (QA-*.md non suivis) : ne jamais git add -A.
