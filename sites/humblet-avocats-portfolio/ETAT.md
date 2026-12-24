# ETAT · humblet-avocats portfolio · construction-2 (phase 2/3)

## Fait
- Gabarit avocats-d06 choisi (DESIGN.md), contenu réel dans `src/data/site.ts`, toutes les pages (18), photos, favicon,
  og.jpg, JSON-LD, mentions. Build OK (`dist/humblet-avocats/portfolio/`).
- Ligne ajoutée à `data/avocats/UTILISATION-gabarits.md`.

## Fait (phase 2, 24/12)
- Traits au stylo réparés (`src/motion/trait.ts`) : ils étaient troués sur les mots longs, au repos comme en mouvement.
- Liens au fil du texte en ligne (`.link--fil`), cibles 44 px (pied, liens seuls, sommaire au téléphone).
- Menu « Sommaire » : Échap, appui hors menu et clic sur un lien le referment.
- Espace manquante des titres « § 3.x » ; CSS mort du gabarit retiré (classeur, conditions, situations, pastille exemple).
- Contrôle ciblé sur les 18 pages (1440, 390, 320 en reduced motion) : 0 débordement, 0 erreur console, 0 texte caché ;
  clics de l'en-tête, menu, erreurs du formulaire, feuille de transition et pied KYW vus. Build OK.

## Reste
- Phase 3 : shoot complet (agent « captures »), audit, contraste (axe), RAPPORT.md (grep déontologique), `pnpm index`,
  commit et push. `public/og.jpg` (composition simple) à juger.
- `gabarits/avocats-d06` (protégé) garde les défauts des traits troués et de l'espace « § 3.x » : à reporter.

## Décisions
- Formulaire : mailto préparé, mise en garde visible, `data-endpoint=""`, pas de partie adverse.
- Honoraires toujours affichés avec frais, TVA et méthodes (accueil et page honoraires), jamais de taux isolé ailleurs.
- « Success fee » : mots du cabinet (« prime de réussite » remonte au grep : légitime).
