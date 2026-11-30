# Révision 1 · Parfums d'Asie · awwwards (ciblée : F0, F1, F2)

Aucun F0 dans la revue. Rebuild : `scripts/q.sh revision-build pnpm build:site` OK. Mesures Playwright sur `dist/` servi (port 4871, arrêté).

| id | décision | changé (fichier) | preuve |
|---|---|---|---|
| F1-a | corrige | `src/styles/site.css` : `.paire__petite` perd `margin-top: -4rem` (et -3rem sous 900 px), la petite photo ne remonte plus sur le tableau | recouvrement photo/lignes d'horaires : 0 sur 7 lignes à 1024, 1280, 1440 (grande et petite photo) |
| F2-a | corrige | `src/engine/reveal.ts` : `aria: 'none'` dans `SplitText.create` (plus d'`aria-label` sur le `p`) | axe 1440, 390, 320, 1024 (accueil) et réserver 1440 : plus de `aria-prohibited-attr`, `aria-label` du `.statement__texte` = null |
| F2-b | corrige | `src/pages/reservation.astro` : intro remplacée par « Réservez par téléphone ou par e-mail. » | grep `pour douze` dans dist/reservation : 0 |
| F2-c | corrige | `src/pages/reservation.astro` : phrase « indiquez la date, l'heure et le nombre de personnes » retirée | grep dans dist : 0 |
| F2-d | corrige | `src/styles/site.css` : `.hero__bonnum` reçoit `overflow: clip` et `padding-bottom: .12em` | 40 relevés sur 8 s à 1440 : bas des roues visibles moins haut de la légende = -18 px (jamais de chevauchement) ; capture du hero propre |

Hors périmètre (non traités, F3) : F3-a (contentinfo dupliqué, seule violation axe restante), F3-b à F3-f. F3-d : la note « à confirmer » de Réserver (`reservation.astro:31`) est toujours présente.
DESIGN.md inchangé.
