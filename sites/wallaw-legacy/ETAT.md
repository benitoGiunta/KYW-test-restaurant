# ETAT · wallaw-legacy · phase 3 (construction-3), 24/12/2026 : TERMINÉ

## Fait
- Phases 1 à 3. QA : pages hors crawl capturées (390 et 1440), aucun texte sous 17 px hors pied KYW, contrôle métier sans ALERTE.
- Correction : « Matières préférentielles » devient « Matières » sur la page Équipe.
- sloplint --render : 0 FAIL, 0 REFLEX (waivers 23, 44c, 59).
- RAPPORT.md, DESIGN.md (checklist), entrée `.hallmark/log.json` (faite en phase 2).

## Reste
- `pnpm index` (dist/index.html partagé) : à faire à la publication.

## A vérifier avant envoi
- Lien actuel de C. Bothy et A. Embrechts avec Wallaw (A. Embrechts est la personne de la base KYN).
- Pourcentage sur l'enjeu (seulement en complément d'un honoraire de base).
- Liens externes en 403 ou sans réponse depuis le conteneur (RAPPORT.md, QA).

## Pièges
- sloplint : passer `src/styles/page.css src` avec une `--url` par route sur `dist/` servi ; le statique ne suit pas l'`@import`.
- Photos du site d'origine : coins arrondis incrustés (associés recadrée de 6 px).
