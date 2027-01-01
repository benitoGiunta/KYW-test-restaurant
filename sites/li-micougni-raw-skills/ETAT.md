# ETAT · li-micougni · raw-skills · après publication (test)

## Fait
- Publication de la variante raw-skills. REVUE-2 : F0 et F1 aucun (gate publiable), F2-1 à F2-3 et F3 tenus selon la revue.
- Build de contrôle OK (`scripts/build-site.mjs`, 5 pages, noindex et pied KYW).
- `scripts/index.mjs` relancé : dist/index.html met à jour la ligne li-micougni (135 restaurants, 123 complets).
- Commit des chemins du site et de dist/li-micougni/raw-skills seulement (pas de `git add -A`), puis commit séparé du suivi (data/suivi.html, dist/suivi/index.html).
- Vérification locale : voir compte rendu de l'agent publication.

## Reste
- Rien côté publication. La mise en ligne reste à faire après correction du restaurant (hors de ce rôle).

## Pièges
- L'arbre est sale (data/restaurants/li-micougni/*, autres dist) : ne pas committer ces fichiers.
- Le restaurant a encore des variantes non publiées (legacy, portfolio, awwwards) : hors périmètre de ce run.
