# REVISION-1 · bord-o-wepion · portfolio

Hypothèse : la révision ciblée traite F0, F1, F2 ; F3 non traités (hors consigne).

| id | décision | changement | preuve |
|---|---|---|---|
| F0-1 | corrige | `Maree.astro` : phrase remplacée par « Le dimanche et les jours fériés, la cuisine reste ouverte en continu de 12h00 à 22h30. » | grep dist : 0 « se privatise / se repose » ; nouvelle phrase présente sur index et reservation |
| F0-2 | corrige | `ecailler.astro` : « à déguster sur place ou à emporter » (pain, beurre, mayonnaise supprimés) | grep dist : « beurre » seulement dans la carte (beurre noisette, plat réel de donnees.json) |
| F1 | sans objet | aucun finding | |
| F2-1 | corrige | `index.astro` : décompte des composantes supprimé, reste « pour 2 personnes » | grep dist : 0 « composante » |
| F2-2 | corrige | `histoire.astro` : panneau « S » supprimé ; bloc réduit à nom + rôle | mesure Playwright : .equipe 53 px (1440), 69 px (390) ; scrollWidth = largeur de viewport |
| F2-3 | corrige | `site.ts` : service « continu » quand ouverture < 16h et fermeture > 20h ; libellés frise, infobulle et badge (`setup.ts`) adaptés | dist : « service continu de 12:00 à 22:30 » (dimanche) |
| F2-4 | corrige | numéros retirés des listes de plats/plateaux/écailler/carte (classe `index--plat`, CSS base.css) ; eyebrows retirées : « La carte » (accueil), « L'équipe », « En quatre points », « Ce qui compte ici » ; numéros du plan conservés | grep dist : 0 `index__num` sur index, carte, ecailler |

Rebuild : `pnpm build:site` OK, `pnpm index` OK. Aucune décision de DESIGN.md modifiée. Pas de commit ni de publication (arbre partagé, hors consigne).
Réserve : le serveur de mesure (port 4871) s'est arrêté seul à cause d'une erreur Node ; la mesure a répondu, probablement via un autre serveur sur ce port servant le même dist/. Aucune capture visuelle relue.
