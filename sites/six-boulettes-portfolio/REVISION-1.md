# REVISION-1 (six-boulettes, portfolio) — corrections de REVUE-1

Aucun F0. Mesures : Playwright, 320/390/768/1024/1280/1440/1920, pages home, carte, commander, a-la-maison, histoire ; aucune boîte `.bento`, `.horaires`, `.etapes` (ni leurs h3, prix, dd, li) ne dépasse la fenêtre de plus de 2 px.

| id | décision | changement | preuve |
|---|---|---|---|
| F1-1 | corrigé | `base.css` : `.horaires` en `minmax(0, 1fr)` (4 et 2 colonnes), `dd` en `clamp` + `overflow-wrap: anywhere` | 0 dépassement aux 7 largeurs |
| F1-2 | corrigé | `base.css` : `.bento` en `minmax(0, 1fr)` (3 et 2 colonnes), prix en `clamp`, `overflow-wrap` sur h3 | idem, y compris 1024 et 320 |
| F1-3 | corrigé | `drivers.ts` : les caractères du prix ne passent plus par `autoAlpha 0` (décalage vertical seul, `immediateRender: false`) | opacité de chaque caractère = 1 à 10/30/50/70 % de la pile, 1440 et 390 ; texte « 12,60 € » |
| F2-1 | corrigé | `aria: 'none'` sur les SplitText (`reveal.ts`, `drivers.ts`) | 0 élément `[aria-label]` posé par SplitText (footer, prix, data-split) ; axe non relancé |
| F2-2 | corrigé | `tokens.css` : `--vert` #1f8a4c vers #177a42 | contraste crème/vert 4,65:1 (calcul) |
| F2-3 | corrigé | `.etapes` et `li` en `minmax(0, 1fr)` | 0 dépassement à 320, 768 |
| F2-4 | partiel | `loader.ts` : MIN/MAX/sortie plus courts, encore plus sous 768 px | is-loaded sous 4x CPU + 4G lente : 4 228 ms vers 3 900 ms (DCL 2 158 ms) ; le reste est le chargement du JS, pas le loader. Cible 2,6 s non atteinte |
| F2-5 | corrigé | `site.ts` : badges « Signature » retirés (3 plats), « Du moment » devient « Nature » ; `a-la-maison.astro` : procédures neutralisées, « du lundi au vendredi » retiré ; `commander.astro` : « Pas de module de réservation. » | grep « signature » dans le texte rendu : 0 ; les canaux téléphone/SMS/WhatsApp sont dans le dossier |
| F2-6 | corrigé | `base.css` : suppression de `order: -1` sur le jour courant en mobile | ordre à 390 px : lun, mar, mer, jeu, ven, sam, dim |

Hypothèses : « sous vide » pour les boulettes à la maison vient de la catégorie du dossier. Le chargement du JS (DCL 2,2 s sous throttle) n'a pas été optimisé ici. F3 non traités (hors liste).
Rebuild : `pnpm build:site` OK, `dist/six-boulettes/portfolio/` régénéré ; serveur arrêté. `pnpm index`, commit et publication non faits.
