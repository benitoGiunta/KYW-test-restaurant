# ETAT, la-cittadella-portfolio, revue 1 (relecteur-site) terminée
- Fait : REVUE-1.md écrit, verdict A_CORRIGER (F0 0, F1 2, F2 8, F3 6). Texte du dist confronté à donnees.json/dossier.md/carte.json (0 écart de prix) ; axe complet, débordement, console, 4xx sur 6 pages x 2 largeurs ; planches lues (accueil, histoire, livraison, réservation, carte, pied de page).
- Reste : la révision traite F1-1 (note interne histoire.astro:55), F1-2 (contraste 4,05:1 corail/encre), puis les F2. Non vérifiés : loader, captures mobile histoire/réservation (générées dans le scratchpad, non lues).
- Pièges : la « 404 » du shoot est la réponse brute de serve.mjs ; axe de shoot.mjs ne voit pas `contentinfo` dupliqué ni les contrastes de /livraison/ ; le serveur de revue (port 4761) est arrêté.
