# Leçons · portfolio-cadrage

- 23/12/2026 (avocats) : `artefacts/propositions-lot/data.json` du dépôt de prospection tient sur une seule ligne (~1 Mo) : un `grep -n` renvoie tout le fichier ; filtrer par `jq '.propositions[]|select(.id==N)'` (champs utiles : entreprises[].nom, site_url, structure, qualite.nb_mots/formulaire/reservation_en_ligne).
- 23/12/2026 (avocats) : le résumé de WebSearch peut reprendre une source datée comme vérité (« honoraires d'avocat hors TVA en Belgique », faux depuis 2014) ; recouper toute règle fiscale ou légale avec sa date avant de l'écrire dans la fiche.
- 2026-12-23 familles : la composante connexe (3 codes sur 5 dont S) enchaîne presque tout quand un S domine (S2 : une famille de 86 sur 126) → scinder les composantes géantes par palette puis imagerie, contrôler sur vignettes et le noter dans FAMILLES.md.
