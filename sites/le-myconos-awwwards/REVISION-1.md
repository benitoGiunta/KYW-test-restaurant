# Révision 1 · Le Myconos · awwwards

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1-1 | corrigé | `src/data/site.ts` : source « Trouve Ton Resto, avis d’une cliente (sans date) » | grep `dist/.../histoire/index.html` : 1 « Trouve Ton Resto », Sluurpy reste sur l’autre avis seulement |
| F2-1 | corrigé | `src/pages/histoire.astro` : photo `fleurie` remplacée par `ruelle` (05, sans horodatage) | crop du coin bas droit de 05 : aucune date ; build OK |
| F2-2 | corrigé | `site.ts` : phrase « Le mois varie… » supprimée | grep dist : 0 occurrence |
| F2-3 | corrigé | `reservation.astro` : « Une mention « Plats à emporter » figure en vitrine. » | grep dist : 0 « à demander sur place » |

F3 non traités (hors liste). Hypothèse : photo 05 choisie car déjà utilisée ailleurs sans défaut. Pas de capture complète (révision ciblée). Build : `scripts/q.sh revision-build pnpm build:site` OK. Aucun serveur lancé. DESIGN.md inchangé.
