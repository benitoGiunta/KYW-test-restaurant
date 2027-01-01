# ETAT · brasserie-le-bovesse-raw-skills · publication (phase test)

## Fait
- Verifier de livraison R19 passe sur dist/brasserie-le-bovesse/raw-skills (polices, pages, 404).
- Dist raw-skills commité avec les sources du site (chemins explicites, sans git add -A) ; publication vers la branche publication via scripts/publier.sh.

## Reste
- Validation client des horaires ; morph de transition à revoir dans un vrai navigateur.

## Pièges
- verifier-livraison.mjs : passer le dist en argument depuis la racine.
- Ne pas committer pnpm-lock.yaml, data/restaurants/brasserie-le-bovesse, data/suivi.html ni dist/portfolio/cdm.json (modifications hors périmètre).
