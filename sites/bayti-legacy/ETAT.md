# ETAT bayti-legacy — publication test-3 (2026-11-30)

## Fait
- Build `pnpm`-équivalent `scripts/build-site.mjs` OK, noindex et pied KYW présents, 404.html présent.
- `dist/bayti/legacy/` régénéré depuis les sources de la branche de travail ; `dist/index.html` régénéré (lien présent).
- Vérification locale (serveur port 4620, arrêté) : pied KYW présent sur la page d'accueil, lien dans l'index.
- Verdict de revue retenu : A_CORRIGER sans F0/F1 (REVUE-1).

## Reste
- Mise en ligne : non faite (branche « publication » réservée à `scripts/publier.sh` par la session de correction).

## Pièges
- Sources legacy modifiées non commitées avant cette passe : commitées avec le dist reconstruit.
