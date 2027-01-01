Anti-slop : avant 6/2 → après 6/2 (Impeccable 4.13.20)

**Attention : ne pas lancer `build-site.mjs` sur ce site avant d'avoir récupéré les sources à jour** (R-02). La correction R-01 est faite directement dans `dist/` et serait perdue par un build.

| id | catégorie | décision | changement | preuve |
|---|---|---|---|---|
| R-01 | contenu (important) | corrige | `dist/atelier-terroirs/raw-skills/carte/index.html` : menu daté « du 7 au 20 décembre 2026 », fourchette à emporter datée « semaine du 11 décembre 2026 », sans « dernier menu connu / dernière liste connue » | data/review/atelier-terroirs/captures/raw-skills-01.webp (desktop et mobile, dist local) ; scan brouillon vide |
| R-02 | fonctionnel (important) | impossible | `src/` est antérieur à la révision et à l'anti-slop ; le commit 458e59b51 n'a pris que `dist/`. Aucune copie trouvée (arbre, stash, blobs git). `src/` laissé tel quel ; à reporter aussi : les deux phrases de R-01 | build d'essai différent du dist sur les 5 pages, puis dist restauré (`git status` propre avant R-01) |

Adresse : seule « Rue des Hayettes 3, 5150 Floreffe » est affichée (donnees.json ; Suarlée n'apparaît pas). Suggestions du moment : conformes au relevé du 01/01/2027 (`site-actuel/pages/menus`), qui n'en liste que deux.
