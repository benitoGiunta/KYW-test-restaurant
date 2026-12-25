# Leçons proposées : boplaw (avocats-2, publication)

- 2026-12-24 · publication : l'index du dépôt contient des modifications indexées d'autres sessions (suppressions et conflits UU hors boplaw) ; `git commit -- <chemins>` ne prend que les chemins nommés et laisse le reste. Ne jamais `git add -A` ni `git commit -a` dans cet arbre.
- 2026-12-24 · publication : le contrôle métier affiche les montants (« montant : … ») sans marque ALERTE quand ils sont exacts ; leur conformité se juge en les cherchant dans `site-actuel/textes/` et `donnees.json` (50, 65, 90, 110 à 150 euros : conformes).
- 2026-12-24 (boplaw awwwards) : les captures de l'orchestrateur montraient « ERR_CONNECTION_REFUSED » sur 5 pages sur 6 alors que couverture-<variante>.json disait complete:true ; captures-pages.sh devrait échouer si le serveur ne répond pas (vérifier la réponse HTTP avant de capturer).
- 24/12/2026 (correction boplaw portfolio) : une planche peut ne photographier que « ERR_CONNECTION_REFUSED » alors que couverture-<variante>.json dit complete (page matière) ; l'ouvrir et relancer captures-pages.sh ; le script de captures devrait refuser une page d'erreur.
- 24/12/2026 (correction boplaw/legacy) : captures-pages.sh a rendu « 6/6, complete » avec 6 planches « ERR_CONNECTION_REFUSED » ; le script devrait vérifier que la page servie répond (titre ou code HTTP) avant de déclarer la couverture.
