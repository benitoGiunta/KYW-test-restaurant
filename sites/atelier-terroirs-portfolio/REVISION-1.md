# Révision 1 · L'Atelier Terroirs (portfolio)
Révision ciblée : F0 (aucun), F1, F2. Les F3 ne sont pas traités, hormis ceux obtenus gratuitement (espaces insécables dans les lignes du menu, « hiver 2026 » remplacé par « décembre 2026 »).

| Finding | Décision | Changement | Preuve |
|---|---|---|---|
| 1 formule 24 € inventée | corrigé | `src/data/site.ts` : description « Deux services, composition à confirmer auprès du restaurant, … » | rendu /carte/ relu ; grep `dist/` sans l'ancien texte |
| 2 menu du moment, perte du « ou » | corrigé | `site.ts` (menuMoment : 3 lignes Entrée / Plat / Dessert avec « ou »), `Sommaire.astro` + `carte.astro` (option `sansNum`, plus de numéros 01 à 06 ; la numérotation de la suite démarre à 01) | capture `carte.png` (desktop) |
| 3 commandes à distance | corrigé | `emporter.astro` : formulation fidèle à la source | grep dist |
| 4 date 11 décembre | corrigé | `site.ts` : « Au comptoir, cette semaine » | grep dist : 0 « semaine du 11 » |
| 5 moutarde locale | corrigé | `site.ts` : « moutarde Bister » | grep dist : 0 « moutarde locale » |
| 6 note de travail | corrigé | `origines.astro` : paragraphe retiré (info à garder dans RAPPORT.md) | grep dist : 0 « Photos de bouteilles » |
| 7 contraste annotations | corrigé | `base.css` : `.ligne__annot` sans `opacity: 0.85` | mesure : 5,95:1, opacité 1, 20,8 px (`.annot` sur /carte/) |
| 8 adresse à confirmer | corrigé partiellement | pas de changement de rendu (la revue demande de la signaler au client) : réserve à reporter dans RAPPORT.md ; plan « schématique » non modifié | à faire côté client |

Hypothèses : « composition à confirmer » affiché sur la carte plutôt que supprimer la description. Build : `pnpm build:site` OK, 8 pages. Pas de revérification des autres pages (revue suivante). `ligne__num` des plats à la carte inchangé, accueil : « N lignes » compte désormais 3 lignes de menu au lieu de 6.
