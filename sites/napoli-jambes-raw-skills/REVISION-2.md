# Révision raw-skills · Pizzeria Napoli Jambes · passe 2

Révision ciblée de REVUE-2.md (F0 : 0, F1 : 2, F2 : 1). F3 hors périmètre, non traités.

| Id | Décision | Changement (fichier) | Preuve |
|---|---|---|---|
| F1-1 | corrigé | Ruban de l'accueil : nombre de pizzas pour les familles en deux tailles ; titre « La carte en sept familles », sans total (`src/pages/index.astro`) | Accueil 1440 : 30, 13, 21, 4, 7, 5, 20 |
| F1-2 | corrigé | Fior di latte des spéciales 30 cm (même nom, même prix que dans Pizzas) écartée avant tous les comptes (`src/data.ts`) ; R12 de `DESIGN.md` mis à jour | Carte : 1 seule « Fior di latte », « 13 pizzas, 26 prix » ; Maison : « 43 pizzas », « 142 références » ; 0 « 143 références » dans `dist/` |
| F2-1 | corrigé | Libellé de l'avenue en 0,75 rem sans interlettrage jusqu'à 23,5 rem, pour couvrir aussi 360 px où il touchait les bords (`src/styles/site.css`) | Infos 320, 360, 390, 1440 : boîte du texte à l'intérieur du plan |

Build : `pnpm build:site` via `scripts/q.sh`, réussi.

Côté données : `donnees.json` liste « Pizza fior di latte » (13,00 €) dans « Pizzas 30cm » et dans « Pizzas spéciales 30cm » ; à confirmer avec le restaurant. Le fichier n'a pas été modifié.

Reste ouvert : les F3, dont F3-1 (erreur console `ViewTransition` vue une fois au shoot, non reproduite par la revue, non revérifiée ici).
