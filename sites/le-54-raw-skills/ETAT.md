# ETAT · le-54 · raw-skills · fin de phase 3 (2027-01-01)

## Fait
- Phases 1 et 2 : direction « losange doré + touche bleue », 5 pages, mouvement signé (`src/styles/motion.css`, view transitions natives).
- Phase 3 : QA R1-R22 (`CONTROLE.md`), corrections, `RAPPORT.md`, build final OK et `verifier-livraison.mjs` OK.

## Reste
- `pnpm index` et commit : non faits (dossier non versionné).
- Audit `audit.mjs` non relancé après corrections.
- CTA collant mobile non posé (restaurant à réservation ; bouton d'en-tête sticky).

## Pièges
- `serve.mjs` sert la 404 racine pour une adresse inconnue : contrôler `404.html` directement.
- `.plan > svg` : un sélecteur `.plan svg` attrape aussi l'icône du lien.

## Commandes
`scripts/q.sh le-54-raw-skills-build node scripts/build-site.mjs sites/le-54-raw-skills` puis `node sites/le-54-raw-skills/verifier-livraison.mjs dist/le-54/raw-skills`.
