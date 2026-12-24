# ETAT · humblet-avocats portfolio · construction-1 (phase 1/3)

## Fait
- Gabarit avocats-d06 choisi (DESIGN.md), contenu réel dans `src/data/site.ts`, toutes les pages (18), photos, favicon,
  og.jpg, JSON-LD, mentions. Build OK (`dist/humblet-avocats/portfolio/`).
- Ligne ajoutée à `data/avocats/UTILISATION-gabarits.md`.

## Reste
- Phase 2 : vérifier le mouvement hérité (`src/motion/annot.ts`, `feuille.ts`) avec le nouveau contenu.
- Phase 3 : shoot, audit, clics de l'en-tête, pied KYW visible, 390 px (tableau des frais, logo, h1), contraste des
  classes héritées, `scripts/q.sh`, RAPPORT.md, `pnpm index`, commit.
- Nettoyage possible : règles CSS inutilisées du gabarit (`.classeur`), `public/og.jpg` (composition simple à juger).

## Décisions
- Formulaire : mailto préparé, mise en garde visible, `data-endpoint=""`, pas de partie adverse.
- Honoraires toujours affichés avec frais, TVA et méthodes (accueil et page honoraires), jamais de taux isolé ailleurs.
- « Success fee » : mots du cabinet (« prime de réussite » remonte au grep : légitime).
