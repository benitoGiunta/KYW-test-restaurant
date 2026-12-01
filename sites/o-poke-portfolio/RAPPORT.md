# RAPPORT o-poke-portfolio (QA, phase 3, 01/12/2026)

## QA
- Source : QA-build.md (agent captures) : 0 erreur console, 0 requête en échec, 0 débordement, 0 texte caché, audit 0 FAIL / 10 WARN (faux positifs connus : horaires répétés, sitemap/robots).
- Défaut corrigé : axe `color-contrast` (serious) sur /carte/, section « Onze sauces » : les pastilles `.sauce` (fond blanc) héritaient du texte clair de `.section--canard` (1,19:1 et 1,28:1). Correctif dans `src/styles/base.css` : `.sauce` en `--c-ink`, `.sauce em` en `#5b524a`.
- Vérification : rebuild OK, axe `color-contrast` sur les 4 pages en 1440 : 0 violation ; couleur calculée de `.sauce` = rgb(31, 26, 23).
- Non refait (déjà couvert) : captures complètes ; `commander` et `contact` n'avaient pas de dossier de captures dans QA-build, contrôlés ici seulement par axe contraste.
- Non vérifié : transitions de page (rideau) et loader, en capture ciblée.

## Placeholders
- Slogan « un bol, des baguettes, et le Marché Saint-Rémy » (marqué « exemple » à l'écran).
- E-mail : inconnu, jamais affiché.
- Reste de `site.ts` : tout élément `placeholder: true` porte une marque visible ; avis Takeaway.com (276 avis, « Incroyable ») issus du dossier.
- Crevette et gyoza : illustrations dessinées à l'estime.

## Points ouverts
- `gabarits/UTILISATION.md` à mettre à jour par la session mère (guinguette → o-poke).
- Publication par la session de correction (`pnpm index`, commit, `scripts/publier.sh`).

## Leçons structurelles
- Voir data/usage/test-3/lecons-proposees/o-poke.md.
