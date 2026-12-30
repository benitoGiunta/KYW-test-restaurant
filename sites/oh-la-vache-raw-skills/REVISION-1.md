# Révision 1 · Oh la Vache ! · raw-skills

Traité : REVUE-1.md, F1 et F2. Les F3 (R13 à R18) ne sont pas traités (hors mandat). Build : OK (`pnpm build:site`).

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| R1 | corrigé | 16 images de la carte relues en entier ; lignes ajoutées : 18 apéritifs, 22 pousse-café, cocktails (dont les 10 de la page 15), 1 gin, mocktails, Looza, 2 boules, chantilly ; ligne Pepsi sans « Ace » (`src/donnees.json`) | 287 choix affichés ; « J&B » : 2 résultats ; Looza présent dans `dist/` |
| R2 | corrigé | notes par rubrique et encart « Bon à savoir » (`src/data.ts`, `carte.astro`) | « un seul paiement par table » dans `dist/carte` |
| R3 | corrigé | le hash ouvre la famille ; `scroll-margin-top` sous 60 rem (`carte.astro`, `site.css`) | `#bar` ouvert et titre visible à 390 et 1440 ; ancres cuisine et entrées visibles à 390 |
| R4 | corrigé | `œ`/`’` normalisés, titre de rubrique cherché | boeuf : 24 ; gin'to et Gin’to : 14 |
| R5 | corrigé | « Une table ? Les réservations se prennent par téléphone. » (`maison.astro`) | ancien texte absent de `dist/` |
| R6 | corrigé | première vignette prioritaire, `quality={60}` (`Tache.astro`), `sizes` de la photo de `/maison/` réduit | LCP 390 px DPR 3, CPU x4, 4G lente, 2 passes : carte 2,0 s (445 Ko), maison 1,1 s (355 Ko) |
| R7 | corrigé | `tabindex="0"`, `role="group"`, `aria-label` sur les formules | attribut présent (axe non relancé) |
| R8 | corrigé | état des familles mémorisé puis restauré | 10000 avant, 10000 après effacement |
| R9 | corrigé | photo `01-cocktail-spritz` à la place des moules (`maison.astro`) | ancien alt absent de `dist/` |
| R10 | corrigé | « Horaires à confirmer par téléphone. » sous le tableau (`infos.astro`) | build |
| R11 | corrigé | « choix » / « plats » à la place de « lignes » (`carte.astro`, `index.astro`) | grep des textes modifiés |
| R12 | corrigé | photo du hero limitée à 45svh de 48 à 60 rem (au-dessus, mise en page bureau) | 768x1024 : bas des boutons à 889 px (1148 avant) |

Vérifié aussi : aucune erreur console ; aucun débordement sur les 4 pages à 320, 390, 768, 1024, 1440.

## À confirmer avec le client
- Virgin Mojito : 8,90 € / fraise 9,80 € (page 2 de la carte) contre 8,50 € / 9,50 € (page 17). Le site garde la page 17, marquée « prix à confirmer ».
- `data/restaurants/oh-la-vache/donnees.json` (source partagée) n'est pas modifié : seule la copie du site est complétée. À reporter dans la source.
