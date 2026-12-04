# Révision 1 · de-vous-a-nous · legacy

Périmètre : F0 (aucun), F1, F2. Les F3 ne sont pas traités (hors consigne).

| id | décision | changement | preuve |
|---|---|---|---|
| F1-1 | corrigé | `src/pages/index.astro` : colonnes « Menu » et « Sélection de vins » (plus de « Sans vins » / « Avec vins »), aucun total | grep `dist/` : « Avec vins » et « Sans vins » absents, « Sélection de vins » présent en en-tête |
| F2-1 | corrigé | `src/pages/index.astro` : phrase « La sélection de vins accompagne… » supprimée | grep `dist/` : 0 occurrence |
| F2-2 | corrigé | `src/layouts/Base.astro` : `openingHoursSpecification` générée depuis `horaires` | JSON-LD du dist : 8 plages (mer. à ven. 12:00-14:00 et 19:00-21:00, sam. 19:00-21:00, dim. 12:00-14:00), rien lundi et mardi |

Build : `pnpm build:site` passé via q.sh. Aucune capture (changements de texte et de JSON-LD uniquement). F3-1 à F3-7 restent ouverts.
